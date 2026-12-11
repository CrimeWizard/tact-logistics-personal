import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROUTE_REGISTRY } from "../src/lib/routeMeta.js";
import { SITE_ORIGIN, TRACKING_ENTRY } from "../src/data/siteConfig.js";

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, "dist");
const SSR_DIR = path.resolve(ROOT_DIR, "dist-ssr");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

const HEAD_BLOCK_RE = /<!--head-tags-->[\s\S]*?<!--\/head-tags-->/;
const APP_MARKER = "<!--app-html-->";

function routeToOutputPath(routePath) {
  if (routePath === "/") return path.join(DIST_DIR, "index.html");
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  return path.join(DIST_DIR, `${clean}.html`);
}

function injectPage(template, headTags, appHtml) {
  if (!HEAD_BLOCK_RE.test(template)) {
    throw new Error("Template dist/index.html is missing <!--head-tags-->...<!--/head-tags--> markers.");
  }
  if (!template.includes(APP_MARKER)) {
    throw new Error("Template dist/index.html is missing <!--app-html--> marker.");
  }

  return template
    .replace(HEAD_BLOCK_RE, headTags)
    .replace(APP_MARKER, appHtml);
}

function generateSitemapXml(routes) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urlEntries = routes
    .map((route) => {
      const loc = `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`;
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq || "monthly"}</changefreq>`,
        `    <priority>${route.priority || "0.7"}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
}

async function run() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Client build template not found at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }

  const ssrEntryPath = path.join(SSR_DIR, "entry-server.js");
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`SSR bundle not found at ${ssrEntryPath}. Run "vite build --ssr" first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, "utf8");
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  const seenTitles = new Set();
  const seenDescriptions = new Set();
  const seenCanonicals = new Set();

  for (const route of ROUTE_REGISTRY) {
    const { html, headTags, meta, isNotFound } = render(route.path);
    if (isNotFound) {
      throw new Error(`Registered public route ${route.path} rendered as 404.`);
    }
    if (!html || !html.includes("<h1")) {
      throw new Error(`Prerendered HTML for ${route.path} is missing an <h1> landmark.`);
    }
    if (!html.includes(TRACKING_ENTRY.href) || !html.includes(`>${TRACKING_ENTRY.label}<`) && !html.includes(TRACKING_ENTRY.label)) {
      throw new Error(`Prerendered HTML for ${route.path} is missing the protected Tracking entry point.`);
    }
    if (seenTitles.has(meta.title)) {
      throw new Error(`Duplicate page <title> detected for ${route.path}: ${meta.title}`);
    }
    if (seenDescriptions.has(meta.description)) {
      throw new Error(`Duplicate meta description detected for ${route.path}`);
    }
    const expectedCanonical = `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`;
    if (seenCanonicals.has(expectedCanonical)) {
      throw new Error(`Duplicate canonical URL detected: ${expectedCanonical}`);
    }
    seenTitles.add(meta.title);
    seenDescriptions.add(meta.description);
    seenCanonicals.add(expectedCanonical);

    const finalHtml = injectPage(template, headTags, html);
    const outPath = routeToOutputPath(route.path);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, "utf8");
  }

  // Generate branded static 404.html served with true HTTP 404 status on Cloudflare Pages
  const notFound = render("/__not-found__");
  if (!notFound.isNotFound) {
    throw new Error("404 prerender path did not resolve to PageNotFound metadata.");
  }
  const notFoundHtml = injectPage(template, notFound.headTags, notFound.html);
  if (!notFoundHtml.includes('content="noindex, nofollow"') || notFoundHtml.includes('rel="canonical"')) {
    throw new Error("404.html failed noindex / no-canonical integrity check.");
  }
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf8");

  // Generate dist/sitemap.xml directly from centralized ROUTE_REGISTRY
  const sitemapXml = generateSitemapXml(ROUTE_REGISTRY);
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");

  // Guard: unpublished legal draft HTML must never be generated
  for (const forbidden of ["privacy.html", "terms.html", "privacy/index.html", "terms/index.html"]) {
    if (fs.existsSync(path.join(DIST_DIR, forbidden))) {
      throw new Error(`Forbidden draft output detected in dist/: ${forbidden}`);
    }
  }

  // Remove temporary SSR bundle directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(
    `[prerender] Successfully generated ${ROUTE_REGISTRY.length} static routes + 404.html + sitemap.xml.`
  );
}

run().catch((err) => {
  console.error("[prerender] Build-time prerendering failed:", err);
  process.exit(1);
});
