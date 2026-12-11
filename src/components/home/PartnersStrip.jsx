import React from "react";
import SectionHeading from "../shared/SectionHeading";
import LogoRail from "../shared/LogoRail";
import { clientLogos, shippingLineLogos } from "../../lib/companyLogos";

export default function PartnersStrip() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Original subtle ambient glow decoration */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeading
          label="Strategic Partnerships"
          title="Backed by the World's Leading Lines"
          description="Working alongside major international carriers and corporate clients across Egypt and global trade lanes."
        />

        {/* Partners animated scrolling rail */}
        <div className="rounded-[28px] border border-border/50 bg-card/85 p-6 sm:p-8 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.55)] backdrop-blur-sm mb-10">
          <h3 className="mb-5 text-center text-[13px] font-bold uppercase tracking-[0.24em] text-foreground/75">
            Shipping Line Partners
          </h3>
          <LogoRail
            items={shippingLineLogos}
            duration={42}
            backgroundTone="card"
            label="Shipping line partners"
          />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-border/60" />
          <span className="text-[13px] font-bold uppercase tracking-[0.22em] text-foreground/75 px-3">
            Key Clients
          </span>
          <div className="flex-1 h-px bg-border/60" />
        </div>

        {/* Clients animated opposing rail */}
        <div className="rounded-[28px] border border-accent/15 bg-gradient-to-br from-accent/10 via-background to-accent/5 p-6 sm:p-8 shadow-[0_24px_80px_-48px_rgba(239,68,68,0.4)]">
          <h3 className="mb-5 text-center text-[13px] font-bold uppercase tracking-[0.24em] text-accent">
            Trusted by Industry Leaders
          </h3>
          <LogoRail
            items={clientLogos}
            duration={36}
            reverse
            accent
            backgroundTone="background"
            label="Key corporate clients"
          />
        </div>
      </div>
    </section>
  );
}
