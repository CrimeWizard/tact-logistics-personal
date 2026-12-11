import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Home } from "lucide-react";

/**
 * Enterprise PageHero banner featuring bright directional maritime lighting,
 * responsive WebP srcset for fast Mobile LCP, accessible multi-level breadcrumbs,
 * and zero JavaScript render-blocking delays.
 */
export default function PageHero({
  title,
  subtitle,
  image,
  mobileImage = null,
  eyebrow = null,
  breadcrumb = null,
  parentBreadcrumb = null,
  cta = null,
}) {
  const hasResponsiveMobile = mobileImage && mobileImage !== image;

  return (
    <section className="relative min-h-[340px] sm:min-h-[390px] md:min-h-[430px] overflow-hidden bg-primary flex items-end">
      {/* High-priority responsive hero background */}
      {image && (
        <img
          src={image}
          srcSet={hasResponsiveMobile ? `${mobileImage} 960w, ${image} 1600w` : undefined}
          sizes={hasResponsiveMobile ? "100vw" : undefined}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchpriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover opacity-70 scale-[1.02]"
        />
      )}

      {/* Bright directional lighting scrim: crisp legibility on left, vibrant photo depth on right */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/90 via-[#0b1322]/60 to-[#0b1322]/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/75 via-transparent to-[#0b1322]/25"
        aria-hidden="true"
      />

      {/* Crisp subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Signature left signal-red edge bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent/30 via-accent to-accent/30"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24 pb-12 sm:pb-14">
        {/* Multi-level semantic Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-slate-200 text-xs font-medium mb-4">
          <Link
            to="/"
            className="hover:text-white transition-colors inline-flex items-center gap-1 underline-offset-4 hover:underline"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            Home
          </Link>
          {parentBreadcrumb && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <Link
                to={parentBreadcrumb.path}
                className="hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-white font-semibold" aria-current="page">
            {breadcrumb ?? title}
          </span>
        </nav>

        {eyebrow ? (
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent-bright mb-3">
            <span className="w-5 h-[2px] bg-accent-bright rounded-full" aria-hidden="true" />
            {eyebrow}
          </div>
        ) : (
          <div className="w-12 h-1 bg-accent rounded-full mb-4" aria-hidden="true" />
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="animate-hero-in text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.08] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
              {title}
            </h1>
            {subtitle && (
              <p className="animate-hero-in-delay-1 mt-4 max-w-2xl text-base sm:text-lg text-slate-100 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
                {subtitle}
              </p>
            )}
          </div>

          {cta && (
            <div className="animate-hero-in-delay-2 shrink-0">
              <Link
                to={cta.to}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-accent hover:bg-accent/90 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {cta.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
