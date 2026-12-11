import React from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import CTASection from "../components/home/CTASection";

const ABOUT_HERO = "/service-images/optimized/sea-freight-hero.webp";
const PORT_IMG = "/service-images/optimized/sea-freight-strip.webp";
const OPERATIONS_IMG = "/service-images/optimized/inland-transport-hero.webp";
const AIR_OPS_IMG = "/service-images/optimized/air-freight-hero.webp";

const values = [
  { title: "Integrity Without Compromise", desc: "Transparent communication, ethical practices, and accountability in every shipment." },
  { title: "Operational Visibility", desc: "Practical digital tools and clear documentation to keep teams informed." },
  { title: "Global Collaboration", desc: "Building reliable bridges between markets, partners, and industries." },
  { title: "Sustainable Growth", desc: "Long-term value for our clients, partners, and logistics teams." },
  { title: "Relentless Excellence", desc: "Consistent standards across freight forwarding and customs operations." },
];

const stats = [
  { num: "25+", label: "Years of Experience" },
  { num: "50+", label: "Global Partners" },
  { num: "100+", label: "Key Clients" },
  { num: "Global", label: "Trade Coverage" },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Tact Freight"
        subtitle="Reputation-driven logistics, connecting Egypt to the world."
        image={ABOUT_HERO}
      />

      {/* Who We Are */}
      <section className="py-0 bg-background overflow-hidden">
        <div className="grid lg:grid-cols-2 min-h-[560px]">
          {/* Photo side */}
          <div className="relative order-2 lg:order-1 overflow-hidden">
            <img
              src={AIR_OPS_IMG}
              alt="International air cargo operations"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover min-h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-accent-bright drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
                      {s.num}
                    </div>
                    <div className="mt-1 text-[11px] font-medium leading-tight uppercase tracking-wider text-white/95">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="flex flex-col justify-center px-8 sm:px-10 py-16 lg:py-20 order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
              A Trusted Name<br />in Global Logistics
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Tact Freight is a reputation-driven logistics &amp; freight forwarding company headquartered in Cairo, Egypt. We provide comprehensive shipping and supply chain solutions that connect businesses to global markets with reliability, transparency, and speed.
              </p>
              <p>
                With decades of combined experience, our team delivers seamless freight forwarding across sea, air, and land — complemented by expert customs clearance, warehousing, project logistics, and advisory services.
              </p>
              <p>
                Our strategic partnerships with leading shipping lines and membership in key global networks help Tact Freight coordinate dependable service across Egypt and international trade lanes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Port Operations Banner — replaced 1.6 MB autoplay MP4 with optimized static WebP */}
      <section className="relative h-[420px] md:h-[460px] overflow-hidden bg-primary">
        <img
          src={PORT_IMG}
          alt="Container port operations in Egypt"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/45" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <p className="text-accent-bright text-xs font-bold uppercase tracking-[0.25em] mb-4">Our Operations</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.6)]">
              Every Port.<br />Every Destination.
            </h2>
            <p className="mt-5 text-white/90 text-lg max-w-xl mx-auto drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)]">
              Coordinated cargo movements across Egypt&apos;s major sea ports, airports, and international corridors.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative py-24 md:py-28 overflow-hidden bg-primary">
        <img
          src={OPERATIONS_IMG}
          alt="Inland freight transport operations"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Our Vision",
                text: "To be a trusted international logistics partner connecting Egypt and global trade markets through reliability, transparency, and practical digital visibility.",
                accent: false,
              },
              {
                title: "Our Mission",
                text: "To move global trade forward by delivering responsive, compliant, and dependable freight forwarding and customs clearance solutions.",
                accent: true,
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`backdrop-blur-sm border rounded-2xl p-8 ${
                  item.accent
                    ? "bg-accent/30 border-accent/50"
                    : "bg-white/15 border-white/25"
                }`}
              >
                <div className="mb-4">
                  <div className="w-6 h-px bg-accent mb-3" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-white">{item.title}</h2>
                </div>
                <p className="text-white leading-relaxed text-[15px]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-28 bg-muted/50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Our Values" title="What Drives Us Every Day" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-card border border-border/50 rounded-xl p-6 text-center hover:border-accent/25 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-8 h-px bg-accent mx-auto mb-5" aria-hidden="true" />
                <h3 className="font-semibold text-primary text-base mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
