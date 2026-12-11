import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TRACKING_ENTRY } from "../data/siteConfig";

export default function PageNotFound() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c41717] mb-3">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-muted-foreground leading-relaxed">
          The page you requested does not exist or may have been moved. Use the links below to explore our services or open Tact Tracking.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-bold px-5 py-2.5 rounded-md transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 border border-border bg-white hover:border-primary text-primary text-sm font-bold px-5 py-2.5 rounded-md transition-colors"
          >
            Request a Quote
          </Link>
          <a
            href={TRACKING_ENTRY.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-accent hover:bg-[#be1818] text-white text-sm font-bold px-5 py-2.5 rounded-md transition-colors"
          >
            <span>{TRACKING_ENTRY.label}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
