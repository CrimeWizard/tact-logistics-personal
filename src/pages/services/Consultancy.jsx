import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/consultancy.webp";
const STRIP_IMG = "/service-images/optimized/consultancy-strip.webp";

const features = [
  { title: "Trade Advisory", desc: "Practical guidance on Egyptian and international trade regulations, import preparation, and cross-border compliance." },
  { title: "Supply Chain Optimization", desc: "Operational review and recommendations to streamline transit handoffs and landed logistics costs." },
  { title: "Compliance Management", desc: "Advisory support covering documentation requirements, trade agreements, and regulatory procedures." },
  { title: "Route Evaluation", desc: "Comparison of sea, air, and multimodal routing options, transit windows, and port gateways." },
  { title: "Visibility & Workflows", desc: "Guidance on aligning shipment milestones, documentation handoffs, and operational reporting." },
  { title: "Dedicated Advisors", desc: "Experienced logistics specialists providing practical, account-specific advisory support." },
];

export default function Consultancy() {
  return (
    <>
      <PageHero title="Consultancy" subtitle="Trade advisory, supply chain optimization & compliance guidance." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Advisory Services"
            title="Strategic Logistics Guidance"
            description="Practical trade and compliance advisory from experienced Egyptian freight and customs specialists."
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
              to="/quote?service=consultancy"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request Trade Consultancy <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative h-[340px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="Logistics consultancy and planning"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Expert Guidance</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Strategy That Moves Your Business</h2>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
