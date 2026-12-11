import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/inland-transport-hero.webp";
const STRIP_IMG = "/service-images/inland-transport-strip.jpg";
const EXTRA_IMGS = [
  "/service-images/inland-transport-gallery-1.jpg",
  "/service-images/inland-transport-gallery-2.jpg",
];

const features = [
  { title: "Full Truckload (FTL)", desc: "Dedicated truck services for large shipments requiring port-to-door delivery across Egypt." },
  { title: "Less than Truckload (LTL)", desc: "Cost-effective solutions for smaller shipments with scheduled collection and delivery." },
  { title: "Shipment Coordination", desc: "Proactive dispatch tracking and delivery status updates from port gate-out to warehouse receipt." },
  { title: "Cargo Security", desc: "Sealed container transport, vetted transport partners, and cargo insurance options." },
  { title: "Scheduled Services", desc: "Regular runs connecting Egyptian ports with major cities and industrial zones." },
  { title: "Nationwide Coverage", desc: "Road transport coverage serving Egypt's ports, airports, cities, and industrial areas." },
];

export default function InlandTransport() {
  return (
    <>
      <PageHero title="Inland Transport" subtitle="Nationwide road transport connecting Egyptian ports and industrial zones." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Land Freight"
            title="Road Logistics Across Egypt"
            description="From the Mediterranean and Red Sea ports to Cairo and industrial zones — we coordinate dependable inland transport."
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
              to="/quote?service=inland_transport"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request an Inland Transport Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative h-[400px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="Inland trucking operations"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">On the Road</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Always Moving Forward</h2>
            <p className="mt-4 text-white/85 text-lg max-w-lg mx-auto">
              Coordinated port-to-door inland delivery across Egypt.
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
                  alt={i === 0 ? "Container trucking fleet" : "Highway freight transport"}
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
