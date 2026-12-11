import React, { useState, useEffect, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import PageHero from "../components/shared/PageHero";
import CustomSelect from "../components/shared/CustomSelect";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { CONTACT_INFO, TRACKING_ENTRY } from "../data/siteConfig";
import { trackEvent } from "../lib/analytics";

const HERO_IMG = "/service-images/optimized/sea-freight-strip.webp";
const HERO_IMG_MOBILE = "/service-images/optimized/sea-freight-strip-mobile.webp";

const serviceOptions = [
  { value: "sea_freight", label: "Sea Freight" },
  { value: "air_freight", label: "Air Freight" },
  { value: "inland_transport", label: "Inland Transport" },
  { value: "customs_clearance", label: "Customs Clearance" },
  { value: "warehousing", label: "Warehousing & Distribution" },
  { value: "project_logistics", label: "Project Logistics" },
  { value: "roro", label: "RoRo Services" },
  { value: "consultancy", label: "Consultancy & Advisory" },
];

const validServiceValues = new Set(serviceOptions.map((opt) => opt.value));

export default function Quote() {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    full_name: "",
    company: "",
    email: "",
    phone: "",
    service_type: "",
    origin: "",
    destination: "",
    cargo_description: "",
    message: "",
    website_url: "",
  });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const topRef = useRef(null);
  const submittingRef = useRef(false);
  const submissionIdRef = useRef("");

  useEffect(() => {
    if (!submissionIdRef.current) {
      submissionIdRef.current =
        typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `q-${Date.now()}`;
    }
  }, []);

  useEffect(() => {
    const requestedService = searchParams.get("service");
    const requestedOrigin = searchParams.get("origin");
    const requestedDest = searchParams.get("destination");
    setForm((prev) => ({
      ...prev,
      service_type:
        requestedService && validServiceValues.has(requestedService)
          ? requestedService
          : prev.service_type,
      origin: requestedOrigin ? requestedOrigin.slice(0, 120) : prev.origin,
      destination: requestedDest ? requestedDest.slice(0, 120) : prev.destination,
    }));
  }, [searchParams]);

  useEffect(() => {
    if (submitted && topRef.current) {
      topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [submitted]);

  const selectService = (value) => {
    setForm((prev) => ({ ...prev, service_type: value }));
    setFieldErrors((prev) => ({ ...prev, service_type: undefined }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setError(null);
    setFieldErrors({});

    const localErrors = {};
    if (!form.service_type) {
      localErrors.service_type = "Please choose a service so our team can route your request correctly.";
    }
    if (!form.full_name.trim() || form.full_name.trim().length < 2) {
      localErrors.full_name = "Please enter your full name.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      localErrors.email = "Please enter a valid work email address.";
    }
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setError("Please review the highlighted fields before submitting your quote request.");
      return;
    }

    if (isTurnstileEnabled() && !turnstileToken) {
      setError("Please complete the security check before submitting your quote request.");
      return;
    }

    submittingRef.current = true;
    setSending(true);
    try {
      const res = await fetch("/api/submit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          form_type: "quote",
          submission_id: submissionIdRef.current || `q-${Date.now()}`,
          turnstile_token: turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setFieldErrors(data.errors);
        setError(data.error || "Something went wrong. Please try again or email us directly at operation@tactfreight.com");
        setTurnstileToken("");
        setTurnstileResetKey((k) => k + 1);
        return;
      }
      trackEvent("quote_submit", { service_type: form.service_type });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly at operation@tactfreight.com");
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    } finally {
      submittingRef.current = false;
      setSending(false);
    }
  };

  const resetQuote = () => {
    setSubmitted(false);
    setError(null);
    setFieldErrors({});
    setTurnstileToken("");
    setTurnstileResetKey((k) => k + 1);
    submissionIdRef.current =
      typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `q-${Date.now()}`;
    setForm({
      full_name: "",
      company: "",
      email: "",
      phone: "",
      service_type: "",
      origin: "",
      destination: "",
      cargo_description: "",
      message: "",
      website_url: "",
    });
  };

  if (submitted) {
    return (
      <>
        <PageHero
          eyebrow="Commercial Desk"
          title="Quote Request Received"
          subtitle="Thank you for reaching out to Tact Freight."
          image={HERO_IMG}
          mobileImage={HERO_IMG_MOBILE}
          breadcrumb="Request a Quote"
        />
        <section ref={topRef} className="py-20 bg-background">
          <div className="max-w-xl mx-auto px-4 sm:px-6 text-center bg-white border border-border rounded-lg p-8 sm:p-10 shadow-sm">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-2xl font-extrabold text-primary mb-2">
              Your Request Is With Our Cairo Desk
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-7">
              Our freight and customs team will review your route and cargo profile and follow up directly. For urgent shipments, call{" "}
              <a href={CONTACT_INFO.phoneHref} className="font-bold text-primary hover:text-accent tabular-nums">
                {CONTACT_INFO.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={CONTACT_INFO.emailHref} className="font-bold text-primary hover:text-accent">
                {CONTACT_INFO.email}
              </a>.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button onClick={resetQuote} variant="outline" className="rounded-md px-5">
                Submit Another Request
              </Button>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent hover:bg-[#be1818] px-5 py-2 text-sm font-bold text-white transition-colors"
              >
                Explore Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Commercial Desk"
        title="Request a Freight Quote"
        subtitle="Share your service mode, route, and cargo details. Partial specs are welcome and our Cairo team will follow up directly."
        image={HERO_IMG}
        mobileImage={HERO_IMG_MOBILE}
        breadcrumb="Request a Quote"
      />

      <section className="py-14 pb-24 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-8 items-start">
            {/* Main Quotation Form (Exact 11-Col Sheets Contract Preserved) */}
            <div className="bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm">
              <div className="mb-6 pb-5 border-b border-border">
                <h2 className="text-xl sm:text-2xl font-extrabold text-primary">
                  Shipment &amp; Contact Details
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Fields marked * are required. Our specialists will clarify dimensions, HS code, or Incoterms if needed.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm font-medium"
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="quote-website-url">Website</label>
                  <input
                    id="quote-website-url"
                    type="text"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website_url}
                    onChange={(e) => setForm({ ...form, website_url: e.target.value })}
                  />
                </div>

                {/* Single Custom Branded Service Selector */}
                <div className="space-y-1.5">
                  <span id="quote-service-label" className="block text-sm font-semibold text-primary">
                    Service Required *
                  </span>
                  <CustomSelect
                    id="quote-service"
                    labelId="quote-service-label"
                    value={form.service_type}
                    onChange={selectService}
                    options={serviceOptions}
                    placeholder="Select a freight or customs service"
                    hasError={Boolean(fieldErrors.service_type)}
                  />
                  {fieldErrors.service_type && (
                    <p className="text-xs text-red-700 font-medium">{fieldErrors.service_type}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="quote-full-name" className="block text-sm font-semibold text-primary">
                      Full Name *
                    </label>
                    <Input
                      id="quote-full-name"
                      className="h-11 rounded-md bg-white"
                      placeholder="Your full name"
                      autoComplete="name"
                      maxLength={120}
                      aria-invalid={Boolean(fieldErrors.full_name)}
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      required
                    />
                    {fieldErrors.full_name && <p className="text-xs text-red-700">{fieldErrors.full_name}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="quote-company" className="block text-sm font-semibold text-primary">
                      Company Name
                    </label>
                    <Input
                      id="quote-company"
                      className="h-11 rounded-md bg-white"
                      placeholder="Company or organization"
                      autoComplete="organization"
                      maxLength={120}
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="quote-email" className="block text-sm font-semibold text-primary">
                      Work Email *
                    </label>
                    <Input
                      id="quote-email"
                      className="h-11 rounded-md bg-white"
                      placeholder="name@company.com"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      aria-invalid={Boolean(fieldErrors.email)}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                    {fieldErrors.email && <p className="text-xs text-red-700">{fieldErrors.email}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="quote-phone" className="block text-sm font-semibold text-primary">
                      Phone / WhatsApp
                    </label>
                    <Input
                      id="quote-phone"
                      className="h-11 rounded-md bg-white"
                      placeholder="+20 10 ... or direct line"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={40}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    {fieldErrors.phone && <p className="text-xs text-red-700">{fieldErrors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="quote-origin" className="block text-sm font-semibold text-primary">
                      Origin (City / Port / Airport)
                    </label>
                    <Input
                      id="quote-origin"
                      className="h-11 rounded-md bg-white"
                      placeholder="e.g. Shanghai, Hamburg, Dubai"
                      maxLength={120}
                      value={form.origin}
                      onChange={(e) => setForm({ ...form, origin: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="quote-destination" className="block text-sm font-semibold text-primary">
                      Destination (City / Port / Airport)
                    </label>
                    <Input
                      id="quote-destination"
                      className="h-11 rounded-md bg-white"
                      placeholder="e.g. Alexandria Port, Cairo Airport"
                      maxLength={120}
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-cargo" className="block text-sm font-semibold text-primary">
                    Cargo Description &amp; Dimensions
                  </label>
                  <Input
                    id="quote-cargo"
                    className="h-11 rounded-md bg-white"
                    placeholder="e.g. 2x40' HC automotive spare parts, or 850 kg air cargo"
                    maxLength={500}
                    value={form.cargo_description}
                    onChange={(e) => setForm({ ...form, cargo_description: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-message" className="block text-sm font-semibold text-primary">
                    Additional Notes (Optional)
                  </label>
                  <Textarea
                    id="quote-message"
                    className="rounded-md bg-white min-h-[100px]"
                    placeholder="Target readiness date, Incoterms (FOB/CIF/EXW/DAP), customs clearance or trucking requirements..."
                    rows={4}
                    maxLength={2000}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />

                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full h-11 rounded-md bg-accent hover:bg-[#be1818] text-white font-bold text-sm transition-colors"
                >
                  {sending ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                      Submit Quote Request
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  Information submitted here is used solely by Tact Freight to prepare and respond to your quotation request.
                </p>
              </form>
            </div>

            {/* Concise Direct Contact & Process Sidebar */}
            <aside className="space-y-5">
              <div className="rounded-lg bg-primary text-white p-6 border-t-[3px] border-accent">
                <h3 className="text-base font-extrabold text-white mb-4">What Happens Next</h3>
                <ul className="space-y-4 text-sm">
                  <li className="border-b border-white/10 pb-3.5">
                    <p className="font-bold text-white">1. Commercial Review</p>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Our Cairo desk reviews your trade lane, equipment needs, and Egyptian port requirements.
                    </p>
                  </li>
                  <li className="border-b border-white/10 pb-3.5">
                    <p className="font-bold text-white">2. Clear Routing &amp; Quote</p>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      We follow up with a clear shipping option or confirm any missing HS code or dimension specs.
                    </p>
                  </li>
                  <li>
                    <p className="font-bold text-white">3. Execution &amp; Tracking</p>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Active corporate clients follow clearances, documents, and statements inside Tact Tracking.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-border bg-white p-6 space-y-3">
                <h3 className="text-sm font-extrabold text-primary">Need Urgent Support?</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Reach our Nasr City, Cairo operations desk directly for urgent air cargo or port clearance.
                </p>
                <div className="space-y-2 pt-1">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    onClick={() => trackEvent("phone_click", { location: "quote_sidebar" })}
                    className="flex items-center gap-2.5 text-sm font-bold text-primary hover:text-accent transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#c41717]" aria-hidden="true" />
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <a
                    href={CONTACT_INFO.emailHref}
                    onClick={() => trackEvent("email_click", { location: "quote_sidebar" })}
                    className="flex items-center gap-2.5 text-sm font-semibold text-primary hover:text-accent transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#c41717]" aria-hidden="true" />
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <div className="pt-3 border-t border-border">
                  <a
                    href={TRACKING_ENTRY.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("tracking_click", { location: "quote_sidebar" })}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-portal hover:underline"
                  >
                    Already shipping? Open {TRACKING_ENTRY.label}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
