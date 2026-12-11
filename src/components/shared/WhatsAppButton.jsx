import React from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "../../lib/analytics";

const WHATSAPP_URL = "https://wa.me/201278665661";
const MOBILE_FORM_ROUTES = new Set(["/quote", "/contact", "/careers"]);

function WhatsAppIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M19.11 17.21c-.29-.15-1.71-.84-1.98-.94-.26-.1-.46-.15-.65.15-.19.29-.75.94-.92 1.13-.17.19-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.45-.86-.77-1.45-1.72-1.62-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.65-1.57-.89-2.15-.23-.56-.47-.49-.65-.5h-.56c-.19 0-.51.07-.77.36-.26.29-1.01.99-1.01 2.41s1.04 2.8 1.18 2.99c.15.19 2.04 3.12 4.95 4.38.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.71-.7 1.95-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.19-.56-.34Z" />
      <path d="M16.02 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.74 12.74 0 0 0 6.34 1.68h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.71 12.71 0 0 0 16.02 3.2Zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.56 10.56 0 0 1-1.62-5.68c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.51 3.12a10.55 10.55 0 0 1 3.11 7.52c0 5.86-4.77 10.55-10.73 10.55Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const hideOnMobileForm = MOBILE_FORM_ROUTES.has(normalized);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tact Freight on WhatsApp"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      className={`${
        hideOnMobileForm ? "hidden sm:inline-flex" : "inline-flex"
      } fixed bottom-5 right-5 z-[60] h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-16px_rgba(37,211,102,0.9)] transition-transform duration-200 hover:scale-105 hover:bg-[#20ba59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

export { WHATSAPP_URL, WhatsAppIcon };
