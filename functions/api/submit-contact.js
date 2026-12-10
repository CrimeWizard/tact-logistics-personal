import {
  appendRowToSheet,
  corsHeaders,
  getAccessToken,
  getRowIndexFromAppendResponse,
  getSheetId,
  setRowBold,
} from "./_lib/googleSheets.js";
import {
  checkRateLimit,
  claimSubmissionDeduplication,
  isDisallowedCrossOrigin,
  isHoneypotTriggered,
  parseJsonBody,
  releaseSubmissionDeduplication,
  resolveGoogleSheetConfig,
  validateContactPayload,
  verifyTurnstileIfConfigured,
} from "./_lib/security.js";

const GENERIC_ERROR = "We could not send your message right now. Please try again or email operation@tactfreight.com.";

export async function onRequestPost(context) {
  const { request, env } = context;
  const headers = corsHeaders(request, env);

  if (isDisallowedCrossOrigin(request, env)) {
    return new Response(JSON.stringify({ error: "Origin not allowed." }), { status: 403, headers });
  }

  const rate = checkRateLimit(request);
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({ error: "Too many requests. Please wait a few minutes before trying again." }),
      {
        status: 429,
        headers: corsHeaders(request, env, { "Retry-After": String(rate.retryAfterSec) }),
      }
    );
  }

  const parsed = await parseJsonBody(request);
  if (!parsed.ok) {
    return new Response(JSON.stringify({ error: parsed.error }), { status: parsed.status, headers });
  }

  const body = parsed.data;
  if (isHoneypotTriggered(body)) {
    return new Response(JSON.stringify({ success: true }), { status: 200, headers });
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return new Response(
      JSON.stringify({ error: "Please check the required fields and try again.", errors: validation.errors }),
      { status: 422, headers }
    );
  }

  const turnstile = await verifyTurnstileIfConfigured(request, env, body.turnstile_token);
  if (!turnstile.ok) {
    return new Response(JSON.stringify({ error: turnstile.error }), {
      status: turnstile.status || 403,
      headers,
    });
  }

  const target = resolveGoogleSheetConfig(request, env);
  if (!target.ok) {
    return new Response(JSON.stringify({ error: target.error }), { status: target.status, headers });
  }

  const dedup = await claimSubmissionDeduplication("submit-contact", request, validation.value, body.submission_id);
  if (dedup.duplicate) {
    return new Response(JSON.stringify({ success: true, deduplicated: true }), { status: 200, headers });
  }

  const { runtimeEnv } = target;

  try {
    const token = await getAccessToken(runtimeEnv);
    const now = new Date().toLocaleString("en-EG", { timeZone: "Africa/Cairo" });
    const v = validation.value;

    const row = [
      now,
      v.full_name,
      v.email,
      v.phone,
      v.company,
      v.message,
      "New",
    ];

    const res = await appendRowToSheet(runtimeEnv, token, "Contacts", row);
    if (!res.ok) {
      releaseSubmissionDeduplication(dedup.keys);
      console.error("[submit-contact] Sheet append failed", { status: res.status });
      return new Response(JSON.stringify({ error: GENERIC_ERROR }), { status: 500, headers });
    }

    // Best-effort formatting cleanup so a formatting hiccup never fails a saved inquiry
    try {
      const appendResult = await res.json();
      const rowIndex = getRowIndexFromAppendResponse(appendResult);
      if (rowIndex !== null) {
        const sheetId = await getSheetId(runtimeEnv, token, "Contacts");
        if (sheetId !== null) {
          await setRowBold(runtimeEnv, token, sheetId, rowIndex, row.length, false);
        }
      }
    } catch {
      console.warn("[submit-contact] Non-critical row formatting skipped");
    }

    return new Response(JSON.stringify({ success: true }), { status: 200, headers });
  } catch (err) {
    releaseSubmissionDeduplication(dedup.keys);
    console.error("[submit-contact] Unexpected error", { code: err?.name || "Error" });
    return new Response(JSON.stringify({ error: GENERIC_ERROR }), { status: 500, headers });
  }
}

export async function onRequestOptions(context) {
  const { request, env } = context;
  if (isDisallowedCrossOrigin(request, env)) {
    return new Response(null, { status: 403, headers: corsHeaders(request, env) });
  }
  return new Response(null, { status: 204, headers: corsHeaders(request, env) });
}
