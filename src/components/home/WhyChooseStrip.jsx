import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../shared/Reveal";

const FEATURE_IMAGE = "/service-images/optimized/sea-freight-gallery-1.webp";

const pillars = [
  {
    num: "01",
    title: "Supply Chain Simplification",
    desc: "Single-point coordination uniting international freight, Egyptian customs brokerage, and final road delivery.",
  },
  {
    num: "02",
    title: "Established Local Credibility",
    desc: "Decades of Cairo and port-side experience built on long-term corporate trust and regulatory discipline.",
  },
  {
    num: "03",
    title: "Integrated Port-to-Door Execution",
    desc: "From vessel discharge and Delivery Order to NAFEZA release, warehousing, and factory receipt.",
  },
  {
    num: "04",
    title: "Live Digital Visibility",
    desc: "Authenticated Tracking access to 6-stage clearance milestones, shared documents, and bilingual EN/AR statements.",
  },
  {
    num: "05",
    title: "Global Carrier & Agent Alliances",
    desc: "Established ocean carrier relationships plus IATA, FIATA, DP World, DF Alliance, AllForward, and Freightnet networks.",
  },
];

export default function WhyChooseStrip() {
  return (
    <section className="py-0 bg-background overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[540px]">
        {/* Left: vibrant maritime photography */}
        <Reveal className="relative overflow-hidden min-h-[380px]">
          <img
            src={FEATURE_IMAGE}
            alt="Container vessel and Egyptian port cargo handling"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover min-h-[380px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/85 via-[#0b1322]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/85 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12">
            <span className="inline-flex items-center gap-2 text-accent-bright text-xs font-bold uppercase tracking-[0.22em] mb-3">
              <span className="w-5 h-[2px] bg-accent-bright rounded-full" aria-hidden="true" />
              Why Tact Freight
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight max-w-md">
              Built on Five Pillars of Operational Accountability
            </h2>
            <p className="mt-3 text-slate-200 text-base max-w-sm leading-relaxed">
              Local Egyptian customs depth, international reach, and transparent digital reporting—delivered under one roof.
            </p>
            <div className="mt-6">
              <Link
                to="/why-us"
                className="group inline-flex items-center gap-2 text-sm font-bold text-white hover:text-accent-bright transition-colors"
              >
                Explore Industries We Serve
                <ArrowRight className="w-4 h-4 text-accent-bright group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Right: structured five-pillar architectural grid */}
        <div className="bg-primary grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`p-7 sm:p-8 bg-primary hover:bg-[#111c30] transition-colors ${
                i === 4 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-3.5">
                <span className="w-7 h-[2px] bg-accent rounded-full" aria-hidden="true" />
                <span className="text-xs font-bold text-slate-400 tabular-nums">{p.num}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-2">{p.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
