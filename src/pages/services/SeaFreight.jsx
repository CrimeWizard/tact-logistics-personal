import React from "react";
import ServiceTemplate from "../../components/shared/ServiceTemplate";
import LogoRail from "../../components/shared/LogoRail";
import SectionHeading from "../../components/shared/SectionHeading";
import { getServiceBySlug } from "../../data/services";
import { shippingLineLogos } from "../../lib/companyLogos";

export default function SeaFreight() {
  const service = getServiceBySlug("sea-freight");

  const carrierStrip = (
    <section className="py-16 bg-white border-t border-border/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="Global Ocean Carriers"
          title="Established Shipping Line Relationships"
          description="Multi-carrier access supporting flexible ocean routings and sailing schedules into Egyptian ports."
        />
        <LogoRail
          items={shippingLineLogos}
          duration={40}
          backgroundTone="card"
          label="Sea freight shipping line partners"
        />
      </div>
    </section>
  );

  return <ServiceTemplate service={service} extraSection={carrierStrip} />;
}
