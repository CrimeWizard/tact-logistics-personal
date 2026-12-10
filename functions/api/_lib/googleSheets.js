import { buildResponseHeaders, neutralizeSpreadsheetCell } from "./security.js";

export function corsHeaders(request, env, extra = {}) {
  return buildResponseHeaders(request, env, extra);
}

export async function appendRowToSheet(env, token, sheetName, row, fetchImpl = fetch) {
  const targetSheetId = env.TARGET_GOOGLE_SHEET_ID || env.GOOGLE_SHEET_ID;
  const safeRow = row.map((cell) => neutralizeSpreadsheetCell(cell));
  const encodedSheet = encodeURIComponent(sheetName);
  const res = await fetchImpl(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(targetSheetId)}/values/${encodedSheet}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ values: [safeRow] }),
    }
  );

  return res;
}

export async function getAccessToken(env, fetchImpl = fetch) {
  const targetSheetId = env?.TARGET_GOOGLE_SHEET_ID || env?.GOOGLE_SHEET_ID;
  const serviceEmail = env?.TARGET_GOOGLE_SERVICE_ACCOUNT_EMAIL || env?.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = env?.TARGET_GOOGLE_PRIVATE_KEY || env?.GOOGLE_PRIVATE_KEY;
  if (!targetSheetId || !serviceEmail || !privateKey) {
    throw new Error("Missing Google Sheets service configuration");
  }

  const jwt = await makeJWT(serviceEmail, privateKey);
  const res = await fetchImpl("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!res.ok) {
    throw new Error(`Google OAuth token request failed (${res.status})`);
  }

  const data = await res.json();
  if (!data?.access_token) {
    throw new Error("Google OAuth response did not include an access token");
  }

  return data.access_token;
}

export async function getSheetId(env, token, sheetName, fetchImpl = fetch) {
  const targetSheetId = env.TARGET_GOOGLE_SHEET_ID || env.GOOGLE_SHEET_ID;
  const res = await fetchImpl(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(targetSheetId)}?fields=sheets.properties`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to load sheet metadata (${res.status})`);
  }

  const data = await res.json();
  const match = data.sheets?.find((sheet) => sheet.properties?.title === sheetName);
  return match?.properties?.sheetId ?? null;
}

export function getRowIndexFromAppendResponse(result) {
  const updatedRange = result?.updates?.updatedRange;
  if (!updatedRange) return null;

  const match = updatedRange.match(/![A-Z]+(\d+):/);
  if (!match) return null;

  return Number(match[1]) - 1;
}

export async function setRowBold(env, token, sheetId, rowIndex, columnCount, bold, fetchImpl = fetch) {
  const targetSheetId = env.TARGET_GOOGLE_SHEET_ID || env.GOOGLE_SHEET_ID;
  const res = await fetchImpl(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(targetSheetId)}:batchUpdate`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: rowIndex,
                endRowIndex: rowIndex + 1,
                startColumnIndex: 0,
                endColumnIndex: columnCount,
              },
              cell: {
                userEnteredFormat: {
                  textFormat: {
                    bold,
                  },
                },
              },
              fields: "userEnteredFormat.textFormat.bold",
            },
          },
        ],
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to update row formatting (${res.status})`);
  }
}

async function makeJWT(serviceEmail, privateKeyPem) {
  const header = { alg: "RS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: serviceEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const enc = (obj) => btoa(JSON.stringify(obj)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  const signingInput = `${enc(header)}.${enc(payload)}`;
  const pem = privateKeyPem.replace(/\\n/g, "\n")
    .replace(/-----BEGIN PRIVATE KEY-----/, "")
    .replace(/-----END PRIVATE KEY-----/, "")
    .replace(/\s/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey(
    "pkcs8",
    der.buffer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(signingInput));
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  return `${signingInput}.${sigB64}`;
}
