/**
 * Structured, differentiated service definitions for all 8 TACT Freight service lines.
 * Structured for future Arabic (/ar/) localization in Phase 4 without arbitrary word counts.
 * Every operational claim strictly reflects confirmed, supportable Egyptian & international logistics workflows.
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
    cardDesc: "Full Container Load (FCL), Less than Container Load (LCL), and out-of-gauge ocean shipping across major global trade lanes.",
    heroSubtitle: "Containerized FCL, consolidated LCL, and specialized ocean freight connecting Egyptian sea ports with global trade hubs.",
    heroImage: "/service-images/optimized/sea-freight-hero.webp",
    heroImageMobile: "/service-images/optimized/sea-freight-hero-mobile.webp",
    stripImage: "/service-images/optimized/sea-freight-strip.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/sea-freight-gallery-1.webp",
        alt: "Container terminal gantry cranes servicing maritime freight vessels",
      },
      {
        src: "/service-images/optimized/sea-freight-gallery-2.webp",
        alt: "Ocean container ship sailing along international maritime shipping corridor",
      },
    ],
    leadTitle: "Dependable Ocean Capacity Across Every Major Maritime Lane",
    leadSummary:
      "Tact Freight coordinates import and export ocean shipments through relationships with leading global container lines—aligning vessel schedules, port documentation, and customs readiness so containers clear Egyptian terminals without avoidable demurrage.",
    idealFor: [
      "Egyptian importers sourcing full or partial container loads from Asia, Europe, and the Americas",
      "Industrial manufacturers importing recurring raw materials, spare parts, and production machinery",
      "Exporters shipping commercial, agricultural, and manufactured goods from Egypt to GCC, Africa, and Europe",
      "Overseas freight agents seeking a reliable Egyptian destination partner for FCL/LCL handoff",
    ],
    capabilities: [
      {
        title: "Full Container Load (FCL)",
        desc: "Dedicated 20', 40', and 40' High Cube container bookings with carrier allocation planning and coordinated port-to-door execution.",
      },
      {
        title: "Less than Container Load (LCL)",
        desc: "Cost-effective consolidated ocean shipping for smaller commercial consignments that do not require a full container.",
      },
      {
        title: "Reefer & Specialized Equipment",
        desc: "Temperature-controlled reefer containers, open-top units, and flat-racks for perishable, tall, or heavy commercial cargo.",
      },
      {
        title: "Multi-Carrier Line Coverage",
        desc: "Access to major international shipping lines operating regular sailings into Mediterranean and Red Sea Egyptian terminals.",
      },
      {
        title: "ACI / ACID & B/L Readiness",
        desc: "Pre-shipment Bill of Lading verification and Egypt NAFEZA / CargoX document alignment before vessel arrival.",
      },
      {
        title: "Marine Cargo Insurance Options",
        desc: "Cargo insurance coordination available to help safeguard commercial shipments throughout ocean and inland transit.",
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
        desc: "We match your cargo volume, readiness date, and Egyptian destination port to optimal carrier sailings and transit profiles.",
      },
      {
        step: "02",
        title: "Pre-Shipment Document Alignment",
        desc: "Our desk verifies commercial invoices, packing lists, certificates of origin, and Egypt ACID / CargoX filing prerequisites before loading.",
      },
      {
        step: "03",
        title: "Ocean Transit & Milestone Visibility",
        desc: "Active shipment status and shared shipping documents remain accessible through Tact Freight's Tracking portal and proactive updates.",
      },
      {
        step: "04",
        title: "Port Clearance & Final Delivery",
        desc: "Coordinated Delivery Order (D/O), customs clearance, and port-to-factory container haulage reduce terminal storage exposure.",
      },
    ],
    bannerEyebrow: "Egyptian Port Operations",
    bannerTitle: "Coordinated Ocean Freight From Origin Port to Cleared Delivery",
    bannerText:
      "Operational coordination across Alexandria, Dekheila, East & West Port Said, Damietta, and Ain Sokhna.",
    faqs: [
      {
        q: "Should we ship FCL or LCL into Egypt?",
        a: "FCL is generally preferred when cargo fills roughly 13–15 CBM or more, or when cargo sensitivity and faster port release matter. LCL is well-suited for smaller shipments where sharing container space keeps ocean freight economical.",
      },
      {
        q: "Can Tact Freight handle both ocean shipping and Egyptian customs clearance together?",
        a: "Yes. Combining ocean forwarding with our Egyptian customs brokerage ensures Bill of Lading details, ACID numbers, and CargoX filings align before the vessel arrives, helping prevent avoidable port demurrage.",
      },
      {
        q: "Which Egyptian sea ports do you support?",
        a: "We coordinate maritime arrivals and departures across Alexandria, Dekheila, East & West Port Said, Damietta, and Ain Sokhna / Suez.",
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
    cardDesc: "Priority, consolidated, and time-critical air freight forwarding connecting Cairo International Airport with major global hubs.",
    heroSubtitle: "Priority, consolidated, and time-critical air cargo solutions engineered for urgent supply chains.",
    heroImage: "/service-images/optimized/air-freight-hero.webp",
    heroImageMobile: "/service-images/optimized/air-freight-hero-mobile.webp",
    stripImage: "/service-images/optimized/air-freight-strip.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/air-freight-gallery-1.webp",
        alt: "Air cargo aircraft loading at international airport freight apron",
      },
      {
        src: "/service-images/optimized/air-freight-gallery-2.webp",
        alt: "Commercial freighter aircraft operations supporting urgent international air cargo",
      },
    ],
    leadTitle: "Speed, Priority Uplift, and Disciplined Cairo Airport Execution",
    leadSummary:
      "When factory downtime, urgent spare parts, or high-value electronics cannot wait for ocean transit, Tact Freight pairs IATA-aligned air cargo booking with responsive Cairo International Airport (CAI) customs clearance.",
    idealFor: [
      "Manufacturers requiring urgent spare parts to prevent production-line stoppage",
      "Importers of high-value electronics, medical equipment, and precision components",
      "Time-sensitive seasonal commercial launches and sample shipments",
      "Egyptian exporters shipping perishable or high-priority goods by air",
    ],
    capabilities: [
      {
        title: "Priority & Express Air Cargo",
        desc: "Next-available flight routing for urgent commercial consignments requiring minimal airport-to-airport transit.",
      },
      {
        title: "Consolidated Air Freight",
        desc: "Scheduled air consolidations balancing transit reliability with competitive per-kilogram economics.",
      },
      {
        title: "Charter & Oversized Air Solutions",
        desc: "Dedicated freighter or part-charter coordination for heavy, urgent, or non-standard industrial cargo.",
      },
      {
        title: "Air ACI & AWB Compliance",
        desc: "Pre-arrival Air Waybill verification and alignment with Egypt's NAFEZA Air Cargo ACI documentation requirements.",
      },
      {
        title: "Temperature-Sensitive Coordination",
        desc: "Careful carrier selection and terminal coordination for healthcare, laboratory, and climate-sensitive shipments.",
      },
      {
        title: "Airport-to-Door Execution",
        desc: "Integrated Cairo International Airport customs release and direct road transfer to your warehouse or facility.",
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
        title: "Urgency & Weight Assessment",
        desc: "We verify piece dimensions, gross vs. volumetric weight, commodity handling needs, and earliest airline uplift.",
      },
      {
        step: "02",
        title: "Air Waybill & Pre-Arrival Filing",
        desc: "Origin partner pickup, export customs, AWB accuracy check, and Egypt Air ACI / documentation preparation before takeoff.",
      },
      {
        step: "03",
        title: "Flight Tracking & Terminal Handling",
        desc: "Coordinated monitoring through transit hubs into Cairo Airport cargo terminals with clear arrival notifications.",
      },
      {
        step: "04",
        title: "Expedited Airport Release",
        desc: "Our Cairo Airport customs desk handles terminal release formalities and dispatches direct delivery to your site.",
      },
    ],
    bannerEyebrow: "Time-Critical Air Cargo",
    bannerTitle: "When Every Hour Matters Across Your Supply Chain",
    bannerText:
      "Structured airline routing and Cairo International Airport clearance coordination for urgent commercial cargo.",
    faqs: [
      {
        q: "How is air freight chargeable weight calculated?",
        a: "Airlines bill by chargeable weight—whichever is higher between actual gross weight (kg) and volumetric weight (length × width × height in cm ÷ 6,000). Providing exact carton dimensions helps us quote accurately.",
      },
      {
        q: "Do air shipments into Egypt require Advance Cargo Information (ACI)?",
        a: "Yes. Egypt extended NAFEZA Advance Cargo Information (ACI) procedures to air cargo. Preparing accurate supplier data and documentation prior to airline departure prevents delays at Cairo Airport.",
      },
      {
        q: "Can you clear air cargo that another supplier already shipped?",
        a: "Yes. Our Cairo Airport customs team can handle standalone destination clearance and final delivery once we review the Air Waybill and commercial invoice set.",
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
    cardDesc: "Licensed Egyptian customs brokerage covering NAFEZA, Sea & Air ACI/ACID, CargoX, GOEIC, and tariff classification across ports and airports.",
    heroSubtitle: "Disciplined Egyptian customs brokerage across Alexandria, Port Said, Damietta, Sokhna, and Cairo Airport—backed by live 6-stage milestone visibility.",
    heroImage: "/service-images/optimized/customs-clearance-hero.webp",
    heroImageMobile: "/service-images/optimized/customs-clearance-hero-mobile.webp",
    stripImage: "/service-images/optimized/customs-clearance-strip.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/sea-freight-gallery-1.webp",
        alt: "Container terminal clearance operations at Egyptian maritime port",
      },
      {
        src: "/service-images/optimized/air-freight-hero.webp",
        alt: "Cairo Airport air cargo customs clearance coordination",
      },
    ],
    leadTitle: "Local Regulatory Mastery Paired With Live Clearance Visibility",
    leadSummary:
      "In Egypt, customs preparation determines whether cargo clears smoothly or accumulates costly port storage and demurrage. Tact Freight combines experienced Cairo and port-side customs specialists with structured digital stage tracking in our Tracking portal.",
    idealFor: [
      "Egyptian importers navigating NAFEZA, ACID registration, CargoX uploads, and GOEIC inspections",
      "Automotive, spare-parts, industrial machinery, and commercial goods distributors",
      "Exporters managing commercial export filings and certificates of origin",
      "International forwarders requiring a dependable Egyptian destination clearance broker",
    ],
    capabilities: [
      {
        title: "NAFEZA & ACI / ACID Support",
        desc: "Pre-shipment guidance and document alignment for Egypt's NAFEZA single window, CargoX submission, and Sea/Air ACID filings.",
      },
      {
        title: "HS Code & Tariff Classification",
        desc: "Careful Harmonized System (HS) review and trade-agreement verification (including EUR.1 / regional agreements where applicable).",
      },
      {
        title: "Document Audit & Pre-Check",
        desc: "Thorough review of commercial invoices, packing lists, B/Ls or AWBs, and origin certificates to eliminate filing discrepancies.",
      },
      {
        title: "GOEIC & Regulatory Coordination",
        desc: "Coordinated inspection scheduling and compliance support for regulated industrial, electrical, automotive, and commercial commodities.",
      },
      {
        title: "Multi-Port & Airport Coverage",
        desc: "Operational clearance presence across Alexandria, Dekheila, Port Said, Damietta, Ain Sokhna, and Cairo International Airport.",
      },
      {
        title: "6-Stage Digital Portal Visibility",
        desc: "Corporate clients track clearance milestones, download shared customs documents, and review bilingual EN/AR statements in Tracking.",
      },
    ],
    specsTitle: "Egyptian Customs Scope & Covered Gateways",
    specs: [
      { label: "Regulatory Systems", value: "NAFEZA · Sea & Air ACI · CargoX · GOEIC" },
      { label: "Sea Port Coverage", value: "Alexandria · Dekheila · Port Said · Damietta · Sokhna" },
      { label: "Air Cargo Coverage", value: "Cairo International Airport (CAI)" },
      { label: "Client Visibility", value: "Live 6-Stage Milestones + Bilingual Statements" },
    ],
    workflowTitle: "Our Structured 6-Stage Clearance Workflow",
    workflow: [
      {
        step: "01",
        title: "Pre-Arrival Audit & Delivery Order (D/O)",
        desc: "We verify incoming shipping documents, ACID alignment, and shipping-line or airline Delivery Order release.",
      },
      {
        step: "02",
        title: "Customs Declaration Filing (NAFEZA)",
        desc: "Accurate HS classification, valuation review, and electronic declaration registration across the relevant port customs center.",
      },
      {
        step: "03",
        title: "Inspection & Regulatory Approvals",
        desc: "Physical examination attendance, GOEIC or specialized agency coordination, and prompt resolution of customs queries.",
      },
      {
        step: "04",
        title: "Final Release, Accounting & Gate-Out",
        desc: "Duty settlement coordination, final release issuance, transparent bilingual statements, and dispatch to inland transport.",
      },
    ],
    bannerEyebrow: "Licensed Egyptian Customs Operations",
    bannerTitle: "Clearer Preparation. Fewer Terminal Delays. Full Accountability.",
    bannerText:
      "Every clearance file is tracked step-by-step from pre-arrival verification to final port release.",
    faqs: [
      {
        q: "When should we share documents with Tact Freight for Egyptian customs clearance?",
        a: "Ideally before shipment loading so our customs desk can verify HS codes, commercial invoice details, and NAFEZA / ACID / CargoX readiness before the carrier departs.",
      },
      {
        q: "Can we track our customs clearance status online?",
        a: "Yes. Active corporate clients log into Tact Freight's Tracking portal to monitor live clearance milestones, download shared documents, receive automated email updates, and view bilingual English/Arabic statements.",
      },
      {
        q: "Do you handle standalone customs clearance if freight was booked directly with a carrier?",
        a: "Yes. We handle both integrated freight-plus-clearance files and standalone Egyptian import or export brokerage across major sea ports and Cairo Airport.",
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
    cardDesc: "Full Truckload (FTL), Less than Truckload (LTL), and container haulage connecting Egyptian ports with Cairo and industrial zones.",
    heroSubtitle: "Coordinated container haulage, FTL, and LTL road transport from Egyptian ports and airports to factories and warehouses nationwide.",
    heroImage: "/service-images/optimized/inland-transport-hero.webp",
    heroImageMobile: "/service-images/optimized/inland-transport-hero-mobile.webp",
    stripImage: "/service-images/optimized/inland-transport-strip.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/inland-transport-gallery-1.webp",
        alt: "Commercial freight trucks transporting cargo along Egyptian highway corridor",
      },
      {
        src: "/service-images/optimized/inland-transport-gallery-2.webp",
        alt: "Inland container haulage connecting maritime terminals with industrial zones",
      },
    ],
    leadTitle: "Reliable Port Gate-Out to Factory Door Execution Across Egypt",
    leadSummary:
      "Moving cargo smoothly out of Egyptian terminals requires synchronized customs release, gate scheduling, and reliable road capacity. Tact Freight coordinates container haulage and commercial trucking across Egypt's primary industrial hubs.",
    idealFor: [
      "Factories located in 10th of Ramadan, 6th of October, Sadat City, Borg El Arab, Obour, Badr, and SCZONE",
      "Importers needing fast port-to-warehouse container drayage and empty container return",
      "Distributors scheduling multi-drop or consolidated LTL domestic moves",
      "Industrial buyers requiring flatbed or lowbed heavy equipment transport",
    ],
    capabilities: [
      {
        title: "Container Drayage & Empty Return",
        desc: "Coordinated 20' and 40' container haulage from port gate-out to unloading site and timely empty-container return to depot.",
      },
      {
        title: "Full Truckload (FTL)",
        desc: "Dedicated commercial vehicles for palletized, loose, or bulk cargo moving directly between facilities and ports.",
      },
      {
        title: "Less than Truckload (LTL)",
        desc: "Economical scheduled road transport for smaller commercial consignments and Cairo Airport cargo transfers.",
      },
      {
        title: "Flatbed & Lowbed Trailers",
        desc: "Specialized trailer equipment for oversized machinery, steel structures, and out-of-gauge industrial shipments.",
      },
      {
        title: "Synchronized Port Dispatch",
        desc: "Direct handoff between our customs brokerage team and dispatch coordinators immediately upon customs release.",
      },
      {
        title: "Delivery Confirmation & Updates",
        desc: "Proactive milestone notifications from terminal loading through verified warehouse receipt.",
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
        title: "Vehicle & Equipment Planning",
        desc: "Right-sizing chassis, enclosed truck, or heavy trailer capacity based on cargo weight, dimensions, and unloading dock.",
      },
      {
        step: "02",
        title: "Customs-Linked Gate Dispatch",
        desc: "Truck assignment synchronized directly with customs release so containers exit the terminal promptly.",
      },
      {
        step: "03",
        title: "Transit Coordination",
        desc: "Active dispatch communication and route timing from port exit to your factory or distribution center.",
      },
      {
        step: "04",
        title: "Unloading & Empty Container Return",
        desc: "Verified Proof of Delivery (POD) and prompt empty-container return to avoid shipping-line detention charges.",
      },
    ],
    bannerEyebrow: "Nationwide Egypt Road Network",
    bannerTitle: "Connecting Every Egyptian Port to Your Factory Floor",
    bannerText:
      "Synchronized inland haulage serving Greater Cairo, Alexandria, Delta, and Suez Canal industrial zones.",
    faqs: [
      {
        q: "Do you handle empty container return after unloading?",
        a: "Yes. For FCL deliveries, we coordinate both port gate-out haulage and empty container return to the designated shipping line depot to help protect against detention charges.",
      },
      {
        q: "Can inland transport be bundled with sea freight and customs clearance?",
        a: "Yes. Bundling all three under Tact Freight removes handoff friction between broker and trucker and provides one accountable operational contact.",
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
    cardDesc: "Bonded and non-bonded storage options, consolidation, inventory coordination, labeling, and commercial distribution support in Egypt.",
    heroSubtitle: "Flexible bonded and non-bonded storage, consolidation, and value-added cargo preparation supporting Egyptian supply chains.",
    heroImage: "/service-images/optimized/warehousing.webp",
    heroImageMobile: "/service-images/optimized/warehousing.webp",
    stripImage: "/service-images/optimized/warehousing-strip.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/warehouse-gallery-1.webp",
        alt: "Organized commercial warehouse pallet racking and inventory aisle",
      },
      {
        src: "/service-images/optimized/warehouse-gallery-2.webp",
        alt: "Cargo consolidation, packaging, and dispatch staging operations",
      },
    ],
    leadTitle: "Flexible Storage & Consolidation Aligned With Your Import Flow",
    leadSummary:
      "Whether holding cargo prior to phased customs release, consolidating multi-supplier export orders, or staging commercial stock for Egyptian distribution, Tact Freight coordinates storage solutions matched to your shipment schedule.",
    idealFor: [
      "Importers managing staggered commercial releases or seasonal stock buffers",
      "Distributors consolidating multi-SKU deliveries before regional dispatch",
      "Exporters needing cargo palletization, labeling, and container stuffing",
      "Project shippers staging equipment prior to job-site delivery windows",
    ],
    capabilities: [
      {
        title: "Bonded & Non-Bonded Options",
        desc: "Storage coordination tailored to duty-deferred bonded requirements or cleared commercial inventory.",
      },
      {
        title: "Consolidation & Deconsolidation",
        desc: "Container devanning, multi-consignee sorting, and export LCL/FCL consolidation.",
      },
      {
        title: "Packaging, Palletizing & Labeling",
        desc: "Export-ready crating, shrink-wrapping, barcode/shipping-mark labeling, and cargo inspection prep.",
      },
      {
        title: "Inventory Visibility & Reporting",
        desc: "Structured inbound/outbound tallies, damage inspection reporting, and clear stock release documentation.",
      },
      {
        title: "Cross-Docking Coordination",
        desc: "Rapid transfer from incoming maritime or air loads to outbound domestic delivery vehicles.",
      },
      {
        title: "Integrated Distribution",
        desc: "Seamless dispatch from storage directly into Egyptian road transport networks.",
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
        desc: "Reviewing cargo type, pallet volume, bonded status, duration, and handling requirements.",
      },
      {
        step: "02",
        title: "Receiving & Condition Check",
        desc: "Tallied inbound unloading, cargo inspection, and documented receipt confirmation.",
      },
      {
        step: "03",
        title: "Storage & Value-Added Prep",
        desc: "Organized staging, consolidation, repacking, or labeling per your commercial specifications.",
      },
      {
        step: "04",
        title: "Order Release & Delivery",
        desc: "Scheduled loading and inland dispatch coordinated with your supply chain calendar.",
      },
    ],
    bannerEyebrow: "Storage & Distribution",
    bannerTitle: "Practical Warehousing That Bridges Port Arrival and Market Delivery",
    bannerText:
      "Tailored commercial storage, consolidation, and distribution coordination across key Egyptian hubs.",
    faqs: [
      {
        q: "Can Tact Freight arrange short-term storage while awaiting factory readiness?",
        a: "Yes. We coordinate both short-term transit staging and ongoing commercial storage options based on cargo volume and bonded/non-bonded requirements.",
      },
      {
        q: "Do you support container stuffing and palletization for Egyptian exports?",
        a: "Yes. We coordinate export cargo receiving, palletizing, labeling, container stuffing, and port gate-in.",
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
    cardDesc: "Heavy-lift, out-of-gauge (OOG), breakbulk, route surveys, and multi-modal project cargo coordination for industrial and energy builds.",
    heroSubtitle: "Engineered heavy-lift, breakbulk, and out-of-gauge cargo execution for industrial plants, energy, and infrastructure projects.",
    heroImage: "/service-images/optimized/project-logistics.webp",
    heroImageMobile: "/service-images/optimized/project-logistics.webp",
    stripImage: "/service-images/optimized/project-gallery-1.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/project-gallery-1.webp",
        alt: "Heavy industrial cargo and crane rigging during maritime port discharge",
      },
      {
        src: "/service-images/optimized/project-gallery-2.webp",
        alt: "Out-of-gauge machinery and heavy-lift project logistics coordination",
      },
    ],
    leadTitle: "Methodical Planning for Oversized, High-Value Industrial Moves",
    leadSummary:
      "Industrial machinery, turbines, transformers, and plant relocations cannot rely on standard booking templates. Tact Freight coordinates feasibility checks, specialized breakbulk/flat-rack ocean capacity, port lifting, customs exemptions or permits, and heavy-haul delivery.",
    idealFor: [
      "EPC contractors delivering energy, manufacturing, and infrastructure equipment into Egypt",
      "Industrial plants importing complete production lines or heavy CNC/assembly machinery",
      "Overseas project forwarders requiring an experienced Egyptian port-to-site execution partner",
    ],
    capabilities: [
      {
        title: "Out-of-Gauge (OOG) & Breakbulk",
        desc: "Flat-rack, open-top, and conventional breakbulk maritime chartering and port stevedoring coordination.",
      },
      {
        title: "Route & Site Feasibility Surveys",
        desc: "Bridge clearance, axle-load, turning-radius, and road permit assessment prior to port discharge.",
      },
      {
        title: "Heavy-Lift & Crane Coordination",
        desc: "Direct vessel-to-trailer hook discharge, port lashing verification, and specialized rigging support.",
      },
      {
        title: "Multi-Modal Sequencing",
        desc: "Synchronizing multi-lot ocean, air, and road arrivals with phased engineering installation schedules.",
      },
      {
        title: "Project Customs & Permits",
        desc: "Dedicated customs preparation for industrial machinery, split shipments, and regulatory clearances.",
      },
      {
        title: "Single-Point Project Desk",
        desc: "Clear operational reporting across engineering teams, suppliers, port authorities, and hauliers.",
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
        title: "Technical Drawing & Spec Review",
        desc: "Evaluating piece weights, center of gravity, lifting points, and dimensions before booking carrier equipment.",
      },
      {
        step: "02",
        title: "Route Survey & Regulatory Prep",
        desc: "Confirming Egyptian port discharge capability, road permits, customs classification, and heavy-trailer routing.",
      },
      {
        step: "03",
        title: "Supervised Port Discharge",
        desc: "On-site attendance during vessel unloading, lashing removal, and specialized heavy-trailer loading.",
      },
      {
        step: "04",
        title: "Escorted Delivery to Project Site",
        desc: "Coordinated transport and scheduled handover aligned with your site crane and installation crew.",
      },
    ],
    bannerEyebrow: "Industrial & Heavy-Lift Specialists",
    bannerTitle: "Engineered Execution From Origin Factory to Egyptian Project Site",
    bannerText:
      "Every oversized lift is planned around safety, regulatory readiness, and installation timing.",
    faqs: [
      {
        q: "What information should we send for a project cargo quotation?",
        a: "Share packing dimensions (L×W×H), individual piece weights, lifting drawings if available, origin/destination ports, and target site delivery window.",
      },
      {
        q: "Can Tact Freight handle multi-lot industrial production line imports?",
        a: "Yes. We coordinate phased shipments, customs documentation continuity across lots, and synchronized port-to-factory deliveries.",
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
    cardDesc: "Roll-on/Roll-off maritime shipping and Egyptian port clearance for passenger vehicles, commercial fleets, and wheeled or tracked machinery.",
    heroSubtitle: "Dedicated Roll-on/Roll-off maritime transport and automotive port clearance across Egypt's specialized vehicle terminals.",
    heroImage: "/service-images/optimized/roro-card.webp",
    heroImageMobile: "/service-images/optimized/roro-card.webp",
    stripImage: "/service-images/optimized/roro-strip.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/roro-card.webp",
        alt: "Roll-on Roll-off vessel ramp loading commercial vehicles and machinery",
      },
      {
        src: "/service-images/optimized/roro-strip.webp",
        alt: "Automotive and rolling machinery prepared for maritime RoRo shipment",
      },
    ],
    leadTitle: "Specialized Rolling Cargo & Automotive Logistics Expertise",
    leadSummary:
      "Tact Freight brings deep operational familiarity with Egypt's automotive and heavy-machinery supply chains—coordinating RoRo vessel bookings, lashing and terminal inspection, customs release, and carrier distribution.",
    idealFor: [
      "Automotive distributors, OEMs, and commercial vehicle fleet importers",
      "Construction, agricultural, and mining machinery dealers",
      "Shippers moving self-propelled or Mafis-towable oversized wheeled/tracked equipment",
    ],
    capabilities: [
      {
        title: "Passenger & Commercial Fleets",
        desc: "Dedicated RoRo vessel space for cars, buses, vans, and commercial trucks with disciplined terminal handling.",
      },
      {
        title: "Heavy Wheeled & Tracked Machinery",
        desc: "Excavators, loaders, cranes, tractors, and industrial equipment loaded directly via vessel ramps or roll-trailers.",
      },
      {
        title: "Automotive Customs Compliance",
        desc: "Experienced Egyptian customs documentation handling for vehicle imports, homologation paperwork, and spare-parts supply chains.",
      },
      {
        title: "Port Terminal Coordination",
        desc: "Operational supervision across Egyptian RoRo gateways including Alexandria and Port Said automotive terminals.",
      },
      {
        title: "Condition Inspection & Securing",
        desc: "Pre-loading and discharge condition tallies alongside verified vessel lashing standards.",
      },
      {
        title: "Car-Carrier & Lowbed On-Forwarding",
        desc: "Coordinated inland delivery from port compound directly to dealer compounds, warehouses, or project sites.",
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
        title: "Unit Dimensions & Vessel Booking",
        desc: "Confirming unit dimensions, curb weights, driveability, and RoRo sailing space from Asia, Europe, or regional hubs.",
      },
      {
        step: "02",
        title: "Documentation & Pre-Arrival Clearance",
        desc: "Auditing chassis/VIN lists, commercial invoices, certificates of origin, and Egypt ACID filings ahead of arrival.",
      },
      {
        step: "03",
        title: "Terminal Discharge & Tally",
        desc: "Supervised port discharge, compound tally, and customs inspection coordination.",
      },
      {
        step: "04",
        title: "Release & Final Delivery",
        desc: "Prompt customs release and organized car-carrier or lowbed dispatch to your facility.",
      },
    ],
    bannerEyebrow: "Automotive & Rolling Equipment",
    bannerTitle: "Drive-On Simplicity Backed by Experienced Egyptian Port Execution",
    bannerText:
      "Trusted handling for passenger vehicles, commercial fleets, and heavy wheeled or tracked machinery.",
    faqs: [
      {
        q: "When is RoRo better than containerized shipping for vehicles or machinery?",
        a: "RoRo eliminates container stuffing/unstuffing costs and handles oversized heights or widths that do not fit standard 40' containers, making it ideal for fleets and heavy self-propelled machinery.",
      },
      {
        q: "Can Tact Freight handle both RoRo vehicles and containerized automotive spare parts?",
        a: "Yes. Many automotive clients combine RoRo vehicle imports with FCL/LCL ocean and urgent air spare-parts shipments under one Tact Freight account.",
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
    cardDesc: "Egyptian import/export regulatory advisory, NAFEZA & ACI readiness, HS tariff guidance, Incoterms® planning, and route optimization.",
    heroSubtitle: "Practical Egyptian trade compliance, customs readiness, and supply chain advisory helping businesses ship with fewer surprises.",
    heroImage: "/service-images/optimized/consultancy.webp",
    heroImageMobile: "/service-images/optimized/consultancy.webp",
    stripImage: "/service-images/optimized/consultancy-strip.webp",
    galleryImages: [
      {
        src: "/service-images/optimized/consultancy.webp",
        alt: "Trade compliance and supply chain planning desk",
      },
      {
        src: "/service-images/optimized/consultancy-strip.webp",
        alt: "International freight corridor evaluation and regulatory advisory",
      },
    ],
    leadTitle: "Prevent Costly Shipping & Customs Mistakes Before Cargo Moves",
    leadSummary:
      "Most expensive port delays start weeks before a vessel sails—with mismatched Incoterms, missing GOEIC registrations, incomplete CargoX documents, or suboptimal transport modes. Tact Freight's advisory desk equips procurement and supply chain teams with grounded, actionable Egyptian trade guidance.",
    idealFor: [
      "Companies launching new product imports into Egypt or opening new supplier countries",
      "Procurement teams reviewing Incoterms® 2020 trade terms (FOB, CIF, EXW, DAP) to control landed costs",
      "Supply chain managers evaluating sea vs. air vs. multi-modal shipping economics",
      "Overseas exporters and agents needing clarity on Egyptian NAFEZA / ACI compliance before dispatch",
    ],
    capabilities: [
      {
        title: "NAFEZA, ACI & GOEIC Readiness",
        desc: "Pre-shipment compliance checklists and document verification aligned with Egyptian customs procedures.",
      },
      {
        title: "HS Classification & Trade Agreements",
        desc: "Structured tariff review and documentation guidance for applicable preferential origin certificates.",
      },
      {
        title: "Incoterms® & Risk Allocation",
        desc: "Practical advice on choosing supplier terms that protect buyer control over freight rates and clearance timing.",
      },
      {
        title: "Mode & Corridor Optimization",
        desc: "Evaluating FCL, LCL, air consolidation, and Egyptian port selection to balance lead time and total landed cost.",
      },
      {
        title: "Demurrage & Storage Prevention",
        desc: "Process audits designed to identify documentation bottlenecks and shorten terminal dwell times.",
      },
      {
        title: "Supplier Onboarding Briefings",
        desc: "Clear shipping and invoicing instructions you can send directly to overseas vendors before production ships.",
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
        desc: "Reviewing your commodity profile, origin country, supplier terms, and Egyptian regulatory touchpoints.",
      },
      {
        step: "02",
        title: "Gap & Risk Identification",
        desc: "Flagging potential documentation, licensing, or port-selection bottlenecks prior to purchase-order lock.",
      },
      {
        step: "03",
        title: "Actionable Shipping Playbook",
        desc: "Clear document checklist, recommended routing/mode, and supplier invoicing guidance.",
      },
      {
        step: "04",
        title: "Optional End-to-End Execution",
        desc: "Transition seamlessly into freight forwarding and customs execution with Tact Freight's operations desk.",
      },
    ],
    bannerEyebrow: "Practical Trade Intelligence",
    bannerTitle: "Informed Decisions Before Departure Save Weeks at the Port",
    bannerText:
      "Grounded operational advisory rooted in day-to-day Egyptian freight forwarding and customs execution.",
    faqs: [
      {
        q: "Can we consult Tact Freight before finalizing our overseas supplier contract?",
        a: "Yes—in fact, reviewing Incoterms, document requirements, and Egypt regulatory prerequisites before signing or opening an L/C is the best way to avoid costly amendments later.",
      },
      {
        q: "Is regulatory guidance a substitute for official Customs Authority rulings?",
        a: "Our advisory provides practical operational guidance based on current Egyptian customs workflows; final tariff assessments and regulatory determinations always rest with the Egyptian Customs Authority and relevant ministries.",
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
