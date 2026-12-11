import React from "react";
import PageHero from "../components/shared/PageHero";
import LogoRail from "../components/shared/LogoRail";
import SectionHeading from "../components/shared/SectionHeading";
import CTASection from "../components/home/CTASection";
import { shippingLineLogos, clientLogos } from "../lib/companyLogos";

const HERO_IMG = "/service-images/partners & clients.jpg";

const networks = [
  {
    name: "IATA",
    full: "International Air Transport Association",
    logo: "/company-logos/IATA/IATA_idhsFWZqbC_2.svg",
    desc: "Globally recognized accreditation enabling direct partnerships with airlines for air cargo operations worldwide.",
  },
  {
    name: "FIATA",
    full: "International Federation of Freight Forwarders Associations",
    logo: "/company-logos/FIATA_International_Federation_of_Freight_Forwarders_Associations/FIATA_International_Federation_of_Freight_Forwarders_Associations_idIlc3RIIl_1.svg",
    desc: "Membership in the world's largest freight forwarding network, ensuring adherence to established industry standards.",
  },
  {
    name: "DP World",
    full: "DP World Global Network",
    logo: "/company-logos/DP_World/DP_World_idYmx1Uuqx_2.svg",
    logoClassName: "max-h-12",
    desc: "Strategic access supporting operations across DP World's international network of ports and logistics hubs.",
  },
  {
    name: "DF Alliance",
    full: "Digital Freight Alliance",
    logo: "/company-logos/Digital_Freight_Alliance.png",
    logoClassName: "max-h-[64px] max-w-full",
    desc: "Membership in a global digital freight network connecting independent forwarders for wider coverage and collaboration.",
  },
  {
    name: "AllForward",
    full: "AllForward Global Logistics Network",
    logo: "/company-logos/All_Forward/All_Forward_idCvYQyRyv_3.png",
    logoClassName: "max-h-12",
    desc: "Membership in a curated network of independent freight forwarders, offering global agent coverage and collaborative solutions.",
  },
  {
    name: "Freightnet",
    full: "Freightnet International",
    logo: "/company-logos/Freightnet/Freightnet_idpY7kul3W_0.png",
    desc: "Part of an international network connecting freight forwarders for cross-border logistics coordination.",
  },
];

export default function Company() {
  return (
    <>
      <PageHero
        title="Partners, Networks & Clients"
        subtitle="The alliances, memberships, and brands that support our global reach."
        image={HERO_IMG}
      />

      {/* Shipping Line Partners */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Our Partners"
            title="Backed by Industry Leaders"
            description="Established shipping line relationships supporting reliable sailing schedules and international route coverage."
          />
          <LogoRail items={shippingLineLogos} duration={42} backgroundTone="background" label="Shipping line partners" />
        </div>
      </section>

      {/* Global Networks */}
      <section className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Our Networks"
            title="Globally Connected"
            description="Our memberships in international logistics networks expand our agent coverage and operational capabilities."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {networks.map((n) => (
              <div
                key={n.name}
                className="bg-card border border-border/50 rounded-xl p-7 hover:border-accent/25 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex h-16 items-center justify-start px-1 mb-5">
                  <img
                    src={n.logo}
                    alt={`${n.name} logo`}
                    className={`${n.logoClassName ?? "max-h-10"} w-auto max-w-full object-contain`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-lg font-bold text-primary mb-1">{n.name}</h3>
                <p className="text-xs text-accent font-medium mb-2">{n.full}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Clients */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Key Clients"
            title="Trusted by Corporate Shippers"
            description="Supporting importers, exporters, manufacturers, and distributors across key Egyptian industries."
          />
          <LogoRail items={clientLogos} duration={36} reverse accent backgroundTone="background" label="Key corporate clients" />
        </div>
      </section>

      <CTASection />
    </>
  );
}
