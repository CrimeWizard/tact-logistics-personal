import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight, Globe, Linkedin, Facebook } from "lucide-react";
import { WHATSAPP_URL, WhatsAppIcon } from "../shared/WhatsAppButton";
import { ACCREDITATION_BADGES, CONTACT_INFO, TRACKING_ENTRY } from "../../data/siteConfig";
import { trackEvent } from "../../lib/analytics";

const footerServices = [
  { label: "Sea Freight", path: "/services/sea-freight" },
  { label: "Air Freight", path: "/services/air-freight" },
  { label: "Customs Clearance", path: "/services/customs-clearance" },
  { label: "Inland Transport", path: "/services/inland-transport" },
  { label: "Warehousing", path: "/services/warehousing" },
  { label: "Project Logistics", path: "/services/project-logistics" },
  { label: "RoRo Services", path: "/services/roro" },
  { label: "Consultancy", path: "/services/consultancy" },
];

const footerCompany = [
  { label: "About Tact Freight", path: "/about" },
  { label: "All Services", path: "/services" },
  { label: "Why Us & Industries", path: "/why-us" },
  { label: "Partners & Clients", path: "/company" },
  { label: "Request a Quote", path: "/quote" },
  { label: "Contact Us", path: "/contact" },
  { label: "Careers", path: "/careers" },
];

export default function Footer() {
  const socialLinks = [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/tactfreight/", icon: Linkedin },
    { label: "Facebook", href: "https://www.facebook.com/share/1bieXqfQ9J/?mibextid=wwXIfr", icon: Facebook },
    { label: "WhatsApp", href: WHATSAPP_URL, icon: WhatsAppIcon },
  ];

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Top signal-red divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent"
        aria-hidden="true"
      />

      {/* Subtle warm brand ambient accent */}
      <div
        className="absolute top-0 right-0 w-[560px] h-[380px] bg-accent/10 rounded-full blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.15fr] gap-10 lg:gap-12 mb-14">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shadow-md shadow-black/25 overflow-hidden p-1.5">
                <img
                  src="/favicon.png"
                  alt="Tact Freight logo"
                  width="64"
                  height="64"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white tracking-tight">Tact Freight</div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-slate-300 font-semibold">
                  Global Freight Forwarding
                </div>
              </div>
            </Link>

            <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mb-7 max-w-sm">
              International freight forwarding, licensed Egyptian customs clearance, and end-to-end cargo coordination headquartered in Nasr City, Cairo.
            </p>

            <div className="space-y-3">
              {[
                {
                  icon: MapPin,
                  text: CONTACT_INFO.addressLine,
                  href: CONTACT_INFO.mapsUrl,
                  external: true,
                },
                {
                  icon: Phone,
                  text: CONTACT_INFO.phoneDisplay,
                  href: CONTACT_INFO.phoneHref,
                  onClick: () => trackEvent("phone_click", { location: "footer" }),
                },
                {
                  icon: Mail,
                  text: CONTACT_INFO.email,
                  href: CONTACT_INFO.emailHref,
                  onClick: () => trackEvent("email_click", { location: "footer" }),
                },
                {
                  icon: Globe,
                  text: CONTACT_INFO.websiteDisplay,
                  href: CONTACT_INFO.websiteHref,
                },
              ].map(({ icon: Icon, text, href, external, onClick }) => (
                <a
                  key={text}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  onClick={onClick}
                  className="flex items-start gap-3 group"
                >
                  <div className="w-7 h-7 rounded-lg bg-white/10 group-hover:bg-accent/25 flex items-center justify-center flex-shrink-0 transition-colors mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-accent-bright" aria-hidden="true" />
                  </div>
                  <span className="text-sm text-slate-200 group-hover:text-white transition-colors leading-snug pt-0.5">
                    {text}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-bright mb-5 flex items-center gap-2">
              <span className="w-3 h-[2px] bg-accent-bright/70 rounded-full" aria-hidden="true" />
              Services
            </h2>
            <ul className="space-y-2.5">
              {footerServices.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm sm:text-[15px] text-slate-300 hover:text-white transition-colors"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent/55 group-hover:bg-accent-bright transition-colors flex-shrink-0"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-bright mb-5 flex items-center gap-2">
              <span className="w-3 h-[2px] bg-accent-bright/70 rounded-full" aria-hidden="true" />
              Company
            </h2>
            <ul className="space-y-2.5">
              {footerCompany.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm sm:text-[15px] text-slate-300 hover:text-white transition-colors"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent/55 group-hover:bg-accent-bright transition-colors flex-shrink-0"
                      aria-hidden="true"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Protected Tracking Column */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-bright mb-5 flex items-center gap-2">
              <span className="w-3 h-[2px] bg-accent-bright/70 rounded-full" aria-hidden="true" />
              Quick Access
            </h2>

            <div className="space-y-2.5 mb-7">
              <a
                href={TRACKING_ENTRY.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("tracking_click", { location: "footer" })}
                className="group flex items-center justify-between rounded-xl bg-accent hover:bg-accent/90 px-4 py-3 text-sm font-bold text-white shadow-md shadow-accent/25 transition-all"
              >
                <span>{TRACKING_ENTRY.label}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
              <Link
                to="/quote"
                className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 text-accent-bright group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-bright mb-4 flex items-center gap-2">
              <span className="w-3 h-[2px] bg-accent-bright/70 rounded-full" aria-hidden="true" />
              Social Channels
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Tact Freight on ${label}`}
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-slate-200 transition-colors hover:border-accent/50 hover:bg-white/10 hover:text-white"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-white group-hover:scale-105 transition-transform ${
                      label === "LinkedIn" ? "bg-[#0A66C2]" : label === "Facebook" ? "bg-[#1877F2]" : "bg-[#25D366]"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Accreditations Bar */}
        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-[13px] text-slate-300">
            © 2026 Tact Freight. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {ACCREDITATION_BADGES.map((item) => (
              <span
                key={item.label}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-white px-3 shadow-sm"
                title={item.label}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="eager"
                  fetchpriority="low"
                  decoding="async"
                  className={`${item.className} w-auto max-w-[130px] object-contain`}
                />
              </span>
            ))}
            <span className="text-xs px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-slate-200 font-semibold">
              Cairo, Egypt
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
