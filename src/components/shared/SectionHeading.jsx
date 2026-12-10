import React from "react";

export default function SectionHeading({
  label,
  title,
  description,
  subtitle,
  centered = true,
  light = false,
}) {
  const bodyText = description ?? subtitle;

  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      {label && (
        <span
          className={`inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.22em] mb-4 ${
            light ? "text-red-300" : "text-red-700"
          }`}
        >
          <span className={`w-5 h-px ${light ? "bg-red-300/70" : "bg-red-700/70"}`} aria-hidden="true" />
          {label}
          <span className={`w-5 h-px ${light ? "bg-red-300/70" : "bg-red-700/70"}`} aria-hidden="true" />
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
          } ${light ? "text-white/80" : "text-muted-foreground"}`}
        >
          {bodyText}
        </p>
      )}
    </div>
  );
}
