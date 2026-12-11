import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { CONTACT_INFO } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";
import Reveal from "../shared/Reveal";

const BANNER_IMG = "/service-images/optimized/sea-freight-strip.webp";

export default function CTASection({ defaultService = null }) {
  const quoteHref = defaultService ? `/quote?service=${defaultService}` : "/quote";

  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-24">
      {/* Authentic maritime photography replacing blurry generic smartphone stock */}
      <img
        src={BANNER_IMG}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/95 via-[#0b1322]/80 to-[#0b1322]/70"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-[480px] h-[480px] bg-accent/15 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-8 sm:p-12 md:p-14 shadow-2xl">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent-bright mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-bright animate-pulse" aria-hidden="true" />
                Commercial Desk · Cairo, Egypt
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Ready to Move <span className="text-accent-bright">Your Next Shipment?</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                Share your route, cargo profile, and target timing. Our Cairo commercial and customs specialists will return a clear, practical shipping option tailored to your lane.
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              <Link
                to={quoteHref}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent hover:bg-accent/90 px-7 py-4 text-base font-bold text-white shadow-xl shadow-accent/35 transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 px-7 py-4 text-base font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Mail className="w-4 h-4 text-accent-bright" aria-hidden="true" />
                Contact Our Team
              </Link>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackEvent("phone_click", { location: "cta_banner" })}
                className="inline-flex items-center justify-center gap-2 pt-1 text-sm font-semibold text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-accent-bright" aria-hidden="true" />
                Direct Desk: {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
