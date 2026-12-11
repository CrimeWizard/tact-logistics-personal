import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../shared/Reveal";

const FEATURE_IMAGE = "/service-images/optimized/sea-freight-gallery-1.webp";

const pillars = [
  {
    num: "01",
    title: "Egyptian Customs Clearance",
    desc: "NAFEZA, ACI, and customs clearance across Alexandria, Sokhna, and Cairo Airport.",
  },
  {
    num: "02",
    title: "Single-Point Cairo Desk",
    desc: "One accountable team from overseas pickup through factory delivery.",
  },
  {
    num: "03",
    title: "Global Carrier Networks",
    desc: "Backed by IATA, FIATA, DP World, DF Alliance, AllForward, and Freightnet.",
  },
  {
    num: "04",
    title: "Live Tracking Access",
    desc: "6-stage clearance milestones, documents, and EN/AR statements online.",
  },
];

export default function WhyChooseStrip() {
  return (
    <section className="py-0 bg-background overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[460px]">
        {/* Left: vibrant maritime photography */}
        <Reveal className="relative overflow-hidden min-h-[360px]">
          <img
            src={FEATURE_IMAGE}
            alt="Container vessel and Egyptian port cargo handling"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover min-h-[360px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/85 via-[#0b1322]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/85 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12">
            <span className="inline-flex items-center gap-2 text-accent-bright text-xs font-bold uppercase tracking-[0.22em] mb-3">
              <span className="w-5 h-[2px] bg-accent-bright rounded-full" aria-hidden="true" />
              Why Tact Freight
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight max-w-md">
              Built on Operational Accountability
            </h2>
            <p className="mt-3 text-slate-200 text-base max-w-sm leading-relaxed">
              Local Egyptian customs depth and international freight reach under one roof.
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

        {/* Right: symmetric 2x2 dark grid */}
        <div className="bg-white/10 grid grid-cols-1 sm:grid-cols-2 gap-px">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="p-7 sm:p-9 bg-primary hover:bg-[#111c30] transition-colors flex flex-col justify-center"
            >
              <div className="flex items-center justify-between mb-3.5">
                <span className="w-7 h-[2px] bg-accent rounded-full" aria-hidden="true" />
                <span className="text-xs font-bold text-slate-400 tabular-nums">{p.num}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-1.5">{p.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
