import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { CONTACT_INFO, KEY_METRICS, TRACKING_ENTRY } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";
import CustomSelect from "../shared/CustomSelect";

const HERO_DESKTOP = "/service-images/optimized/sea-freight-hero.webp";
const HERO_MOBILE = "/service-images/optimized/sea-freight-hero-mobile.webp";

const QUICK_SERVICES = [
  { value: "sea_freight", label: "Sea Freight (FCL / LCL)" },
  { value: "air_freight", label: "Air Freight (Cairo Airport)" },
  { value: "customs_clearance", label: "Egyptian Customs Clearance" },
  { value: "inland_transport", label: "Inland Transport" },
  { value: "roro", label: "RoRo & Vehicles" },
  { value: "project_logistics", label: "Project / Heavy-Lift Cargo" },
  { value: "warehousing", label: "Warehousing & Distribution" },
  { value: "consultancy", label: "Trade Consultancy" },
];

export default function HeroSection() {
  const navigate = useNavigate();
  const [quickService, setQuickService] = useState("sea_freight");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");

  const handleQuickStart = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (quickService) params.set("service", quickService);
    if (origin.trim()) params.set("origin", origin.trim());
    if (destination.trim()) params.set("destination", destination.trim());
    navigate(`/quote?${params.toString()}`);
  };

  return (
    <section className="relative bg-primary overflow-hidden">
      {/* High-priority responsive maritime vessel hero backdrop */}
      <img
        src={HERO_DESKTOP}
        srcSet={`${HERO_MOBILE} 960w, ${HERO_DESKTOP} 1600w`}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchpriority="high"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Clean directional lighting scrim: readable left side, open vibrant vessel photography on right */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/90 via-[#0b1322]/60 to-[#0b1322]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/85 via-transparent to-[#0b1322]/20"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-20 lg:pb-16">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 xl:gap-14 items-center">
          {/* Left: Clear Commercial Value Proposition */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-bright mb-4">
              Cairo, Egypt · International Freight &amp; Customs
            </p>

            <h1 className="text-[2.25rem] sm:text-[3.1rem] xl:text-[3.75rem] font-extrabold text-white leading-[1.07] tracking-tight">
              International Freight Forwarding &amp; Customs Clearance in Egypt.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-100 max-w-xl leading-relaxed">
              Sea, air, RoRo, and overland cargo between Egypt and global trade lanes, backed by licensed NAFEZA &amp; ACI customs brokerage and online shipment tracking.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3 max-w-md sm:max-w-none">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-[#be1818] text-white px-6 py-3.5 rounded-md font-bold text-[15px] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 border border-white/35 hover:border-white bg-white/10 hover:bg-white/15 text-white px-6 py-3.5 rounded-md font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Explore Services
              </Link>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackEvent("phone_click", { location: "hero" })}
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-2 py-3 text-sm font-semibold text-white/90 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-accent-bright" aria-hidden="true" />
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right: Crisp Architectural Quote Starter Card with Custom Branded Dropdown */}
          <div className="hidden lg:block">
            <div className="rounded-lg bg-white border-t-[3px] border-accent shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] p-6">
              <h2 className="text-lg font-extrabold text-primary mb-1">
                Start a Freight Quote
              </h2>
              <p className="text-xs text-muted-foreground mb-5">
                Pick a service and route to pre-fill your commercial quotation request.
              </p>

              <form onSubmit={handleQuickStart} className="space-y-4">
                <div>
                  <span
                    id="hero-quick-service-label"
                    className="block text-xs font-bold text-primary mb-1.5"
                  >
                    Service Required
                  </span>
                  <CustomSelect
                    id="hero-quick-service"
                    labelId="hero-quick-service-label"
                    value={quickService}
                    onChange={setQuickService}
                    options={QUICK_SERVICES}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="hero-quick-origin" className="block text-xs font-bold text-primary mb-1.5">
                      Origin
                    </label>
                    <input
                      id="hero-quick-origin"
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="e.g. Shanghai, Hamburg"
                      className="w-full h-11 rounded-md border border-border bg-white px-3 text-sm text-primary placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="hero-quick-dest" className="block text-xs font-bold text-primary mb-1.5">
                      Destination
                    </label>
                    <input
                      id="hero-quick-dest"
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="e.g. Alexandria, Cairo"
                      className="w-full h-11 rounded-md border border-border bg-white px-3 text-sm text-primary placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-md bg-accent hover:bg-[#be1818] text-white text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Continue to Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-4 pt-3.5 border-t border-border flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">Active Tact Freight client?</span>
                <a
                  href={TRACKING_ENTRY.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("tracking_click", { location: "hero_card" })}
                  className="inline-flex items-center gap-1 font-bold text-portal hover:underline"
                >
                  Open {TRACKING_ENTRY.label}
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Architectural Key Figures Bar */}
        <div className="mt-12 pt-7 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {KEY_METRICS.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                {stat.num}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
