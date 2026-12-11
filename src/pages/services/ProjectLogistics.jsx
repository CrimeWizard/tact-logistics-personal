import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../../components/shared/PageHero";
import SectionHeading from "../../components/shared/SectionHeading";
import CTASection from "../../components/home/CTASection";

const HERO_IMG = "/service-images/optimized/project-logistics.webp";
const STRIP_IMG = "/service-images/inland-transport-gallery-2.jpg";
const EXTRA_IMGS = [
  "/service-images/pexels-markku-soini-346079267-14475264.jpg",
  "/service-images/inland-transport-gallery-1.jpg",
];

const features = [
  { title: "Heavy-Lift Solutions", desc: "Specialized equipment and expertise for moving oversized, out-of-gauge, and heavy industrial cargo." },
  { title: "Industrial Projects", desc: "End-to-end logistics for large-scale construction, energy, and infrastructure development projects." },
  { title: "Engineering Studies", desc: "Route surveys, load planning, and feasibility reviews to support safe project cargo movement." },
  { title: "Multi-Modal Transport", desc: "Coordinated sea, air, and road transport solutions designed around complex project timelines." },
  { title: "Risk Management", desc: "Risk assessment, cargo insurance options, and contingency planning for high-value project cargo." },
  { title: "Dedicated Project Team", desc: "Assigned project coordinators providing single-point-of-contact execution across port and site milestones." },
];

export default function ProjectLogistics() {
  return (
    <>
      <PageHero title="Project Logistics" subtitle="Complex, large-scale project cargo & heavy-lift solutions." image={HERO_IMG} />

      <section className="py-24 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Project Cargo"
            title="Engineered for Complex Cargo"
            description="From single oversized machinery moves to coordinated industrial deliveries, we plan every stage carefully."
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
              to="/quote?service=project_logistics"
              className="inline-flex items-center gap-2 rounded-xl bg-accent hover:bg-accent/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Request a Project Cargo Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative h-[360px] overflow-hidden bg-primary">
        <img
          src={STRIP_IMG}
          alt="Heavy-lift project logistics transport"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Project Specialists</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Coordinated Heavy-Lift Execution</h2>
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
                  alt={i === 0 ? "Industrial project cargo handling" : "Specialized inland cargo transport"}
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
