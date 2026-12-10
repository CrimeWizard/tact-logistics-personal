const DEFAULT_ALLOWED_ORIGINS = [
  "https://tactfreight.com",
  "https://www.tactfreight.com",
];

const PREVIEW_ORIGIN_PATTERN = /^https:\/\/[a-z0-9-]+\.(?:tact-marketing|tact-logistics-personal)\.pages\.dev$/i;
const LOCAL_ORIGIN_PATTERN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

export function isPreviewHost(request) {
  try {
    const host = new URL(request.url).hostname.toLowerCase();
    return host.endsWith(".pages.dev");
  } catch {
    return false;
  }
}

/**
 * Enforces strict data & credential isolation on Cloudflare Pages Preview deployments (*.pages.dev).
 * - Preview deployments NEVER write to production GOOGLE_SHEET_ID; they require a distinct
 *   PREVIEW_GOOGLE_SHEET_ID configured specifically for isolated preview testing.
 * - Preview deployments PREFER isolated preview IAM credentials
 *   (PREVIEW_GOOGLE_SERVICE_ACCOUNT_EMAIL + PREVIEW_GOOGLE_PRIVATE_KEY) that cannot access
 *   the production spreadsheet. Set PREVIEW_REQUIRE_ISOLATED_CREDENTIALS=true to forbid fallback.
 */
export function resolveGoogleSheetConfig(request, env = {}) {
  if (isPreviewHost(request)) {
    const previewSheet = cleanText(env?.PREVIEW_GOOGLE_SHEET_ID, 200);
    const prodSheet = cleanText(env?.GOOGLE_SHEET_ID, 200);
    if (!previewSheet || (prodSheet && previewSheet === prodSheet)) {
      return {
        ok: false,
        status: 503,
        error:
          "Preview environment is isolated from production customer data. Configure a separate PREVIEW_GOOGLE_SHEET_ID to test live spreadsheet submissions.",
      };
    }

    const previewEmail = cleanText(env?.PREVIEW_GOOGLE_SERVICE_ACCOUNT_EMAIL, 254);
    const previewKey = typeof env?.PREVIEW_GOOGLE_PRIVATE_KEY === "string" ? env.PREVIEW_GOOGLE_PRIVATE_KEY.trim() : "";
    const prodEmail = cleanText(env?.GOOGLE_SERVICE_ACCOUNT_EMAIL, 254);
    const hasIsolatedCreds = Boolean(previewEmail && previewKey && (!prodEmail || previewEmail !== prodEmail));
    const requireIsolated = cleanText(env?.PREVIEW_REQUIRE_ISOLATED_CREDENTIALS, 10).toLowerCase() === "true";

    if (requireIsolated && !hasIsolatedCreds) {
      return {
        ok: false,
        status: 503,
        error:
          "Preview environment requires dedicated PREVIEW_GOOGLE_SERVICE_ACCOUNT_EMAIL and PREVIEW_GOOGLE_PRIVATE_KEY credentials separate from production.",
      };
    }

    const email = previewEmail || env?.GOOGLE_SERVICE_ACCOUNT_EMAIL || "";
    const privateKey = previewKey || env?.GOOGLE_PRIVATE_KEY || "";

    return {
      ok: true,
      isPreview: true,
      sheetId: previewSheet,
      usingIsolatedCredentials: hasIsolatedCreds,
      runtimeEnv: {
        ...env,
        TARGET_GOOGLE_SHEET_ID: previewSheet,
        TARGET_GOOGLE_SERVICE_ACCOUNT_EMAIL: email,
        TARGET_GOOGLE_PRIVATE_KEY: privateKey,
      },
    };
  }

  const sheetId = cleanText(env?.GOOGLE_SHEET_ID, 200);
  return {
    ok: true,
    isPreview: false,
    sheetId,
    usingIsolatedCredentials: false,
    runtimeEnv: {
      ...env,
      TARGET_GOOGLE_SHEET_ID: sheetId,
      TARGET_GOOGLE_SERVICE_ACCOUNT_EMAIL: env?.GOOGLE_SERVICE_ACCOUNT_EMAIL || "",
      TARGET_GOOGLE_PRIVATE_KEY: env?.GOOGLE_PRIVATE_KEY || "",
    },
  };
}

export function resolveTargetSheetId(request, env = {}) {
  return resolveGoogleSheetConfig(request, env);
}

export const MAX_BODY_BYTES = 16 * 1024;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
export const RATE_LIMIT_MAX_REQUESTS = 10;
export const DEDUP_WINDOW_MS = 120 * 1000;

const ALLOWED_SERVICES = new Set([
  "sea_freight",
  "air_freight",
  "inland_transport",
  "customs_clearance",
  "warehousing",
  "project_logistics",
  "roro",
  "consultancy",
]);

const ALLOWED_EXPERIENCE = new Set(["0-1", "1-3", "3-5", "5-10", "10+"]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// In-isolate fallback sliding window map. Complements Cloudflare Dashboard WAF Rate Limiting.
const ipWindowStore = new Map();
// In-isolate short-window submission deduplication map (prevents double-click/retry duplicates).
const dedupStore = new Map();

export function resetRateLimitStoreForTests() {
  ipWindowStore.clear();
  dedupStore.clear();
}

async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function claimSubmissionDeduplication(
  endpoint,
  request,
  normalizedPayload,
  submissionId = "",
  { now = Date.now(), ttlMs = DEDUP_WINDOW_MS } = {}
) {
  for (const [k, exp] of dedupStore.entries()) {
    if (exp <= now) dedupStore.delete(k);
  }

  const ip =
    request?.headers?.get("CF-Connecting-IP") ||
    request?.headers?.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown";

  const keys = [];
  const cleanId = cleanText(submissionId, 128);
  if (cleanId) {
    keys.push(`id:${endpoint}:${cleanId}`);
  }
  const contentHash = await sha256Hex(`${endpoint}|${ip}|${JSON.stringify(normalizedPayload)}`);
  keys.push(`hash:${endpoint}:${contentHash}`);

  for (const key of keys) {
    const expiresAt = dedupStore.get(key);
    if (expiresAt && expiresAt > now) {
      return { duplicate: true, keys };
    }
  }

  const expiresAt = now + ttlMs;
  for (const key of keys) {
    dedupStore.set(key, expiresAt);
  }

  if (dedupStore.size > 2000) {
    const oldestKey = dedupStore.keys().next().value;
    if (oldestKey) dedupStore.delete(oldestKey);
  }

  return { duplicate: false, keys };
}

export function releaseSubmissionDeduplication(keys = []) {
  for (const key of keys) {
    dedupStore.delete(key);
  }
}

export function getAllowedOrigin(request, env = {}) {
  const origin = request?.headers?.get("Origin");
  if (!origin) return null;

  const configured = typeof env?.ALLOWED_ORIGINS === "string"
    ? env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const allowlist = new Set([...DEFAULT_ALLOWED_ORIGINS, ...configured]);
  if (allowlist.has(origin)) return origin;
  if (PREVIEW_ORIGIN_PATTERN.test(origin)) return origin;

  // Permit local dev origins only when not explicitly disabled
  if (env?.ENVIRONMENT !== "production" && LOCAL_ORIGIN_PATTERN.test(origin)) {
    return origin;
  }

  return null;
}

export function buildResponseHeaders(request, env = {}, extra = {}) {
  const allowedOrigin = getAllowedOrigin(request, env);
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
    ...extra,
  };

  if (allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
  }

  return headers;
}

export function isDisallowedCrossOrigin(request, env = {}) {
  const origin = request?.headers?.get("Origin");
  if (!origin) return false;
  return getAllowedOrigin(request, env) === null;
}

export function checkRateLimit(request, { now = Date.now(), maxRequests = RATE_LIMIT_MAX_REQUESTS, windowMs = RATE_LIMIT_WINDOW_MS } = {}) {
  const ip =
    request?.headers?.get("CF-Connecting-IP") ||
    request?.headers?.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown";

  const bucket = ipWindowStore.get(ip) || [];
  const cutoff = now - windowMs;
  const recent = bucket.filter((ts) => ts > cutoff);

  if (recent.length >= maxRequests) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    ipWindowStore.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipWindowStore.set(ip, recent);

  // Opportunistic cleanup to keep memory bounded in long-lived isolates
  if (ipWindowStore.size > 1000) {
    for (const [key, timestamps] of ipWindowStore.entries()) {
      if (timestamps.every((ts) => ts <= cutoff)) {
        ipWindowStore.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function cleanText(value, maxLength = 500) {
  if (value === null || value === undefined) return "";
  const str = String(value)
    // Strip ASCII control chars except tab, LF, CR
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
  return str.slice(0, maxLength);
}

/**
 * Neutralizes Spreadsheet / CSV Formula Injection (OWASP).
 * Prefixes any value starting with (optional whitespace +) =, +, -, @, tab, or CR
 * with a single quote so spreadsheet applications treat it strictly as plain text.
 */
export function neutralizeSpreadsheetCell(value, maxLength = 4000) {
  const cleaned = cleanText(value, maxLength);
  if (!cleaned) return "";
  if (/^[\s\t\r]*[=+\-@]/.test(cleaned) || /^[\t\r]/.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

export async function parseJsonBody(request, maxBytes = MAX_BODY_BYTES) {
  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return { ok: false, status: 415, error: "Unsupported Content-Type. Expected application/json." };
  }

  const declaredLen = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(declaredLen) && declaredLen > maxBytes) {
    return { ok: false, status: 413, error: "Request payload exceeds the maximum allowed size." };
  }

  let rawText;
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, status: 400, error: "Unable to read request payload." };
  }

  const byteLen = new TextEncoder().encode(rawText).byteLength;
  if (byteLen > maxBytes) {
    return { ok: false, status: 413, error: "Request payload exceeds the maximum allowed size." };
  }

  if (!rawText.trim()) {
    return { ok: false, status: 400, error: "Request body cannot be empty." };
  }

  try {
    const data = JSON.parse(rawText);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { ok: false, status: 400, error: "Invalid JSON payload." };
    }
    return { ok: true, data };
  } catch {
    return { ok: false, status: 400, error: "Malformed JSON payload." };
  }
}

export function isHoneypotTriggered(body) {
  return Boolean(cleanText(body?.website_url, 200));
}

export async function verifyTurnstileIfConfigured(request, env, token, fetchImpl = fetch) {
  const secret = env?.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { ok: true, skipped: true };
  }

  const cleanToken = cleanText(token, 2048);
  if (!cleanToken) {
    return {
      ok: false,
      status: 403,
      error: "Security verification is required. Please complete the check and try again.",
    };
  }

  const remoteIp = request?.headers?.get("CF-Connecting-IP") || "";
  const formBody = new URLSearchParams({
    secret,
    response: cleanToken,
    ...(remoteIp ? { remoteip: remoteIp } : {}),
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formBody,
      signal: controller.signal,
    });
    if (!res.ok) {
      return {
        ok: false,
        status: 503,
        error:
          "Security verification is temporarily unavailable. Please try again shortly or email operation@tactfreight.com.",
      };
    }
    const result = await res.json();
    if (!result?.success) {
      return {
        ok: false,
        status: 403,
        error: "Security verification failed or expired. Please complete the check again.",
      };
    }
    return { ok: true, skipped: false };
  } catch {
    return {
      ok: false,
      status: 503,
      error:
        "Security verification is temporarily unavailable. Please try again shortly or email operation@tactfreight.com.",
    };
  } finally {
    clearTimeout(timer);
  }
}

function isValidHttpUrl(str) {
  if (!str) return true;
  try {
    const parsed = new URL(str);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateQuotePayload(body) {
  const errors = {};
  const full_name = cleanText(body.full_name, 120);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const company = cleanText(body.company, 150);
  const service_type = cleanText(body.service_type, 60);
  const origin = cleanText(body.origin, 150);
  const destination = cleanText(body.destination, 150);
  const cargo_description = cleanText(body.cargo_description, 1500);
  const message = cleanText(body.message, 3000);

  if (full_name.length < 2) errors.full_name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  if (!ALLOWED_SERVICES.has(service_type)) errors.service_type = "Please select a valid service.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { full_name, email, phone, company, service_type, origin, destination, cargo_description, message },
  };
}

export function validateContactPayload(body) {
  const errors = {};
  const full_name = cleanText(body.full_name, 120);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const company = cleanText(body.company, 150);
  const message = cleanText(body.message, 3000);

  if (full_name.length < 2) errors.full_name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 5) errors.message = "Please enter a message with at least 5 characters.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { full_name, email, phone, company, message },
  };
}

export function validateCareerPayload(body) {
  const errors = {};
  const full_name = cleanText(body.full_name, 120);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const position = cleanText(body.position, 150);
  const years_experience = cleanText(body.years_experience, 20);
  const linkedin = cleanText(body.linkedin, 300);
  const cover_letter = cleanText(body.cover_letter, 4000);

  if (full_name.length < 2) errors.full_name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  if (phone.length < 5) errors.phone = "Please enter a valid phone number.";
  if (position.length < 2) errors.position = "Please select the position you are applying for.";
  if (!ALLOWED_EXPERIENCE.has(years_experience)) {
    errors.years_experience = "Please select your years of experience.";
  }
  if (linkedin && !isValidHttpUrl(linkedin)) {
    errors.linkedin = "Please enter a valid http(s) LinkedIn profile URL.";
  }
  if (cover_letter.length < 10) {
    errors.cover_letter = "Please include a brief cover letter (at least 10 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { full_name, email, phone, position, years_experience, linkedin, cover_letter },
  };
}
