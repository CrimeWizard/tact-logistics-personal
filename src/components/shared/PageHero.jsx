import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function PageHero({ title, subtitle, image, breadcrumb = null }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ["0%", "0%"] : ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ["0%", "0%"] : ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], prefersReducedMotion ? [1, 1] : [1, 0]);

  return (
    <section ref={ref} className="relative h-[400px] md:h-[480px] overflow-hidden bg-primary flex items-end">
      {/* Parallax background */}
      {image && (
        <motion.img
          style={{ y: imgY }}
          src={image}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-50 scale-110"
        />
      )}

      {/* Original brighter layered gradients preserving photo vibrancy + high text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-primary/10" />

      {/* Accent glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle architectural grid restored from original */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Vertical accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-accent to-transparent opacity-65"
        aria-hidden="true"
      />

      <motion.div style={{ y: textY, opacity }} className="relative z-10 max-w-7xl mx-auto px-6 w-full pb-14">
        {/* Accessible high-contrast Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-1.5 text-white/85 text-xs mb-4"
        >
          <Link
            to="/"
            className="hover:text-white transition-colors inline-flex items-center gap-1 underline-offset-4 hover:underline"
          >
            <Home className="w-3 h-3" aria-hidden="true" />
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-white/75" aria-hidden="true" />
          <span className="text-white font-medium" aria-current="page">
            {breadcrumb ?? title}
          </span>
        </motion.nav>

        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45 }}
          className="w-10 h-1 bg-accent rounded-full mb-5 origin-left"
          aria-hidden="true"
        />

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.04 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-4 max-w-xl text-lg text-white/95 drop-shadow-[0_3px_14px_rgba(0,0,0,0.5)]"
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
