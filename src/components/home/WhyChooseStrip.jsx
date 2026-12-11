import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const FEATURE_IMAGE = "/service-images/optimized/sea-freight-gallery-1.webp";

const pillars = [
  { title: "Supply Chain Simplification", desc: "We streamline complex logistics into a single, cohesive operation." },
  { title: "Professional Credibility", desc: "Decades of experience with a reputation built on trust and delivery." },
  { title: "Integrated Solutions", desc: "From port to warehouse, every touchpoint managed under one roof." },
  { title: "Technology-Enabled", desc: "Digital shipment visibility, shared documentation, and responsive reporting." },
  { title: "Global Partnerships", desc: "Strategic alliances with leading international shipping lines and freight networks." },
];

export default function WhyChooseStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-0 bg-background overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[520px]">
        {/* Left: freight image with original brighter left-to-right fade */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden"
        >
          <img
            src={FEATURE_IMAGE}
            alt="Container vessel and port cargo operations"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover min-h-[400px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-10">
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-accent-bright text-xs font-bold uppercase tracking-[0.2em] mb-3"
            >
              Why Tact Freight
            </motion.span>
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl font-bold text-white leading-tight"
            >
              Built on Five<br />Pillars of Excellence
            </motion.h2>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-3 text-white/80 text-base max-w-xs"
            >
              Expertise, technology, and global reach — delivered as a single solution.
            </motion.p>
          </div>
        </motion.div>

        {/* Right: pillars grid with animated accent lines */}
        <div className="bg-primary grid grid-cols-1 sm:grid-cols-2 gap-px border-t lg:border-t-0 border-white/10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`p-8 bg-primary hover:bg-white/5 transition-colors cursor-default ${i === 4 ? "sm:col-span-2" : ""}`}
            >
              <motion.div
                initial={prefersReducedMotion ? false : { width: 0 }}
                whileInView={{ width: 24 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.15 }}
                className="h-px bg-accent mb-4"
                aria-hidden="true"
              />
              <h3 className="text-white font-semibold text-base mb-1.5">{p.title}</h3>
              <p className="text-white/75 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
