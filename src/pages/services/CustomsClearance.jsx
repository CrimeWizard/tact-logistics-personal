import React from "react";
import { ArrowRight } from "lucide-react";
import ServiceTemplate from "../../components/shared/ServiceTemplate";
import { getServiceBySlug } from "../../data/services";
import { TRACKING_ENTRY } from "../../data/siteConfig";

const clearanceStages = [
  "Arrival & Delivery Order (D/O)",
  "NAFEZA / ACI Declaration Filing",
  "Customs Valuation & Review",
  "Port Inspection & Agency Check",
  "Final Customs Approval",
  "Gate Release & Dispatch",
];

export default function CustomsClearance() {
  const service = getServiceBySlug("customs-clearance");

  const trackingBand = (
    <section className="py-14 bg-primary text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-bright mb-2">
              Live Clearance Visibility
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Track All 6 Egyptian Clearance Stages Online
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              Corporate accounts see live milestone status, uploaded declarations, and bilingual EN/AR statements inside Tact Tracking.
            </p>
          </div>
          <a
            href={TRACKING_ENTRY.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent hover:bg-[#be1818] text-white text-sm font-bold px-5 py-3 rounded-md transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>Open {TRACKING_ENTRY.label}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {clearanceStages.map((stage, idx) => (
            <div key={stage} className="border-t-2 border-accent pt-3">
              <p className="text-[11px] font-bold text-slate-400 tabular-nums">Stage 0{idx + 1}</p>
              <p className="text-sm font-bold text-white mt-1 leading-snug">{stage}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return <ServiceTemplate service={service} extraSection={trackingBand} />;
}
