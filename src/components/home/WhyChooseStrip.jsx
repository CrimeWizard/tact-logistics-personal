import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { TRACKING_ENTRY } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";

const operationalStrengths = [
  {
    title: "Direct Egyptian Customs Execution",
    desc: "Licensed brokerage covering NAFEZA, Sea & Air ACI/ACID, CargoX, and GOEIC across Alexandria, Dekheila, Port Said, Damietta, Sokhna, and Cairo Airport.",
  },
  {
    title: "Multi-Carrier Ocean & Air Capacity",
    desc: "Active working relationships with leading global shipping lines and airline cargo agents for dependable weekly sailings and air departures.",
  },
  {
    title: "Single-Point Cairo Coordination",
    desc: "One accountable operations desk handling overseas pickup, freight transit, Delivery Order release, customs clearance, and factory-gate delivery.",
  },
  {
    title: "Built for Recurring Corporate Shippers",
    desc: "Serving automotive, industrial manufacturing, retail, healthcare, and agricultural supply chains with consistent documentation standards.",
  },
];

const portalCapabilities = [
  "Live 6-stage Egyptian customs clearance status from Arrival & D/O to Final Release",
  "Shared digital folder for Bills of Lading, Air Waybills, commercial invoices, and customs declarations",
  "Bilingual English & Arabic account statements and invoice balances",
  "Automated email updates when shipment milestones change",
];

export default function WhyChooseStrip() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Operational Accountability (Clean Hairline Editorial List, Zero Card-Box Clutter) */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c41717] mb-2">
              Why Tact Freight
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-primary tracking-tight leading-[1.15]">
              Local Egyptian Port Depth With Global Forwarding Reach
            </h2>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed max-w-2xl">
              From our Nasr City, Cairo headquarters, we combine international freight routing with hands-on Egyptian customs brokerage under one roof.
            </p>

            <div className="mt-8 divide-y divide-border border-t border-border">
              {operationalStrengths.map((item) => (
                <div key={item.title} className="py-5">
                  <h3 className="text-base font-bold text-primary mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                to="/why-us"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c41717] hover:underline"
              >
                Explore industries we serve
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Grounded, Real-World Tact Tracking Panel (Zero Fake Terminal / SaaS Mockup) */}
          <div className="lg:col-span-5">
            <div className="rounded-lg bg-primary text-white overflow-hidden border-t-[3px] border-accent shadow-xl">
              <div className="p-7 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-bright mb-2">
                  Online Client Access
                </p>
                <h3 className="text-2xl font-extrabold text-white tracking-tight leading-snug">
                  Track Clearances, Documents &amp; Statements Online
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Corporate accounts receive authenticated access to Tact Freight&apos;s live tracking platform at <span className="text-white font-semibold">app.tactfreight.com</span>, keeping operations, brokers, and finance teams aligned without chasing status emails.
                </p>

                <ul className="mt-6 space-y-3.5 border-t border-white/10 pt-6">
                  {portalCapabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-200 leading-snug">
                      <Check className="w-4 h-4 text-accent-bright shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href={TRACKING_ENTRY.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("tracking_click", { location: "home_tracking_panel" })}
                    className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-[#be1818] text-white text-sm font-bold px-5 py-3 rounded-md transition-colors"
                  >
                    <span>Open {TRACKING_ENTRY.label}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <Link
                    to="/quote"
                    className="inline-flex items-center justify-center border border-white/25 hover:border-white/50 text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors"
                  >
                    Request Account Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
