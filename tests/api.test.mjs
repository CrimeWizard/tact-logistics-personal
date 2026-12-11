import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { onRequestPost as quotePost, onRequestOptions as quoteOptions } from "../functions/api/submit-quote.js";
import { onRequestPost as contactPost } from "../functions/api/submit-contact.js";
import { onRequestPost as careerPost } from "../functions/api/submit-career.js";
import { onRequest as edgeMiddleware, KNOWN_SPA_ROUTES } from "../functions/_middleware.js";
import {
  neutralizeSpreadsheetCell,
  resetRateLimitStoreForTests,
} from "../functions/api/_lib/security.js";

async function createEphemeralTestEnv(extra = {}) {
  const pair = await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"]
  );
  const pkcs8 = await crypto.subtle.exportKey("pkcs8", pair.privateKey);
  const b64 = Buffer.from(pkcs8).toString("base64");
  const pem = `-----BEGIN PRIVATE KEY-----\n${b64.match(/.{1,64}/g).join("\n")}\n-----END PRIVATE KEY-----`;
  return {
    GOOGLE_SHEET_ID: "test-sheet-id-123",
    GOOGLE_SERVICE_ACCOUNT_EMAIL: "test-sa@example.iam.gserviceaccount.com",
    GOOGLE_PRIVATE_KEY: pem,
    ...extra,
  };
}

function makeRequest(body, { origin = "https://tactfreight.com", ip = "203.0.113.10", contentType = "application/json" } = {}) {
  const headers = new Headers();
  if (contentType) headers.set("Content-Type", contentType);
  if (origin) headers.set("Origin", origin);
  if (ip) headers.set("CF-Connecting-IP", ip);
  return new Request("https://tactfreight.com/api/test", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

test("neutralizeSpreadsheetCell escapes OWASP formula prefixes and strips control chars", () => {
  assert.equal(neutralizeSpreadsheetCell("=HYPERLINK(\"http://evil\")"), "'=HYPERLINK(\"http://evil\")");
  assert.equal(neutralizeSpreadsheetCell("+cmd|' /C calc'!A0"), "'+cmd|' /C calc'!A0");
  assert.equal(neutralizeSpreadsheetCell("-1+1"), "'-1+1");
  assert.equal(neutralizeSpreadsheetCell("@SUM(1+1)"), "'@SUM(1+1)");
  assert.equal(neutralizeSpreadsheetCell("  =IMPORTDATA(\"https://evil\")"), "'=IMPORTDATA(\"https://evil\")");
  assert.equal(neutralizeSpreadsheetCell("\t=1+1"), "'=1+1");
  assert.equal(neutralizeSpreadsheetCell("Ahmed\u0000 Hassan"), "Ahmed Hassan");
  assert.equal(neutralizeSpreadsheetCell("Shanghai to Alexandria"), "Shanghai to Alexandria");
});

test("submit-quote writes neutralized RAW values to Quotes sheet with exact 11 columns", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv();
  const calls = [];
  const origFetch = globalThis.fetch;

  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("oauth2.googleapis.com/token")) {
      return new Response(JSON.stringify({ access_token: "mock-access-token" }), { status: 200 });
    }
    return new Response(JSON.stringify({ updates: { updatedRange: "Quotes!A2:K2" } }), { status: 200 });
  };

  try {
    const req = makeRequest({
      full_name: "=IMPORTDATA(\"https://evil.example\")",
      email: "buyer@company.com",
      phone: "+201001234567",
      company: "@Acme Corp",
      service_type: "sea_freight",
      origin: "Shanghai",
      destination: "Alexandria",
      cargo_description: "2x 40HC auto spare parts",
      message: "-Urgent quote needed",
    });

    const res = await quotePost({ request: req, env });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Access-Control-Allow-Origin"), "https://tactfreight.com");
    assert.equal(res.headers.get("Vary"), "Origin");

    const sheetCall = calls.find((c) => c.url.includes("sheets.googleapis.com"));
    assert.ok(sheetCall, "Expected Sheets append call");
    assert.ok(sheetCall.url.includes("valueInputOption=RAW"), "Must use RAW valueInputOption");
    assert.ok(!sheetCall.url.includes("USER_ENTERED"), "Must never use USER_ENTERED");

    const payload = JSON.parse(sheetCall.init.body);
    const row = payload.values[0];
    assert.equal(row.length, 11);
    assert.equal(row[1], "'=IMPORTDATA(\"https://evil.example\")");
    assert.equal(row[2], "buyer@company.com");
    assert.equal(row[3], "'+201001234567");
    assert.equal(row[4], "'@Acme Corp");
    assert.equal(row[5], "sea_freight");
    assert.equal(row[9], "'-Urgent quote needed");
    assert.equal(row[10], "New");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("submit-contact succeeds even when non-critical row formatting fails", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv();
  const calls = [];
  const origFetch = globalThis.fetch;

  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("oauth2.googleapis.com/token")) {
      return new Response(JSON.stringify({ access_token: "mock-token" }), { status: 200 });
    }
    if (String(url).includes(":append")) {
      return new Response(JSON.stringify({ updates: { updatedRange: "Contacts!A5:G5" } }), { status: 200 });
    }
    // Simulate formatting API failure
    return new Response("Internal Google formatting error", { status: 500 });
  };

  try {
    const req = makeRequest(
      {
        full_name: "Mona Ali",
        email: "mona@importer.eg",
        phone: "01012345678",
        company: "Delta Manufacturing",
        message: "Need customs clearance guidance at Cairo Airport.",
      },
      { ip: "203.0.113.11" }
    );
    const res = await contactPost({ request: req, env });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);

    const appendCall = calls.find((c) => c.url.includes(":append"));
    const row = JSON.parse(appendCall.init.body).values[0];
    assert.equal(row.length, 7);
    assert.equal(row[1], "Mona Ali");
    assert.equal(row[6], "New");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("submit-career validates experience enum and blocks javascript: LinkedIn URLs", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv();

  const badReq = makeRequest(
    {
      full_name: "Karim Tarek",
      email: "karim@example.com",
      phone: "01099887766",
      position: "Sea Freight Operations Coordinator",
      years_experience: "invalid-bucket",
      linkedin: "javascript:alert(1)",
      cover_letter: "Experienced coordinator in sea freight documentation.",
    },
    { ip: "203.0.113.12" }
  );

  const badRes = await careerPost({ request: badReq, env });
  assert.equal(badRes.status, 422);
  const badJson = await badRes.json();
  assert.ok(badJson.errors.years_experience);
  assert.ok(badJson.errors.linkedin);
});

test("CORS rejects untrusted cross-origin POST and OPTIONS without wildcard", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv();

  const postReq = makeRequest({ full_name: "Test" }, { origin: "https://evil.example", ip: "203.0.113.13" });
  const postRes = await quotePost({ request: postReq, env });
  assert.equal(postRes.status, 403);
  assert.equal(postRes.headers.get("Access-Control-Allow-Origin"), null);

  const optReq = new Request("https://tactfreight.com/api/submit-quote", {
    method: "OPTIONS",
    headers: { Origin: "https://evil.example" },
  });
  const optRes = await quoteOptions({ request: optReq, env });
  assert.equal(optRes.status, 403);
  assert.equal(optRes.headers.get("Access-Control-Allow-Origin"), null);
});

test("Honeypot silently accepts spam without calling Google Sheets", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv();
  let fetchCalled = false;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    fetchCalled = true;
    return new Response("{}", { status: 200 });
  };

  try {
    const req = makeRequest(
      {
        full_name: "Spam Bot",
        email: "spam@bot.example",
        service_type: "sea_freight",
        website_url: "https://spam.example",
      },
      { ip: "203.0.113.14" }
    );
    const res = await quotePost({ request: req, env });
    assert.equal(res.status, 200);
    assert.equal(fetchCalled, false, "Honeypot submission must never invoke Google APIs");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("Payload size limit (413), content-type (415), rate limit (429), Turnstile (403), and error sanitization (500)", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv({ TURNSTILE_SECRET_KEY: "test-turnstile-secret" });

  // 415 Unsupported Media Type
  const badCt = makeRequest("{}", { contentType: "text/plain", ip: "203.0.113.15" });
  assert.equal((await quotePost({ request: badCt, env })).status, 415);

  // 413 Payload Too Large (> 16 KB)
  const huge = makeRequest({ full_name: "A", message: "x".repeat(20_000) }, { ip: "203.0.113.16" });
  assert.equal((await quotePost({ request: huge, env })).status, 413);

  // 403 Turnstile missing token when TURNSTILE_SECRET_KEY is configured
  const noTs = makeRequest(
    { full_name: "Valid Name", email: "valid@company.com", service_type: "air_freight" },
    { ip: "203.0.113.17" }
  );
  assert.equal((await quotePost({ request: noTs, env })).status, 403);

  // 500 Upstream error sanitization — raw upstream message must never leak to client
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).includes("turnstile")) {
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }
    return new Response("SENSITIVE_GOOGLE_INTERNAL_DETAILS_999", { status: 500 });
  };
  try {
    const req = makeRequest(
      {
        full_name: "Valid Buyer",
        email: "buyer@company.com",
        service_type: "air_freight",
        turnstile_token: "valid-token",
      },
      { ip: "203.0.113.18" }
    );
    const res = await quotePost({ request: req, env });
    assert.equal(res.status, 500);
    const bodyText = await res.text();
    assert.ok(!bodyText.includes("SENSITIVE_GOOGLE_INTERNAL_DETAILS_999"), "Raw upstream error leaked!");
  } finally {
    globalThis.fetch = origFetch;
  }

  // 429 Rate limit triggers on 11th request from same IP
  const rlIp = "203.0.113.99";
  for (let i = 0; i < 10; i++) {
    const r = await quotePost({ request: makeRequest({ full_name: "x" }, { ip: rlIp }), env: {} });
    assert.equal(r.status, 422);
  }
  const throttled = await quotePost({ request: makeRequest({ full_name: "x" }, { ip: rlIp }), env: {} });
  assert.equal(throttled.status, 429);
  assert.ok(Number(throttled.headers.get("Retry-After")) >= 1);
});

test("Edge configs (_redirects, _headers) and source code hygiene checks pass", () => {
  const redirects = fs.readFileSync(path.resolve("public/_redirects"), "utf8");
  assert.ok(redirects.startsWith("# "), "_redirects line 1 must be a valid comment");
  assert.ok(!redirects.includes("/services/air-freight /services/air-freight"), "Air Freight loop must be removed");
  assert.ok(!redirects.includes("/* /index.html 200"), "SSG mode must not use SPA index.html catch-all so static 404.html is served natively");
  assert.ok(redirects.includes("/about-us /about 301"), "Legacy 301 redirects must be preserved");

  const headers = fs.readFileSync(path.resolve("public/_headers"), "utf8");
  for (const required of [
    "Strict-Transport-Security:",
    "X-Frame-Options: DENY",
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy:",
    "Permissions-Policy:",
    "Content-Security-Policy:",
  ]) {
    assert.ok(headers.includes(required), `Missing required header: ${required}`);
  }

  // Verify all 4 leaked developer strings are gone across src/
  const leakedPhrases = [
    "now use freight-specific imagery that matches the actual offer",
    "placeholders left visible only where logo assets are still missing",
    "slower, cleaner partner rail keeps the brands visible",
    "quieter opposing rail so the section feels premium",
  ];
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
    );
  const srcContents = walk(path.resolve("src"))
    .filter((f) => /\.(jsx?|css)$/.test(f))
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");

  for (const phrase of leakedPhrases) {
    assert.ok(!srcContents.includes(phrase), `Leaked developer phrase still present: ${phrase}`);
  }
  assert.ok(!fs.existsSync(path.resolve("src/pages/CaseStudies.jsx")), "Fabricated CaseStudies.jsx must be removed");
  assert.ok(!fs.existsSync(path.resolve("public/seamless-hero.mp4")), "Unused MP4 video must be removed");

  // Unfinished legal drafts must not be linked in visitor-facing footer or forms
  for (const uiFile of [
    "src/components/layout/Footer.jsx",
    "src/pages/Quote.jsx",
    "src/pages/Contact.jsx",
    "src/pages/Careers.jsx",
  ]) {
    const content = fs.readFileSync(path.resolve(uiFile), "utf8");
    assert.ok(!content.includes("Privacy Notice (Draft)"), `${uiFile} must not expose draft policy link`);
    assert.ok(!content.includes("Terms of Use (Draft)"), `${uiFile} must not expose draft terms link`);
  }
  assert.ok(headers.includes("X-Robots-Tag: noindex, nofollow"), "_headers must noindex draft legal routes");
});

test("Preview hosts (*.pages.dev) are strictly isolated from production GOOGLE_SHEET_ID", async () => {
  resetRateLimitStoreForTests();
  const envWithProdOnly = await createEphemeralTestEnv({ GOOGLE_SHEET_ID: "prod-sheet-id" });
  let upstreamCalled = false;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    upstreamCalled = true;
    if (String(url).includes("oauth2.googleapis.com/token")) {
      return new Response(JSON.stringify({ access_token: "mock-token" }), { status: 200 });
    }
    return new Response(JSON.stringify({ updates: { updatedRange: "Quotes!A2:K2" } }), { status: 200 });
  };

  try {
    const makePreviewReq = () =>
      new Request("https://abc123.tact-marketing.pages.dev/api/submit-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://abc123.tact-marketing.pages.dev",
          "CF-Connecting-IP": "198.51.100.20",
        },
        body: JSON.stringify({
          full_name: "Preview Tester",
          email: "preview@example.com",
          service_type: "sea_freight",
        }),
      });

    // 1. Preview without PREVIEW_GOOGLE_SHEET_ID -> MUST block (503) and NEVER call Google APIs
    const blockedRes = await quotePost({ request: makePreviewReq(), env: envWithProdOnly });
    assert.equal(blockedRes.status, 503);
    assert.equal(upstreamCalled, false, "Preview without PREVIEW_GOOGLE_SHEET_ID must never write to prod sheet");

    // 2. Preview WITH same ID as prod -> MUST still block (503)
    const sameIdEnv = { ...envWithProdOnly, PREVIEW_GOOGLE_SHEET_ID: "prod-sheet-id" };
    const sameRes = await quotePost({ request: makePreviewReq(), env: sameIdEnv });
    assert.equal(sameRes.status, 503);
    assert.equal(upstreamCalled, false);

    // 3. Preview WITH distinct PREVIEW_GOOGLE_SHEET_ID -> MUST write ONLY to preview sheet ID
    const writtenUrls = [];
    globalThis.fetch = async (url) => {
      writtenUrls.push(String(url));
      if (String(url).includes("oauth2.googleapis.com/token")) {
        return new Response(JSON.stringify({ access_token: "mock-token" }), { status: 200 });
      }
      return new Response(JSON.stringify({ updates: { updatedRange: "Quotes!A2:K2" } }), { status: 200 });
    };
    const isolatedEnv = { ...envWithProdOnly, PREVIEW_GOOGLE_SHEET_ID: "isolated-preview-sheet-999" };
    const okRes = await quotePost({ request: makePreviewReq(), env: isolatedEnv });
    assert.equal(okRes.status, 200);
    assert.ok(writtenUrls.some((u) => u.includes("isolated-preview-sheet-999")));
    assert.ok(!writtenUrls.some((u) => u.includes("prod-sheet-id")));

    // 4. PREVIEW_REQUIRE_ISOLATED_CREDENTIALS=true blocks shared SA and accepts dedicated preview SA
    resetRateLimitStoreForTests();
    const strictSharedEnv = {
      ...isolatedEnv,
      PREVIEW_REQUIRE_ISOLATED_CREDENTIALS: "true",
    };
    const strictBlocked = await quotePost({ request: makePreviewReq(), env: strictSharedEnv });
    assert.equal(strictBlocked.status, 503);

    const previewCreds = await createEphemeralTestEnv({
      GOOGLE_SERVICE_ACCOUNT_EMAIL: "preview-only@preview-proj.iam.gserviceaccount.com",
    });
    let signedIssuer = "";
    globalThis.fetch = async (url, init) => {
      if (String(url).includes("oauth2.googleapis.com/token")) {
        const params = new URLSearchParams(init.body);
        const assertion = params.get("assertion") || "";
        const payload = JSON.parse(Buffer.from(assertion.split(".")[1], "base64url").toString("utf8"));
        signedIssuer = payload.iss;
        return new Response(JSON.stringify({ access_token: "preview-token" }), { status: 200 });
      }
      return new Response(JSON.stringify({ updates: { updatedRange: "Quotes!A2:K2" } }), { status: 200 });
    };
    const strictIsolatedEnv = {
      ...strictSharedEnv,
      PREVIEW_GOOGLE_SERVICE_ACCOUNT_EMAIL: previewCreds.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      PREVIEW_GOOGLE_PRIVATE_KEY: previewCreds.GOOGLE_PRIVATE_KEY,
    };
    const strictOk = await quotePost({ request: makePreviewReq(), env: strictIsolatedEnv });
    assert.equal(strictOk.status, 200);
    assert.equal(signedIssuer, "preview-only@preview-proj.iam.gserviceaccount.com");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("Duplicate submissions are deduplicated without creating duplicate rows and released on error", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv();
  let appendCalls = 0;
  let failAppend = false;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).includes("oauth2.googleapis.com/token")) {
      return new Response(JSON.stringify({ access_token: "mock-token" }), { status: 200 });
    }
    appendCalls += 1;
    if (failAppend) {
      return new Response("upstream error", { status: 500 });
    }
    return new Response(JSON.stringify({ updates: { updatedRange: "Quotes!A2:K2" } }), { status: 200 });
  };

  try {
    const makeReq = (submissionId) =>
      new Request("https://tactfreight.com/api/submit-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://tactfreight.com",
          "CF-Connecting-IP": "198.51.100.77",
        },
        body: JSON.stringify({
          full_name: "Dedup Tester",
          email: "dedup@example.com",
          service_type: "air_freight",
          submission_id: submissionId,
        }),
      });

    // 1. Upstream failure releases dedup lock so a legitimate retry succeeds
    failAppend = true;
    const failedRes = await quotePost({ request: makeReq("sub-uuid-1"), env });
    assert.equal(failedRes.status, 500);
    assert.equal(appendCalls, 1);

    // 2. Retry succeeds and appends 1 row
    failAppend = false;
    const okRes = await quotePost({ request: makeReq("sub-uuid-1"), env });
    assert.equal(okRes.status, 200);
    assert.equal(appendCalls, 2);

    // 3. Duplicate click with same submission_id or identical payload returns 200 deduplicated with 0 extra Sheets writes
    const dupRes = await quotePost({ request: makeReq("sub-uuid-1"), env });
    assert.equal(dupRes.status, 200);
    const dupJson = await dupRes.json();
    assert.equal(dupJson.deduplicated, true);
    assert.equal(appendCalls, 2, "Duplicate submission must NOT append a second row");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("Turnstile returns 403 for invalid challenge and 503 gracefully on upstream outage", async () => {
  resetRateLimitStoreForTests();
  const env = await createEphemeralTestEnv({ TURNSTILE_SECRET_KEY: "test-secret" });
  const origFetch = globalThis.fetch;

  try {
    const makeReq = (token) =>
      new Request("https://tactfreight.com/api/submit-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://tactfreight.com",
          "CF-Connecting-IP": "198.51.100.88",
        },
        body: JSON.stringify({
          full_name: "Turnstile Tester",
          email: "ts@example.com",
          message: "Testing graceful Turnstile error paths.",
          turnstile_token: token,
        }),
      });

    globalThis.fetch = async () => new Response(JSON.stringify({ success: false }), { status: 200 });
    const invalidRes = await contactPost({ request: makeReq("bad-token"), env });
    assert.equal(invalidRes.status, 403);

    globalThis.fetch = async () => new Response("service unavailable", { status: 503 });
    const outageRes = await contactPost({ request: makeReq("valid-looking-token"), env });
    assert.equal(outageRes.status, 503);

    globalThis.fetch = async () => {
      throw new Error("network down");
    };
    const netRes = await contactPost({ request: makeReq("valid-looking-token"), env });
    assert.equal(netRes.status, 503);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("Edge _middleware.js returns actual HTTP 404 for unknown/unapproved routes and 200 for valid SPA routes", async () => {
  const routesConfig = JSON.parse(fs.readFileSync(path.resolve("public/_routes.json"), "utf8"));
  assert.ok(routesConfig.exclude.includes("/assets/*"), "_routes.json must exclude /assets/*");
  assert.ok(routesConfig.exclude.includes("/about-us"), "_routes.json must exclude legacy redirects");

  const fakeHtmlNext = async () =>
    new Response("<!doctype html><html><body>SPA</body></html>", {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Frame-Options": "DENY",
      },
    });

  // All 16 known SPA routes return HTTP 200
  for (const route of KNOWN_SPA_ROUTES) {
    const res = await edgeMiddleware({
      request: new Request(`https://tactfreight.com${route}`),
      next: fakeHtmlNext,
    });
    assert.equal(res.status, 200, `Known route ${route} must return 200`);
  }

  // Unknown routes and unapproved legal draft paths return ACTUAL HTTP 404 + noindex + security headers
  for (const unknownPath of ["/non-existent-page", "/privacy", "/terms", "/missing-image.png", "/404", "/404.html"]) {
    const res = await edgeMiddleware({
      request: new Request(`https://tactfreight.com${unknownPath}`),
      next: fakeHtmlNext,
    });
    assert.equal(res.status, 404, `Unknown/unapproved route ${unknownPath} must return actual HTTP 404`);
    assert.equal(res.headers.get("X-Robots-Tag"), "noindex, nofollow");
    assert.equal(res.headers.get("X-Frame-Options"), "DENY");
  }

  // Trailing slash canonicalization preserves query string with 301
  const trailingRes = await edgeMiddleware({
    request: new Request("https://tactfreight.com/quote/?service=sea_freight&origin=Shanghai"),
    next: fakeHtmlNext,
  });
  assert.equal(trailingRes.status, 301);
  assert.equal(
    trailingRes.headers.get("Location"),
    "https://tactfreight.com/quote?service=sea_freight&origin=Shanghai"
  );

  // Preview *.pages.dev host automatically receives X-Robots-Tag: noindex, nofollow
  const previewRes = await edgeMiddleware({
    request: new Request("https://abc123.tact-marketing.pages.dev/services/sea-freight"),
    next: fakeHtmlNext,
  });
  assert.equal(previewRes.status, 200);
  assert.equal(previewRes.headers.get("X-Robots-Tag"), "noindex, nofollow");

  // Production custom domain does NOT receive X-Robots-Tag: noindex on public routes
  const prodRes = await edgeMiddleware({
    request: new Request("https://tactfreight.com/services/sea-freight"),
    next: fakeHtmlNext,
  });
  assert.equal(prodRes.status, 200);
  assert.equal(prodRes.headers.get("X-Robots-Tag"), null);
});
