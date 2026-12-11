import React from "react";
import ServiceTemplate from "../../components/shared/ServiceTemplate";
import { getServiceBySlug } from "../../data/services";

export default function Warehousing() {
  return <ServiceTemplate service={getServiceBySlug("warehousing")} />;
}
