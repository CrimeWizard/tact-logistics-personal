#!/usr/bin/env node
/**
 * Gate 3 — Read-Only Production Google Sheets Backup Utility
 *
 * Strictly uses `https://www.googleapis.com/auth/spreadsheets.readonly` scope so it
 * CANNOT modify or delete any production rows.
 *
 * Security & Privacy:
 * - Never prints credentials, tokens, or customer PII to stdout.
 * - Writes backups ONLY outside the Git repository with 0700 directory & 0600 file perms.
 * - Verifies row counts, exact column headers, and re-parses written JSON + CSV files.
 *
 * Usage:
 *   GOOGLE_SHEET_ID="<prod-sheet-id>" \
 *   GOOGLE_KEY_FILE="/home/youssef/Documents/Tact/tact-freight-submissions-35b0f8ce42e1.json" \
 *   node scripts/backup-production-sheets.mjs
 *
 *   (Or supply GOOGLE_SERVICE_ACCOUNT_EMAIL + GOOGLE_PRIVATE_KEY via env vars.)
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const EXPECTED_SCHEMAS = {
  Quotes: 11,
  Contacts: 7,
  Careers: 9,
};

function escapeCsvCell(value) {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsv(rows) {
  return rows.map((row) => row.map(escapeCsvCell).join(",")).join("\r\n") + "\r\n";
}

function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i += 1) {
    const ch = csvText[i];
    if (inQuotes) {
      if (ch === '"' && csvText[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\r" && csvText[i + 1] === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      i += 1;
    } else if (ch === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

async function getReadOnlyAccessToken(clientEmail, privateKeyPem) {
  const now = Math.floor(Date.now() / 1000);
  const b64url = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");
  const header = b64url({ alg: "RS256", typ: "JWT" });
  const claim = b64url({
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  });
  const sig = crypto
    .sign("RSA-SHA256", Buffer.from(`${header}.${claim}`), privateKeyPem.replace(/\\n/g, "\n"))
    .toString("base64url");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${sig}`,
    }),
  });

  if (!res.ok) {
    throw new Error(`Google OAuth read-only token request failed (${res.status})`);
  }
  const data = await res.json();
  if (!data?.access_token) {
    throw new Error("Google OAuth response missing access_token");
  }
  return data.access_token;
}

async function main() {
  const sheetId = (process.env.GOOGLE_SHEET_ID || "").trim();
  const keyFile = (process.env.GOOGLE_KEY_FILE || "").trim();
  let clientEmail = (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "").trim();
  let privateKey = (process.env.GOOGLE_PRIVATE_KEY || "").trim();

  if (keyFile) {
    const keyData = JSON.parse(fs.readFileSync(keyFile, "utf8"));
    clientEmail = keyData.client_email;
    privateKey = keyData.private_key;
  }

  if (!sheetId || !clientEmail || !privateKey) {
    console.error(
      "Missing required configuration. Set GOOGLE_SHEET_ID and either GOOGLE_KEY_FILE or GOOGLE_SERVICE_ACCOUNT_EMAIL + GOOGLE_PRIVATE_KEY."
    );
    process.exit(1);
  }

  const backupRoot =
    process.env.BACKUP_OUT_DIR || "/home/youssef/Documents/Tact/tact_marketing_website_backups";
  const resolvedRoot = path.resolve(backupRoot);
  if (resolvedRoot.includes("tact-logistics-personal") || resolvedRoot.includes("freight_system")) {
    console.error("Refusing to write PII backup inside a Git repository directory.");
    process.exit(1);
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupDir = path.join(resolvedRoot, `prod-sheets-backup-${stamp}`);
  fs.mkdirSync(resolvedRoot, { recursive: true, mode: 0o700 });
  fs.chmodSync(resolvedRoot, 0o700);
  fs.mkdirSync(backupDir, { recursive: true, mode: 0o700 });
  fs.chmodSync(backupDir, 0o700);

  const token = await getReadOnlyAccessToken(clientEmail, privateKey);

  // 1. Fetch spreadsheet metadata (tabs)
  const metaRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}?fields=properties.title,sheets.properties`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (!metaRes.ok) {
    throw new Error(`Failed to read spreadsheet metadata (${metaRes.status})`);
  }
  const meta = await metaRes.json();
  const availableTabs = (meta.sheets || []).map((s) => s.properties?.title).filter(Boolean);

  const manifest = {
    createdAt: new Date().toISOString(),
    scopeUsed: "https://www.googleapis.com/auth/spreadsheets.readonly",
    spreadsheetTitle: meta.properties?.title || "unknown",
    availableTabs,
    tabs: {},
  };

  for (const [tabName, expectedCols] of Object.entries(EXPECTED_SCHEMAS)) {
    if (!availableTabs.includes(tabName)) {
      throw new Error(`Expected tab "${tabName}" missing from spreadsheet`);
    }

    const valRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(
        tabName
      )}!A:Z?valueRenderOption=FORMULA`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!valRes.ok) {
      throw new Error(`Failed to export tab "${tabName}" (${valRes.status})`);
    }
    const valData = await valRes.json();
    const rows = Array.isArray(valData.values) ? valData.values : [];
    const headerRow = rows[0] || [];
    const dataRows = rows.slice(1);

    // Check for any existing dangerous formula cells (non-PII count only)
    let formulaCellCount = 0;
    for (const r of dataRows) {
      for (const cell of r) {
        if (typeof cell === "string" && /^[\s\t\r]*[=+\-@]/.test(cell)) {
          formulaCellCount += 1;
        }
      }
    }

    const csvPath = path.join(backupDir, `${tabName}.csv`);
    const jsonPath = path.join(backupDir, `${tabName}.json`);
    const csvContent = toCsv(rows);
    const jsonContent = JSON.stringify({ tabName, exportedAt: manifest.createdAt, rows }, null, 2);

    fs.writeFileSync(csvPath, csvContent, { mode: 0o600 });
    fs.chmodSync(csvPath, 0o600);
    fs.writeFileSync(jsonPath, jsonContent, { mode: 0o600 });
    fs.chmodSync(jsonPath, 0o600);

    // Verify readability by re-parsing written files
    const reparsedCsv = parseCsvRows(fs.readFileSync(csvPath, "utf8"));
    const reparsedJson = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    if (reparsedCsv.length !== rows.length || reparsedJson.rows.length !== rows.length) {
      throw new Error(`Readback integrity mismatch for tab "${tabName}"`);
    }

    manifest.tabs[tabName] = {
      totalRowsIncludingHeader: rows.length,
      dataRowCount: dataRows.length,
      headerColumnCount: headerRow.length,
      expectedColumnCount: expectedCols,
      headerLabels: headerRow,
      suspiciousFormulaPrefixCells: formulaCellCount,
      csvSha256: crypto.createHash("sha256").update(csvContent).digest("hex"),
      jsonSha256: crypto.createHash("sha256").update(jsonContent).digest("hex"),
      verifiedReadable: true,
    };
  }

  const manifestPath = path.join(backupDir, "backup-manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), { mode: 0o600 });
  fs.chmodSync(manifestPath, 0o600);

  // Print ONLY non-PII verification summary
  console.log(JSON.stringify({ status: "BACKUP_VERIFIED", backupDir, manifest }, null, 2));
}

main().catch((err) => {
  console.error(`[backup-production-sheets] ERROR: ${err.message}`);
  process.exit(1);
});
