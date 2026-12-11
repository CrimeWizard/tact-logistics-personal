import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";
import LogoRail from "../shared/LogoRail";
import { clientLogos, shippingLineLogos } from "../../lib/companyLogos";

export default function PartnersStrip() {
  return (
    <section className="py-20 md:py-24 bg-background relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="Carriers & Corporate Clients"
          title="Backed by the World's Leading Shipping Lines"
          description="Working alongside major international ocean carriers and corporate importers, exporters, and manufacturers across Egypt."
        />

        {/* Shipping Line Partners — sleek automatic moving strip */}
        <div className="rounded-3xl border border-border/80 bg-white p-5 sm:p-8 shadow-[0_24px_70px_-46px_rgba(11,19,34,0.35)] mb-8">
          <div className="flex items-center justify-between gap-4 mb-5 px-1">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
              Shipping Line Partners
            </h3>
            <span className="text-xs font-semibold text-muted-foreground hidden sm:inline">
              Global FCL · LCL · RoRo Coverage
            </span>
          </div>
          <LogoRail
            items={shippingLineLogos}
            duration={42}
            backgroundTone="card"
            label="Shipping line partners"
          />
        </div>

        {/* Key Corporate Clients — opposing sleek automatic moving strip */}
        <div className="rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/5 via-white to-accent/5 p-5 sm:p-8 shadow-[0_24px_70px_-46px_rgba(220,30,30,0.3)]">
          <div className="flex items-center justify-between gap-4 mb-5 px-1">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
              Trusted by Industry Leaders
            </h3>
            <Link
              to="/company"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-accent transition-colors"
            >
              View Global Networks
              <ArrowRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            </Link>
          </div>
          <LogoRail
            items={clientLogos}
            duration={36}
            reverse
            accent
            backgroundTone="card"
            label="Key corporate clients"
          />
        </div>
      </div>
    </section>
  );
}
