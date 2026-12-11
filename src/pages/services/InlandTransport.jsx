import React from "react";
import ServiceTemplate from "../../components/shared/ServiceTemplate";
import { getServiceBySlug } from "../../data/services";

export default function InlandTransport() {
  return <ServiceTemplate service={getServiceBySlug("inland-transport")} />;
}
