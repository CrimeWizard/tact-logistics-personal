import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import LogoRail from "../components/shared/LogoRail";
import CTASection from "../components/home/CTASection";
import { shippingLineLogos, clientLogos } from "../lib/companyLogos";
import { NETWORK_MEMBERSHIPS } from "../data/siteConfig";

const HERO_IMG = "/service-images/optimized/partners-clients-hero.webp";

export default function Company() {
  return (
    <>
      <PageHero
        eyebrow="Partners & Clients"
        title="Shipping Lines, Global Networks & Clients"
        subtitle="International ocean carriers, freight forwarder federations, and corporate shippers working with Tact Freight."
        image={HERO_IMG}
        breadcrumb="Partners & Clients"
        cta={{ label: "Contact Our Team", to: "/contact" }}
      />

      {/* Shipping Line Partners */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Ocean Carriers"
            title="Global Shipping Line Relationships"
            description="Multi-carrier access supporting FCL, LCL, reefer, and RoRo sailings into Egyptian ports."
          />
          <LogoRail
            items={shippingLineLogos}
            duration={40}
            backgroundTone="background"
            label="Shipping line partners"
          />
        </div>
      </section>

      {/* International Networks & Accreditations */}
      <section className="py-16 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Global Networks"
            title="International Forwarder Affiliations"
            description="Memberships across established international logistics federations supporting coordinated origin and destination handling."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {NETWORK_MEMBERSHIPS.map((n) => (
              <div
                key={n.name}
                className="bg-background/50 border border-border rounded-lg p-6"
              >
                <div
                  className={
                    n.darkBg
                      ? "inline-flex h-14 items-center justify-start rounded-md bg-primary px-3.5 py-2 mb-4"
                      : "flex h-14 items-center justify-start mb-4"
                  }
                >
                  <img
                    src={n.logo}
                    alt={`${n.name} logo`}
                    className={`${n.logoClassName ?? "max-h-10"} w-auto max-w-full object-contain`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-base font-extrabold text-primary mb-0.5">{n.name}</h3>
                <p className="text-xs text-[#c41717] font-bold mb-2">{n.full}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Clients */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Corporate Shippers"
            title="Selected Corporate Clients"
            description="Supporting importers, exporters, automotive distributors, and industrial manufacturers across Egypt."
          />
          <LogoRail
            items={clientLogos}
            duration={36}
            reverse
            backgroundTone="background"
            label="Key corporate clients"
          />

          {/* Compact Overseas Agent Partnership Strip */}
          <div className="mt-12 rounded-lg bg-primary text-white p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-l-4 border-accent">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-bright mb-1.5">
                International Freight Agents
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Need a Destination Agent in Egypt?
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                We support overseas forwarders with Egyptian customs clearance, DDU/DAP handoffs, port-to-door delivery, and export routing across Alexandria, Port Said, Damietta, Sokhna, and Cairo Airport.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-accent hover:bg-[#be1818] px-5 py-3 text-sm font-bold text-white transition-colors"
              >
                Connect With Our Desk
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services/customs-clearance"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 hover:border-white px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                Egypt Clearance Scope
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
