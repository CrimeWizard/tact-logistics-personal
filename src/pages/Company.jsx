import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe2 } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import LogoRail from "../components/shared/LogoRail";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";
import CTASection from "../components/home/CTASection";
import { clientLogos, shippingLineLogos } from "../lib/companyLogos";
import { NETWORK_MEMBERSHIPS } from "../data/siteConfig";

const HERO_IMG = "/service-images/optimized/partners-clients-hero.webp";

export default function Company() {
  return (
    <>
      <PageHero
        eyebrow="Alliances & Trust"
        title="Partners, Global Networks & Clients"
        subtitle="The international shipping lines, freight forwarder federations, and corporate relationships behind Tact Freight's operations."
        image={HERO_IMG}
        breadcrumb="Partners & Clients"
        cta={{ label: "Partner With Tact", to: "/contact" }}
      />

      {/* Shipping Line Partners — automatic moving marquee */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Ocean Carrier Relationships"
            title="Backed by Leading Global Shipping Lines"
            description="Multi-carrier relationships supporting consistent FCL, LCL, and RoRo sailing coverage into Egyptian ports."
          />
          <div className="rounded-3xl border border-border/80 bg-white p-5 sm:p-8 shadow-sm">
            <LogoRail
              items={shippingLineLogos}
              duration={42}
              backgroundTone="card"
              label="Shipping line partners"
            />
          </div>
        </div>
      </section>

      {/* Global Networks & Accreditations */}
      <section className="py-20 md:py-24 bg-white border-y border-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="International Networks"
            title="Globally Connected Forwarder Affiliations"
            description="Our memberships across respected global logistics associations extend reliable origin pickup and destination coordination worldwide."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NETWORK_MEMBERSHIPS.map((n, i) => (
              <Reveal
                key={n.name}
                delay={i * 50}
                className="bg-background/60 border border-border/80 rounded-2xl p-7 hover:bg-white hover:border-accent/30 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <div
                  className={
                    n.darkBg
                      ? "inline-flex h-16 items-center justify-start rounded-xl bg-primary px-4 py-2 mb-5 shadow-sm"
                      : "flex h-16 items-center justify-start px-1 mb-5"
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
                <h3 className="text-lg font-extrabold text-primary mb-1">{n.name}</h3>
                <p className="text-xs text-accent font-bold mb-2.5">{n.full}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{n.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Key Corporate Clients — opposing automatic moving marquee */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Corporate Shippers"
            title="Trusted by Industry Leaders"
            description="Supporting corporate importers, exporters, manufacturers, and distributors across Egypt's core industrial and automotive sectors."
          />
          <div className="rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/5 via-white to-accent/5 p-5 sm:p-8 shadow-sm">
            <LogoRail
              items={clientLogos}
              duration={36}
              reverse
              accent
              backgroundTone="card"
              label="Key corporate clients"
            />
          </div>

          {/* Overseas Agent Collaboration Band */}
          <Reveal className="mt-14 rounded-3xl bg-primary text-white p-8 sm:p-10 border border-white/10 shadow-xl">
            <div className="grid md:grid-cols-[1.3fr_0.7fr] gap-6 items-center">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent-bright mb-3">
                  <Globe2 className="w-4 h-4" aria-hidden="true" />
                  For International Freight Agents
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Looking for a Dependable Destination Partner in Egypt?
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  We cooperate with overseas forwarders on Egyptian customs clearance, DDU/DAP handoffs, port-to-door delivery, and export routing across Alexandria, Port Said, Damietta, Sokhna, and Cairo Airport.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row md:flex-col gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-all"
                >
                  Connect With Our Agency Desk
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services/customs-clearance"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  View Egypt Clearance Scope
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
