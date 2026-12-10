import React from "react";
import SectionHeading from "../shared/SectionHeading";
import LogoRail from "../shared/LogoRail";
import { shippingLineLogos, clientLogos } from "../../lib/companyLogos";

export default function PartnersStrip() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeading
          label="Strategic Partnerships"
          title="Backed by the World's Leading Lines"
          description="Working alongside major international carriers and corporate clients across Egypt and global trade lanes."
        />

        {/* Partners */}
        <div className="rounded-[28px] border border-border bg-card p-6 sm:p-8 shadow-sm mb-10">
          <h3 className="mb-6 text-center text-[13px] font-bold uppercase tracking-[0.22em] text-primary">
            Shipping Line Partners
          </h3>
          <LogoRail items={shippingLineLogos} />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-border" />
          <span className="text-[13px] font-bold uppercase tracking-[0.22em] text-primary px-3">Key Clients</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Clients */}
        <div className="rounded-[28px] border border-accent/20 bg-gradient-to-br from-accent/10 via-background to-accent/5 p-6 sm:p-8 shadow-sm">
          <h3 className="mb-6 text-center text-[13px] font-bold uppercase tracking-[0.22em] text-accent">
            Trusted by Industry Leaders
          </h3>
          <LogoRail items={clientLogos} accent />
        </div>
      </div>
    </section>
  );
}
