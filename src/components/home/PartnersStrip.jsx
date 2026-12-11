import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";
import LogoRail from "../shared/LogoRail";
import { shippingLineLogos, clientLogos } from "../../lib/companyLogos";

export default function PartnersStrip() {
  return (
    <section className="py-16 md:py-20 bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeading
            label="Carriers & Corporate Clients"
            title="Shipping Line Partners & Trusted Shippers"
            description="Working alongside leading ocean carriers and corporate importers, exporters, and manufacturers across Egypt."
            className="mb-0"
          />
          <Link
            to="/company"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c41717] hover:underline shrink-0"
          >
            View global networks
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground mb-3">
              Shipping Line Partners
            </p>
            <LogoRail
              items={shippingLineLogos}
              duration={40}
              backgroundTone="card"
              label="Shipping line partners"
            />
          </div>

          <div className="pt-6 border-t border-border">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground mb-3">
              Selected Corporate Clients
            </p>
            <LogoRail
              items={clientLogos}
              duration={36}
              reverse
              backgroundTone="card"
              label="Trusted corporate clients"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
