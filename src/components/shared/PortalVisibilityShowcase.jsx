import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Layers,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { TRACKING_ENTRY } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";
import Reveal from "./Reveal";

/**
 * Interactive Digital Capabilities Showcase highlighting ONLY verified live
 * capabilities deployed on app.tactfreight.com using clearly labeled synthetic
 * illustrative sample data (zero real customer records, zero unshipped features).
 */

const CAPABILITY_TABS = [
  {
    id: "clearance",
    label: "6-Stage Clearance Tracking",
    shortLabel: "Clearance Stages",
    icon: Layers,
    headline: "Follow Every Egyptian Customs Clearance Milestone Live",
    description:
      "Authorized corporate clients view real-time freight and 6-stage Egyptian customs progress inside Tact Freight's Tracking platform—eliminating status guesswork between operations, brokers, and procurement teams.",
    highlights: [
      "Structured milestone visibility from Arrival & Delivery Order through Final Release",
      "Unified view across active sea, air, RoRo, and customs clearance files",
      "Role-isolated account access protecting corporate shipment confidentiality",
    ],
  },
  {
    id: "documents",
    label: "Shared Digital Document Vault",
    shortLabel: "Document Vault",
    icon: FolderOpen,
    headline: "Centralized Access to Shared Shipping & Customs Documents",
    description:
      "Download client-visible Bills of Lading, Air Waybills, Commercial Invoices, Certificates of Origin, and Customs Release documents directly from each active shipment file.",
    highlights: [
      "One organized archive per shipment file—no hunting through email threads",
      "Strict separation between client-shared documents and internal staff files",
      "Available anytime from desktop and mobile browsers",
    ],
  },
  {
    id: "statements",
    label: "Bilingual EN & AR Statements",
    shortLabel: "EN / AR Statements",
    icon: FileSpreadsheet,
    headline: "Online Tact Bills & Bilingual English / Arabic Statements",
    description:
      "Built for corporate finance and accounting teams: review itemized shipment bills, settlement history, and printable bilingual English and Arabic account statements directly online.",
    highlights: [
      "Printable English and Arabic account statements ready for finance audits",
      "Clear shipment-linked billing history for transparent cost reconciliation",
      "Direct visibility for authorized client accounting personnel",
    ],
  },
  {
    id: "alerts",
    label: "Automated Email Notifications",
    shortLabel: "Email Updates",
    icon: Bell,
    headline: "Proactive Automated Milestone & Action Alerts",
    description:
      "Configured client contacts receive automatic email updates whenever key clearance stages progress or shipment actions occur—keeping supply chain stakeholders aligned without manual follow-ups.",
    highlights: [
      "Automated notifications routed to your designated company contacts",
      "Timely alerts on customs milestones, inspections, and cargo release",
      "Backed by authenticated self-service visibility inside Tracking",
    ],
  },
];

const SAMPLE_STAGES = [
  { stage: "Arrival & Delivery Order (D/O)", status: "Completed", time: "Day 1" },
  { stage: "NAFEZA / ACI Declaration Filing", status: "Completed", time: "Day 1" },
  { stage: "Customs Valuation & Review", status: "Completed", time: "Day 2" },
  { stage: "Port Inspection & Agency Check", status: "In Progress", time: "Active" },
  { stage: "Final Customs Approval", status: "Pending", time: "Next" },
  { stage: "Gate Release & Dispatch", status: "Pending", time: "Scheduled" },
];

const SAMPLE_DOCS = [
  { name: "Bill_of_Lading_Sample.pdf", tag: "Shipping", size: "412 KB" },
  { name: "Commercial_Invoice_Sample.pdf", tag: "Commercial", size: "268 KB" },
  { name: "Certificate_of_Origin_Sample.pdf", tag: "Compliance", size: "304 KB" },
  { name: "Customs_Declaration_Draft.pdf", tag: "Customs", size: "518 KB" },
];

function IllustrativeScreen({ activeTab }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-[#0f1724] shadow-2xl shadow-black/40 overflow-hidden">
      {/* Window chrome bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#090f1a] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-accent/80" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" aria-hidden="true" />
          <span className="ml-2 text-xs font-semibold text-slate-300 tracking-wide">
            app.tactfreight.com
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-portal/20 border border-portal-bright/30 px-2.5 py-0.5 text-[11px] font-semibold text-portal-bright">
          <Lock className="w-3 h-3" aria-hidden="true" />
          Illustrative Sample
        </span>
      </div>

      {/* Screen body */}
      <div className="p-5 sm:p-6">
        {/* Synthetic File Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-semibold">
              Sample Shipment File · Synthetic Demo
            </p>
            <p className="text-base font-bold text-white mt-0.5 tabular-nums">
              TF-DEMO-2027 · Alexandria Port (FCL Import)
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Live Sync Active
          </span>
        </div>

        {activeTab === "clearance" && (
          <div className="space-y-2.5">
            {SAMPLE_STAGES.map((item, idx) => (
              <div
                key={item.stage}
                className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 border ${
                  item.status === "In Progress"
                    ? "bg-portal/20 border-portal-bright/40"
                    : item.status === "Completed"
                    ? "bg-white/5 border-white/10"
                    : "bg-white/[0.02] border-white/5"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      item.status === "Completed"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : item.status === "In Progress"
                        ? "bg-portal text-white"
                        : "bg-white/10 text-slate-400"
                    }`}
                  >
                    {item.status === "Completed" ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <span className="text-sm font-medium text-white truncate">{item.stage}</span>
                </div>
                <span
                  className={`text-[11px] font-semibold shrink-0 px-2 py-0.5 rounded-md ${
                    item.status === "Completed"
                      ? "text-emerald-300 bg-emerald-500/10"
                      : item.status === "In Progress"
                      ? "text-sky-200 bg-portal/30"
                      : "text-slate-400 bg-white/5"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "documents" && (
          <div className="space-y-2.5">
            {SAMPLE_DOCS.map((doc) => (
              <div
                key={doc.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-portal/25 border border-portal-bright/30 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-portal-bright" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{doc.name}</p>
                    <p className="text-xs text-slate-400">{doc.tag} · {doc.size}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-sky-300 shrink-0">Shared</span>
              </div>
            ))}
            <p className="pt-2 text-xs text-slate-400">
              Internal staff working notes remain strictly isolated from client-visible folders.
            </p>
          </div>
        )}

        {activeTab === "statements" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">Format Options</p>
                <p className="text-base font-bold text-white mt-1">English &amp; Arabic</p>
                <p className="text-xs text-emerald-300 mt-1">Print &amp; PDF Ready</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">Statement Scope</p>
                <p className="text-base font-bold text-white mt-1">Bills &amp; Balances</p>
                <p className="text-xs text-sky-300 mt-1">File-by-File Traceability</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-400 pb-2 border-b border-white/10 font-semibold">
                <span>Sample Entry (Synthetic)</span>
                <span>Status</span>
              </div>
              <div className="flex justify-between text-slate-200 tabular-nums">
                <span>TF-DEMO-2027 · Sea Import Clearance</span>
                <span className="text-emerald-300 font-semibold">Issued</span>
              </div>
              <div className="flex justify-between text-slate-200 tabular-nums">
                <span>TF-DEMO-2026 · CAI Air Cargo Release</span>
                <span className="text-sky-300 font-semibold">Settled</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "alerts" && (
          <div className="space-y-3">
            {[
              {
                title: "Customs Inspection Completed — TF-DEMO-2027",
                meta: "Automated milestone notification · Alexandria Port",
                time: "10:14 EET",
              },
              {
                title: "Shared Document Added: Customs Release Pack",
                meta: "Available now in your Tracking Document Vault",
                time: "13:42 EET",
              },
              {
                title: "Statement Ready for Review (EN / AR)",
                meta: "Accessible anytime via authenticated Tracking login",
                time: "15:05 EET",
              },
            ].map((alert) => (
              <div
                key={alert.title}
                className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Bell className="w-4 h-4 text-accent-bright" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{alert.title}</p>
                    <span className="text-[11px] text-slate-400 inline-flex items-center gap-1 shrink-0 tabular-nums">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {alert.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">{alert.meta}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400">
          Illustrative interface preview using synthetic sample data. Live client records are protected behind authenticated access at app.tactfreight.com.
        </p>
      </div>
    </div>
  );
}

export default function PortalVisibilityShowcase({ compact = false }) {
  const [activeId, setActiveId] = useState("clearance");
  const current = CAPABILITY_TABS.find((t) => t.id === activeId) || CAPABILITY_TABS[0];

  return (
    <section className={`relative overflow-hidden bg-primary text-white ${compact ? "py-20" : "py-24 md:py-28"}`}>
      {/* Subtle architectural grid & directional bridge glow */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="absolute -top-24 right-0 w-[560px] h-[560px] bg-portal/15 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[440px] h-[440px] bg-accent/10 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-3xl mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-accent-bright mb-3.5">
            <span className="w-6 h-[2px] bg-accent-bright rounded-full" aria-hidden="true" />
            Digital Shipment Visibility
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-[1.12]">
            Live Operational &amp; Financial Visibility Inside Tact Tracking
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Unlike traditional brokers where status lives in phone calls and scattered emails, Tact Freight pairs hands-on Egyptian customs execution with our live authenticated Tracking platform at{" "}
            <span className="text-white font-semibold">app.tactfreight.com</span>.
          </p>
        </Reveal>

        {/* Interactive capability tabs */}
        <div
          role="tablist"
          aria-label="Tact Tracking digital capabilities"
          className="flex flex-wrap gap-2 mb-8"
        >
          {CAPABILITY_TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`portal-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`portal-panel-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
                  selected
                    ? "bg-white text-primary shadow-lg"
                    : "bg-white/10 text-slate-200 hover:bg-white/15 border border-white/10"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${selected ? "text-accent" : "text-portal-bright"}`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Two-column showcase */}
        <div
          role="tabpanel"
          id={`portal-panel-${current.id}`}
          aria-labelledby={`portal-tab-${current.id}`}
          className="grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12 items-center"
        >
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-4">
              {current.headline}
            </h3>
            <p className="text-slate-300 text-base leading-relaxed mb-6">
              {current.description}
            </p>
            <ul className="space-y-3 mb-8">
              {current.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-200">
                  <ShieldCheck className="w-5 h-5 text-accent-bright shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={TRACKING_ENTRY.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("tracking_click", { location: "digital_showcase" })}
                className="group inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Open {TRACKING_ENTRY.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Freight Quote
              </Link>
            </div>
          </div>

          <IllustrativeScreen activeTab={activeId} />
        </div>
      </div>
    </section>
  );
}
