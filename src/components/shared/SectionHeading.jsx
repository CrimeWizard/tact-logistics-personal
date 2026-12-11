import React from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  label,
  title,
  description,
  subtitle,
  light = false,
  centered = true,
  className = "",
}) {
  const bodyText = description ?? subtitle;

  return (
    <Reveal className={`mb-12 md:mb-14 ${centered ? "text-center" : ""} ${className}`}>
      {label && (
        <span
          className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] mb-3.5 ${
            light ? "text-accent-bright" : "text-[#c41717]"
          }`}
        >
          <span
            className={`w-6 h-[2px] rounded-full ${light ? "bg-accent-bright" : "bg-accent"}`}
            aria-hidden="true"
          />
          {label}
          {centered && (
            <span
              className={`w-6 h-[2px] rounded-full ${light ? "bg-accent-bright" : "bg-accent"}`}
              aria-hidden="true"
            />
          )}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] text-balance ${
          light ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {bodyText && (
        <p
          className={`mt-4 text-base sm:text-lg max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-slate-300" : "text-muted-foreground"}`}
        >
          {bodyText}
        </p>
      )}
    </Reveal>
  );
}
