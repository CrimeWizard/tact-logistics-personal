import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Phone,
  ShieldCheck,
} from "lucide-react";
import PageHero from "./PageHero";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import CTASection from "../home/CTASection";
import { SERVICES_BY_SLUG } from "../../data/services";
import { CONTACT_INFO } from "../../data/siteConfig";

/**
 * Reusable, deeply differentiated Enterprise Service Page Template.
 * Every service renders its own operational parameters, customer fit,
 * 6 capabilities, 4-step workflow, FAQs, contextual cross-service links,
 * and optional custom mid-page showcase (e.g., Portal Showcase on Customs Clearance).
 */
export default function ServiceTemplate({ service, extraSection = null }) {
  const [openFaq, setOpenFaq] = useState(0);
  const relatedServices = (service.relatedSlugs || [])
    .map((slug) => SERVICES_BY_SLUG[slug])
    .filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        subtitle={service.heroSubtitle}
        image={service.heroImage}
        mobileImage={service.heroImageMobile}
        parentBreadcrumb={{ label: "Services", path: "/services" }}
        breadcrumb={service.shortTitle}
        cta={{
          label: service.ctaLabel,
          to: `/quote?service=${service.quoteValue}`,
        }}
      />

      {/* Operational Specs Bar */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-4">
            {service.specsTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-border/80 bg-background/70 px-4 py-3.5"
              >
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {spec.label}
                </div>
                <div className="mt-1 text-sm font-bold text-primary leading-snug">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Overview + Who Benefits */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-start">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent mb-3">
                <span className="w-5 h-[2px] bg-accent rounded-full" aria-hidden="true" />
                Operational Scope
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight leading-[1.15]">
                {service.leadTitle}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {service.leadSummary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to={`/quote?service=${service.quoteValue}`}
                  className="group inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-accent/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/35"
                >
                  {service.ctaLabel}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-white hover:border-accent/40 px-5 py-3.5 text-sm font-semibold text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                  Call {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">Built For Businesses Like Yours</h3>
                </div>
                <ul className="space-y-3.5">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Service Capabilities Grid */}
      <section className="py-20 md:py-24 bg-white border-y border-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label={`${service.shortTitle} Capabilities`}
            title={`What Our ${service.shortTitle} Desk Covers`}
            description={`Structured operational controls built for commercial accuracy and dependable turnaround.`}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.capabilities.map((cap, i) => (
              <Reveal
                key={cap.title}
                delay={i * 50}
                className="group rounded-2xl border border-border/80 bg-background/50 p-6 sm:p-7 hover:bg-white hover:border-accent/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="h-[3px] w-8 bg-accent rounded-full group-hover:w-12 transition-all duration-300" aria-hidden="true" />
                  <span className="text-xs font-bold text-muted-foreground tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary mb-2.5 group-hover:text-accent transition-colors">
                  {cap.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{cap.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Operational Workflow */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Execution Process"
            title={service.workflowTitle}
            description="Clear handoffs and proactive communication from booking confirmation through final release."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.workflow.map((item, i) => (
              <Reveal
                key={item.step}
                delay={i * 60}
                className="relative rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white font-extrabold text-sm tabular-nums mb-4">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Service-Specific Rich Module (e.g., Digital Visibility Showcase on Customs) */}
      {extraSection}

      {/* Full-bleed Visual Operational Banner */}
      <section className="relative h-[340px] sm:h-[390px] overflow-hidden bg-primary">
        <img
          src={service.stripImage}
          alt={`${service.title} operations`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/85 via-[#0b1322]/65 to-[#0b1322]/55" />
        <div className="relative z-10 h-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center px-6">
          <span className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-3.5">
            {service.bannerEyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {service.bannerTitle}
          </h2>
          <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            {service.bannerText}
          </p>
        </div>
      </section>

      {/* Operational Photo Gallery + Practical FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {service.galleryImages && service.galleryImages.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-20">
              {service.galleryImages.map((img) => (
                <Reveal key={img.src} className="group rounded-2xl overflow-hidden h-56 sm:h-64 border border-border/60">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </Reveal>
              ))}
            </div>
          )}

          {service.faqs && service.faqs.length > 0 && (
            <div className="max-w-4xl mx-auto">
              <SectionHeading
                label="Frequently Asked Questions"
                title={`Common ${service.shortTitle} Questions`}
              />
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  const panelId = `service-faq-${service.slug}-${idx}`;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-border bg-background/60 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                      >
                        <span className="font-bold text-primary text-base">{faq.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-accent shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id={panelId}
                        className="accordion-content"
                        data-open={isOpen ? "true" : "false"}
                      >
                        <div>
                          <p className="px-6 pb-5 pt-1 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Services Cross-Linking Band */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-background border-t border-border/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-1.5">
                  Integrated Logistics
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Frequently Bundled With {service.shortTitle}
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                View all 8 services <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="group rounded-2xl border border-border bg-white p-6 hover:border-accent/35 hover:shadow-lg transition-all"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent mb-2">
                    {rel.category}
                  </p>
                  <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {rel.cardDesc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Explore {rel.shortTitle}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection defaultService={service.quoteValue} />
    </>
  );
}
