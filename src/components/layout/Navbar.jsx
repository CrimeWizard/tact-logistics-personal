import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu, X, ChevronDown,
  Ship, Plane, Truck, FileCheck, Warehouse, Cog, CarFront, MessageSquare, ArrowRight, ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { trackEvent } from "../../lib/analytics";

const serviceItems = [
  { icon: Ship, label: "Sea Freight", path: "/services/sea-freight", desc: "FCL, LCL & oversized cargo" },
  { icon: Plane, label: "Air Freight", path: "/services/air-freight", desc: "Express & consolidated air cargo" },
  { icon: Truck, label: "Inland Transport", path: "/services/inland-transport", desc: "Nationwide trucking & coordination" },
  { icon: FileCheck, label: "Customs Clearance", path: "/services/customs-clearance", desc: "Compliance & port clearance" },
  { icon: Warehouse, label: "Warehousing", path: "/services/warehousing", desc: "Bonded storage & distribution" },
  { icon: Cog, label: "Project Logistics", path: "/services/project-logistics", desc: "Heavy-lift & complex cargo" },
  { icon: CarFront, label: "RoRo Services", path: "/services/roro", desc: "Vehicles & rolling equipment" },
  { icon: MessageSquare, label: "Consultancy", path: "/services/consultancy", desc: "Trade advisory & compliance" },
];

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services", children: serviceItems },
  { label: "Industries", path: "/why-us" },
  { label: "Partners", path: "/company" },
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
    const onScroll = () => setScrolled(window.scrollY > 20);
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
    <header>
      <nav
        aria-label="Primary navigation"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-border"
            : "bg-card border-b border-border"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 h-16">
          {/* Logo — fixed aspect/height so mobile never clips vertically */}
          <Link to="/" className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md">
            <img
              src="/Tact Freight - Logo - Wide - 3.png"
              alt="Tact Freight — Home"
              width="2000"
              height="486"
              className="h-8 sm:h-10 lg:h-10 xl:h-11 w-auto max-w-[165px] sm:max-w-[205px] object-contain"
            />
          </Link>

          {/* Desktop nav links — visible from lg (1024px) upwards so 1200px laptops show full nav */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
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
                    className={`flex items-center gap-1 px-2.5 xl:px-3 py-2 text-[13px] xl:text-[14px] font-medium transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                      isActive("/services")
                        ? "text-accent"
                        : "text-muted-foreground hover:text-foreground"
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

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[540px] bg-white rounded-2xl shadow-2xl shadow-black/20 border border-border overflow-hidden z-50"
                      >
                        <div className="bg-muted/50 px-5 py-3 border-b border-border flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                            Our Services
                          </span>
                          <Link
                            to="/services"
                            className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
                          >
                            View all <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-px bg-border/25 p-3">
                          {link.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className="flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-accent/5 transition-colors group/item bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                            >
                              <div className="w-8 h-8 rounded-lg bg-primary/5 border border-border flex items-center justify-center flex-shrink-0 group-hover/item:bg-accent/10 group-hover/item:border-accent/25 transition-all mt-0.5">
                                <child.icon className="w-4 h-4 text-accent" aria-hidden="true" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-foreground group-hover/item:text-accent transition-colors leading-tight">
                                  {child.label}
                                </div>
                                <div className="text-xs text-muted-foreground mt-0.5">{child.desc}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-2.5 xl:px-3 py-2 text-[13px] xl:text-[14px] font-medium rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                    isActive(link.path)
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-accent rounded-full" />
                  )}
                </Link>
              )
            )}
          </div>

          {/* Action buttons + accessible mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://app.tactfreight.com/login"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("portal_click", { location: "header_desktop" })}
              className="hidden lg:inline-flex items-center gap-1.5 border border-border bg-background hover:bg-muted text-primary px-3 xl:px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              Client Portal
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
            </a>

            <Link
              to="/quote"
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent/90 text-white px-3 sm:px-4 py-2 rounded-lg text-[13px] xl:text-[14px] font-semibold transition-all hover:shadow-md hover:shadow-accent/25 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden p-2 rounded-lg text-primary hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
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

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-border"
            >
              <div className="bg-card px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
                {navLinks.map((link) => (
                  <React.Fragment key={link.label}>
                    {link.children ? (
                      <div>
                        <button
                          type="button"
                          aria-expanded={mobileServicesOpen}
                          onClick={() => setMobileServicesOpen((open) => !open)}
                          className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-primary hover:bg-muted rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                        >
                          {link.label}
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden ml-3 border-l border-accent/30 pl-3 mt-1 space-y-0.5"
                            >
                              <Link
                                to="/services"
                                className="block px-2 py-2 text-sm font-semibold text-accent rounded-lg hover:bg-muted"
                              >
                                All Services Overview
                              </Link>
                              {link.children.map((child) => (
                                <Link
                                  key={child.path}
                                  to={child.path}
                                  className="flex items-center gap-2.5 px-2 py-2 text-sm text-muted-foreground hover:text-accent rounded-lg hover:bg-muted transition-colors"
                                >
                                  <child.icon className="w-4 h-4 text-accent" aria-hidden="true" />
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={link.path}
                        className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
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
                    className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white py-3 rounded-xl font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                  >
                    Request a Quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="https://app.tactfreight.com/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("portal_click", { location: "header_mobile_drawer" })}
                    className="flex items-center justify-center gap-2 border border-border bg-background hover:bg-muted text-primary py-3 rounded-xl font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                  >
                    Client Portal (Tracking) <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
