import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Anchor, Building2, CheckCircle2, Globe2, Plane } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";
import CTASection from "../components/home/CTASection";
import { EGYPT_GATEWAYS, KEY_METRICS, TRACKING_ENTRY } from "../data/siteConfig";
import { trackEvent } from "../lib/analytics";

const ABOUT_HERO = "/service-images/optimized/sea-freight-hero.webp";
const ABOUT_HERO_MOBILE = "/service-images/optimized/sea-freight-hero-mobile.webp";
const PORT_IMG = "/service-images/optimized/sea-freight-hero.webp";
const OPERATIONS_IMG = "/service-images/optimized/inland-transport-hero.webp";
const AIR_OPS_IMG = "/service-images/optimized/air-freight-hero.webp";

const values = [
  {
    num: "01",
    title: "Integrity Without Compromise",
    desc: "Transparent communication, ethical brokerage practices, and clear accountability on every shipment.",
  },
  {
    num: "02",
    title: "Operational Visibility",
    desc: "Practical digital tools, shared documents, and clear bilingual statements keeping clients informed.",
  },
  {
    num: "03",
    title: "Global Collaboration",
    desc: "Building reliable bridges between overseas agents, carriers, and Egyptian importers and exporters.",
  },
  {
    num: "04",
    title: "Sustainable Partnerships",
    desc: "Long-term operational consistency tailored for recurring corporate supply chains.",
  },
  {
    num: "05",
    title: "Disciplined Execution",
    desc: "Thorough pre-arrival preparation and dependable follow-through across freight and customs.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Tact Freight"
        title="Established Logistics Execution From Cairo to Global Markets"
        subtitle="Headquartered in Nasr City, Cairo—combining international freight forwarding, licensed Egyptian customs brokerage, and live digital visibility."
        image={ABOUT_HERO}
        mobileImage={ABOUT_HERO_MOBILE}
        breadcrumb="About Us"
        cta={{ label: "Request a Quote", to: "/quote" }}
      />

      {/* Who We Are — Asymmetric Enterprise Split */}
      <section className="py-20 md:py-24 bg-white border-b border-border/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <Reveal className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 min-h-[420px] sm:min-h-[480px] bg-primary">
              <img
                src={AIR_OPS_IMG}
                alt="International air cargo aircraft and logistics apron"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1322] via-[#0b1322]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border border-white/15 bg-[#0b1322]/75 backdrop-blur-md p-4 sm:p-5">
                  {KEY_METRICS.map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-2xl sm:text-3xl font-extrabold text-accent-bright tabular-nums">
                        {s.num}
                      </div>
                      <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-100 leading-tight">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent mb-3.5">
                <span className="w-6 h-[2px] bg-accent rounded-full" aria-hidden="true" />
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mb-6 tracking-tight leading-[1.15]">
                A Trusted Partner in Egyptian &amp; International Logistics
              </h2>
              <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
                <p>
                  Tact Freight is a Cairo-headquartered freight forwarding and customs clearance company supporting corporate importers, exporters, industrial manufacturers, and international freight agents across sea, air, RoRo, and land.
                </p>
                <p>
                  With decades of operational experience in Egypt&apos;s maritime ports and Cairo International Airport, our teams unite carrier booking, NAFEZA &amp; ACI customs brokerage, inland haulage, warehousing, and project cargo under a single accountable desk.
                </p>
                <p>
                  Alongside hands-on operational expertise, our live authenticated{" "}
                  <a
                    href={TRACKING_ENTRY.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("tracking_click", { location: "about_story" })}
                    className="font-bold text-portal hover:underline"
                  >
                    Tracking
                  </a>{" "}
                  platform gives corporate teams transparent access to 6-stage clearance milestones, shared shipping documents, and bilingual English/Arabic statements.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary hover:bg-primary/90 px-6 py-3.5 text-sm font-bold text-white transition-colors"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4 text-accent-bright" aria-hidden="true" />
                </Link>
                <Link
                  to="/company"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background hover:border-accent/40 px-6 py-3.5 text-sm font-bold text-primary transition-colors"
                >
                  Partners &amp; Global Networks
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Egyptian Gateways & Operational Coverage */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Egyptian Footprint"
            title="Headquartered in Cairo. Active Across Every Major Gateway."
            description="Coordinated freight forwarding and customs clearance across Egypt's strategic Mediterranean, Red Sea, and air cargo hubs."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {EGYPT_GATEWAYS.map((gw, i) => {
              const Icon = gw.name.includes("Airport") ? Plane : Anchor;
              return (
                <Reveal
                  key={gw.name}
                  delay={i * 50}
                  className="rounded-2xl border border-border bg-white p-5 shadow-sm hover:border-accent/35 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-primary leading-snug">{gw.name}</h3>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{gw.type}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Operations Visual Band */}
      <section className="relative h-[380px] sm:h-[430px] overflow-hidden bg-primary">
        <img
          src={PORT_IMG}
          alt="Ocean freight vessel approaching Egyptian maritime trade corridor"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1322]/85 via-[#0b1322]/55 to-[#0b1322]/40" />
        <div className="relative z-10 h-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center px-6">
          <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">
            Our Operations
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
            Every Port. Every Milestone. Every Destination.
          </h2>
          <p className="mt-4 text-slate-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            Coordinated sea, air, and customs operations backed by international network alliances in IATA, FIATA, DP World, DF Alliance, AllForward, and Freightnet.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative py-20 md:py-24 overflow-hidden bg-primary">
        <img
          src={OPERATIONS_IMG}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1322]/85 via-[#0b1322]/75 to-[#0b1322]/90" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Reveal className="backdrop-blur-md border border-white/20 bg-white/10 rounded-2xl p-8 sm:p-10 hover:-translate-y-1 transition-all shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <Globe2 className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-extrabold text-white">Our Vision</h2>
              </div>
              <p className="text-slate-100 leading-relaxed text-base">
                To be the trusted logistics and customs clearance partner connecting Egypt and global trade markets through reliability, transparent communication, and practical digital visibility.
              </p>
            </Reveal>

            <Reveal delay={80} className="backdrop-blur-md border border-accent/50 bg-accent/25 rounded-2xl p-8 sm:p-10 hover:-translate-y-1 transition-all shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-extrabold text-white">Our Mission</h2>
              </div>
              <p className="text-white leading-relaxed text-base">
                To move global trade forward for corporate importers, exporters, and international agents by delivering responsive, compliant, and dependable freight forwarding and Egyptian customs clearance solutions.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Our Values"
            title="What Guides Our Teams Every Day"
            description="Operational standards reflected in how we prepare documentation, communicate status, and protect client supply chains."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 50}
                className="bg-white border border-border/80 rounded-2xl p-6 hover:border-accent/35 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <CheckCircle2 className="w-5 h-5 text-accent" aria-hidden="true" />
                  <span className="text-xs font-bold text-muted-foreground tabular-nums">{v.num}</span>
                </div>
                <h3 className="font-bold text-primary text-base mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
