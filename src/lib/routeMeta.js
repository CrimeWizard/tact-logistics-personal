import { CONTACT_INFO, OG_IMAGE_URL, SITE_ORIGIN } from "../data/siteConfig.js";

/**
 * Centralized Route, SEO Metadata, Hero Preload, Sitemap & Structured Data Registry.
 * Single source of truth consumed by:
 *   1. Build-time SSG prerenderer (scripts/prerender.mjs)
 *   2. Client-side navigation lifecycle (Layout.jsx -> applyRouteMeta)
 *   3. Automated dist/sitemap.xml generation
 *   4. Static prerendering & SEO verification tests
 *
 * Structured with locale/alternates fields so Phase 4 Arabic (/ar/) plugs in cleanly.
 */

export const ROUTE_REGISTRY = [
  {
    path: "/",
    locale: "en",
    title: "Tact Freight — International Freight Forwarding & Customs Clearance in Egypt",
    description:
      "Cairo-based international freight forwarding, licensed Egyptian customs clearance (NAFEZA/ACI), sea, air, RoRo, inland, and project logistics backed by live digital shipment visibility.",
    heroPreload: {
      desktop: "/service-images/optimized/sea-freight-hero.webp",
      mobile: "/service-images/optimized/sea-freight-hero-mobile.webp",
    },
    pageSchemaType: "WebSite",
    changefreq: "weekly",
    priority: "1.0",
    breadcrumbs: [{ name: "Home", path: "/" }],
  },
  {
    path: "/about",
    locale: "en",
    title: "About Tact Freight — Cairo Freight Forwarder & Egyptian Customs Partner",
    description:
      "Learn about Tact Freight, our Nasr City Cairo headquarters, Egyptian port operations, global logistics network, and commitment to transparent freight forwarding and customs clearance.",
    heroPreload: {
      desktop: "/service-images/optimized/sea-freight-hero.webp",
      mobile: "/service-images/optimized/sea-freight-hero-mobile.webp",
    },
    pageSchemaType: "AboutPage",
    changefreq: "monthly",
    priority: "0.8",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ],
  },
  {
    path: "/services",
    locale: "en",
    title: "Freight Forwarding & Customs Clearance Services in Egypt | Tact Freight",
    description:
      "Explore Tact Freight's end-to-end logistics portfolio in Egypt: sea freight (FCL/LCL), air freight, NAFEZA/ACI customs clearance, inland transport, warehousing, project cargo, RoRo, and trade consultancy.",
    heroPreload: {
      desktop: "/service-images/optimized/sea-freight-hero.webp",
      mobile: "/service-images/optimized/sea-freight-hero-mobile.webp",
    },
    pageSchemaType: "CollectionPage",
    changefreq: "weekly",
    priority: "0.9",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
  },
  {
    path: "/services/sea-freight",
    locale: "en",
    title: "Sea Freight Egypt — FCL, LCL & Specialized Ocean Cargo | Tact Freight",
    description:
      "Full Container Load (FCL), Less than Container Load (LCL), reefer, and oversized sea freight forwarding through Alexandria, Dekheila, Port Said, Damietta, and Ain Sokhna.",
    heroPreload: {
      desktop: "/service-images/optimized/sea-freight-hero.webp",
      mobile: "/service-images/optimized/sea-freight-hero-mobile.webp",
    },
    serviceSchema: {
      name: "Sea Freight Forwarding in Egypt",
      serviceType: "Ocean Freight Forwarding (FCL, LCL, Reefer & OOG)",
    },
    changefreq: "monthly",
    priority: "0.9",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Sea Freight", path: "/services/sea-freight" },
    ],
  },
  {
    path: "/services/air-freight",
    locale: "en",
    title: "Air Freight Egypt — Priority & Consolidated Air Cargo (CAI) | Tact Freight",
    description:
      "Express, consolidated, and time-critical air freight forwarding connecting Cairo International Airport (CAI) with major international hubs and Egypt Air ACI readiness.",
    heroPreload: {
      desktop: "/service-images/optimized/air-freight-hero.webp",
      mobile: "/service-images/optimized/air-freight-hero-mobile.webp",
    },
    serviceSchema: {
      name: "Air Freight Forwarding in Egypt",
      serviceType: "International Air Cargo Forwarding & Cairo Airport Clearance",
    },
    changefreq: "monthly",
    priority: "0.9",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Air Freight", path: "/services/air-freight" },
    ],
  },
  {
    path: "/services/customs-clearance",
    locale: "en",
    title: "Customs Clearance in Egypt — NAFEZA, ACI & Port Brokerage | Tact Freight",
    description:
      "Licensed Egyptian customs brokerage covering NAFEZA, Sea & Air ACI/ACID, CargoX, GOEIC, and tariff classification across Alexandria, Port Said, Damietta, Sokhna, and Cairo Airport.",
    heroPreload: {
      desktop: "/service-images/optimized/customs-clearance-hero.webp",
      mobile: "/service-images/optimized/customs-clearance-hero-mobile.webp",
    },
    serviceSchema: {
      name: "Customs Clearance in Egypt",
      serviceType: "Egyptian Customs Brokerage (NAFEZA, ACI/ACID, CargoX & GOEIC)",
    },
    changefreq: "monthly",
    priority: "0.95",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Customs Clearance", path: "/services/customs-clearance" },
    ],
  },
  {
    path: "/services/inland-transport",
    locale: "en",
    title: "Inland Transport & Container Trucking in Egypt | Tact Freight",
    description:
      "Port-to-factory container haulage, FTL, LTL, and heavy trailer transport connecting Egyptian sea ports and Cairo Airport with major industrial zones nationwide.",
    heroPreload: {
      desktop: "/service-images/optimized/inland-transport-hero.webp",
      mobile: "/service-images/optimized/inland-transport-hero-mobile.webp",
    },
    serviceSchema: {
      name: "Inland Road Transport in Egypt",
      serviceType: "Container Drayage, FTL & LTL Trucking Across Egypt",
    },
    changefreq: "monthly",
    priority: "0.85",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Inland Transport", path: "/services/inland-transport" },
    ],
  },
  {
    path: "/services/warehousing",
    locale: "en",
    title: "Warehousing, Consolidation & Distribution in Egypt | Tact Freight",
    description:
      "Bonded and non-bonded storage options, cargo consolidation, palletizing, labeling, and distribution coordination aligned with Egyptian port clearance.",
    heroPreload: {
      desktop: "/service-images/optimized/warehousing.webp",
      mobile: "/service-images/optimized/warehousing.webp",
    },
    serviceSchema: {
      name: "Warehousing & Distribution in Egypt",
      serviceType: "Commercial Storage, Consolidation & Distribution Support",
    },
    changefreq: "monthly",
    priority: "0.8",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Warehousing", path: "/services/warehousing" },
    ],
  },
  {
    path: "/services/project-logistics",
    locale: "en",
    title: "Project Logistics & Heavy-Lift Cargo in Egypt | Tact Freight",
    description:
      "Out-of-gauge (OOG), breakbulk, route surveys, port crane discharge supervision, and multi-modal project cargo logistics for industrial and energy builds in Egypt.",
    heroPreload: {
      desktop: "/service-images/optimized/project-logistics.webp",
      mobile: "/service-images/optimized/project-logistics.webp",
    },
    serviceSchema: {
      name: "Project Logistics & Heavy-Lift Cargo",
      serviceType: "Heavy-Lift, Out-of-Gauge & Breakbulk Project Cargo",
    },
    changefreq: "monthly",
    priority: "0.8",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Project Logistics", path: "/services/project-logistics" },
    ],
  },
  {
    path: "/services/roro",
    locale: "en",
    title: "RoRo Shipping in Egypt — Vehicles & Heavy Machinery | Tact Freight",
    description:
      "Roll-on/Roll-off maritime shipping and Egyptian port clearance for passenger vehicles, commercial fleets, and wheeled or tracked machinery.",
    heroPreload: {
      desktop: "/service-images/optimized/roro-card.webp",
      mobile: "/service-images/optimized/roro-card.webp",
    },
    serviceSchema: {
      name: "RoRo Shipping Services in Egypt",
      serviceType: "Roll-on/Roll-off Vehicle & Machinery Maritime Transport",
    },
    changefreq: "monthly",
    priority: "0.85",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "RoRo Services", path: "/services/roro" },
    ],
  },
  {
    path: "/services/consultancy",
    locale: "en",
    title: "Trade Compliance & Supply Chain Consultancy in Egypt | Tact Freight",
    description:
      "Egyptian import/export compliance advisory, NAFEZA & ACI readiness, HS code review, Incoterms® 2020 selection, and supply chain route optimization.",
    heroPreload: {
      desktop: "/service-images/optimized/consultancy.webp",
      mobile: "/service-images/optimized/consultancy.webp",
    },
    serviceSchema: {
      name: "Trade & Supply Chain Consultancy",
      serviceType: "Customs Compliance & Freight Forwarding Advisory",
    },
    changefreq: "monthly",
    priority: "0.8",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Consultancy", path: "/services/consultancy" },
    ],
  },
  {
    path: "/why-us",
    locale: "en",
    title: "Why Tact Freight & Industries We Serve in Egypt | Tact Freight",
    description:
      "Discover Tact Freight's five operational pillars and sector-specific freight forwarding expertise across automotive, industrial, retail, healthcare, agriculture, and energy.",
    heroPreload: {
      desktop: "/service-images/optimized/why-us-hero.webp",
      mobile: "/service-images/optimized/why-us-hero.webp",
    },
    changefreq: "monthly",
    priority: "0.8",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Why Us & Industries", path: "/why-us" },
    ],
  },
  {
    path: "/company",
    locale: "en",
    title: "Shipping Line Partners, Global Networks & Clients | Tact Freight",
    description:
      "Explore Tact Freight's international shipping line relationships, IATA, FIATA, DP World, DF Alliance, AllForward, and Freightnet memberships, and corporate client trust.",
    heroPreload: {
      desktop: "/service-images/optimized/partners-clients-hero.webp",
      mobile: "/service-images/optimized/partners-clients-hero.webp",
    },
    changefreq: "monthly",
    priority: "0.8",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Partners & Clients", path: "/company" },
    ],
  },
  {
    path: "/contact",
    locale: "en",
    title: "Contact Tact Freight — Nasr City, Cairo HQ & Operations Desk",
    description:
      "Reach Tact Freight's Cairo office in Nasr City by phone, email, WhatsApp, or online inquiry form for commercial freight forwarding and customs clearance support.",
    heroPreload: {
      desktop: "/service-images/optimized/contact-hero.webp",
      mobile: "/service-images/optimized/contact-hero.webp",
    },
    pageSchemaType: "ContactPage",
    changefreq: "monthly",
    priority: "0.85",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact" },
    ],
  },
  {
    path: "/quote",
    locale: "en",
    title: "Request a Freight Quote — Sea, Air & Customs Egypt | Tact Freight",
    description:
      "Request a tailored B2B quotation for sea freight, air freight, Egyptian customs clearance, inland transport, warehousing, RoRo, project logistics, or trade consultancy.",
    heroPreload: {
      desktop: "/service-images/optimized/sea-freight-strip.webp",
      mobile: "/service-images/optimized/sea-freight-strip-mobile.webp",
    },
    changefreq: "monthly",
    priority: "0.95",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Request a Quote", path: "/quote" },
    ],
  },
  {
    path: "/careers",
    locale: "en",
    title: "Careers at Tact Freight — Cairo Logistics & Customs Roles",
    description:
      "Explore freight forwarding, customs clearance, operations, and commercial career opportunities with Tact Freight in Nasr City, Cairo.",
    heroPreload: {
      desktop: "/service-images/optimized/careers-hero.webp",
      mobile: "/service-images/optimized/careers-hero.webp",
    },
    changefreq: "monthly",
    priority: "0.7",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Careers", path: "/careers" },
    ],
  },
];

export const PUBLIC_ROUTES = ROUTE_REGISTRY.map((entry) => entry.path);

export const ROUTE_META = Object.fromEntries(
  ROUTE_REGISTRY.map((entry) => [entry.path, entry])
);

export const NOT_FOUND_META = {
  path: "/404",
  locale: "en",
  title: "Page Not Found | Tact Freight",
  description: "The requested page could not be found on Tact Freight.",
  robots: "noindex, nofollow",
  isNotFound: true,
};

export function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function getRouteMeta(pathname) {
  const normalized = normalizePathname(pathname);
  return ROUTE_META[normalized] || NOT_FOUND_META;
}

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Generates truthful, verified Schema.org JSON-LD graph for a given route.
 * Never fabricates reviews, aggregate ratings, founding dates, or expired JobPostings.
 */
export function buildStructuredData(pathname) {
  const meta = getRouteMeta(pathname);
  if (meta.isNotFound) return null;

  const canonicalUrl = `${SITE_ORIGIN}${meta.path === "/" ? "/" : meta.path}`;
  const orgId = `${SITE_ORIGIN}/#organization`;
  const websiteId = `${SITE_ORIGIN}/#website`;

  const graph = [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": orgId,
      name: CONTACT_INFO.companyName,
      url: `${SITE_ORIGIN}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/favicon.png`,
      },
      image: OG_IMAGE_URL,
      email: CONTACT_INFO.email,
      telephone: CONTACT_INFO.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: CONTACT_INFO.streetAddress,
        addressLocality: CONTACT_INFO.city,
        postalCode: CONTACT_INFO.postalCode,
        addressCountry: CONTACT_INFO.countryCode,
      },
      areaServed: [
        { "@type": "Country", name: "Egypt" },
        { "@type": "Place", name: "Worldwide" },
      ],
      sameAs: [
        "https://www.linkedin.com/company/tactfreight/",
        "https://www.facebook.com/share/1bieXqfQ9J/?mibextid=wwXIfr",
      ],
    },
  ];

  if (meta.path === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": websiteId,
      url: `${SITE_ORIGIN}/`,
      name: CONTACT_INFO.companyName,
      publisher: { "@id": orgId },
      inLanguage: "en",
    });
  } else if (meta.pageSchemaType) {
    graph.push({
      "@type": meta.pageSchemaType,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": orgId },
      inLanguage: "en",
    });
  }

  if (meta.breadcrumbs && meta.breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE_ORIGIN}${crumb.path === "/" ? "/" : crumb.path}`,
      })),
    });
  }

  if (meta.serviceSchema) {
    graph.push({
      "@type": "Service",
      name: meta.serviceSchema.name,
      serviceType: meta.serviceSchema.serviceType,
      description: meta.description,
      url: canonicalUrl,
      provider: { "@id": orgId },
      areaServed: [
        { "@type": "Country", name: "Egypt" },
        { "@type": "Place", name: "International Trade Corridors" },
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/**
 * Generates static HTML <head> SEO, preload, Open Graph, Twitter, and JSON-LD tags
 * for build-time prerendering in scripts/prerender.mjs.
 */
export function buildStaticHeadTags(pathname) {
  const meta = getRouteMeta(pathname);
  const canonicalUrl = meta.isNotFound
    ? null
    : `${SITE_ORIGIN}${meta.path === "/" ? "/" : meta.path}`;
  const robots = meta.robots || "index,follow,max-image-preview:large";

  const lines = [
    `<title>${escapeHtmlText(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(robots)}" />`,
  ];

  if (canonicalUrl) {
    lines.push(`<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`);
  }

  lines.push(
    `<meta property="og:site_name" content="Tact Freight" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl || `${SITE_ORIGIN}/`)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Tact Freight — International Freight Forwarding and Egyptian Customs Clearance" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`
  );

  // Route-scoped hero LCP preload (desktop + responsive mobile srcset when distinct)
  if (meta.heroPreload?.desktop) {
    if (meta.heroPreload.mobile && meta.heroPreload.mobile !== meta.heroPreload.desktop) {
      lines.push(
        `<link rel="preload" as="image" href="${escapeHtmlAttr(meta.heroPreload.desktop)}" imagesrcset="${escapeHtmlAttr(meta.heroPreload.mobile)} 960w, ${escapeHtmlAttr(meta.heroPreload.desktop)} 1600w" imagesizes="100vw" fetchpriority="high" />`
      );
    } else {
      lines.push(
        `<link rel="preload" as="image" href="${escapeHtmlAttr(meta.heroPreload.desktop)}" fetchpriority="high" />`
      );
    }
  }

  const ldJson = buildStructuredData(pathname);
  if (ldJson) {
    const safeJson = JSON.stringify(ldJson).replace(/</g, "\\u003c");
    lines.push(`<script type="application/ld+json">${safeJson}</script>`);
  }

  return lines.join("\n    ");
}

/**
 * Keeps document head metadata synchronized during client-side SPA navigations.
 */
export function applyRouteMeta(pathname) {
  if (typeof document === "undefined") return;

  const meta = getRouteMeta(pathname);
  document.title = meta.title;

  const setMeta = (selector, attrName, attrValue, content) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  const canonicalUrl = meta.isNotFound
    ? null
    : `${SITE_ORIGIN}${meta.path === "/" ? "/" : meta.path}`;

  setMeta('meta[name="description"]', "name", "description", meta.description);
  setMeta('meta[name="robots"]', "name", "robots", meta.robots || "index,follow,max-image-preview:large");
  setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
  setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
  setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl || `${SITE_ORIGIN}/`);
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
  setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);

  const existingCanonical = document.querySelector('link[rel="canonical"]');
  if (canonicalUrl) {
    if (existingCanonical) {
      existingCanonical.setAttribute("href", canonicalUrl);
    } else {
      const link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      link.setAttribute("href", canonicalUrl);
      document.head.appendChild(link);
    }
  } else if (existingCanonical) {
    existingCanonical.remove();
  }
}
