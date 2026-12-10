const SITE_ORIGIN = "https://tactfreight.com";

export const ROUTE_META = {
  "/": {
    title: "Tact Freight — Freight Forwarding & Customs Clearance in Egypt",
    description:
      "Tact Freight is a Cairo-based freight forwarding, customs clearance, and logistics company connecting Egypt to global markets across sea, air, and land.",
  },
  "/about": {
    title: "About Tact Freight — Cairo Freight Forwarder & Logistics Partner",
    description:
      "Learn about Tact Freight, our Cairo headquarters, operational values, and international freight forwarding and customs clearance capabilities.",
  },
  "/services": {
    title: "Logistics & Freight Forwarding Services in Egypt | Tact Freight",
    description:
      "Explore Tact Freight's sea freight, air freight, customs clearance, inland transport, warehousing, project logistics, RoRo, and trade consultancy services.",
  },
  "/services/sea-freight": {
    title: "Sea Freight Egypt (FCL, LCL & Oversized Cargo) | Tact Freight",
    description:
      "FCL, LCL, and oversized ocean freight forwarding across major global lanes and Egyptian ports including Alexandria, Port Said, Damietta, and Suez.",
  },
  "/services/air-freight": {
    title: "Air Freight Egypt — Express & Consolidated Air Cargo | Tact Freight",
    description:
      "Priority, consolidated, and time-critical air freight forwarding connecting Egypt with global airports through established airline partnerships.",
  },
  "/services/inland-transport": {
    title: "Inland Transport & Trucking Across Egypt | Tact Freight",
    description:
      "FTL, LTL, and port-to-door inland road logistics across Egyptian ports, cities, and industrial zones.",
  },
  "/services/customs-clearance": {
    title: "Customs Clearance in Egypt — Ports & Airports | Tact Freight",
    description:
      "Documentation management, tariff classification, regulatory compliance, and customs clearance across Egyptian ports and airports.",
  },
  "/services/warehousing": {
    title: "Warehousing & Distribution Services in Egypt | Tact Freight",
    description:
      "Bonded and non-bonded storage, inventory management, packaging, labeling, consolidation, and distribution support in Egypt.",
  },
  "/services/project-logistics": {
    title: "Project Logistics & Heavy-Lift Cargo in Egypt | Tact Freight",
    description:
      "Heavy-lift, out-of-gauge, route surveys, and multi-modal project cargo coordination for industrial and infrastructure shipments.",
  },
  "/services/roro": {
    title: "RoRo Shipping Services in Egypt — Vehicles & Machinery | Tact Freight",
    description:
      "Roll-on/Roll-off maritime transport for passenger vehicles, commercial fleets, and heavy wheeled or tracked machinery.",
  },
  "/services/consultancy": {
    title: "Trade & Supply Chain Consultancy in Egypt | Tact Freight",
    description:
      "Trade compliance advisory, route evaluation, and supply chain consultancy supporting importers and exporters operating in Egypt.",
  },
  "/why-us": {
    title: "Why Tact Freight & Industries We Serve | Tact Freight",
    description:
      "Discover Tact Freight's operational pillars and sector experience across automotive, industrial, retail, healthcare, agriculture, and energy logistics.",
  },
  "/company": {
    title: "Shipping Partners, Global Networks & Clients | Tact Freight",
    description:
      "View Tact Freight's shipping line partners, international freight network affiliations, and corporate client relationships.",
  },
  "/contact": {
    title: "Contact Tact Freight — Cairo Office & Operations Team",
    description:
      "Contact Tact Freight in Nasr City, Cairo by phone, email, WhatsApp, or online inquiry form.",
  },
  "/quote": {
    title: "Request a Freight Quote | Tact Freight Egypt",
    description:
      "Request a tailored quotation for sea freight, air freight, customs clearance, inland transport, warehousing, RoRo, or project cargo.",
  },
  "/careers": {
    title: "Careers at Tact Freight — Cairo Logistics Roles",
    description:
      "Explore logistics, operations, customs clearance, and commercial career opportunities with Tact Freight in Cairo, Egypt.",
  },
  "/privacy": {
    title: "Privacy Notice (Controlled Draft — Pending Legal Review) | Tact Freight",
    description:
      "Working Privacy Notice draft prepared for legal counsel review; not published as an official policy.",
    robots: "noindex,nofollow",
  },
  "/terms": {
    title: "Terms of Use (Controlled Draft — Pending Legal Review) | Tact Freight",
    description:
      "Working Terms of Use draft prepared for legal counsel review; not published as an official policy.",
    robots: "noindex,nofollow",
  },
};

export function applyRouteMeta(pathname) {
  if (typeof document === "undefined") return;

  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const meta = ROUTE_META[normalized] || {
    title: "Page Not Found | Tact Freight",
    description: "The requested page could not be found on Tact Freight.",
    robots: "noindex,follow",
    isNotFound: true,
  };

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

  const canonicalUrl = meta.isNotFound ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized === "/" ? "/" : normalized}`;

  setMeta('meta[name="description"]', "name", "description", meta.description);
  setMeta('meta[name="robots"]', "name", "robots", meta.robots || "index,follow,max-image-preview:large");
  setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
  setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
  setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
  setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalUrl);
}
