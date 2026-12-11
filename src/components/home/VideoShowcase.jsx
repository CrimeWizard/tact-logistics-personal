import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../shared/Reveal";

const highlights = [
  {
    label: "Sea Freight",
    tag: "FCL · LCL · Reefer",
    desc: "Ocean capacity connecting Alexandria, Port Said, Damietta, and Ain Sokhna with major global ports.",
    image: "/service-images/optimized/sea-freight-strip.webp",
    path: "/services/sea-freight",
  },
  {
    label: "Air Freight",
    tag: "Cairo Airport (CAI)",
    desc: "Priority and consolidated air cargo for urgent industrial parts, electronics, and time-critical launches.",
    image: "/service-images/optimized/air-freight-hero.webp",
    path: "/services/air-freight",
  },
  {
    label: "Egyptian Customs",
    tag: "NAFEZA · ACI · CargoX",
    desc: "Disciplined brokerage preparation, inspection attendance, and transparent 6-stage release visibility.",
    image: "/service-images/optimized/customs-clearance-strip.webp",
    path: "/services/customs-clearance",
  },
];

export default function VideoShowcase() {
  return (
    <section className="relative py-20 md:py-24 bg-white border-y border-border/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="mb-12 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] mb-3.5 text-accent">
            <span className="w-6 h-[2px] bg-accent rounded-full" aria-hidden="true" />
            Freight In Motion
            <span className="w-6 h-[2px] bg-accent rounded-full" aria-hidden="true" />
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-primary tracking-tight leading-[1.12]">
            Synchronized Across Sea, Air &amp; Egyptian Customs
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
            Every link is coordinated under one Cairo operations desk—keeping vessel arrival, customs release, and final delivery aligned.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
          {highlights.map((item, i) => (
            <Reveal key={item.label} delay={i * 70}>
              <Link
                to={item.path}
                className={`group relative block rounded-2xl overflow-hidden border border-border/60 bg-primary shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ${
                  i === 1 ? "h-[360px] md:h-[420px]" : "h-[340px] md:h-[370px]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322] via-[#0b1322]/35 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-accent/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="inline-block rounded-lg bg-[#0b1322]/80 backdrop-blur-sm border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-bright">
                    {item.tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="w-7 h-[2px] bg-accent mb-3 rounded-full" aria-hidden="true" />
                  <h3 className="text-white font-extrabold text-2xl leading-tight">{item.label}</h3>
                  <p className="text-slate-200 text-sm mt-2 leading-relaxed">{item.desc}</p>
                  <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold uppercase tracking-[0.14em] text-accent-bright group-hover:text-white transition-colors">
                    Learn more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
