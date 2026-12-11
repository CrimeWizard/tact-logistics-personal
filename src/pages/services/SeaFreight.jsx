import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/sea-freight-hero.webp";
const STRIP_IMG = "/service-images/optimized/sea-freight-strip.webp";
const EXTRA_IMGS = [
  "/service-images/optimized/sea-freight-gallery-1.webp",
  "/service-images/sea-freight-gallery-2.jpg",
];

const features = [
  { title: "Full Container Load (FCL)", desc: "Dedicated containers for your cargo with door-to-door service, available in 20', 40', and 40'HC configurations." },
  { title: "Less than Container Load (LCL)", desc: "Cost-effective consolidation for smaller shipments, combining your cargo with others to maximize efficiency." },
  { title: "Oversized Cargo", desc: "Specialized handling for out-of-gauge cargo including flat-rack, open-top, and breakbulk solutions." },
  { title: "Schedule Reliability", desc: "Leveraging partnerships with leading global shipping lines to coordinate reliable sailing schedules and transit options." },
  { title: "Cargo Insurance", desc: "Marine cargo insurance options available to help protect your goods throughout transit." },
  { title: "Global Coverage", desc: "Ocean freight services connecting Egypt with major ports across Africa, Europe, Asia, the Middle East, and the Americas." },
];

export default function SeaFreight() {
  return (
    <>
      <PageHero title="Sea Freight" subtitle="FCL, LCL & oversized cargo across major global trade lanes." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Sea Freight Solutions"
            title="Ocean Cargo Services"
            description="Our sea freight services cover containerized and specialized maritime shipping, backed by relationships with leading global carriers."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-card border border-border/50 rounded-xl p-6 hover:border-accent/25 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-8 h-px bg-accent mb-5" aria-hidden="true" />
                <h3 className="font-semibold text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/quote?service=sea_freight"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request a Sea Freight Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative h-[400px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="Sea freight port operations"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Port Operations</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Dependable Ocean Freight Coordination</h2>
            <p className="mt-4 text-white/85 text-lg max-w-lg mx-auto">
              Port coordination across Alexandria, Port Said, Damietta, and Suez.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXTRA_IMGS.map((src, i) => (
              <div key={i} className="group rounded-xl overflow-hidden h-52">
                <img
                  src={src}
                  alt={i === 0 ? "Container terminal operations" : "Ocean freight vessel loading"}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
