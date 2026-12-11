import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import CTASection from "../components/home/CTASection";
import { ADVANTAGE_PILLARS, INDUSTRY_SECTORS } from "../data/industries";

const HERO_IMG = "/service-images/optimized/why-us-hero.webp";

export default function WhyAndIndustries() {
  return (
    <>
      <PageHero
        eyebrow="Why Tact Freight"
        title="Industries We Serve & How We Operate"
        subtitle="Freight forwarding and Egyptian customs execution supporting automotive, industrial manufacturing, retail, healthcare, agriculture, and energy supply chains."
        image={HERO_IMG}
        breadcrumb="Why Us & Industries"
        cta={{ label: "Request a Quote", to: "/quote" }}
      />

      {/* Core Operational Advantages */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Our Advantage"
            title="Why Corporate Shippers Work With Tact Freight"
            description="Combining international carrier relationships, Cairo customs brokerage, and live digital tracking under one accountable operations desk."
          />

          <div className="divide-y divide-border border-t border-border">
            {ADVANTAGE_PILLARS.map((item) => (
              <div key={item.title} className="py-7 grid md:grid-cols-[260px_1fr] gap-6 items-center">
                <div className="rounded-lg overflow-hidden border border-border h-44 bg-primary">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-primary mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 md:py-20 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Sector Expertise"
            title="Industries We Support Across Egypt"
            description="Tailored freight modes, port coordination, and compliance preparation for high-volume commercial sectors."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SECTORS.map((ind) => (
              <div
                key={ind.slug}
                className="bg-white border border-border rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-primary mb-2">{ind.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {ind.summary}
                  </p>
                  <ul className="space-y-2 pb-5 border-b border-border">
                    {ind.points.slice(0, 3).map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-foreground/85 leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-[#c41717] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {ind.relatedServices.slice(0, 2).map((rel) => (
                      <Link
                        key={rel.path}
                        to={rel.path}
                        className="text-xs font-semibold text-primary hover:text-accent underline underline-offset-2"
                      >
                        {rel.label}
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.1em] text-[#c41717] hover:underline"
                  >
                    Quote
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
