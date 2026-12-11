import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import CTASection from "../components/home/CTASection";
import { SERVICES_CATALOG } from "../data/services";

const HERO_IMG = "/service-images/optimized/sea-freight-hero.webp";
const HERO_IMG_MOBILE = "/service-images/optimized/sea-freight-hero-mobile.webp";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Freight Forwarding & Customs Services in Egypt"
        subtitle="Ocean, air, customs brokerage, inland haulage, warehousing, RoRo, project cargo, and trade advisory from our Cairo operations desk."
        image={HERO_IMG}
        mobileImage={HERO_IMG_MOBILE}
        breadcrumb="Services"
        cta={{ label: "Request a Quote", to: "/quote" }}
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-5">
            {SERVICES_CATALOG.map((svc) => (
              <article
                key={svc.slug}
                className="group grid md:grid-cols-[300px_1fr] bg-white border border-border rounded-lg overflow-hidden hover:border-accent/50 hover:shadow-md transition-all duration-200"
              >
                <Link to={svc.path} className="block h-52 md:h-auto overflow-hidden bg-primary">
                  <img
                    src={svc.heroImage}
                    alt={svc.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[210px]"
                  />
                </Link>

                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#c41717] mb-1">
                      {svc.category}
                    </p>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-primary mb-2 group-hover:text-accent transition-colors">
                      <Link to={svc.path}>{svc.title}</Link>
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {svc.leadSummary}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-2 mb-5">
                      {svc.capabilities.slice(0, 4).map((cap) => (
                        <div key={cap.title} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-primary">
                          <Check className="w-3.5 h-3.5 text-[#c41717] shrink-0" aria-hidden="true" />
                          <span>{cap.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-wrap items-center gap-5">
                    <Link
                      to={svc.path}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent transition-colors"
                    >
                      View {svc.shortTitle} details
                      <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/quote?service=${svc.quoteValue}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c41717] hover:underline"
                    >
                      {svc.ctaLabel}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
