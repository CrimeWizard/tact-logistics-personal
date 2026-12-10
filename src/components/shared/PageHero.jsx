import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function PageHero({ title, subtitle, image, breadcrumb = null }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative h-[380px] md:h-[460px] overflow-hidden bg-primary flex items-end">
      {image && (
        <motion.img
          style={{ y: imgY }}
          src={image}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105"
        />
      )}

      {/* Layered dark gradients guaranteeing high text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

      {/* Accent glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />

      {/* Vertical accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-accent to-transparent opacity-70" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pb-12 md:pb-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-white/85 text-xs mb-4">
          <Link to="/" className="hover:text-white transition-colors inline-flex items-center gap-1 underline-offset-4 hover:underline">
            <Home className="w-3 h-3" aria-hidden="true" />
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-white/70" aria-hidden="true" />
          <span className="text-white font-medium" aria-current="page">
            {breadcrumb ?? title}
          </span>
        </nav>

        <div className="w-10 h-1 bg-accent rounded-full mb-5" aria-hidden="true" />

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-xl text-lg text-white/95 drop-shadow-[0_3px_14px_rgba(0,0,0,0.5)]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
