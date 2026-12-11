import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import { buildStaticHeadTags, getRouteMeta } from "./lib/routeMeta";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import SeaFreight from "./pages/services/SeaFreight";
import AirFreight from "./pages/services/AirFreight";
import InlandTransport from "./pages/services/InlandTransport";
import CustomsClearance from "./pages/services/CustomsClearance";
import Warehousing from "./pages/services/Warehousing";
import ProjectLogistics from "./pages/services/ProjectLogistics";
import RoRo from "./pages/services/RoRo";
import Consultancy from "./pages/services/Consultancy";
import WhyAndIndustries from "./pages/WhyAndIndustries";
import Company from "./pages/Company";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import Careers from "./pages/Careers";
import PageNotFound from "./lib/PageNotFound";

const SSR_PAGES = {
  "/": Home,
  "/about": About,
  "/services": Services,
  "/services/sea-freight": SeaFreight,
  "/services/air-freight": AirFreight,
  "/services/inland-transport": InlandTransport,
  "/services/customs-clearance": CustomsClearance,
  "/services/warehousing": Warehousing,
  "/services/project-logistics": ProjectLogistics,
  "/services/roro": RoRo,
  "/services/consultancy": Consultancy,
  "/why-us": WhyAndIndustries,
  "/company": Company,
  "/contact": Contact,
  "/quote": Quote,
  "/careers": Careers,
  "*": PageNotFound,
};

export function render(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes pages={SSR_PAGES} />
    </StaticRouter>
  );

  const meta = getRouteMeta(url);
  const headTags = buildStaticHeadTags(url);

  return {
    html,
    headTags,
    meta,
    isNotFound: Boolean(meta.isNotFound),
  };
}
