import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";

/**
 * Clean, sharp enterprise PageHero without decorative grid lines or blur blobs.
 * Preserves vibrant photography lighting, accessible breadcrumbs, and fast sync LCP.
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
    <section className="relative min-h-[270px] sm:min-h-[320px] md:min-h-[350px] overflow-hidden bg-primary flex items-end">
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
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
      )}

      {/* Clean directional scrim for crisp white typography while keeping photography vibrant */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/90 via-[#0b1322]/65 to-[#0b1322]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/85 via-transparent to-[#0b1322]/15"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pb-12">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {parentBreadcrumb && (
                <>
                  <li aria-hidden="true">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </li>
                  <li>
                    <Link to={parentBreadcrumb.path} className="hover:text-white transition-colors">
                      {parentBreadcrumb.label}
                    </Link>
                  </li>
                </>
              )}
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="text-white font-semibold" aria-current="page">
                {breadcrumb}
              </li>
            </ol>
          </nav>
        )}

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-bright mb-2">
                {eyebrow}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>

          {cta && (
            <div className="shrink-0">
              <Link
                to={cta.to}
                className="inline-flex items-center gap-2 bg-accent hover:bg-[#be1818] text-white text-sm font-bold px-5 py-3 rounded-md shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {cta.label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
