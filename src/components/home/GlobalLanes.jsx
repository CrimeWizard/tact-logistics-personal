import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";
import { GLOBAL_TRADE_CORRIDORS } from "../../data/industries";

export default function GlobalLanes() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeading
            label="Global Trade Corridors"
            title="Connecting Egypt to Major Manufacturing & Export Hubs"
            description="Established carrier allocations and overseas agent coverage across five international trade corridors."
            className="mb-0"
          />
          <Link
            to="/quote"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c41717] hover:underline shrink-0"
          >
            Request a route quote
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {GLOBAL_TRADE_CORRIDORS.map((lane) => (
            <div
              key={lane.name}
              className="group relative h-72 rounded-lg overflow-hidden bg-primary border border-border"
            >
              <img
                src={lane.img}
                alt={`${lane.name} freight trade corridor`}
                loading="lazy"
                decoding="async"
                style={lane.position ? { objectPosition: lane.position } : undefined}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/95 via-[#0b1322]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-lg font-extrabold text-white mb-1">{lane.name}</h3>
                <p className="text-xs text-slate-200 leading-relaxed mb-2">{lane.desc}</p>
                <p className="text-[11px] font-semibold text-accent-bright leading-snug">
                  {lane.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
