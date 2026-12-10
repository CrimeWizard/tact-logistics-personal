import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";

const stats = [
  { num: "25+", label: "Years Experience" },
  { num: "50+", label: "Global Partners" },
  { num: "100+", label: "Key Clients" },
  { num: "Global", label: "Trade Coverage" },
];

const HERO_IMAGE_URL = "/service-images/optimized/sea-freight-hero.webp";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section ref={sectionRef} className="relative min-h-[calc(100vh-4rem)] flex flex-col overflow-hidden bg-primary">
      {/* Hero background image */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={HERO_IMAGE_URL}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>

      {/* Layered dark contrast gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-primary/20" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Accent glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-12 sm:py-16 lg:py-14">
          <div className="max-w-3xl">
            {/* Location badge — high contrast on dark background */}
            <div className="inline-flex items-center gap-2 border border-red-400/50 bg-black/50 backdrop-blur-sm text-white text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] px-3.5 sm:px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              Tact Freight — Cairo, Egypt
            </div>

            {/* Immediate above-the-fold H1 (no opacity-0 delay blocking LCP) */}
            <h1 className="text-[2.35rem] sm:text-[3.5rem] md:text-[4.4rem] lg:text-[4.35rem] font-bold text-white leading-[1.05] tracking-tight">
              Global Freight{" "}
              <span className="relative inline-block">
                <span className="text-red-400">Forwarding.</span>
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-accent/60 rounded-full" aria-hidden="true" />
              </span>
              <br />
              <span className="text-white/90 text-[1.65rem] sm:text-[2.25rem] md:text-[2.9rem] lg:text-[3.1rem] font-medium">
                Delivered with Trust &amp; Precision.
              </span>
            </h1>

            <p className="mt-5 text-[1rem] md:text-[1.12rem] text-white/95 max-w-2xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              Connecting Egypt to global markets with seamless, end-to-end
              logistics solutions across sea, air, and land.
            </p>

            {/* Primary CTAs — immediately visible and interactive */}
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3.5 max-w-md sm:max-w-none">
              <Link
                to="/quote"
                className="group inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent/90 text-white px-7 py-3.5 rounded-xl font-semibold text-[15px] transition-all duration-300 hover:shadow-2xl hover:shadow-accent/30 hover:-translate-y-0.5"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 border border-white/30 hover:border-white/50 bg-black/35 hover:bg-black/50 text-white px-7 py-3.5 rounded-xl font-semibold text-[15px] transition-all duration-300 backdrop-blur-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Contact Us
              </Link>
            </div>
          </div>

          {/* Stats bar — compact margin so it fits cleanly above 1440x900 fold */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-0 border border-white/15 rounded-2xl overflow-hidden backdrop-blur-sm bg-black/45 max-w-2xl">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-4 py-4 sm:px-6 sm:py-5 text-center ${
                  i < 3 ? "md:border-r border-white/15" : ""
                } ${i < 2 ? "border-b md:border-b-0 border-white/15" : ""} ${
                  i % 2 === 0 ? "border-r md:border-r border-white/15" : ""
                }`}
              >
                <div className="text-2xl md:text-3xl font-bold text-red-400 tracking-tight">{stat.num}</div>
                <div className="mx-auto mt-1 text-[11px] leading-snug sm:text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em] text-white/95">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="relative z-10 pb-5 hidden sm:flex justify-center" aria-hidden="true">
        <div className="flex flex-col items-center gap-1 text-white/60">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}
