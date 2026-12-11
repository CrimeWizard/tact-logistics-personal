import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/air-freight-hero.webp";
const STRIP_IMG = "/service-images/air-freight-strip.jpg";
const EXTRA_IMGS = [
  "/service-images/air-freight-gallery-1.jpg",
  "/service-images/air-freight-gallery-2.jpg",
];

const features = [
  { title: "Express Air Freight", desc: "Priority air cargo handling for urgent shipments requiring fast international transit to key destinations." },
  { title: "Consolidated Shipments", desc: "Cost-effective air consolidation services combining smaller shipments to optimize freight spend." },
  { title: "Time-Critical Cargo", desc: "Dedicated solutions for time-sensitive cargo including charter options when standard schedules do not fit." },
  { title: "Specialized & Regulated Cargo", desc: "Careful handling and documentation support in accordance with international airline and cargo regulations." },
  { title: "Global Network", desc: "Access to major international airports through established airline partnerships and forwarding networks." },
  { title: "Full Documentation", desc: "Complete airway bill management, customs documentation, and regulatory compliance coordination." },
];

export default function AirFreight() {
  return (
    <>
      <PageHero title="Air Freight" subtitle="Express, consolidated & time-critical air cargo solutions." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Air Freight Solutions"
            title="Airborne Precision"
            description="Speed and reliability at altitude — our air freight services connect Egypt to major international destinations."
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
              to="/quote?service=air_freight"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request an Air Freight Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative h-[400px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="Air cargo loading operations"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Speed Above All</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">When Time Is the Cargo</h2>
            <p className="mt-4 text-white/85 text-lg max-w-lg mx-auto">
              Scheduled and charter air cargo options connecting Egypt with global markets.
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
                  alt={i === 0 ? "Airport cargo tarmac handling" : "Air freight logistics operations"}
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
