import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/warehousing.webp";
const STRIP_IMG = "/service-images/optimized/warehousing-strip.webp";
const EXTRA_IMGS = [
  "/service-images/optimized/warehouse-gallery-1.webp",
  "/service-images/optimized/warehouse-gallery-2.webp",
];

const features = [
  { title: "Bonded Storage Options", desc: "Access to bonded storage options for duty-deferred staging and import timing flexibility." },
  { title: "Inventory Coordination", desc: "Stock visibility, receiving checks, and structured reporting for commercial cargo." },
  { title: "Packaging & Consolidation", desc: "Re-packaging, palletizing, and cargo consolidation support tailored to shipment requirements." },
  { title: "Labeling Services", desc: "Compliant labeling, barcoding, and tagging aligned with destination and regulatory requirements." },
  { title: "Secure Storage", desc: "Vetted storage facilities with access controls and cargo insurance options." },
  { title: "Distribution", desc: "Inland delivery coordination and distribution management across Egypt." },
];

export default function WarehousingPage() {
  return (
    <>
      <PageHero title="Warehousing" subtitle="Storage, consolidation & distribution support in Egypt." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Warehousing Solutions"
            title="Your Cargo. Safe & Ready."
            description="Storage, staging, and distribution coordination supporting Egypt's key logistics zones."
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
              to="/quote?service=warehousing"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request Warehousing Support <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative h-[360px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="Warehouse storage interior"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Storage &amp; Distribution</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Built for Scale. Managed with Precision.</h2>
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
                  alt={i === 0 ? "Warehouse shelving and pallet storage" : "Logistics distribution facility"}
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
