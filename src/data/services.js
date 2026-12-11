/**
 * Structured, differentiated service definitions for all 8 TACT Freight service lines.
 * Concise, scannable card summaries paired with clear operational scope and FAQs.
 * Structured for future Arabic (/ar/) localization in Phase 4.
 */

export const SERVICES_CATALOG = [
  {
    slug: "sea-freight",
    path: "/services/sea-freight",
    quoteValue: "sea_freight",
    title: "Sea Freight",
    shortTitle: "Sea Freight",
    navDesc: "FCL, LCL & oversized ocean cargo",
    category: "Ocean Forwarding",
    cardDesc: "FCL, LCL, and specialized ocean shipping across major global lanes.",
    heroSubtitle: "Containerized FCL, consolidated LCL, and specialized ocean freight connecting Egyptian sea ports with global hubs.",
    heroImage: "/service-images/optimized/sea-freight-hero.webp",
    heroImageMobile: "/service-images/optimized/sea-freight-hero-mobile.webp",
    stripImage: "/service-images/optimized/sea-freight-strip.webp",
    leadTitle: "Dependable Ocean Capacity Across Every Major Maritime Lane",
    leadSummary:
      "We coordinate import and export ocean shipments with major container lines, aligning sailings, shipping documents, and Egyptian port clearance so containers move without avoidable demurrage.",
    idealFor: [
      "Importers sourcing FCL or LCL loads from Asia, Europe, and the Americas",
      "Manufacturers shipping recurring raw materials, spare parts, and machinery",
      "Egyptian exporters moving commercial and agricultural cargo abroad",
      "Overseas freight agents needing a reliable Egyptian destination partner",
    ],
    capabilities: [
      {
        title: "Full Container Load (FCL)",
        desc: "20', 40', and 40' HC bookings with coordinated port-to-door execution.",
      },
      {
        title: "Less than Container Load (LCL)",
        desc: "Consolidated ocean shipping for smaller commercial consignments.",
      },
      {
        title: "Reefer & Specialized Units",
        desc: "Reefer, open-top, and flat-rack containers for sensitive or tall cargo.",
      },
      {
        title: "Multi-Carrier Line Access",
        desc: "Regular sailings into Egypt's Mediterranean and Red Sea ports.",
      },
      {
        title: "ACI / ACID & B/L Readiness",
        desc: "Pre-shipment B/L checks and NAFEZA / CargoX document alignment.",
      },
      {
        title: "Marine Cargo Insurance",
        desc: "Optional cargo coverage across ocean transit and inland haulage.",
      },
    ],
    specsTitle: "Container Configurations & Egyptian Sea Gateways",
    specs: [
      { label: "Standard Containers", value: "20' DC · 40' DC · 40' HC" },
      { label: "Specialized Units", value: "Reefer · Open-Top · Flat-Rack" },
      { label: "Mediterranean Ports", value: "Alexandria · Dekheila · Port Said · Damietta" },
      { label: "Red Sea Gateway", value: "Ain Sokhna & Suez Terminals" },
    ],
    workflowTitle: "How Tact Freight Executes Your Ocean Shipment",
    workflow: [
      {
        step: "01",
        title: "Route & Carrier Selection",
        desc: "Matching your cargo volume and schedule to optimal vessel sailings.",
      },
      {
        step: "02",
        title: "Pre-Shipment Audit",
        desc: "Verifying invoices, packing lists, and ACID / CargoX prerequisites before loading.",
      },
      {
        step: "03",
        title: "Transit & Portal Updates",
        desc: "Active shipment status and shared shipping documents inside Tact Tracking.",
      },
      {
        step: "04",
        title: "Port Clearance & Delivery",
        desc: "Coordinated Delivery Order, customs release, and port-to-factory haulage.",
      },
    ],
    faqs: [
      {
        q: "Should we ship FCL or LCL into Egypt?",
        a: "FCL is usually more practical from roughly 13–15 CBM upward or when faster port release matters. LCL suits smaller shipments where sharing container space lowers cost.",
      },
      {
        q: "Can Tact Freight handle both ocean shipping and Egyptian customs clearance together?",
        a: "Yes. Bundling sea freight with our Egyptian brokerage keeps B/L details, ACID numbers, and CargoX uploads aligned before arrival to prevent demurrage.",
      },
      {
        q: "Which Egyptian sea ports do you support?",
        a: "Alexandria, Dekheila, East & West Port Said, Damietta, and Ain Sokhna / Suez.",
      },
    ],
    relatedSlugs: ["customs-clearance", "inland-transport", "warehousing"],
    ctaLabel: "Request a Sea Freight Quote",
  },
  {
    slug: "air-freight",
    path: "/services/air-freight",
    quoteValue: "air_freight",
    title: "Air Freight",
    shortTitle: "Air Freight",
    navDesc: "Express & consolidated air cargo",
    category: "Air Cargo",
    cardDesc: "Priority and consolidated air cargo via Cairo International Airport.",
    heroSubtitle: "Priority, consolidated, and time-critical air cargo solutions engineered for urgent supply chains.",
    heroImage: "/service-images/optimized/air-freight-hero.webp",
    heroImageMobile: "/service-images/optimized/air-freight-hero-mobile.webp",
    stripImage: "/service-images/optimized/air-freight-strip.webp",
    leadTitle: "Speed, Priority Uplift, and Disciplined Cairo Airport Execution",
    leadSummary:
      "When urgent spare parts or high-value cargo cannot wait for sea transit, we pair IATA-aligned airline booking with responsive Cairo International Airport (CAI) customs clearance.",
    idealFor: [
      "Factories needing urgent spare parts to avoid production downtime",
      "Importers of electronics, medical equipment, and precision components",
      "Time-sensitive product launches and commercial sample shipments",
      "Egyptian exporters shipping perishable or priority cargo by air",
    ],
    capabilities: [
      {
        title: "Priority & Express Uplift",
        desc: "Next-available flight routing for urgent commercial shipments.",
      },
      {
        title: "Consolidated Air Freight",
        desc: "Scheduled air consolidations balancing speed and per-kg cost.",
      },
      {
        title: "Charter & Oversized Air",
        desc: "Dedicated freighter or part-charter booking for heavy urgent cargo.",
      },
      {
        title: "Air ACI & AWB Compliance",
        desc: "Pre-arrival AWB verification aligned with Egypt Air Cargo ACI rules.",
      },
      {
        title: "Temperature-Sensitive Care",
        desc: "Dedicated handling for medical, lab, and climate-sensitive goods.",
      },
      {
        title: "Airport-to-Door Delivery",
        desc: "Cairo Airport clearance paired with direct road transfer to your site.",
      },
    ],
    specsTitle: "Air Cargo Operational Parameters",
    specs: [
      { label: "Primary Egypt Gateway", value: "Cairo International Airport (CAI)" },
      { label: "Service Tiers", value: "Express · Priority · Consolidated · Charter" },
      { label: "Weight Calculation", value: "Actual Gross vs. Volumetric (L×W×H / 6000)" },
      { label: "Network Standard", value: "IATA & International Forwarder Partner Desk" },
    ],
    workflowTitle: "How Tact Freight Moves Time-Critical Air Cargo",
    workflow: [
      {
        step: "01",
        title: "Urgency & Weight Check",
        desc: "Verifying carton dimensions, chargeable weight, and earliest airline uplift.",
      },
      {
        step: "02",
        title: "AWB & Air ACI Filing",
        desc: "Origin pickup, export clearance, AWB check, and Air ACI prep before takeoff.",
      },
      {
        step: "03",
        title: "Flight & Terminal Monitoring",
        desc: "Tracking uplift through transit hubs into Cairo Airport cargo terminals.",
      },
      {
        step: "04",
        title: "Expedited Airport Release",
        desc: "Fast Cairo Airport customs clearance and direct delivery to your facility.",
      },
    ],
    faqs: [
      {
        q: "How is air freight chargeable weight calculated?",
        a: "Airlines charge by whichever is higher: actual gross weight (kg) or volumetric weight (L × W × H in cm ÷ 6,000).",
      },
      {
        q: "Do air shipments into Egypt require Advance Cargo Information (ACI)?",
        a: "Yes. Egypt applies NAFEZA Air Cargo ACI rules. Preparing accurate supplier data before departure prevents Cairo Airport delays.",
      },
      {
        q: "Can you clear air cargo that another supplier already shipped?",
        a: "Yes. Our Cairo Airport desk handles standalone customs clearance and delivery once we review the AWB and invoice set.",
      },
    ],
    relatedSlugs: ["customs-clearance", "inland-transport", "consultancy"],
    ctaLabel: "Request an Air Freight Quote",
  },
  {
    slug: "customs-clearance",
    path: "/services/customs-clearance",
    quoteValue: "customs_clearance",
    title: "Customs Clearance",
    shortTitle: "Customs Clearance",
    navDesc: "NAFEZA, ACI & port clearance",
    category: "Egyptian Brokerage",
    cardDesc: "Licensed Egyptian brokerage for NAFEZA, ACI, CargoX, and GOEIC.",
    heroSubtitle: "Disciplined Egyptian customs brokerage across Alexandria, Port Said, Damietta, Sokhna, and Cairo Airport.",
    heroImage: "/service-images/optimized/customs-clearance-hero.webp",
    heroImageMobile: "/service-images/optimized/customs-clearance-hero-mobile.webp",
    stripImage: "/service-images/optimized/customs-clearance-strip.webp",
    leadTitle: "Local Regulatory Mastery Paired With Live Clearance Visibility",
    leadSummary:
      "Thorough customs preparation prevents costly port storage and demurrage. Our Cairo and port-side brokerage teams handle NAFEZA, ACI, and inspections with 6-stage milestone visibility in Tact Tracking.",
    idealFor: [
      "Importers managing NAFEZA, ACID registration, CargoX, and GOEIC checks",
      "Automotive, spare-parts, machinery, and commercial distributors",
      "Exporters managing customs filings and certificates of origin",
      "Overseas forwarders needing an experienced Egyptian destination broker",
    ],
    capabilities: [
      {
        title: "NAFEZA & ACI / ACID Support",
        desc: "Pre-shipment CargoX and Sea/Air ACID alignment before vessel departure.",
      },
      {
        title: "HS Code & Tariff Review",
        desc: "Accurate HS classification and EUR.1 / trade-agreement verification.",
      },
      {
        title: "Document Pre-Audit",
        desc: "Checking invoices, packing lists, B/Ls, and origin papers for discrepancies.",
      },
      {
        title: "GOEIC & Agency Inspections",
        desc: "Coordinating regulatory inspections for industrial and commercial goods.",
      },
      {
        title: "Multi-Port & Airport Presence",
        desc: "Active teams across Alexandria, Port Said, Damietta, Sokhna, and CAI.",
      },
      {
        title: "6-Stage Tracking Visibility",
        desc: "Follow milestones, shared documents, and EN/AR statements in Tracking.",
      },
    ],
    specsTitle: "Egyptian Customs Scope & Covered Gateways",
    specs: [
      { label: "Regulatory Systems", value: "NAFEZA · Sea & Air ACI · CargoX · GOEIC" },
      { label: "Sea Port Coverage", value: "Alexandria · Dekheila · Port Said · Damietta · Sokhna" },
      { label: "Air Cargo Coverage", value: "Cairo International Airport (CAI)" },
      { label: "Client Visibility", value: "Live 6-Stage Milestones + Bilingual Statements" },
    ],
    workflowTitle: "Our Structured Clearance Workflow",
    workflow: [
      {
        step: "01",
        title: "Pre-Arrival Audit & D/O",
        desc: "Verifying shipping papers, ACID alignment, and carrier Delivery Order release.",
      },
      {
        step: "02",
        title: "NAFEZA Declaration Filing",
        desc: "HS classification, valuation review, and electronic registration at port.",
      },
      {
        step: "03",
        title: "Inspection & Approvals",
        desc: "Physical examination attendance and GOEIC or agency clearance coordination.",
      },
      {
        step: "04",
        title: "Release & Gate-Out",
        desc: "Duty settlement, final release issuance, bilingual statements, and dispatch.",
      },
    ],
    faqs: [
      {
        q: "When should we share documents with Tact Freight for Egyptian customs clearance?",
        a: "Ideally before shipment loading so we can verify HS codes, invoice details, and NAFEZA / ACID / CargoX readiness before departure.",
      },
      {
        q: "Can we track our customs clearance status online?",
        a: "Yes. Active clients log into Tact Tracking for live 6-stage clearance updates, shared documents, automated email alerts, and bilingual EN/AR statements.",
      },
      {
        q: "Do you handle standalone customs clearance if freight was booked elsewhere?",
        a: "Yes. We handle both integrated freight-plus-clearance and standalone import or export brokerage across major Egyptian ports and Cairo Airport.",
      },
    ],
    relatedSlugs: ["sea-freight", "air-freight", "inland-transport"],
    ctaLabel: "Request Customs Clearance Support",
  },
  {
    slug: "inland-transport",
    path: "/services/inland-transport",
    quoteValue: "inland_transport",
    title: "Inland Transport",
    shortTitle: "Inland Transport",
    navDesc: "Port-to-door road freight in Egypt",
    category: "Ground Logistics",
    cardDesc: "Container haulage, FTL, and LTL trucking across Egypt.",
    heroSubtitle: "Coordinated container haulage, FTL, and LTL road transport from Egyptian ports to factories nationwide.",
    heroImage: "/service-images/optimized/inland-transport-hero.webp",
    heroImageMobile: "/service-images/optimized/inland-transport-hero-mobile.webp",
    stripImage: "/service-images/optimized/inland-transport-strip.webp",
    leadTitle: "Reliable Port Gate-Out to Factory Door Execution Across Egypt",
    leadSummary:
      "We connect customs release directly with terminal gate-out, container drayage, and commercial trucking across Egypt's main industrial zones.",
    idealFor: [
      "Factories in 10th of Ramadan, 6th of October, Sadat, Borg El Arab, and SCZONE",
      "Importers needing fast container drayage and empty container return",
      "Distributors scheduling multi-drop or consolidated LTL moves",
      "Industrial buyers needing flatbed or lowbed heavy equipment trailers",
    ],
    capabilities: [
      {
        title: "Container Drayage & Return",
        desc: "20' and 40' port haulage plus timely empty-container depot return.",
      },
      {
        title: "Full Truckload (FTL)",
        desc: "Dedicated commercial trucks for direct point-to-point deliveries.",
      },
      {
        title: "Less than Truckload (LTL)",
        desc: "Scheduled consolidated trucking for smaller loads and airport transfers.",
      },
      {
        title: "Flatbed & Lowbed Trailers",
        desc: "Heavy trailers for oversized machinery and out-of-gauge equipment.",
      },
      {
        title: "Customs-Synced Dispatch",
        desc: "Immediate truck assignment the moment port customs release clears.",
      },
      {
        title: "Delivery Confirmation",
        desc: "Proactive status updates from port loading through warehouse POD.",
      },
    ],
    specsTitle: "Domestic Road Network & Industrial Zones",
    specs: [
      { label: "Equipment Types", value: "Container Chassis · Box Trucks · Flatbed · Lowbed" },
      { label: "Industrial Corridors", value: "10th of Ramadan · 6th of October · Sadat · Borg El Arab" },
      { label: "Port Connections", value: "Alexandria · Port Said · Damietta · Sokhna · CAI" },
      { label: "Integration", value: "Direct Sync With Customs Release & Empty Return" },
    ],
    workflowTitle: "How Port-to-Factory Delivery Stays on Schedule",
    workflow: [
      {
        step: "01",
        title: "Equipment Planning",
        desc: "Matching chassis, box truck, or heavy trailer capacity to cargo specs.",
      },
      {
        step: "02",
        title: "Gate-Out Dispatch",
        desc: "Aligning truck arrival directly with terminal customs release.",
      },
      {
        step: "03",
        title: "Active Transit Tracking",
        desc: "Coordinating dispatch updates from port exit to your facility gate.",
      },
      {
        step: "04",
        title: "POD & Empty Return",
        desc: "Verified delivery receipt and prompt empty return to prevent detention.",
      },
    ],
    faqs: [
      {
        q: "Do you handle empty container return after unloading?",
        a: "Yes. For FCL moves, we coordinate both port haulage and empty container return to the shipping-line depot to help prevent detention fees.",
      },
      {
        q: "Can inland transport be bundled with sea freight and customs clearance?",
        a: "Yes. Combining all three under Tact Freight eliminates handoff delays between broker and haulier.",
      },
    ],
    relatedSlugs: ["customs-clearance", "sea-freight", "warehousing"],
    ctaLabel: "Request an Inland Transport Quote",
  },
  {
    slug: "warehousing",
    path: "/services/warehousing",
    quoteValue: "warehousing",
    title: "Warehousing & Distribution",
    shortTitle: "Warehousing",
    navDesc: "Storage, consolidation & distribution",
    category: "Storage & Fulfillment",
    cardDesc: "Bonded and commercial storage, consolidation, and local dispatch.",
    heroSubtitle: "Flexible bonded and non-bonded storage, consolidation, and cargo staging across Egyptian hubs.",
    heroImage: "/service-images/optimized/warehousing.webp",
    heroImageMobile: "/service-images/optimized/warehousing.webp",
    stripImage: "/service-images/optimized/warehousing-strip.webp",
    leadTitle: "Flexible Storage & Consolidation Aligned With Your Import Flow",
    leadSummary:
      "From duty-deferred holding to multi-supplier export consolidation and local commercial staging, we coordinate storage solutions matched to your shipment schedule.",
    idealFor: [
      "Importers managing phased customs releases or seasonal stock buffers",
      "Distributors consolidating multi-SKU orders before local dispatch",
      "Exporters needing palletization, labeling, and container stuffing",
      "Project teams staging industrial equipment ahead of site readiness",
    ],
    capabilities: [
      {
        title: "Bonded & Non-Bonded Options",
        desc: "Duty-deferred bonded options or cleared commercial storage.",
      },
      {
        title: "Consolidation & Stripping",
        desc: "Container devanning, cargo sorting, and export consolidation.",
      },
      {
        title: "Palletizing & Labeling",
        desc: "Export crating, shrink-wrapping, barcode labeling, and prep.",
      },
      {
        title: "Inventory Tallies",
        desc: "Documented inbound/outbound tallies and condition reports.",
      },
      {
        title: "Cross-Docking",
        desc: "Fast transfer from incoming port loads to local delivery trucks.",
      },
      {
        title: "Local Distribution",
        desc: "Direct dispatch from storage into Egypt's domestic road network.",
      },
    ],
    specsTitle: "Warehousing & Value-Added Capabilities",
    specs: [
      { label: "Storage Types", value: "Bonded & Non-Bonded Commercial Options" },
      { label: "Cargo Handling", value: "Palletized · Cartonized · Container Stuffing/Stripping" },
      { label: "Value-Added Services", value: "Labeling · Re-Packing · Sorting · Cross-Docking" },
      { label: "Coordination", value: "Linked Directly to Port Clearance & Dispatch" },
    ],
    workflowTitle: "Structured Receiving, Storage & Dispatch Control",
    workflow: [
      {
        step: "01",
        title: "Requirement Scoping",
        desc: "Confirming cargo type, pallet count, bonded status, and timeline.",
      },
      {
        step: "02",
        title: "Receiving & Inspection",
        desc: "Tallied inbound unloading with documented condition confirmation.",
      },
      {
        step: "03",
        title: "Storage & Prep",
        desc: "Organized staging, consolidation, repacking, or shipping labels.",
      },
      {
        step: "04",
        title: "Order Release & Dispatch",
        desc: "Scheduled loading and inland delivery aligned with your calendar.",
      },
    ],
    faqs: [
      {
        q: "Can Tact Freight arrange short-term storage while awaiting factory readiness?",
        a: "Yes. We coordinate both short-term transit staging and ongoing commercial storage based on volume and bonded requirements.",
      },
      {
        q: "Do you support container stuffing and palletization for Egyptian exports?",
        a: "Yes. We coordinate export receiving, palletizing, labeling, container stuffing, and port gate-in.",
      },
    ],
    relatedSlugs: ["inland-transport", "sea-freight", "customs-clearance"],
    ctaLabel: "Request a Warehousing Quote",
  },
  {
    slug: "project-logistics",
    path: "/services/project-logistics",
    quoteValue: "project_logistics",
    title: "Project Logistics",
    shortTitle: "Project Logistics",
    navDesc: "Heavy-lift & out-of-gauge cargo",
    category: "Industrial & Heavy-Lift",
    cardDesc: "Heavy-lift, out-of-gauge, and breakbulk industrial cargo.",
    heroSubtitle: "Engineered heavy-lift, breakbulk, and out-of-gauge execution for industrial plants and energy projects.",
    heroImage: "/service-images/optimized/project-logistics.webp",
    heroImageMobile: "/service-images/optimized/project-logistics.webp",
    stripImage: "/service-images/optimized/project-gallery-1.webp",
    leadTitle: "Methodical Planning for Oversized, High-Value Industrial Moves",
    leadSummary:
      "We plan and execute heavy machinery, turbine, and plant-line moves from origin factory through breakbulk shipping, port lifting, customs clearance, and escorted heavy-haul delivery.",
    idealFor: [
      "EPC contractors delivering energy and infrastructure cargo into Egypt",
      "Plants importing production lines or heavy CNC and assembly machinery",
      "Overseas project forwarders needing an Egyptian port-to-site partner",
    ],
    capabilities: [
      {
        title: "Out-of-Gauge & Breakbulk",
        desc: "Flat-rack, open-top, and breakbulk vessel chartering and stevedoring.",
      },
      {
        title: "Route & Feasibility Surveys",
        desc: "Bridge clearance, axle-load, and road permit checks before discharge.",
      },
      {
        title: "Heavy-Lift & Crane Handling",
        desc: "Direct hook-to-trailer port discharge and lashing verification.",
      },
      {
        title: "Multi-Modal Sequencing",
        desc: "Aligning multi-lot ocean, air, and road deliveries with site builds.",
      },
      {
        title: "Project Customs & Permits",
        desc: "Dedicated customs preparation for machinery and split-lot shipments.",
      },
      {
        title: "Single Project Desk",
        desc: "Clear reporting across engineers, suppliers, ports, and hauliers.",
      },
    ],
    specsTitle: "Project Cargo Capabilities & Execution Controls",
    specs: [
      { label: "Cargo Profiles", value: "Heavy-Lift · OOG · Breakbulk · Plant Machinery" },
      { label: "Maritime Modes", value: "Flat-Rack · Open-Top · Breakbulk · RoRo" },
      { label: "Pre-Move Controls", value: "Method Statements · Route Surveys · Permit Planning" },
      { label: "Destination Delivery", value: "Direct Port Hook-to-Trailer & Job-Site Staging" },
    ],
    workflowTitle: "How We De-Risk Complex Project Moves",
    workflow: [
      {
        step: "01",
        title: "Technical Spec Review",
        desc: "Checking piece weights, dimensions, and lifting points before booking.",
      },
      {
        step: "02",
        title: "Route & Permit Prep",
        desc: "Confirming port crane capacity, road permits, and heavy-trailer routes.",
      },
      {
        step: "03",
        title: "Supervised Discharge",
        desc: "On-site attendance during vessel unloading and trailer loading.",
      },
      {
        step: "04",
        title: "Site Handover",
        desc: "Escorted heavy transport timed to your site crane and install crew.",
      },
    ],
    faqs: [
      {
        q: "What information should we send for a project cargo quotation?",
        a: "Share dimensions (L×W×H), piece weights, lifting drawings if available, origin/destination ports, and target delivery window.",
      },
      {
        q: "Can Tact Freight handle multi-lot industrial production line imports?",
        a: "Yes. We coordinate phased shipments, split-lot customs documentation, and synchronized site deliveries.",
      },
    ],
    relatedSlugs: ["roro", "sea-freight", "customs-clearance"],
    ctaLabel: "Request a Project Cargo Quote",
  },
  {
    slug: "roro",
    path: "/services/roro",
    quoteValue: "roro",
    title: "RoRo Services",
    shortTitle: "RoRo Services",
    navDesc: "Vehicles & rolling heavy machinery",
    category: "Automotive & Rolling Cargo",
    cardDesc: "Roll-on/roll-off ocean shipping for vehicles and heavy machinery.",
    heroSubtitle: "Dedicated Roll-on/Roll-off maritime transport and automotive port clearance across Egypt's vehicle terminals.",
    heroImage: "/service-images/optimized/roro-card.webp",
    heroImageMobile: "/service-images/optimized/roro-card.webp",
    stripImage: "/service-images/optimized/roro-strip.webp",
    leadTitle: "Specialized Rolling Cargo & Automotive Logistics Expertise",
    leadSummary:
      "We serve Egypt's automotive and heavy-machinery supply chains with RoRo vessel bookings, terminal tallies, automotive customs clearance, and carrier delivery.",
    idealFor: [
      "Automotive distributors, OEMs, and commercial vehicle fleet importers",
      "Construction, agricultural, and mining machinery dealers",
      "Shippers moving self-propelled or MAFI-towable rolling equipment",
    ],
    capabilities: [
      {
        title: "Passenger & Fleet Vehicles",
        desc: "Dedicated RoRo space for cars, vans, buses, and commercial trucks.",
      },
      {
        title: "Wheeled & Tracked Machinery",
        desc: "Excavators, loaders, tractors, and cranes loaded via ramp or MAFI.",
      },
      {
        title: "Automotive Customs Clearance",
        desc: "Experienced handling for vehicle paperwork, VINs, and spare parts.",
      },
      {
        title: "RoRo Terminal Supervision",
        desc: "On-ground presence at Alexandria and Port Said vehicle terminals.",
      },
      {
        title: "Inspection & Securing",
        desc: "Loading/discharge tallies and verified vessel lashing standards.",
      },
      {
        title: "Carrier & Lowbed Delivery",
        desc: "Direct inland delivery from port compound to dealers or job sites.",
      },
    ],
    specsTitle: "RoRo Cargo Categories & Terminal Handling",
    specs: [
      { label: "Cargo Types", value: "Passenger Cars · Commercial Fleets · Heavy Machinery" },
      { label: "Loading Methods", value: "Self-Propelled Drive-On · Towable · Roll-Trailer (MAFI)" },
      { label: "Egyptian Gateways", value: "Alexandria & Port Said RoRo Terminals" },
      { label: "Bundled Scope", value: "Ocean RoRo + Customs Clearance + Inland Carrier" },
    ],
    workflowTitle: "How Tact Freight Manages RoRo Shipments",
    workflow: [
      {
        step: "01",
        title: "Unit & Vessel Booking",
        desc: "Confirming dimensions, weights, driveability, and RoRo sailing space.",
      },
      {
        step: "02",
        title: "VIN & Pre-Arrival Audit",
        desc: "Checking chassis lists, invoices, origin certificates, and Egypt ACID.",
      },
      {
        step: "03",
        title: "Discharge & Tally",
        desc: "Supervised port discharge, compound tally, and customs inspection.",
      },
      {
        step: "04",
        title: "Release & Delivery",
        desc: "Prompt customs release and organized car-carrier or lowbed dispatch.",
      },
    ],
    faqs: [
      {
        q: "When is RoRo better than containerized shipping for vehicles or machinery?",
        a: "RoRo removes container stuffing costs and easily fits tall or wide fleets and machinery that exceed standard container limits.",
      },
      {
        q: "Can Tact Freight handle both RoRo vehicles and containerized automotive spare parts?",
        a: "Yes. Automotive clients regularly combine RoRo fleets with FCL/LCL ocean and urgent air spare parts under one account.",
      },
    ],
    relatedSlugs: ["customs-clearance", "project-logistics", "sea-freight"],
    ctaLabel: "Request a RoRo Quote",
  },
  {
    slug: "consultancy",
    path: "/services/consultancy",
    quoteValue: "consultancy",
    title: "Consultancy & Advisory",
    shortTitle: "Consultancy",
    navDesc: "Trade compliance & supply chain advisory",
    category: "Trade & Compliance Advisory",
    cardDesc: "NAFEZA & ACI readiness, HS tariffs, and Incoterms guidance.",
    heroSubtitle: "Practical Egyptian trade compliance, customs readiness, and supply chain advisory.",
    heroImage: "/service-images/optimized/consultancy.webp",
    heroImageMobile: "/service-images/optimized/consultancy.webp",
    stripImage: "/service-images/optimized/consultancy-strip.webp",
    leadTitle: "Prevent Costly Shipping & Customs Mistakes Before Cargo Moves",
    leadSummary:
      "Most port delays begin before a vessel sails through mismatched Incoterms, missing GOEIC approvals, or incomplete CargoX papers. Our desk gives procurement teams clear, grounded Egyptian trade guidance.",
    idealFor: [
      "Companies importing new product lines or sourcing from new countries",
      "Procurement teams reviewing Incoterms® 2020 (FOB, CIF, EXW, DAP)",
      "Supply chain teams comparing sea, air, and multi-modal landed costs",
      "Overseas exporters needing clarity on Egyptian NAFEZA / ACI rules",
    ],
    capabilities: [
      {
        title: "NAFEZA, ACI & GOEIC Checks",
        desc: "Pre-shipment checklists aligned with Egyptian customs rules.",
      },
      {
        title: "HS & Trade Agreements",
        desc: "Tariff review and preferential origin certificate guidance.",
      },
      {
        title: "Incoterms® Planning",
        desc: "Selecting supplier terms that protect freight cost and control.",
      },
      {
        title: "Mode & Port Optimization",
        desc: "Balancing lead time and landed cost across FCL, LCL, and air.",
      },
      {
        title: "Demurrage Prevention",
        desc: "Spotting document bottlenecks before containers hit Egyptian ports.",
      },
      {
        title: "Supplier Briefings",
        desc: "Clear shipping and invoicing specs ready to send overseas vendors.",
      },
    ],
    specsTitle: "Advisory Focus Areas",
    specs: [
      { label: "Compliance Scope", value: "NAFEZA · Sea/Air ACI · CargoX · GOEIC" },
      { label: "Commercial Scope", value: "Incoterms® 2020 · Mode Mix · Port Selection" },
      { label: "Documentation Scope", value: "Invoice · Packing List · B/L · Origin Audit" },
      { label: "Outcome", value: "Predictable Landed Cost & Faster Port Release" },
    ],
    workflowTitle: "How an Advisory Engagement Works",
    workflow: [
      {
        step: "01",
        title: "Cargo & Lane Review",
        desc: "Evaluating commodity type, origin country, terms, and regulatory rules.",
      },
      {
        step: "02",
        title: "Risk Check",
        desc: "Flagging licensing, document, or port bottlenecks before PO lock.",
      },
      {
        step: "03",
        title: "Shipping Playbook",
        desc: "Clear document checklist, routing recommendation, and vendor specs.",
      },
      {
        step: "04",
        title: "Optional Execution",
        desc: "Seamless handoff into freight forwarding and customs clearance.",
      },
    ],
    faqs: [
      {
        q: "Can we consult Tact Freight before finalizing our overseas supplier contract?",
        a: "Yes. Reviewing Incoterms, document needs, and Egyptian regulatory rules before signing avoids costly amendments later.",
      },
      {
        q: "Is regulatory guidance a substitute for official Customs Authority rulings?",
        a: "Our advisory provides practical operational guidance; final tariff assessments always rest with the Egyptian Customs Authority and relevant ministries.",
      },
    ],
    relatedSlugs: ["customs-clearance", "sea-freight", "air-freight"],
    ctaLabel: "Request Trade Consultancy",
  },
];

export const SERVICES_BY_SLUG = Object.fromEntries(
  SERVICES_CATALOG.map((service) => [service.slug, service])
);

export function getServiceBySlug(slug) {
  return SERVICES_BY_SLUG[slug] || null;
}
