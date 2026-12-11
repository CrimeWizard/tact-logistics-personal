import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const highlights = [
  {
    label: "Sea Freight",
    desc: "Container handling and dependable ocean capacity across major trade lanes.",
    image: "/service-images/optimized/sea-freight-strip.webp",
  },
  {
    label: "Air Freight",
    desc: "Priority air cargo for time-sensitive shipments and high-value moves.",
    image: "/service-images/optimized/air-freight-hero.webp",
  },
  {
    label: "Inland Transport",
    desc: "Road coverage across Egypt with coordinated door-to-door execution.",
    image: "/service-images/optimized/inland-transport-hero.webp",
  },
];

export default function VideoShowcase() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative py-28 bg-primary overflow-hidden">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] mb-4 text-accent-bright">
            <span className="w-4 h-px bg-accent-bright/60" aria-hidden="true" />
            In Motion
            <span className="w-4 h-px bg-accent-bright/60" aria-hidden="true" />
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Freight In Motion
          </h2>
          <p className="mt-4 text-white/75 text-lg max-w-xl mx-auto">
            Coordinated sea, air, and inland freight operations connecting Egyptian ports and airports to international trade corridors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="group relative rounded-[28px] overflow-hidden border border-white/10 bg-white/5"
              style={{ height: i === 1 ? "430px" : "360px" }}
            >
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-6 h-px bg-accent mb-3" aria-hidden="true" />
                <h3 className="text-white font-bold text-[1.65rem] leading-tight">{item.label}</h3>
                <p className="text-white/80 text-sm mt-2 max-w-[26ch]">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
