import React from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import { ArrowRight } from "lucide-react";
import CTASection from "../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/sea-freight-hero.webp";

const services = [
  {
    title: "Sea Freight",
    desc: "FCL, LCL & oversized cargo across major global trade lanes. We leverage our partnerships with international carriers to coordinate reliable schedules.",
    path: "/services/sea-freight",
    img: "/service-images/optimized/sea-freight-hero.webp",
  },
  {
    title: "Air Freight",
    desc: "Priority, consolidated & time-critical air cargo solutions. From urgent shipments to regular consolidations, we deliver dependable air cargo handling.",
    path: "/services/air-freight",
    img: "/service-images/optimized/air-freight-hero.webp",
  },
  {
    title: "Inland Transport",
    desc: "Nationwide trucking across Egypt connecting ports, airports, cities, and industrial zones with coordinated door-to-door execution.",
    path: "/services/inland-transport",
    img: "/service-images/optimized/inland-transport-hero.webp",
  },
  {
    title: "Customs Clearance",
    desc: "Expert documentation, regulatory compliance, and customs clearance services across Egyptian ports and airports.",
    path: "/services/customs-clearance",
    img: "/service-images/optimized/customs-clearance-hero.webp",
  },
  {
    title: "Warehousing & Distribution",
    desc: "Bonded and non-bonded storage options with inventory management, packaging, labeling, and consolidation support.",
    path: "/services/warehousing",
    img: "/service-images/optimized/warehousing.webp",
  },
  {
    title: "Project Logistics",
    desc: "Complex project cargo handling, heavy-lift solutions, and coordinated logistics for large-scale industrial shipments.",
    path: "/services/project-logistics",
    img: "/service-images/optimized/project-logistics.webp",
  },
  {
    title: "RoRo Services",
    desc: "Roll-on/Roll-off transport solutions for vehicles, heavy machinery, and oversized rolling equipment.",
    path: "/services/roro",
    img: "/service-images/optimized/roro-card.webp",
  },
  {
    title: "Consultancy & Advisory",
    desc: "Trade route evaluation, regulatory advisory, supply chain consulting, and compliance guidance.",
    path: "/services/consultancy",
    img: "/service-images/optimized/consultancy.webp",
  },
];

export default function Services() {
  return (
    <>
      <PageHero title="Our Services" subtitle="Comprehensive logistics solutions tailored for global trade." image={HERO_IMG} />

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="What We Offer"
            title="Full-Spectrum Freight Forwarding"
            description="From origin to destination, we manage every element of your supply chain with expertise and precision."
          />
          <div className="space-y-5">
            {services.map((svc) => (
              <div key={svc.title}>
                <Link
                  to={svc.path}
                  className="group grid md:grid-cols-[320px_1fr] bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-accent/25 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="h-52 md:h-auto overflow-hidden relative">
                    <img
                      src={svc.img}
                      alt={svc.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[200px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20 md:to-card/30" />
                  </div>
                  <div className="p-8 md:p-9 flex flex-col justify-center">
                    <div className="w-8 h-px bg-accent mb-4 group-hover:w-14 transition-all duration-300" aria-hidden="true" />
                    <h3 className="text-2xl font-bold text-primary mb-3">{svc.title}</h3>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">{svc.desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-[15px] text-accent font-medium group-hover:gap-3 transition-all mt-5">
                      Learn more <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
