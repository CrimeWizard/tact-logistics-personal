import React, { lazy } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import Home from "./pages/Home";
import { CLIENT_ROUTE_LOADERS } from "./lib/routeLoaders";

const LAZY_PAGES = Object.fromEntries(
  Object.entries(CLIENT_ROUTE_LOADERS).map(([routePath, loader]) => [routePath, lazy(loader)])
);

export default function App({ initialPages = { "/": Home } }) {
  return (
    <BrowserRouter>
      <AppRoutes pages={initialPages} lazyPages={LAZY_PAGES} />
    </BrowserRouter>
  );
}
