import React from "react";

export default function SectionHeading({
  label,
  title,
  description,
  subtitle,
  light = false,
  centered = false,
  className = "",
}) {
  const bodyText = description ?? subtitle;

  return (
    <div className={`mb-10 ${centered ? "text-center" : ""} ${className}`}>
      {label && (
        <p
          className={`text-xs font-bold uppercase tracking-[0.16em] mb-2 ${
            light ? "text-accent-bright" : "text-[#c41717]"
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight leading-[1.15] text-balance ${
          light ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {bodyText && (
        <p
          className={`mt-3 text-base max-w-2xl leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${light ? "text-slate-300" : "text-muted-foreground"}`}
        >
          {bodyText}
        </p>
      )}
    </div>
  );
}
