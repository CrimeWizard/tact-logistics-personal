/**
 * Structured corporate strengths and sector capability profiles.
 * Modular architecture designed for Phase 4 individual industry & trade-lane landing pages.
 */

export const ADVANTAGE_PILLARS = [
  {
    title: "Single-Point Supply Chain Desk",
    desc: "Ocean, air, Egyptian customs, and inland delivery coordinated by one accountable team.",
    image: "/service-images/optimized/supply-chain.webp",
  },
  {
    title: "Established Egyptian Port Expertise",
    desc: "Decades of daily operations across Alexandria, Port Said, Damietta, Sokhna, and Cairo Airport.",
    image: "/service-images/optimized/professional-credibility.webp",
  },
  {
    title: "Port-to-Door Execution",
    desc: "Seamless handoffs from overseas pickup and NAFEZA clearance to warehouse receipt.",
    image: "/service-images/optimized/integrated-solutions.webp",
  },
  {
    title: "Live Tact Tracking Portal",
    desc: "Online 6-stage clearance milestones, shared documents, email alerts, and EN/AR statements.",
    image: "/service-images/optimized/technology-efficiency.webp",
  },
  {
    title: "Global Carrier & Agent Networks",
    desc: "Backed by IATA, FIATA, DP World, DF Alliance, AllForward, and Freightnet.",
    image: "/service-images/optimized/global-partnerships.webp",
  },
];

export const INDUSTRY_SECTORS = [
  {
    slug: "automotive",
    title: "Automotive & Heavy Machinery",
    summary: "RoRo vessels, spare-parts containers, and Egyptian automotive customs clearance.",
    relatedServices: [
      { label: "RoRo Services", path: "/services/roro" },
      { label: "Customs Clearance", path: "/services/customs-clearance" },
      { label: "Sea Freight", path: "/services/sea-freight" },
    ],
    points: [
      "RoRo & containerized shipping for vehicles and commercial fleets",
      "Heavy machinery transport for construction and agriculture",
      "Egyptian automotive customs documentation and release",
      "Urgent air freight for aftermarket and production spare parts",
    ],
  },
  {
    slug: "industrial-construction",
    title: "Industrial & Infrastructure",
    summary: "Raw materials, production machinery, and heavy-lift project cargo.",
    relatedServices: [
      { label: "Project Logistics", path: "/services/project-logistics" },
      { label: "Sea Freight", path: "/services/sea-freight" },
      { label: "Inland Transport", path: "/services/inland-transport" },
    ],
    points: [
      "FCL and breakbulk moves for plant machinery and raw materials",
      "Heavy-lift and out-of-gauge route surveys and permits",
      "Direct port haulage to Egypt's major industrial zones",
      "Multi-lot customs clearance aligned with build schedules",
    ],
  },
  {
    slug: "retail-consumer",
    title: "Retail & Consumer Goods",
    summary: "Predictable sea and air replenishment with GOEIC compliance and storage.",
    relatedServices: [
      { label: "Sea Freight", path: "/services/sea-freight" },
      { label: "Warehousing", path: "/services/warehousing" },
      { label: "Customs Clearance", path: "/services/customs-clearance" },
    ],
    points: [
      "FCL and LCL imports from Asia and Europe",
      "Pre-arrival NAFEZA, CargoX, and GOEIC document checks",
      "Consolidation, labeling, and local distribution support",
      "Peak-season carrier space planning across key lanes",
    ],
  },
  {
    slug: "healthcare-medical",
    title: "Healthcare & Medical Equipment",
    summary: "Priority air cargo and disciplined handling for sensitive medical shipments.",
    relatedServices: [
      { label: "Air Freight", path: "/services/air-freight" },
      { label: "Customs Clearance", path: "/services/customs-clearance" },
    ],
    points: [
      "Priority air uplift for urgent medical and diagnostic equipment",
      "Temperature-sensitive carrier and terminal coordination",
      "Pre-arrival regulatory and invoice verification",
      "Expedited Cairo International Airport customs clearance",
    ],
  },
  {
    slug: "agriculture-food",
    title: "Agriculture & Food Products",
    summary: "Reefer ocean freight and export coordination for perishable cargo.",
    relatedServices: [
      { label: "Sea Freight", path: "/services/sea-freight" },
      { label: "Air Freight", path: "/services/air-freight" },
    ],
    points: [
      "Reefer containers for perishable imports and exports",
      "Export forwarding to Europe, GCC, and global markets",
      "Phytosanitary and export documentation coordination",
      "On-time port gate-in matched to vessel cut-offs",
    ],
  },
  {
    slug: "energy-projects",
    title: "Energy & Turnkey Projects",
    summary: "Multi-modal heavy-lift logistics for power, oil & gas, and renewables.",
    relatedServices: [
      { label: "Project Logistics", path: "/services/project-logistics" },
      { label: "Consultancy", path: "/services/consultancy" },
    ],
    points: [
      "Turbines, transformers, generators, and plant modules",
      "Route feasibility, port crane discharge, and heavy haulage",
      "Split-lot customs clearance and pre-shipment compliance",
      "Scheduled job-site delivery aligned with EPC milestones",
    ],
  },
];

export const GLOBAL_TRADE_CORRIDORS = [
  {
    name: "Asia",
    desc: "Direct FCL, LCL & air lanes",
    img: "/service-images/optimized/asia-lanes.webp",
    detail: "Shanghai · Ningbo · Shenzhen · Singapore",
  },
  {
    name: "Europe",
    desc: "North Europe & Med hubs",
    img: "/service-images/optimized/europe-lanes.webp",
    detail: "Rotterdam · Hamburg · Antwerp · Genoa",
  },
  {
    name: "Middle East & GCC",
    desc: "Regional sea, air & road",
    img: "/service-images/optimized/middle-east-lanes.webp",
    detail: "Jebel Ali · Jeddah · Dammam · Aqaba",
  },
  {
    name: "Africa",
    desc: "North, East & West Africa",
    img: "/service-images/optimized/africa-lanes.webp",
    position: "center 35%",
    detail: "Alexandria · Port Said · Mombasa · Lagos",
  },
  {
    name: "Americas",
    desc: "North & South America hubs",
    img: "/service-images/optimized/americas-lanes.webp",
    detail: "New York · Houston · Savannah · Santos",
  },
];
