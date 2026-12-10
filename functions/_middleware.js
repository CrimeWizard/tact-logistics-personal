/**
 * Cloudflare Pages edge middleware enforcing true HTTP 404 responses for unknown
 * and unapproved routes (eliminating SPA soft-404s) while preserving branded
 * client-side PageNotFound rendering and all public/_headers security policies.
 */
export const KNOWN_SPA_ROUTES = new Set([
  "/",
  "/about",
  "/services",
  "/services/sea-freight",
  "/services/air-freight",
  "/services/inland-transport",
  "/services/customs-clearance",
  "/services/warehousing",
  "/services/project-logistics",
  "/services/roro",
  "/services/consultancy",
  "/why-us",
  "/company",
  "/contact",
  "/quote",
  "/careers",
]);

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const pathname = url.pathname;

  // Never interfere with API Functions
  if (pathname.startsWith("/api/")) {
    return context.next();
  }

  // Pass through requests for static files (e.g. root logos with spaces)
  if (/\.[a-z0-9]{1,8}$/i.test(pathname)) {
    const res = await context.next();
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    // If an unknown static file fell through to SPA HTML, return an actual HTTP 404
    if (res.status === 200 && contentType.includes("text/html") && !pathname.toLowerCase().endsWith(".html")) {
      const headers = new Headers(res.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      headers.set("Cache-Control", "no-store");
      return new Response(res.body, { status: 404, headers });
    }
    return res;
  }

  const normalized = normalizePathname(pathname);
  if (KNOWN_SPA_ROUTES.has(normalized)) {
    return context.next();
  }

  // Unknown or unapproved routes (including /privacy & /terms until counsel approval):
  // Return an ACTUAL HTTP 404 status with the SPA shell so humans see the branded 404 UI
  // while search engines and HTTP clients receive a true 404 (not a soft 404).
  const res = await context.next();
  const headers = new Headers(res.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  headers.set("Cache-Control", "no-store");
  return new Response(res.body, { status: 404, headers });
}
