import React from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import CTASection from "../components/home/CTASection";

const HERO_IMG = "/service-images/why us & industries.jpg";

const pillars = [
  {
    title: "Supply Chain Simplification",
    image: "/service-images/supply_chain.jpg",
    desc: "We break down the complexity of global logistics into a streamlined, single-source solution. From booking to delivery, our integrated approach reduces handoff friction across your supply chain.",
  },
  {
    title: "Professional Credibility",
    image: "/service-images/professional_credibility.jpg",
    desc: "With decades of combined experience, our team brings deep industry knowledge and a proven track record built on consistent delivery and transparent communication.",
  },
  {
    title: "Integrated Solutions",
    image: "/service-images/Integrated Solutions.jpg",
    desc: "Under one roof: freight forwarding, customs clearance, warehousing, inland transport, and advisory services — supporting coordinated timelines and reduced handling risk.",
  },
  {
    title: "Technology-Enabled Efficiency",
    image: "/service-images/Technology-Enabled Efficiency.jpg",
    desc: "We use practical digital tools for shipment milestone visibility, shared documentation, and responsive client reporting to keep operations teams informed.",
  },
  {
    title: "Global Partnerships",
    image: "/service-images/Global Partnerships.jpg",
    desc: "Our relationships with major shipping lines and international forwarding networks — including Maersk, CMA CGM, MSC, and Hapag-Lloyd — support global trade-lane coverage.",
  },
];

const industries = [
  {
    title: "Automotive & Heavy Machinery",
    points: [
      "Specialized transport for vehicles via RoRo and containerized shipping",
      "Heavy machinery logistics for construction and industrial equipment",
      "Experience handling automotive and spare-parts supply chains in Egypt",
      "Compliance coordination for automotive import documentation and clearance",
    ],
  },
  {
    title: "Construction & Infrastructure",
    points: [
      "Project cargo for large-scale infrastructure development",
      "Heavy-lift and out-of-gauge transport solutions",
      "Multi-modal logistics for construction materials and equipment",
      "Site delivery coordination and project scheduling",
    ],
  },
  {
    title: "Retail & Consumer Goods",
    points: [
      "High-volume, fast-moving consumer goods logistics",
      "Warehousing with consolidation and distribution support",
      "Seasonal surge capacity coordination",
      "Port-to-warehouse delivery planning",
    ],
  },
  {
    title: "Pharmaceuticals & Healthcare",
    points: [
      "Temperature-sensitive handling coordination for medical equipment and healthcare cargo",
      "Strict documentation and regulatory preparation",
      "Priority clearance support for urgent healthcare shipments",
      "Specialized carrier selection for controlled shipments",
    ],
  },
  {
    title: "Agriculture & Food Products",
    points: [
      "Reefer container services for perishable goods",
      "Bulk and containerized shipping for agricultural exports",
      "Phytosanitary documentation and compliance coordination",
      "Port-to-market cold chain logistics",
    ],
  },
  {
    title: "Energy & Industrial Projects",
    points: [
      "Turnkey logistics for industrial and energy projects",
      "Heavy-lift transport for turbines, generators, and industrial equipment",
      "Route surveys and engineering feasibility studies",
      "On-site delivery coordination with project stakeholders",
    ],
  },
];

export default function WhyAndIndustries() {
  return (
    <>
      <PageHero
        title="Why Us & Industries"
        subtitle="What sets us apart and the sectors we serve."
        image={HERO_IMG}
      />

      {/* Why Choose Us */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Our Advantage"
            title="What Makes Tact Freight Different"
            description="We coordinate end-to-end freight forwarding and customs clearance built on experience, visibility, and international partnerships."
          />
          <div className="space-y-5">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="group grid md:grid-cols-[260px_1fr] bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-accent/25 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-44 md:h-full min-h-[176px] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/30" />
                </div>
                <div className="p-7 flex flex-col justify-center">
                  <div className="w-8 h-px bg-accent mb-4 group-hover:w-14 transition-all duration-300" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Industry Expertise"
            title="Sector-Specific Solutions"
            description="Tailored logistics coordination addressing the operational and compliance requirements of diverse industries."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="bg-card border border-border/50 rounded-xl p-7 hover:border-accent/25 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-8 h-px bg-accent mb-4" aria-hidden="true" />
                <h3 className="text-lg font-bold text-primary mb-4">{ind.title}</h3>
                <ul className="space-y-2">
                  {ind.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[15px] text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
