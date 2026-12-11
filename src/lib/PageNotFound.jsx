import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import { TRACKING_ENTRY } from "../data/siteConfig";

export default function PageNotFound() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center px-6 py-24 bg-background">
      <div className="max-w-xl w-full text-center rounded-3xl border border-border bg-white p-10 sm:p-12 shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-5">
          <Compass className="w-7 h-7 text-accent" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Error 404</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
          The page you are looking for may have moved or is no longer available. Use the links below to explore our freight forwarding services, request a quote, or open Tracking.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-6 py-3 text-sm font-bold text-white shadow-md shadow-accent/20 transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background hover:border-accent/40 px-5 py-3 text-sm font-bold text-primary transition-colors"
          >
            Our Services
          </Link>
          <a
            href={TRACKING_ENTRY.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background hover:border-accent/40 px-5 py-3 text-sm font-bold text-primary transition-colors"
          >
            {TRACKING_ENTRY.label}
            <ArrowRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
