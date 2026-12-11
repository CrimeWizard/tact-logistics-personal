import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ROUTE_REGISTRY } from "../src/lib/routeMeta.js";
import { SITE_ORIGIN, TRACKING_ENTRY } from "../src/data/siteConfig.js";

const DIST_DIR = path.resolve(process.cwd(), "dist");

function routeToFile(routePath) {
  if (routePath === "/") return path.join(DIST_DIR, "index.html");
  return path.join(DIST_DIR, `${routePath.replace(/^\/+|\/+$/g, "")}.html`);
}

test("SSG build emits complete static HTML with unique SEO metadata, JSON-LD, and Tracking for all 16 public routes", () => {
  assert.equal(ROUTE_REGISTRY.length, 16, "Expected exactly 16 public indexable routes");

  const titles = new Set();
  const descriptions = new Set();
  const canonicals = new Set();

  for (const route of ROUTE_REGISTRY) {
    const filePath = routeToFile(route.path);
    assert.ok(fs.existsSync(filePath), `Missing prerendered HTML for ${route.path}: ${filePath}`);
    const html = fs.readFileSync(filePath, "utf8");

    // 1. Static content visible without JS (non-empty #root, H1 landmark, main landmark, footer)
    assert.ok(!html.includes("<!--app-html-->"), `${route.path} left unreplaced <!--app-html--> marker`);
    assert.ok(!html.includes("<!--head-tags-->"), `${route.path} left unreplaced <!--head-tags--> marker`);
    assert.ok(html.includes('<main id="main-content"'), `${route.path} missing <main id="main-content">`);
    assert.ok(html.includes("<h1"), `${route.path} missing <h1> heading in static HTML`);
    assert.ok(html.includes("<footer"), `${route.path} missing <footer> in static HTML`);

    // 2. Prerendered reveal blocks must NEVER start hidden via opacity:0 or pending state in static HTML
    assert.ok(
      !html.includes('data-reveal="pending"'),
      `${route.path} static HTML must never hide content behind data-reveal="pending"`
    );
    assert.ok(
      !html.includes("opacity:0"),
      `${route.path} static HTML must not inject inline opacity:0 traps`
    );

    // 3. Unique title, meta description, exact self-referencing canonical, and OG card
    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(titleMatch, `${route.path} missing <title>`);
    assert.ok(!titles.has(titleMatch[1]), `Duplicate <title> on ${route.path}: ${titleMatch[1]}`);
    titles.add(titleMatch[1]);

    const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
    assert.ok(descMatch, `${route.path} missing meta description`);
    assert.ok(!descriptions.has(descMatch[1]), `Duplicate meta description on ${route.path}`);
    descriptions.add(descMatch[1]);

    const expectedCanonical = `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`;
    const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(canonicalMatch, `${route.path} missing canonical link`);
    assert.equal(canonicalMatch[1], expectedCanonical, `Canonical mismatch on ${route.path}`);
    canonicals.add(canonicalMatch[1]);

    assert.ok(
      html.includes(`content="${SITE_ORIGIN}/og-tact-freight.jpg"`),
      `${route.path} missing 1200x630 Open Graph card`
    );

    // 4. Valid JSON-LD structured data
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, `${route.path} missing JSON-LD script`);
    const parsedLd = JSON.parse(ldMatch[1]);
    assert.equal(parsedLd["@context"], "https://schema.org");
    assert.ok(Array.isArray(parsedLd["@graph"]) && parsedLd["@graph"].length >= 2);
    if (route.path.startsWith("/services/")) {
      assert.ok(
        parsedLd["@graph"].some((node) => node["@type"] === "Service"),
        `${route.path} missing Service structured data`
      );
      assert.ok(
        parsedLd["@graph"].some((node) => node["@type"] === "BreadcrumbList"),
        `${route.path} missing BreadcrumbList structured data`
      );
    }

    // 5. Protected Tracking entry point preserved verbatim
    assert.ok(
      html.includes(`href="${TRACKING_ENTRY.href}"`),
      `${route.path} missing protected Tracking destination ${TRACKING_ENTRY.href}`
    );
    assert.ok(
      html.includes(TRACKING_ENTRY.label),
      `${route.path} missing protected Tracking label`
    );
    assert.ok(
      !html.includes(">Client Portal<") && !html.includes(">Digital Portal<"),
      `${route.path} must not rename Tracking to Client Portal or Digital Portal`
    );
  }
});

test("Static 404.html, generated sitemap.xml, and zero unpublished legal draft leaks", () => {
  // 1. Static branded 404.html
  const notFoundPath = path.join(DIST_DIR, "404.html");
  assert.ok(fs.existsSync(notFoundPath), "dist/404.html must exist");
  const notFoundHtml = fs.readFileSync(notFoundPath, "utf8");
  assert.ok(notFoundHtml.includes('name="robots" content="noindex, nofollow"'));
  assert.ok(!notFoundHtml.includes('rel="canonical"'), "404.html must not emit a canonical URL");
  assert.ok(notFoundHtml.includes("Page Not Found"), "404.html must contain branded 404 content without JS");
  assert.ok(notFoundHtml.includes(TRACKING_ENTRY.href), "404.html must retain protected Tracking entry point");

  // 2. Generated sitemap.xml matches ROUTE_REGISTRY 1:1
  const sitemapPath = path.join(DIST_DIR, "sitemap.xml");
  assert.ok(fs.existsSync(sitemapPath), "dist/sitemap.xml must exist");
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, ROUTE_REGISTRY.length, "sitemap.xml URL count must match ROUTE_REGISTRY");
  for (const route of ROUTE_REGISTRY) {
    const expected = `${SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`;
    assert.ok(locs.includes(expected), `sitemap.xml missing ${expected}`);
  }
  assert.ok(!sitemap.includes("/privacy") && !sitemap.includes("/terms"), "sitemap.xml must exclude drafts");
  assert.ok(!sitemap.includes("/404"), "sitemap.xml must exclude 404");

  // 3. No unpublished legal drafts generated in dist/ HTML or JS chunks
  for (const forbidden of ["privacy.html", "terms.html", "privacy/index.html", "terms/index.html"]) {
    assert.ok(!fs.existsSync(path.join(DIST_DIR, forbidden)), `Forbidden draft HTML generated: ${forbidden}`);
  }
  const assetsDir = path.join(DIST_DIR, "assets");
  const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".js"));
  for (const jsFile of jsFiles) {
    const content = fs.readFileSync(path.join(assetsDir, jsFile), "utf8");
    assert.ok(!content.includes("Privacy Notice (Draft)"), `Unpublished privacy draft leaked into ${jsFile}`);
    assert.ok(!content.includes("Terms of Use (Draft)"), `Unpublished terms draft leaked into ${jsFile}`);
    assert.ok(!content.includes("framer-motion"), `Removed framer-motion leaked into ${jsFile}`);
  }

  // 4. Temporary SSR directory must be cleaned up
  assert.ok(!fs.existsSync(path.resolve(process.cwd(), "dist-ssr")), "dist-ssr must be cleaned up after prerender");
});
