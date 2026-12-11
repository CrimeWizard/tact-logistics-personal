import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";
import { SERVICES_CATALOG } from "../../data/services";

export default function ServicesOverview() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeading
            label="Services"
            title="Freight Forwarding & Customs Services"
            description="End-to-end ocean, air, customs brokerage, and inland cargo handling across Egypt's sea ports and Cairo International Airport."
            className="mb-0"
          />
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c41717] hover:underline shrink-0"
          >
            View all services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_CATALOG.map((svc) => (
            <Link
              key={svc.slug}
              to={svc.path}
              className="group flex flex-col bg-white border border-border rounded-lg overflow-hidden hover:border-accent/50 hover:shadow-lg transition-all duration-200"
            >
              <div className="h-44 overflow-hidden bg-primary">
                <img
                  src={svc.heroImage}
                  alt={svc.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-extrabold text-primary mb-1.5 group-hover:text-accent transition-colors">
                  {svc.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {svc.cardDesc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#c41717]">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
