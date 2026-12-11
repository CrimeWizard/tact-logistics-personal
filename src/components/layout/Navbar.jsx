import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { TRACKING_ENTRY } from "../../data/siteConfig";
import { SERVICES_CATALOG } from "../../data/services";
import { trackEvent } from "../../lib/analytics";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services", hasDropdown: true },
  { label: "Industries", path: "/why-us" },
  { label: "Partners", path: "/company" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
  { label: "Careers", path: "/careers" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled
          ? "shadow-[0_6px_24px_-12px_rgba(11,19,34,0.18)] border-b border-border"
          : "border-b border-border/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 lg:h-[74px] gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label="Tact Freight Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          <img
            src="/Tact%20Freight%20-%20Logo%20-%20Wide%20-%203.png?v=20260427-1"
            alt="Tact Freight"
            width="2000"
            height="486"
            className="h-8 sm:h-9 lg:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.label}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  aria-controls="desktop-services-menu"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`flex items-center gap-1 px-3 py-2 text-[14px] font-semibold transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive("/services")
                      ? "text-accent"
                      : "text-primary/85 hover:text-primary"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      servicesOpen ? "rotate-180 text-accent" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {servicesOpen && (
                  <div
                    id="desktop-services-menu"
                    role="menu"
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[540px]"
                  >
                    <div className="bg-white border border-border rounded-lg shadow-[0_20px_48px_-16px_rgba(11,19,34,0.22)] p-4">
                      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-border/70 px-2">
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                          Logistics &amp; Customs Services
                        </span>
                        <Link
                          to="/services"
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                        >
                          All 8 Services
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {SERVICES_CATALOG.map((svc) => (
                          <Link
                            key={svc.slug}
                            to={svc.path}
                            role="menuitem"
                            onClick={() => setServicesOpen(false)}
                            className={`block px-2.5 py-2 rounded transition-colors ${
                              location.pathname === svc.path
                                ? "bg-accent/5 text-accent"
                                : "hover:bg-muted/70 text-primary"
                            }`}
                          >
                            <div className="text-[13.5px] font-bold leading-snug">{svc.title}</div>
                            <div className="text-[12px] text-muted-foreground leading-snug line-clamp-1 mt-0.5">
                              {svc.shortSummary}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-[14px] font-semibold transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive(item.path)
                    ? "text-accent"
                    : "text-primary/85 hover:text-primary"
                }`}
              >
                {item.label}
                {isActive(item.path) && (
                  <span
                    className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-accent"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          )}
        </nav>

        {/* Desktop Actions — Clean Quote + Protected Prominent Tracking Button */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            to="/quote"
            className={`px-4 py-2 text-[13.5px] font-bold rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              isActive("/quote")
                ? "border-primary bg-primary text-white"
                : "border-primary/25 text-primary hover:border-primary hover:bg-primary hover:text-white"
            }`}
          >
            Request a Quote
          </Link>
          <a
            href={TRACKING_ENTRY.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("tracking_click", { location: "desktop_header" })}
            className="inline-flex items-center gap-1.5 bg-accent hover:bg-[#be1818] text-white text-[13.5px] font-bold px-4 py-2 rounded-md shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span>{TRACKING_ENTRY.label}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Actions — Always-Visible Protected Tracking + Menu Button */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={TRACKING_ENTRY.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("tracking_click", { location: "mobile_header" })}
            className="inline-flex items-center gap-1 bg-accent hover:bg-[#be1818] text-white text-xs font-bold px-3.5 py-2 rounded-md shadow-sm transition-colors"
          >
            <span>{TRACKING_ENTRY.label}</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-primary hover:bg-muted rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-t border-border shadow-xl max-h-[82vh] overflow-y-auto"
        >
          <div className="px-4 py-4 space-y-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-md text-[15px] font-semibold ${
                location.pathname === "/" ? "text-accent bg-accent/5" : "text-primary hover:bg-muted"
              }`}
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex items-center justify-between w-full px-3 py-2.5 rounded-md text-[15px] font-semibold text-primary hover:bg-muted"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    mobileServicesOpen ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-1 space-y-0.5 border-l-2 border-border ml-3 mt-1">
                  <Link
                    to="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-sm font-bold text-accent"
                  >
                    All Services Overview
                  </Link>
                  {SERVICES_CATALOG.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={svc.path}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2 rounded text-sm ${
                        location.pathname === svc.path
                          ? "text-accent font-semibold bg-accent/5"
                          : "text-foreground/80 hover:text-primary"
                      }`}
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navItems
              .filter((i) => i.path !== "/" && !i.hasDropdown)
              .map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-md text-[15px] font-semibold ${
                    isActive(item.path) ? "text-accent bg-accent/5" : "text-primary hover:bg-muted"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

            <div className="pt-3 mt-3 border-t border-border grid grid-cols-2 gap-2.5">
              <Link
                to="/quote"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center border border-primary bg-primary text-white text-sm font-bold py-2.5 px-3 rounded-md"
              >
                Request a Quote
              </Link>
              <a
                href={TRACKING_ENTRY.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileOpen(false);
                  trackEvent("tracking_click", { location: "mobile_drawer" });
                }}
                className="flex items-center justify-center gap-1.5 bg-accent text-white text-sm font-bold py-2.5 px-3 rounded-md"
              >
                <span>{TRACKING_ENTRY.label}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
