import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";
import Reveal from "../shared/Reveal";
import { GLOBAL_TRADE_CORRIDORS } from "../../data/industries";

export default function GlobalLanes() {
  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="Global Trade Corridors"
          title="Connecting Egypt to Key International Markets"
          description="Established ocean carriers and international agent networks linking Egyptian ports and Cairo Airport with major manufacturing and commercial hubs worldwide."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {GLOBAL_TRADE_CORRIDORS.map((r, i) => (
            <Reveal key={r.name} delay={i * 55}>
              <div
                className="group relative rounded-2xl overflow-hidden cursor-default bg-primary shadow-md hover:shadow-xl transition-shadow"
                style={{ minHeight: "365px" }}
              >
                <img
                  src={r.img}
                  alt={`${r.name} international freight trade lanes`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{ objectPosition: r.position || "center" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322] via-[#0b1322]/55 to-[#0b1322]/15" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="w-6 h-[2px] bg-accent mb-2.5 rounded-full" aria-hidden="true" />
                  <h3 className="font-extrabold text-white text-lg mb-1.5">{r.name}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">{r.desc}</p>
                  <p className="text-xs text-accent-bright font-semibold mt-3 leading-relaxed">
                    {r.detail}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[3px] bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent transition-colors"
          >
            Shipping on another trade lane? Request a tailored route quote
            <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
