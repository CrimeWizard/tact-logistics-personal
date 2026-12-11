import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/roro-card.webp";
const STRIP_IMG = "/service-images/optimized/roro-card.webp";

const features = [
  { title: "Vehicle Transport", desc: "Safe and efficient roll-on/roll-off services for passenger cars, SUVs, trucks, and commercial vehicles." },
  { title: "Heavy Machinery", desc: "Specialized RoRo handling for construction equipment, agricultural machinery, and industrial vehicles." },
  { title: "Secure Lashing", desc: "Professional lashing and securing procedures protecting wheeled and tracked cargo throughout sea transit." },
  { title: "Regular Sailings", desc: "Scheduled RoRo services connecting Egyptian ports to major international origins and destinations." },
  { title: "Global Routes", desc: "Coverage across Mediterranean, Red Sea, Gulf, Asian, and European RoRo trade lanes." },
  { title: "Documentation", desc: "Complete handling of vehicle import/export documentation, certificates, and customs formalities." },
];

export default function RoRo() {
  return (
    <>
      <PageHero title="RoRo Services" subtitle="Roll-on/Roll-off transport for vehicles & heavy machinery." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="RoRo Shipping"
            title="Drive On. Sail Across."
            description="Specialist roll-on/roll-off services for wheeled and tracked cargo moving to and from Egypt."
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
              to="/quote?service=roro"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request a RoRo Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative h-[360px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="RoRo vehicle carrier operations"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Vehicle Specialists</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Every Wheel. Every Ocean.</h2>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
