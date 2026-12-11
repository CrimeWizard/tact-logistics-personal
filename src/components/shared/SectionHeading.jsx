import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function SectionHeading({
  label,
  title,
  description,
  subtitle,
  light = false,
  centered = true,
}) {
  const bodyText = description ?? subtitle;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55 }}
      className={`mb-14 ${centered ? "text-center" : ""}`}
    >
      {label && (
        <span
          className={`inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.24em] mb-4 ${
            light ? "text-accent-bright" : "text-accent"
          }`}
        >
          <span
            className={`w-5 h-px ${light ? "bg-accent-bright/70" : "bg-accent/70"}`}
            aria-hidden="true"
          />
          {label}
          <span
            className={`w-5 h-px ${light ? "bg-accent-bright/70" : "bg-accent/70"}`}
            aria-hidden="true"
          />
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight ${
          light ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {bodyText && (
        <p
          className={`mt-5 text-lg max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/75" : "text-muted-foreground"}`}
        >
          {bodyText}
        </p>
      )}
    </motion.div>
  );
}
