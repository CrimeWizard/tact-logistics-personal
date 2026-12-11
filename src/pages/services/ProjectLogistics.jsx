import React from "react";
import ServiceTemplate from "../../components/shared/ServiceTemplate";
import { getServiceBySlug } from "../../data/services";

export default function ProjectLogistics() {
  return <ServiceTemplate service={getServiceBySlug("project-logistics")} />;
}
