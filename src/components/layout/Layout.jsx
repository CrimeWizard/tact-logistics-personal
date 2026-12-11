import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "../shared/WhatsAppButton";
import CookieConsentBanner from "../shared/CookieConsentBanner";
import { applyRouteMeta } from "../../lib/routeMeta";
import { initConfiguredAnalytics, trackPageView } from "../../lib/analytics";

function RouteLifecycle() {
  const { pathname } = useLocation();

  useEffect(() => {
    initConfiguredAnalytics();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    applyRouteMeta(pathname);
    trackPageView(pathname);
  }, [pathname]);

  return null;
}

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Skip to main content
      </a>
      <RouteLifecycle />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsentBanner />
    </div>
  );
}
