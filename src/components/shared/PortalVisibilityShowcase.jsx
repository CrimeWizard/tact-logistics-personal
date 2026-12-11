import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bell, FileSpreadsheet, FolderOpen, Layers } from "lucide-react";
import { TRACKING_ENTRY } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";
import Reveal from "./Reveal";

/**
 * Concise, grounded digital capabilities highlight for TACT Freight's live
 * authenticated platform at app.tactfreight.com.
 */
const TRACKING_FEATURES = [
  {
    icon: Layers,
    title: "6-Stage Customs Tracking",
    desc: "Follow clearance live from Arrival & D/O to final release.",
  },
  {
    icon: FolderOpen,
    title: "Shared Document Vault",
    desc: "Download B/Ls, AWBs, invoices, and declarations anytime.",
  },
  {
    icon: FileSpreadsheet,
    title: "EN & AR Statements",
    desc: "Review shipment bills and printable bilingual statements.",
  },
  {
    icon: Bell,
    title: "Automated Email Alerts",
    desc: "Instant notifications whenever clearance stages advance.",
  },
];

export default function PortalVisibilityShowcase({ compact = false }) {
  return (
    <section
      className={`relative overflow-hidden bg-primary text-white ${
        compact ? "py-16 md:py-20" : "py-20 md:py-24"
      }`}
    >
      <div
        className="absolute -top-24 right-0 w-[520px] h-[520px] bg-portal/15 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-accent/10 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-12 items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-accent-bright mb-3.5">
              <span className="w-6 h-[2px] bg-accent-bright rounded-full" aria-hidden="true" />
              Tact Tracking Portal
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.12]">
              Live Visibility Across Every{" "}
              <span className="text-accent-bright">Shipment &amp; Clearance</span>
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-lg">
              Corporate accounts log into{" "}
              <span className="text-white font-semibold">app.tactfreight.com</span> for live
              Egyptian customs progress, shared documents, and account statements in one place.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={TRACKING_ENTRY.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("tracking_click", { location: "digital_showcase" })}
                className="group inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Open {TRACKING_ENTRY.label}
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </a>
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Quote
              </Link>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {TRACKING_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 45}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm p-6 hover:border-accent/45 hover:bg-white/[0.09] transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-accent-bright" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
