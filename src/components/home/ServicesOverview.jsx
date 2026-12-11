import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";
import Reveal from "../shared/Reveal";
import { SERVICES_CATALOG } from "../../data/services";

export default function ServicesOverview() {
  return (
    <section className="py-20 md:py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            label="Core Capabilities"
            title="End-to-End Logistics Solutions"
            description="From overseas port pickup to Egyptian NAFEZA customs clearance and factory-gate delivery."
            centered={false}
            className="mb-0"
          />
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent/80 transition-colors shrink-0 pb-1"
          >
            Compare All 8 Services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_CATALOG.map((svc, idx) => (
            <Reveal key={svc.slug} delay={idx * 45} className="h-full">
              <Link
                to={svc.path}
                className="group flex flex-col bg-white border border-border/80 rounded-2xl overflow-hidden h-full shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-accent/35 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-44 overflow-hidden relative bg-primary">
                  <img
                    src={svc.heroImage}
                    alt={svc.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/75 via-[#0b1322]/15 to-transparent" />
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/15 transition-colors duration-300" />
                  <span className="absolute top-3 left-3 rounded-lg bg-[#0b1322]/80 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                    {svc.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div
                    className="w-7 h-[2px] bg-accent mb-3 group-hover:w-12 transition-all duration-300 rounded-full"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-extrabold text-primary mb-1.5 group-hover:text-accent transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {svc.cardDesc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm text-accent font-bold group-hover:translate-x-1 transition-transform">
                    Explore service <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
