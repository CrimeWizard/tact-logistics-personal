import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Phone, ShieldCheck, Ship, Plane, FileCheck, Truck } from "lucide-react";
import { CONTACT_INFO, KEY_METRICS, TRACKING_ENTRY } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";

const HERO_DESKTOP = "/service-images/optimized/sea-freight-hero.webp";
const HERO_MOBILE = "/service-images/optimized/sea-freight-hero-mobile.webp";

const QUICK_SERVICES = [
  { value: "sea_freight", label: "Sea Freight (FCL / LCL)", icon: Ship },
  { value: "air_freight", label: "Air Freight (CAI)", icon: Plane },
  { value: "customs_clearance", label: "Egyptian Customs Clearance", icon: FileCheck },
  { value: "inland_transport", label: "Inland Transport", icon: Truck },
  { value: "roro", label: "RoRo & Vehicles", icon: Ship },
  { value: "project_logistics", label: "Project / Heavy-Lift Cargo", icon: Ship },
  { value: "warehousing", label: "Warehousing & Distribution", icon: Ship },
  { value: "consultancy", label: "Trade Consultancy", icon: FileCheck },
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
    <section className="relative min-h-[640px] lg:min-h-[calc(100vh-106px)] flex flex-col justify-between overflow-hidden bg-primary">
      {/* High-priority responsive maritime vessel hero backdrop (64 KB on mobile, 231 KB on desktop) */}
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

      {/* Bright directional maritime lighting: crisp midnight left anchor opening to sunlit ocean right */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/90 via-[#0b1322]/60 to-[#0b1322]/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/85 via-transparent to-[#0b1322]/20"
        aria-hidden="true"
      />

      {/* Crisp subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Warm brand red radial glow */}
      <div
        className="absolute top-1/4 left-1/4 w-[520px] h-[520px] bg-accent/15 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-12 sm:py-16 lg:py-14">
          <div className="grid lg:grid-cols-[1.22fr_0.78fr] gap-10 xl:gap-12 items-center">
            {/* Left Commercial Value Proposition */}
            <div>
              <div className="animate-hero-in inline-flex items-center gap-2 border border-accent/40 bg-primary/70 backdrop-blur-md text-accent-bright text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] px-3.5 py-2 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                Cairo, Egypt · Global Freight &amp; Customs
              </div>

              <h1 className="animate-hero-in text-[2.35rem] sm:text-[3.35rem] xl:text-[4.15rem] font-extrabold text-white leading-[1.06] tracking-tight">
                International Freight{" "}
                <span className="relative inline-block text-accent-bright">
                  Forwarding
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[3px] bg-accent rounded-full"
                    aria-hidden="true"
                  />
                </span>
                <span className="block mt-2 text-white/95 font-bold text-[1.7rem] sm:text-[2.3rem] xl:text-[2.75rem] leading-[1.15]">
                  &amp; Egyptian Customs Mastery.
                </span>
              </h1>

              <p className="animate-hero-in-delay-1 mt-5 text-base sm:text-lg text-slate-100 max-w-2xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                Connecting Egypt to global trade corridors across sea, air, RoRo, and road—backed by NAFEZA &amp; ACI customs brokerage and live digital visibility in{" "}
                <span className="font-semibold text-white">Tact Tracking</span>.
              </p>

              {/* Primary & Secondary Commercial CTAs */}
              <div className="animate-hero-in-delay-2 mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3.5 max-w-md sm:max-w-none">
                <Link
                  to="/quote"
                  className="group inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent/90 text-white px-7 py-3.5 rounded-xl font-bold text-[15px] shadow-xl shadow-accent/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2.5 border border-white/25 hover:border-white/50 bg-white/10 hover:bg-white/15 text-white px-6 py-3.5 rounded-xl font-semibold text-[15px] backdrop-blur-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Explore Services
                </Link>
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={() => trackEvent("phone_click", { location: "hero" })}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-3 py-3 text-sm font-semibold text-slate-100 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-accent-bright" aria-hidden="true" />
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>

              {/* Frosted Enterprise Proof Metrics Strip */}
              <div className="animate-hero-in-delay-2 mt-9 grid grid-cols-2 sm:grid-cols-4 border border-white/15 rounded-2xl overflow-hidden backdrop-blur-md bg-[#0b1322]/65 max-w-2xl">
                {KEY_METRICS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`px-4 py-4 text-center ${
                      i < 3 ? "sm:border-r border-white/10" : ""
                    } ${i < 2 ? "border-b sm:border-b-0 border-white/10" : ""} ${
                      i % 2 === 0 ? "border-r sm:border-r border-white/10" : ""
                    }`}
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-accent-bright tracking-tight tabular-nums">
                      {stat.num}
                    </div>
                    <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-100 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Desktop Commercial Quick-Quote Starter */}
            <div className="hidden lg:block animate-hero-in-delay-2">
              <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-2xl shadow-black/40 overflow-hidden">
                <div className="h-1.5 bg-gradient-to-r from-accent via-accent-bright to-portal" aria-hidden="true" />
                <div className="p-6 xl:p-7">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                        Quick Shipment Starter
                      </p>
                      <h2 className="text-xl font-extrabold text-primary mt-0.5">
                        Start Your Freight Quote
                      </h2>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-accent shrink-0" aria-hidden="true" />
                  </div>

                  <form onSubmit={handleQuickStart} className="space-y-4">
                    <div>
                      <label htmlFor="hero-quick-service" className="block text-xs font-bold text-primary mb-1.5">
                        Service Required
                      </label>
                      <select
                        id="hero-quick-service"
                        value={quickService}
                        onChange={(e) => setQuickService(e.target.value)}
                        className="w-full h-11 rounded-xl border border-border bg-background px-3.5 text-sm font-medium text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        {QUICK_SERVICES.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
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
                          className="w-full h-11 rounded-xl border border-border bg-background px-3.5 text-sm text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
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
                          className="w-full h-11 rounded-xl border border-border bg-background px-3.5 text-sm text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent/90 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-all hover:shadow-xl hover:shadow-accent/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Continue to Full Quote
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>

                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs">
                    <span className="text-muted-foreground font-medium">Already shipping with Tact?</span>
                    <a
                      href={TRACKING_ENTRY.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("tracking_click", { location: "hero_card" })}
                      className="font-bold text-portal hover:underline inline-flex items-center gap-1"
                    >
                      Open {TRACKING_ENTRY.label}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative z-10 pb-5 hidden sm:flex justify-center" aria-hidden="true">
        <div className="animate-subtle-float flex flex-col items-center gap-1 text-white/65">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}
