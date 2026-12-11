/**
 * Structured corporate strengths and sector capability profiles.
 * Modular architecture designed for Phase 4 individual industry & trade-lane landing pages.
 */

export const ADVANTAGE_PILLARS = [
  {
    title: "Supply Chain Simplification",
    desc: "We bring international ocean/air booking, Egyptian customs brokerage, and inland delivery under one accountable team—eliminating fragmented handoffs.",
    image: "/service-images/optimized/supply-chain.webp",
  },
  {
    title: "Established Egyptian Credibility",
    desc: "Decades of operational experience across Alexandria, Port Said, Damietta, Sokhna, and Cairo International Airport, built on long-term corporate trust.",
    image: "/service-images/optimized/professional-credibility.webp",
  },
  {
    title: "Integrated Port-to-Door Execution",
    desc: "From supplier pickup abroad through NAFEZA/ACI filing, customs release, warehousing, and factory-gate delivery, every link stays coordinated.",
    image: "/service-images/optimized/integrated-solutions.webp",
  },
  {
    title: "Live Digital Portal Visibility",
    desc: "Corporate clients access active files, 6-stage clearance milestones, shared shipping documents, automated email updates, and bilingual EN/AR statements in Tracking.",
    image: "/service-images/optimized/technology-efficiency.webp",
  },
  {
    title: "Global Carrier & Agent Networks",
    desc: "Established relationships with leading shipping lines and international forwarder networks (IATA, FIATA, DP World, DF Alliance, AllForward, Freightnet).",
    image: "/service-images/optimized/global-partnerships.webp",
  },
];

export const INDUSTRY_SECTORS = [
  {
    slug: "automotive",
    title: "Automotive & Heavy Machinery",
    summary: "Specialized RoRo, containerized spare parts, and automotive customs compliance for OEMs, distributors, and machinery dealers.",
    relatedServices: [
      { label: "RoRo Services", path: "/services/roro" },
      { label: "Customs Clearance", path: "/services/customs-clearance" },
      { label: "Sea Freight", path: "/services/sea-freight" },
    ],
    points: [
      "Roll-on/Roll-off (RoRo) and containerized transport for passenger vehicles, commercial fleets, and spare parts",
      "Heavy machinery logistics for construction, agricultural, and industrial equipment",
      "Experienced Egyptian automotive import documentation and clearance coordination",
      "Urgent air freight support for time-critical aftermarket and production parts",
    ],
  },
  {
    slug: "industrial-construction",
    title: "Industrial Manufacturing & Infrastructure",
    summary: "Recurring factory supply chains, raw materials, production machinery, and heavy-lift project cargo.",
    relatedServices: [
      { label: "Project Logistics", path: "/services/project-logistics" },
      { label: "Sea Freight", path: "/services/sea-freight" },
      { label: "Inland Transport", path: "/services/inland-transport" },
    ],
    points: [
      "Full container and breakbulk coordination for factory equipment and raw materials",
      "Heavy-lift and out-of-gauge transport with route feasibility and permit planning",
      "Synchronized port-to-factory haulage into major Egyptian industrial zones",
      "Phased multi-lot customs clearance and project delivery scheduling",
    ],
  },
  {
    slug: "retail-consumer",
    title: "Retail, Electronics & Consumer Goods",
    summary: "Predictable sea and air replenishment with GOEIC readiness, consolidation, and distribution staging.",
    relatedServices: [
      { label: "Sea Freight", path: "/services/sea-freight" },
      { label: "Warehousing", path: "/services/warehousing" },
      { label: "Customs Clearance", path: "/services/customs-clearance" },
    ],
    points: [
      "FCL and LCL import management from Asia and Europe for high-volume commercial goods",
      "Pre-arrival NAFEZA, CargoX, and GOEIC documentation review to minimize terminal delays",
      "Warehousing, consolidation, labeling, and distribution coordination",
      "Peak-season carrier space planning across major trade lanes",
    ],
  },
  {
    slug: "healthcare-medical",
    title: "Healthcare & Medical Equipment",
    summary: "Careful documentation, priority air uplift, and temperature-sensitive coordination for healthcare cargo.",
    relatedServices: [
      { label: "Air Freight", path: "/services/air-freight" },
      { label: "Customs Clearance", path: "/services/customs-clearance" },
    ],
    points: [
      "Priority air freight routing for urgent medical equipment and diagnostic supplies",
      "Careful carrier selection for temperature-sensitive shipments",
      "Thorough regulatory and pre-arrival document preparation",
      "Expedited Cairo International Airport clearance coordination",
    ],
  },
  {
    slug: "agriculture-food",
    title: "Agriculture & Food Products",
    summary: "Reefer container ocean freight, export documentation, and cold-chain port coordination.",
    relatedServices: [
      { label: "Sea Freight", path: "/services/sea-freight" },
      { label: "Air Freight", path: "/services/air-freight" },
    ],
    points: [
      "Reefer container ocean shipping for perishable agricultural imports and exports",
      "Bulk and containerized export logistics to Europe, GCC, and international markets",
      "Phytosanitary and export documentation coordination",
      "Time-disciplined port gate-in aligned with vessel cut-off schedules",
    ],
  },
  {
    slug: "energy-projects",
    title: "Energy & Turnkey Industrial Projects",
    summary: "Multi-modal heavy-lift engineering support for power, oil & gas, and renewable installations.",
    relatedServices: [
      { label: "Project Logistics", path: "/services/project-logistics" },
      { label: "Consultancy", path: "/services/consultancy" },
    ],
    points: [
      "Multi-modal logistics planning for turbines, generators, transformers, and plant modules",
      "Route surveys, port crane discharge supervision, and heavy-haul scheduling",
      "Pre-shipment trade compliance and split-lot customs coordination",
      "On-site handover reporting aligned with EPC stakeholder milestones",
    ],
  },
];

export const GLOBAL_TRADE_CORRIDORS = [
  {
    name: "Asia",
    desc: "High-frequency FCL, LCL, and air connections across China, India, and Southeast Asia.",
    img: "/service-images/optimized/asia-lanes.webp",
    detail: "Shanghai · Ningbo · Shenzhen · Singapore · Mumbai · Hong Kong",
  },
  {
    name: "Europe",
    desc: "Direct Mediterranean and Northern European maritime & air lanes with origin documentation support.",
    img: "/service-images/optimized/europe-lanes.webp",
    detail: "Rotterdam · Hamburg · Antwerp · Genoa · Piraeus · Barcelona",
  },
  {
    name: "Middle East & GCC",
    desc: "Fast regional sea, air, and cross-border logistics linking Egypt with Gulf and Levant markets.",
    img: "/service-images/optimized/middle-east-lanes.webp",
    detail: "Jebel Ali · Jeddah · Dammam · Aqaba · Kuwait · Beirut",
  },
  {
    name: "Africa",
    desc: "Strategic gateway through Egypt connecting North, East, West, and Sub-Saharan African trade.",
    img: "/service-images/optimized/africa-lanes.webp",
    position: "center 35%",
    detail: "Alexandria · Port Said · Damietta · Mombasa · Lagos · Durban",
  },
  {
    name: "Americas",
    desc: "Reliable North and South American ocean & air routing via established transshipment hubs.",
    img: "/service-images/optimized/americas-lanes.webp",
    detail: "New York · Houston · Savannah · Santos · Cartagena",
  },
];
