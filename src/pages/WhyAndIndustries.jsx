import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";
import CTASection from "../components/home/CTASection";
import { ADVANTAGE_PILLARS, INDUSTRY_SECTORS } from "../data/industries";

const HERO_IMG = "/service-images/optimized/why-us-hero.webp";

export default function WhyAndIndustries() {
  return (
    <>
      <PageHero
        eyebrow="Competitive Edge & Sectors"
        title="Why Tact Freight & Industries We Serve"
        subtitle="Operational accountability across Egypt's ports and airports—tailored for automotive, industrial, retail, healthcare, agriculture, and energy supply chains."
        image={HERO_IMG}
        breadcrumb="Why Us & Industries"
        cta={{ label: "Request a Quote", to: "/quote" }}
      />

      {/* Five Operational Pillars */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Our Advantage"
            title="What Differentiates Tact Freight in Egypt"
            description="Combining international carrier networks, experienced Cairo customs brokerage, and live digital Tracking visibility under one accountable team."
          />

          <div className="space-y-5">
            {ADVANTAGE_PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 45}>
                <div className="group grid md:grid-cols-[280px_1fr] bg-white border border-border/80 rounded-2xl overflow-hidden shadow-sm hover:border-accent/35 hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 md:h-auto min-h-[190px] overflow-hidden bg-primary">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0b1322]/30" />
                    <span className="absolute top-4 left-4 w-8 h-8 rounded-lg bg-[#0b1322]/85 border border-white/15 flex items-center justify-center text-xs font-extrabold text-accent-bright tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col justify-center">
                    <div
                      className="w-8 h-[2px] bg-accent mb-4 group-hover:w-14 transition-all duration-300 rounded-full"
                      aria-hidden="true"
                    />
                    <h3 className="text-xl sm:text-2xl font-extrabold text-primary mb-2.5 group-hover:text-accent transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-3xl">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modular Industry Sectors Grid (Ready for Phase 4 Vertical Expansion) */}
      <section className="py-20 md:py-24 bg-white border-t border-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Sector Capabilities"
            title="Industry-Specific Logistics Experience"
            description="Practical shipping and Egyptian customs execution adapted to the regulatory, equipment, and timing realities of each sector."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRY_SECTORS.map((ind, i) => (
              <Reveal
                key={ind.slug}
                delay={i * 50}
                className="flex flex-col bg-background/60 border border-border/80 rounded-2xl p-6 sm:p-8 hover:bg-white hover:border-accent/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-8 h-[3px] bg-accent rounded-full mb-4" aria-hidden="true" />
                <h3 className="text-xl font-extrabold text-primary mb-2">{ind.title}</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{ind.summary}</p>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {ind.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-primary/90">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-border/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {ind.relatedServices.map((rel) => (
                      <Link
                        key={rel.path}
                        to={rel.path}
                        className="rounded-lg bg-white border border-border hover:border-accent/40 px-2.5 py-1 text-xs font-bold text-primary hover:text-accent transition-colors"
                      >
                        {rel.label}
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline shrink-0"
                  >
                    Discuss cargo <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
