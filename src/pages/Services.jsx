import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";
import CTASection from "../components/home/CTASection";
import { SERVICES_CATALOG } from "../data/services";

const HERO_IMG = "/service-images/optimized/sea-freight-hero.webp";
const HERO_IMG_MOBILE = "/service-images/optimized/sea-freight-hero-mobile.webp";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Full-Spectrum Logistics"
        title="Freight Forwarding & Customs Services in Egypt"
        subtitle="Integrated ocean, air, road, customs brokerage, warehousing, RoRo, project cargo, and trade advisory tailored to corporate supply chains."
        image={HERO_IMG}
        mobileImage={HERO_IMG_MOBILE}
        breadcrumb="Services"
        cta={{ label: "Request a Quote", to: "/quote" }}
      />

      {/* Quick Service Selector Bar */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground mr-2">
              Jump to Service:
            </span>
            {SERVICES_CATALOG.map((svc) => (
              <Link
                key={svc.slug}
                to={svc.path}
                className="rounded-full border border-border bg-background hover:border-accent hover:bg-accent hover:text-white px-3.5 py-1.5 text-xs font-bold text-primary transition-colors"
              >
                {svc.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Editorial Service Portfolio */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="What We Deliver"
            title="Choose the Right Logistics Solution for Your Cargo"
            description="Every service can operate standalone or bundled seamlessly with Egyptian customs clearance and final delivery."
          />

          <div className="space-y-6">
            {SERVICES_CATALOG.map((svc, idx) => (
              <Reveal key={svc.slug} delay={idx * 35}>
                <article className="group grid md:grid-cols-[340px_1fr] bg-white border border-border/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-accent/30 transition-all duration-300">
                  <Link to={svc.path} className="relative h-56 md:h-auto overflow-hidden block bg-primary">
                    <img
                      src={svc.heroImage}
                      alt={svc.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[220px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322]/70 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-lg bg-[#0b1322]/85 backdrop-blur-sm border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-bright">
                      {svc.category}
                    </span>
                  </Link>

                  <div className="p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="w-8 h-[2px] bg-accent mb-3.5 group-hover:w-14 transition-all duration-300 rounded-full" aria-hidden="true" />
                      <h3 className="text-2xl font-extrabold text-primary mb-2.5 group-hover:text-accent transition-colors">
                        <Link to={svc.path} className="hover:underline underline-offset-4">
                          {svc.title}
                        </Link>
                      </h3>
                      <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed mb-5">
                        {svc.leadSummary}
                      </p>

                      {/* Key operational highlights */}
                      <div className="grid sm:grid-cols-2 gap-2.5 mb-6">
                        {svc.capabilities.slice(0, 4).map((cap) => (
                          <div key={cap.title} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                            <span>{cap.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/70 flex flex-wrap items-center gap-4">
                      <Link
                        to={svc.path}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent transition-colors"
                      >
                        Explore {svc.shortTitle} Details
                        <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/quote?service=${svc.quoteValue}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 hover:bg-accent text-accent hover:text-white px-4 py-2 text-xs font-bold transition-colors"
                      >
                        {svc.ctaLabel}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
