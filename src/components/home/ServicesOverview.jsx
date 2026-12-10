import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const services = [
  {
    title: "Sea Freight",
    desc: "FCL, LCL & oversized cargo across major global lanes.",
    path: "/services/sea-freight",
    img: "/service-images/optimized/sea-freight-hero.webp",
  },
  {
    title: "Air Freight",
    desc: "Express, consolidated & time-critical air cargo solutions.",
    path: "/services/air-freight",
    img: "/service-images/optimized/air-freight-hero.webp",
  },
  {
    title: "Inland Transport",
    desc: "Nationwide road transport connecting Egyptian ports and industrial zones.",
    path: "/services/inland-transport",
    img: "/service-images/optimized/inland-transport-hero.webp",
  },
  {
    title: "Customs Clearance",
    desc: "Expert documentation, compliance & customs clearance across Egypt.",
    path: "/services/customs-clearance",
    img: "/service-images/optimized/customs-clearance-hero.webp",
  },
  {
    title: "Warehousing",
    desc: "Storage, consolidation & distribution support in Egypt.",
    path: "/services/warehousing",
    img: "/service-images/optimized/warehousing.webp",
  },
  {
    title: "Project Logistics",
    desc: "Complex, large-scale project cargo & heavy-lift solutions.",
    path: "/services/project-logistics",
    img: "/service-images/optimized/project-logistics.webp",
  },
  {
    title: "RoRo Services",
    desc: "Roll-on/Roll-off transport for vehicles & heavy machinery.",
    path: "/services/roro",
    img: "/service-images/optimized/roro-card.webp",
  },
  {
    title: "Consultancy",
    desc: "Trade advisory, supply chain optimization & compliance.",
    path: "/services/consultancy",
    img: "/service-images/optimized/consultancy.webp",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          label="Our Services"
          title="End-to-End Logistics Solutions"
          description="From port to door, we manage every link in your supply chain with precision and care."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((svc) => (
            <Link
              key={svc.title}
              to={svc.path}
              className="group block bg-card border border-border rounded-xl overflow-hidden h-full hover:shadow-xl hover:border-accent/25 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-44 overflow-hidden relative">
                <img
                  src={svc.img}
                  alt={svc.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
              </div>
              <div className="p-5">
                <div className="w-6 h-px bg-accent mb-3 group-hover:w-10 transition-all duration-300" aria-hidden="true" />
                <h3 className="text-base font-semibold text-primary mb-1.5">{svc.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{svc.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm text-accent font-medium group-hover:translate-x-1 transition-transform">
                  Learn more <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
