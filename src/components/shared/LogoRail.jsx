import React from "react";

function LogoGridItem({ item, accent = false }) {
  return (
    <div
      className={`rounded-2xl border px-4 py-4 transition-shadow duration-200 hover:shadow-md ${
        accent
          ? "border-accent/20 bg-white shadow-sm"
          : "border-border bg-card shadow-sm"
      }`}
    >
      {item.hasLogo ? (
        <div className="flex h-16 items-center justify-center">
          <img
            src={item.logo}
            alt={`${item.name} logo`}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="max-h-11 w-auto max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex h-16 items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 px-3 text-center">
          <span className="text-sm font-semibold text-primary">{item.name}</span>
        </div>
      )}
      <div className="mt-2.5 text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          {item.name}
        </div>
      </div>
    </div>
  );
}

export default function LogoRail({ items, accent = false }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {items.map((item) => (
        <LogoGridItem key={item.name} item={item} accent={accent} />
      ))}
    </div>
  );
}
