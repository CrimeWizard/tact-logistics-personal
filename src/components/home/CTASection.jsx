import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { CONTACT_INFO } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";

const CTA_BG = "/service-images/optimized/sea-freight-strip.webp";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 md:py-20">
      <img
        src={CTA_BG}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/95 via-[#0b1322]/85 to-[#0b1322]/75"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-bright mb-2">
            Cairo Commercial Desk
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.12]">
            Ready to Move Your Next Shipment?
          </h2>
          <p className="mt-3 text-base text-slate-200 leading-relaxed">
            Share your route, cargo details, and target dates. Our Cairo team will respond with a clear freight and customs plan.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
          <div className="flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-[#be1818] text-white px-6 py-3.5 rounded-md font-bold text-sm transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-white/30 hover:border-white text-white px-6 py-3.5 rounded-md font-semibold text-sm transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 pt-1">
            <a
              href={CONTACT_INFO.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "cta_band" })}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              onClick={() => trackEvent("email_click", { location: "cta_band" })}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
