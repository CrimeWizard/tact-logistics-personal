import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import CTASection from "../components/home/CTASection";
import { CONTACT_INFO, EGYPT_GATEWAYS, KEY_METRICS, TRACKING_ENTRY } from "../data/siteConfig";

const HERO_IMG = "/service-images/optimized/sea-freight-hero.webp";
const HERO_IMG_MOBILE = "/service-images/optimized/sea-freight-hero-mobile.webp";
const OPS_PHOTO = "/service-images/optimized/air-freight-hero.webp";

const values = [
  {
    title: "Regulatory Discipline",
    desc: "Careful HS classification, ACI/NAFEZA preparation, and commercial document review before cargo loads.",
  },
  {
    title: "Direct Accountability",
    desc: "One Cairo desk following every booking from overseas origin through Egyptian port release and factory delivery.",
  },
  {
    title: "Transparent Communication",
    desc: "Proactive milestone reporting paired with live authenticated client access inside Tact Tracking.",
  },
  {
    title: "Long-Term Relationships",
    desc: "Built around repeat corporate importers, manufacturers, distributors, and overseas freight agents.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Tact Freight"
        title="Cairo Freight Forwarding & Egyptian Customs Execution"
        subtitle="Headquartered in Nasr City, Cairo, serving corporate importers, exporters, and international freight agents across sea, air, and land."
        image={HERO_IMG}
        mobileImage={HERO_IMG_MOBILE}
        breadcrumb="About Us"
        cta={{ label: "Request a Quote", to: "/quote" }}
      />

      {/* Company Overview */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-border bg-primary aspect-[4/3]">
                <img
                  src={OPS_PHOTO}
                  alt="Tact Freight international air and ocean freight operations"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c41717] mb-2">
                Who We Are
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight leading-[1.15]">
                Practical Logistics Execution Across Egypt&apos;s Trade Gateways
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                Tact Freight is an Egyptian freight forwarding and licensed customs clearance company operating from Nasr City, Cairo. We coordinate international ocean, air, RoRo, and overland shipments alongside local customs brokerage and final delivery.
              </p>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                By uniting carrier coordination, Egyptian port compliance, and authenticated online shipment tracking under one accountable operations desk, we help supply chain teams move cargo predictably without avoidable port delays.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-border">
                {KEY_METRICS.map((item) => (
                  <div key={item.label}>
                    <div className="text-2xl font-extrabold text-primary tabular-nums">{item.num}</div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground mt-0.5">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Egyptian Gateways & Headquarters */}
      <section className="py-16 bg-background border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Operational Footprint"
            title="Egyptian Ports, Airports & Cairo Headquarters"
            description="Active freight forwarding and customs clearance coordination across Egypt's primary commercial gateways."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EGYPT_GATEWAYS.map((gw) => (
              <div key={gw.name} className="bg-white border border-border rounded-lg p-5">
                <h3 className="text-base font-extrabold text-primary">{gw.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{gw.type}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white border border-border rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#c41717] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-primary">Cairo Headquarters</p>
                <p className="text-sm text-muted-foreground">{CONTACT_INFO.addressLine}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent transition-colors"
              >
                Contact Cairo Desk
                <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />
              </Link>
              <a
                href={TRACKING_ENTRY.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-portal hover:underline"
              >
                Open {TRACKING_ENTRY.label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Operating Standards"
            title="How Our Team Approaches Every Shipment"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-accent pt-4">
                <h3 className="text-base font-extrabold text-primary mb-1.5">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
