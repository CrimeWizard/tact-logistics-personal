import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";

export default function PageNotFound() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-xl mx-auto px-6 text-center space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Error 404</p>
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
          Page Not Found
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          The page you are looking for may have been moved or does not exist. You can return to the homepage, explore our logistics services, or request a freight quote directly.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-primary hover:bg-muted transition-colors"
          >
            View Services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-primary hover:bg-muted transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
