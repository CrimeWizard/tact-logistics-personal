import React from "react";

const FEATURE_IMAGE = "/service-images/optimized/sea-freight-gallery-1.webp";

const pillars = [
  { title: "Supply Chain Simplification", desc: "We streamline complex logistics into a single, cohesive operation." },
  { title: "Professional Credibility", desc: "Decades of experience with a reputation built on trust and delivery." },
  { title: "Integrated Solutions", desc: "From port to warehouse, every touchpoint managed under one roof." },
  { title: "Technology-Enabled", desc: "Digital shipment visibility, shared documentation, and responsive reporting." },
  { title: "Global Partnerships", desc: "Strategic alliances with leading international shipping lines and freight networks." },
];

export default function WhyChooseStrip() {
  return (
    <section className="py-0 bg-background overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[520px]">
        {/* Left: freight image */}
        <div className="relative overflow-hidden">
          <img
            src={FEATURE_IMAGE}
            alt="Container vessel and port cargo operations"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover min-h-[400px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-primary/20" />
          <div className="absolute inset-0 flex flex-col justify-end p-10">
            <span className="text-red-300 text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Why Tact Freight
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Built on Five<br />Pillars of Excellence
            </h2>
            <p className="mt-3 text-white/85 text-base max-w-xs">
              Expertise, technology, and global reach — delivered as a single solution.
            </p>
          </div>
        </div>

        {/* Right: pillars grid */}
        <div className="bg-primary grid grid-cols-1 sm:grid-cols-2 gap-px border-t lg:border-t-0 border-white/10">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`p-8 bg-primary hover:bg-white/5 transition-colors cursor-default ${i === 4 ? "sm:col-span-2" : ""}`}
            >
              <div className="w-6 h-px bg-accent mb-4" aria-hidden="true" />
              <h3 className="text-white font-semibold text-base mb-1.5">{p.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
