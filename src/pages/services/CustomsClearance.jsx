import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/customs-clearance-hero.webp";
const STRIP_IMG = "/service-images/customs-clearance-strip.jpg";

const features = [
  { title: "Documentation Management", desc: "Complete handling of customs documents including bills of lading, commercial invoices, and certificates of origin." },
  { title: "Regulatory Compliance", desc: "Full compliance with Egyptian customs regulations, tariff classifications, and trade agreements." },
  { title: "Fast-Track Clearance", desc: "Expedited clearance coordination at major Egyptian ports and airports to help minimize demurrage and storage delays." },
  { title: "Tariff Classification", desc: "Careful HS code review and declaration preparation for accurate import and export filings." },
  { title: "Compliance Advisory", desc: "Guidance on licensing requirements, inspection procedures, and regulatory updates affecting your cargo." },
  { title: "Dedicated Operations Support", desc: "Responsive customs teams coordinating urgent and recurring clearances across Egyptian entry points." },
];

export default function CustomsClearance() {
  return (
    <>
      <PageHero title="Customs Clearance" subtitle="Expert documentation, compliance & customs clearance across Egypt." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Customs Services"
            title="Seamless Border Crossings"
            description="Our experienced customs team handles import and export formalities so your cargo moves smoothly."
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
              to="/quote?service=customs_clearance"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request Customs Clearance Support <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Photo banner */}
      <section className="relative h-[340px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="Customs clearance and port container inspection"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Experienced Brokers</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Cleared. Compliant. On Time.</h2>
            <p className="mt-4 text-white/90 text-base max-w-md mx-auto">
              Coordinated customs clearance across Egypt&apos;s major sea ports and airports.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
