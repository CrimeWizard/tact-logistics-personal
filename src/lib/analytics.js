const CONSENT_STORAGE_KEY = "tact_analytics_consent_v1";

const GA4_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID || "").trim();
const CF_TOKEN = (import.meta.env.VITE_CF_WEB_ANALYTICS_TOKEN || "").trim();

const PII_BLOCKED_KEYS = new Set([
  "email",
  "phone",
  "full_name",
  "name",
  "message",
  "cover_letter",
  "cargo_description",
  "linkedin",
]);

let ga4Loaded = false;
let cfLoaded = false;

export function isGa4Configured() {
  return Boolean(GA4_ID && /^G-[A-Z0-9]+$/i.test(GA4_ID));
}

export function isCloudflareAnalyticsConfigured() {
  return Boolean(CF_TOKEN && /^[a-f0-9]{16,64}$/i.test(CF_TOKEN));
}

export function getAnalyticsConsent() {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "granted" || stored === "denied") return stored;
    return null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(value) {
  if (typeof window === "undefined") return;
  if (value !== "granted" && value !== "denied") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage restriction errors (e.g., private browsing)
  }
  if (value === "granted") {
    loadGa4IfConfigured();
  }
}

export function initConfiguredAnalytics() {
  if (typeof window === "undefined") return;

  // Cloudflare Web Analytics is cookieless; still only loads when explicitly configured via env var
  if (isCloudflareAnalyticsConfigured() && !cfLoaded) {
    cfLoaded = true;
    const script = document.createElement("script");
    script.defer = true;
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
    document.head.appendChild(script);
  }

  // GA4 strictly requires explicit configuration AND explicit user consent
  if (isGa4Configured() && getAnalyticsConsent() === "granted") {
    loadGa4IfConfigured();
  }
}

function loadGa4IfConfigured() {
  if (!isGa4Configured() || ga4Loaded || typeof window === "undefined") return;
  ga4Loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA4_ID, {
    anonymize_ip: true,
    send_page_view: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(script);
}

function sanitizeParams(params = {}) {
  const clean = {};
  for (const [key, value] of Object.entries(params)) {
    if (PII_BLOCKED_KEYS.has(key.toLowerCase())) continue;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      clean[key] = typeof value === "string" ? value.slice(0, 100) : value;
    }
  }
  return clean;
}

export function trackPageView(pathname) {
  if (!isGa4Configured() || getAnalyticsConsent() !== "granted") return;
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_title: document.title,
    });
  }
}

export function trackEvent(eventName, params = {}) {
  if (!isGa4Configured() || getAnalyticsConsent() !== "granted") return;
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, sanitizeParams(params));
  }
}
