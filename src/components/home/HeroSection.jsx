import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ["0%", "0%"] : ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], prefersReducedMotion ? [1, 1] : [1, 0]);

  return (
    <section ref={sectionRef} className="relative min-h-[calc(100vh-4rem)] flex flex-col overflow-hidden bg-primary">
      {/* Hero image with original parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={HERO_IMAGE_URL}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>

      {/* Original brighter, richer layered gradients keeping the ocean vessel vivid */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-primary/20" />

      {/* Original subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Original vibrant red ambient glow */}
      <div
        className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <motion.div style={{ opacity }} className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-12 sm:py-16">
          <div className="max-w-[20rem] sm:max-w-3xl">
            {/* Vibrant glassmorphic location pill restored */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 border border-accent/35 bg-accent/15 backdrop-blur-sm text-accent-bright text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] px-3.5 sm:px-4 py-2 rounded-full mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              Tact Freight — Cairo, Egypt
            </motion.div>

            {/* Original vibrant TACT red headline + animated underline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-[2.5rem] sm:text-[3.7rem] md:text-[4.8rem] lg:text-[4.65rem] font-bold text-white leading-[1.04] tracking-tight"
            >
              Global Freight{" "}
              <span className="relative inline-block">
                <span className="text-accent">Forwarding.</span>
                <motion.span
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, delay: 0.4 }}
                  className="absolute -bottom-1 left-0 right-0 h-[3px] bg-accent/55 rounded-full origin-left"
                  aria-hidden="true"
                />
              </span>
              <br />
              <span className="text-white/90 text-[1.75rem] sm:text-[2.35rem] md:text-[3.1rem] lg:text-[3.4rem] font-medium">
                Delivered with Trust &amp;
                <br />
                Precision.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-6 text-[1rem] md:text-[1.12rem] text-white max-w-[19rem] sm:max-w-2xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            >
              Connecting Egypt to global markets with seamless, end-to-end
              logistics solutions across sea, air, and land.
            </motion.p>

            {/* Vibrant primary CTA + translucent frosted glass secondary CTA */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4 max-w-md sm:max-w-none"
            >
              <Link
                to="/quote"
                className="group inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent/90 text-white px-7 py-3.5 rounded-xl font-semibold text-[15px] transition-all duration-300 shadow-lg shadow-accent/25 hover:shadow-2xl hover:shadow-accent/35 hover:-translate-y-0.5"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 border border-white/25 hover:border-white/45 bg-white/10 hover:bg-white/15 text-white px-7 py-3.5 rounded-xl font-semibold text-[15px] transition-all duration-300 backdrop-blur-md"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Contact Us
              </Link>
            </motion.div>
          </div>

          {/* Original frosted glassmorphic stats bar with vibrant TACT red figures & clean fold fit */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-12 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-0 border border-white/15 rounded-2xl overflow-hidden backdrop-blur-md bg-white/5 max-w-2xl"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-4 py-5 sm:px-7 sm:py-5 text-center ${
                  i < 3 ? "md:border-r border-white/10" : ""
                } ${i < 2 ? "border-b md:border-b-0 border-white/10" : ""} ${
                  i % 2 === 0 ? "border-r md:border-r border-white/10" : ""
                }`}
              >
                <div className="text-3xl md:text-4xl font-bold text-accent tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
                  {stat.num}
                </div>
                <div className="mx-auto mt-1 max-w-[6.5rem] text-[10px] leading-snug sm:max-w-none sm:text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.14em] text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Original subtle animated scroll indicator */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="relative z-10 pb-6 hidden sm:flex justify-center"
        aria-hidden="true"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-1 text-white/55"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
