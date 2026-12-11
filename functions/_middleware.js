/**
 * Cloudflare Pages edge middleware enforcing:
 *  - Clean canonical trailing-slash 301 normalization for all 16 public SSG routes
 *  - Automatic X-Robots-Tag: noindex, nofollow on *.pages.dev preview hosts
 *  - True HTTP 404 responses with branded static 404.html body for unknown and
 *    unapproved routes (including /privacy, /terms, and /404.html)
 *  - Preservation of API Functions and public/_headers security policies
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

  const isPreviewHost = url.hostname.toLowerCase().endsWith(".pages.dev");

  // Direct access to /404 or /404.html must always return HTTP 404 + noindex + branded body
  if (pathname === "/404" || pathname === "/404.html") {
    let res = await context.next();
    if (res.status >= 300 && res.status < 400 && context.env?.ASSETS) {
      res = await context.env.ASSETS.fetch(new Request(new URL("/__not-found__", url.origin)));
    }
    const headers = new Headers(res.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");
    headers.set("Cache-Control", "no-store");
    return new Response(res.body, { status: 404, headers });
  }

  // Pass through requests for static files (e.g. root logos with spaces, fonts, OG image)
  if (/\.[a-z0-9]{1,8}$/i.test(pathname)) {
    const res = await context.next();
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    // If an unknown static file returned 404 or fell through to HTML, enforce HTTP 404 + noindex
    if (
      res.status === 404 ||
      (res.status === 200 && contentType.includes("text/html") && !pathname.toLowerCase().endsWith(".html"))
    ) {
      const headers = new Headers(res.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      headers.set("Cache-Control", "no-store");
      return new Response(res.body, { status: 404, headers });
    }
    return res;
  }

  const normalized = normalizePathname(pathname);
  if (KNOWN_SPA_ROUTES.has(normalized)) {
    // Canonicalize trailing slashes (e.g. /about/ -> /about) while preserving query params
    if (pathname.length > 1 && pathname.endsWith("/")) {
      const target = new URL(`${normalized}${url.search}`, url.origin);
      return Response.redirect(target.toString(), 301);
    }

    const res = await context.next();
    if (isPreviewHost) {
      const headers = new Headers(res.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      return new Response(res.body, { status: res.status, headers });
    }
    return res;
  }

  // Unknown or unapproved routes (including /privacy & /terms until counsel approval):
  // Return an ACTUAL HTTP 404 status with the static prerendered 404.html body so humans
  // see the branded 404 UI (even without JavaScript) while search engines receive a true 404.
  const res = await context.next();
  const headers = new Headers(res.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  headers.set("Cache-Control", "no-store");
  return new Response(res.body, { status: 404, headers });
}
