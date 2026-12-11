import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Phone } from "lucide-react";
import PageHero from "./PageHero";
import SectionHeading from "./SectionHeading";
import CTASection from "../home/CTASection";
import { CONTACT_INFO } from "../../data/siteConfig";
import { SERVICES_BY_SLUG } from "../../data/services";
import { trackEvent } from "../../lib/analytics";

/**
 * Streamlined enterprise service landing page template.
 * Replaces repetitive card walls and duplicate photo banners with clean
 * architectural specs, hairline-divided capabilities, workflow, and FAQs.
 */
export default function ServiceTemplate({ service, extraSection = null }) {
  const [openFaq, setOpenFaq] = useState(0);
  const relatedServices = (service.relatedSlugs || [])
    .map((slug) => SERVICES_BY_SLUG[slug])
    .filter(Boolean);
  const quoteHref = `/quote?service=${encodeURIComponent(service.quoteValue)}`;
  const primaryPhoto = service.gallery?.[0] || service.stripImage || service.heroImage;

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        subtitle={service.heroSubtitle}
        image={service.heroImage}
        mobileImage={service.heroMobileImage}
        breadcrumb={service.shortTitle}
        parentBreadcrumb={{ label: "Services", path: "/services" }}
        cta={{ label: service.ctaLabel, to: quoteHref }}
      />

      {/* Crisp Hairline-Divided Operational Specs Bar */}
      {service.specs?.length > 0 && (
        <section className="bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {service.specs.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`${idx > 0 ? "pt-4 sm:pt-0 sm:pl-6" : ""} ${idx < service.specs.length - 1 ? "pb-4 sm:pb-0 sm:pr-6" : ""}`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {spec.label}
                  </p>
                  <p className="text-sm font-bold text-primary mt-1 leading-snug">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Scope + Capabilities + Side Photo & Ideal Shippers */}
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Overview & Hairline-Divided Capabilities */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c41717] mb-2">
                Service Scope
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight leading-[1.15]">
                {service.overviewTitle}
              </h2>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                {service.leadSummary}
              </p>

              <div className="mt-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-primary pb-3 border-b border-border">
                  What We Handle
                </h3>
                <div className="grid sm:grid-cols-2 gap-x-8 divide-y sm:divide-y-0">
                  {service.capabilities.map((cap) => (
                    <div key={cap.title} className="py-5 sm:border-b border-border/80">
                      <h4 className="text-[15px] font-bold text-primary mb-1.5">
                        {cap.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Operational Photography, Ideal Shippers & Direct Commercial Desk */}
            <aside className="lg:col-span-5 space-y-6">
              {primaryPhoto && (
                <div className="rounded-lg overflow-hidden border border-border bg-primary aspect-[16/10]">
                  <img
                    src={primaryPhoto}
                    alt={`${service.title} operations`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="bg-white border border-border rounded-lg p-6">
                <h3 className="text-base font-extrabold text-primary mb-4">
                  Who Uses This Service
                </h3>
                <ul className="space-y-3">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/85 leading-relaxed">
                      <Check className="w-4 h-4 text-[#c41717] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row gap-2.5">
                  <Link
                    to={quoteHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-accent hover:bg-[#be1818] text-white px-4 py-2.5 rounded-md font-bold text-sm transition-colors"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    onClick={() => trackEvent("phone_click", { location: `service_${service.slug}` })}
                    className="inline-flex items-center justify-center gap-1.5 border border-border hover:border-primary text-primary px-4 py-2.5 rounded-md font-semibold text-sm transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-accent" aria-hidden="true" />
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Clean Horizontal 4-Step Execution Process */}
      {service.workflow?.length > 0 && (
        <section className="py-16 bg-white border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeading
              label="Process"
              title={`How ${service.shortTitle} Moves With Tact Freight`}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {service.workflow.map((step, idx) => (
                <div key={step.title} className="border-t-2 border-accent pt-4">
                  <p className="text-xs font-bold text-muted-foreground tabular-nums mb-1.5">
                    Step 0{idx + 1}
                  </p>
                  <h3 className="text-base font-extrabold text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Service-Specific Section (e.g. Sea Freight Shipping Lines Strip) */}
      {extraSection}

      {/* Clean Hairline FAQ Accordion */}
      {service.faqs?.length > 0 && (
        <section className="py-16 bg-background border-t border-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <SectionHeading
              label="FAQ"
              title={`Common ${service.shortTitle} Questions`}
            />
            <div className="border-t border-border divide-y divide-border bg-white rounded-lg border px-6">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      <span className="font-bold text-primary text-[15px]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-accent" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div className="accordion-content" data-open={isOpen ? "true" : "false"}>
                      <div>
                        <p className="pb-5 text-sm text-muted-foreground leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Compact Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-14 bg-white border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between gap-4 mb-7">
              <h2 className="text-xl font-extrabold text-primary">
                Frequently Combined With {service.shortTitle}
              </h2>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#c41717] hover:underline shrink-0"
              >
                All 8 services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="group rounded-lg border border-border bg-background/50 hover:bg-white hover:border-accent/50 p-5 transition-all"
                >
                  <h3 className="text-base font-extrabold text-primary group-hover:text-accent transition-colors mb-1.5">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {rel.cardDesc}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.1em] text-[#c41717]">
                    View service
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
