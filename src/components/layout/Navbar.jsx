import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Ship,
  Plane,
  Truck,
  FileCheck,
  Warehouse,
  Cog,
  CarFront,
  MessageSquare,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { CONTACT_INFO, TRACKING_ENTRY } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";

const serviceItems = [
  { icon: Ship, label: "Sea Freight", path: "/services/sea-freight", desc: "FCL, LCL & oversized ocean cargo" },
  { icon: Plane, label: "Air Freight", path: "/services/air-freight", desc: "Express & consolidated air cargo" },
  { icon: FileCheck, label: "Customs Clearance", path: "/services/customs-clearance", desc: "NAFEZA, ACI & port brokerage" },
  { icon: Truck, label: "Inland Transport", path: "/services/inland-transport", desc: "Port-to-door trucking in Egypt" },
  { icon: Warehouse, label: "Warehousing", path: "/services/warehousing", desc: "Storage, consolidation & distribution" },
  { icon: Cog, label: "Project Logistics", path: "/services/project-logistics", desc: "Heavy-lift & out-of-gauge cargo" },
  { icon: CarFront, label: "RoRo Services", path: "/services/roro", desc: "Vehicles & rolling machinery" },
  { icon: MessageSquare, label: "Consultancy", path: "/services/consultancy", desc: "Trade compliance & advisory" },
];

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services", children: serviceItems },
  { label: "Why Us & Industries", path: "/why-us" },
  { label: "Partners & Clients", path: "/company" },
  { label: "Contact", path: "/contact" },
  { label: "Careers", path: "/careers" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesMenuRef = useRef(null);
  const hoverOpenedAtRef = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Slim Desktop Enterprise Utility Strip */}
      <div className="hidden lg:block bg-primary text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-300 truncate">
            <MapPin className="w-3.5 h-3.5 text-accent-bright shrink-0" aria-hidden="true" />
            <span className="truncate">
              Cairo HQ · Alexandria · Port Said · Damietta · Ain Sokhna · Cairo Airport
            </span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={CONTACT_INFO.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "header_utility" })}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3 h-3 text-accent-bright" aria-hidden="true" />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              onClick={() => trackEvent("email_click", { location: "header_utility" })}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-accent-bright" aria-hidden="true" />
              {CONTACT_INFO.email}
            </a>
            <Link
              to="/quote"
              className="font-semibold text-accent-bright hover:text-white transition-colors inline-flex items-center gap-1"
            >
              Request a Quote
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Primary Navbar */}
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-primary/10 border-b border-border"
            : "bg-white border-b border-border/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 xl:gap-4 h-16 sm:h-[70px]">
          {/* Official Tact Freight Wide Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
          >
            <img
              src="/Tact Freight - Logo - Wide - 3.png"
              alt="Tact Freight — Home"
              width="2000"
              height="486"
              className="h-8 sm:h-10 xl:h-11 w-auto max-w-[144px] sm:max-w-[188px] xl:max-w-[216px] object-contain"
            />
          </Link>

          {/* Desktop nav links — clean single line from lg (1024px+) */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  ref={servicesMenuRef}
                  className="relative"
                  onMouseEnter={() => {
                    if (!servicesOpen) {
                      hoverOpenedAtRef.current = Date.now();
                      setServicesOpen(true);
                    }
                  }}
                  onMouseLeave={() => setServicesOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setServicesOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    className={`flex items-center gap-1 px-2 xl:px-3 py-2 text-[13px] xl:text-[14px] font-semibold transition-colors rounded-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                      isActive("/services")
                        ? "text-accent bg-accent/5"
                        : "text-slate-700 hover:text-primary hover:bg-muted/70"
                    }`}
                    aria-haspopup="menu"
                    aria-expanded={servicesOpen}
                    onClick={() => {
                      if (Date.now() - hoverOpenedAtRef.current < 400) {
                        setServicesOpen(true);
                        return;
                      }
                      setServicesOpen((open) => !open);
                    }}
                  >
                    {link.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {servicesOpen && (
                    <div
                      role="menu"
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[560px] z-50"
                    >
                      <div className="bg-white rounded-2xl shadow-2xl shadow-primary/20 border border-border overflow-hidden">
                        <div className="bg-background px-5 py-3 border-b border-border flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                            End-to-End Logistics Services
                          </span>
                          <Link
                            to="/services"
                            className="text-xs font-bold text-accent hover:underline flex items-center gap-1"
                          >
                            All Services <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1 p-3">
                          {link.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              role="menuitem"
                              className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-accent/5 transition-colors group/item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                            >
                              <div className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center flex-shrink-0 group-hover/item:bg-accent group-hover/item:border-accent transition-colors mt-0.5">
                                <child.icon
                                  className="w-4 h-4 text-accent group-hover/item:text-white transition-colors"
                                  aria-hidden="true"
                                />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-primary group-hover/item:text-accent transition-colors leading-tight">
                                  {child.label}
                                </div>
                                <div className="text-xs text-muted-foreground mt-0.5">{child.desc}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="bg-primary px-5 py-3 flex items-center justify-between text-xs text-slate-200">
                          <span>Not sure which transport mode fits your cargo?</span>
                          <Link
                            to="/quote"
                            className="font-bold text-accent-bright hover:text-white inline-flex items-center gap-1"
                          >
                            Request a Quote <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-2 xl:px-3 py-2 text-[13px] xl:text-[14px] font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                    isActive(link.path)
                      ? "text-accent"
                      : "text-slate-700 hover:text-primary hover:bg-muted/70"
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] bg-accent rounded-full" />
                  )}
                </Link>
              )
            )}
          </div>

          {/* Right Action Cluster: Complementary Quote + PROTECTED Tracking Entry Point */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/quote"
              className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-border bg-background hover:border-accent/40 hover:bg-white px-3.5 py-2 text-[13px] font-bold text-primary transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            >
              Get a Quote
            </Link>

            {/* PROTECTED UI REQUIREMENT: Exact visible label "Tracking" -> https://app.tactfreight.com/login */}
            <a
              href={TRACKING_ENTRY.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("tracking_click", { location: "header_primary" })}
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent/90 text-white px-3.5 sm:px-4 xl:px-5 py-2 sm:py-2.5 rounded-lg text-[13px] xl:text-[14px] font-bold shadow-md shadow-accent/25 transition-all hover:shadow-lg hover:shadow-accent/35 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-1"
            >
              {TRACKING_ENTRY.label}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden p-2 rounded-lg text-primary hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Pure-CSS Mobile Navigation Drawer */}
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden accordion-content border-t border-border/80 bg-white"
          data-open={mobileOpen ? "true" : "false"}
        >
          <div>
            <div className="px-4 py-4 space-y-1 max-h-[82vh] overflow-y-auto">
              {navLinks.map((link) => (
                <React.Fragment key={link.label}>
                  {link.children ? (
                    <div>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((open) => !open)}
                        className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-primary rounded-lg hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                      >
                        {link.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`w-4 h-4 text-accent transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        className="accordion-content"
                        data-open={mobileServicesOpen ? "true" : "false"}
                      >
                        <div>
                          <div className="ml-3 border-l-2 border-accent/25 pl-3 py-1 space-y-0.5">
                            <Link
                              to="/services"
                              className="block px-2.5 py-2 text-sm font-bold text-accent rounded-lg hover:bg-muted"
                            >
                              All Services Overview
                            </Link>
                            {link.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                className="flex items-center gap-2.5 px-2.5 py-2 text-sm text-muted-foreground hover:text-accent rounded-lg hover:bg-muted transition-colors"
                              >
                                <child.icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      className={`block px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                        isActive(link.path)
                          ? "text-accent bg-accent/10"
                          : "text-primary hover:bg-muted"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </React.Fragment>
              ))}

              <div className="pt-3 mt-3 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to="/quote"
                  className="flex items-center justify-center gap-2 border border-border bg-background hover:bg-muted text-primary py-3 rounded-xl font-bold text-sm transition-colors"
                >
                  Request a Quote <ArrowRight className="w-4 h-4 text-accent" aria-hidden="true" />
                </Link>
                <a
                  href={TRACKING_ENTRY.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("tracking_click", { location: "header_mobile_drawer" })}
                  className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white py-3 rounded-xl font-bold text-sm shadow-md shadow-accent/20 transition-colors"
                >
                  {TRACKING_ENTRY.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
