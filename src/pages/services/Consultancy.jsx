import React from "react";
import ServiceTemplate from "../../components/shared/ServiceTemplate";
import { getServiceBySlug } from "../../data/services";

export default function Consultancy() {
  return <ServiceTemplate service={getServiceBySlug("consultancy")} />;
}
