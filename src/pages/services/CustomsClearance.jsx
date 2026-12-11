import React from "react";
import ServiceTemplate from "../../components/shared/ServiceTemplate";
import PortalVisibilityShowcase from "../../components/shared/PortalVisibilityShowcase";
import { getServiceBySlug } from "../../data/services";

export default function CustomsClearance() {
  return (
    <ServiceTemplate
      service={getServiceBySlug("customs-clearance")}
      extraSection={<PortalVisibilityShowcase compact />}
    />
  );
}
