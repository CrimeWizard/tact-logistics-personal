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
    <footer className="bg-primary text-white border-t-[3px] border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-9">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.1fr] gap-10 pb-12 border-b border-white/10">
          {/* Brand & Cairo HQ */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-md bg-white flex items-center justify-center p-1.5 shrink-0">
                <img
                  src="/favicon.png"
                  alt="Tact Freight"
                  width="64"
                  height="64"
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <div className="text-base font-extrabold text-white tracking-tight">Tact Freight</div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-300 font-semibold">
                  Global Freight Forwarding
                </div>
              </div>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed mb-6 max-w-sm">
              Cairo-based international freight forwarding, licensed Egyptian customs clearance, and door-to-door logistics across Egypt&apos;s major ports and airports.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-accent-bright shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CONTACT_INFO.addressLine}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackEvent("phone_click", { location: "footer" })}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-accent-bright shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                onClick={() => trackEvent("email_click", { location: "footer" })}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-accent-bright shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.websiteHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4 text-accent-bright shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.websiteDisplay}</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300 mb-4">
              Services
            </h2>
            <ul className="space-y-2">
              {footerServices.map((s) => (
                <li key={s.path}>
                  <Link
                    to={s.path}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300 mb-4">
              Company
            </h2>
            <ul className="space-y-2">
              {footerCompany.map((c) => (
                <li key={c.path}>
                  <Link
                    to={c.path}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Actions & Social */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300 mb-4">
              Direct Access
            </h2>
            <div className="space-y-2.5 mb-7">
              <a
                href={TRACKING_ENTRY.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("tracking_click", { location: "footer" })}
                className="flex items-center justify-between rounded-md bg-accent hover:bg-[#be1818] px-4 py-2.5 text-sm font-bold text-white transition-colors"
              >
                <span>{TRACKING_ENTRY.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/quote"
                className="flex items-center justify-between rounded-md border border-white/20 hover:border-white/45 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 text-accent-bright" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Tact Freight on ${label}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-200 hover:border-white/40 hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Accreditations */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-300">
            © 2026 Tact Freight. All rights reserved. Cairo, Egypt.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {ACCREDITATION_BADGES.map((item) => (
              <span
                key={item.label}
                className="inline-flex h-10 items-center justify-center rounded bg-white px-2.5"
                title={item.label}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="eager"
                  fetchpriority="low"
                  decoding="async"
                  className={`${item.className} w-auto max-w-[120px] object-contain`}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
