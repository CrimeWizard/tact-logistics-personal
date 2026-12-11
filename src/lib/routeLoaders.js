import Home from "../pages/Home";

/**
 * Client-side route loaders keeping heavy form dependencies (@radix-ui/react-select)
 * isolated to /quote and /careers while guaranteeing zero hydration mismatches by
 * preloading the matched route chunk BEFORE ReactDOM.hydrateRoot executes.
 */
export const CLIENT_ROUTE_LOADERS = {
  "/about": () => import("../pages/About"),
  "/services": () => import("../pages/Services"),
  "/services/sea-freight": () => import("../pages/services/SeaFreight"),
  "/services/air-freight": () => import("../pages/services/AirFreight"),
  "/services/inland-transport": () => import("../pages/services/InlandTransport"),
  "/services/customs-clearance": () => import("../pages/services/CustomsClearance"),
  "/services/warehousing": () => import("../pages/services/Warehousing"),
  "/services/project-logistics": () => import("../pages/services/ProjectLogistics"),
  "/services/roro": () => import("../pages/services/RoRo"),
  "/services/consultancy": () => import("../pages/services/Consultancy"),
  "/why-us": () => import("../pages/WhyAndIndustries"),
  "/company": () => import("../pages/Company"),
  "/contact": () => import("../pages/Contact"),
  "/quote": () => import("../pages/Quote"),
  "/careers": () => import("../pages/Careers"),
  "*": () => import("../lib/PageNotFound"),
};

export function normalizeClientPath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

/**
 * Resolves the page component matching the initial browser URL prior to hydration
 * so React hydrates the exact same synchronous component tree produced by SSR.
 */
export async function preloadInitialPages(pathname) {
  const normalized = normalizeClientPath(pathname);
  const initialPages = { "/": Home };

  if (normalized === "/") {
    return initialPages;
  }

  const loaderKey = CLIENT_ROUTE_LOADERS[normalized] ? normalized : "*";
  const loader = CLIENT_ROUTE_LOADERS[loaderKey];

  if (loader) {
    const mod = await loader();
    initialPages[loaderKey] = mod.default;
  }

  return initialPages;
}
