import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";

const ROUTE_PATHS = [
  "/",
  "/about",
  "/services",
  "/services/sea-freight",
  "/services/air-freight",
  "/services/inland-transport",
  "/services/customs-clearance",
  "/services/warehousing",
  "/services/project-logistics",
  "/services/roro",
  "/services/consultancy",
  "/why-us",
  "/company",
  "/contact",
  "/quote",
  "/careers",
];

function renderRouteElement(routePath, pages, lazyPages) {
  const SyncPage = pages?.[routePath];
  if (SyncPage) {
    return <SyncPage />;
  }

  const LazyPage = lazyPages?.[routePath];
  if (LazyPage) {
    return (
      <Suspense fallback={<div className="min-h-[60vh] bg-background" aria-busy="true" />}>
        <LazyPage />
      </Suspense>
    );
  }

  return null;
}

/**
 * Shared route table consumed identically by build-time SSG (entry-server.jsx)
 * and browser hydration / SPA transitions (App.jsx).
 * Unfinished legal drafts (/privacy, /terms) are intentionally NOT registered
 * here so they can never be bundled, prerendered, or leaked in public artifacts.
 */
export default function AppRoutes({ pages, lazyPages }) {
  return (
    <Routes>
      <Route element={<Layout />}>
        {ROUTE_PATHS.map((routePath) => (
          <Route
            key={routePath}
            path={routePath}
            element={renderRouteElement(routePath, pages, lazyPages)}
          />
        ))}
        <Route path="*" element={renderRouteElement("*", pages, lazyPages)} />
      </Route>
    </Routes>
  );
}
