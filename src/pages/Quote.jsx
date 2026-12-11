import React, { useState, useEffect, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import PageHero from "../components/shared/PageHero";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_INFO, TRACKING_ENTRY } from "../data/siteConfig";
import { trackEvent } from "../lib/analytics";

const HERO_IMG = "/service-images/optimized/sea-freight-strip.webp";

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

  if (submitted) {
    return (
      <>
        <PageHero
          eyebrow="Commercial Desk"
          title="Request a Freight Quote"
          subtitle="Tailored B2B freight forwarding and Egyptian customs clearance quotations."
          image={HERO_IMG}
          breadcrumb="Request a Quote"
        />
        <section className="py-24 bg-background" ref={topRef}>
          <div className="max-w-xl mx-auto px-6 text-center" role="status" aria-live="polite">
            <div className="rounded-3xl border border-border bg-white p-10 shadow-lg">
              <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-extrabold text-primary mb-3">Quote Request Submitted</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Thank you for contacting Tact Freight. Our commercial team will review your shipment details and respond within one business day.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary/90 transition-colors"
                >
                  Explore Services
                </Link>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold text-primary hover:border-accent/40 transition-colors"
                >
                  Urgent? Call {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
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
        subtitle="Tell us your route, service mode, and cargo profile—our Cairo commercial desk will prepare a practical shipping option."
        image={HERO_IMG}
        mobileImage="/service-images/optimized/sea-freight-strip-mobile.webp"
        breadcrumb="Request a Quote"
      />

      <section className="py-16 pb-28 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:gap-10 items-start">
            {/* Left: Main Hardened Quotation Form (Preserves Exact 11-Col API Schema) */}
            <div className="bg-white border border-border rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm">
              <div className="mb-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  Shipment Details
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mt-1.5">
                  Tell Us About Your Cargo
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground mt-2">
                  Complete the fields below. Partial cargo details are welcome—our specialists will clarify any remaining specs with you directly.
                </p>
              </div>

              {/* Quick visual service pills synchronized with service_type */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground mb-2.5">
                  Quick Select Service
                </p>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((opt) => {
                    const active = form.service_type === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => selectService(opt.value)}
                        aria-pressed={active}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          active
                            ? "bg-accent text-white border-accent shadow-sm"
                            : "bg-background text-primary border-border hover:border-accent/40"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <div role="alert" className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="quote-website-url">Website</label>
                  <input
                    id="quote-website-url"
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website_url}
                    onChange={(e) => setForm({ ...form, website_url: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="quote-full-name" className="block text-sm font-semibold text-primary">
                      Full Name *
                    </label>
                    <Input
                      id="quote-full-name"
                      className="h-11 rounded-xl"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      maxLength={120}
                      aria-invalid={Boolean(fieldErrors.full_name)}
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      required
                    />
                    {fieldErrors.full_name && <p className="text-xs text-red-700">{fieldErrors.full_name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="quote-company" className="block text-sm font-semibold text-primary">
                      Company
                    </label>
                    <Input
                      id="quote-company"
                      className="h-11 rounded-xl"
                      placeholder="Enter company name"
                      autoComplete="organization"
                      maxLength={150}
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="quote-email" className="block text-sm font-semibold text-primary">
                      Work Email *
                    </label>
                    <Input
                      id="quote-email"
                      className="h-11 rounded-xl"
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
                  <div className="space-y-2">
                    <label htmlFor="quote-phone" className="block text-sm font-semibold text-primary">
                      Phone / WhatsApp
                    </label>
                    <Input
                      id="quote-phone"
                      className="h-11 rounded-xl"
                      placeholder="Add a direct phone number"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={40}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="quote-service" className="block text-sm font-semibold text-primary">
                    Service Needed *
                  </label>
                  <Select value={form.service_type} onValueChange={selectService}>
                    <SelectTrigger
                      id="quote-service"
                      aria-invalid={Boolean(fieldErrors.service_type)}
                      className={`h-11 rounded-xl ${fieldErrors.service_type ? "border-red-500 ring-1 ring-red-500" : ""}`}
                    >
                      <SelectValue placeholder="Select the service you need" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldErrors.service_type && (
                    <p className="text-xs text-red-700">{fieldErrors.service_type}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="quote-origin" className="block text-sm font-semibold text-primary">
                      Origin (City / Port / Airport)
                    </label>
                    <Input
                      id="quote-origin"
                      className="h-11 rounded-xl"
                      placeholder="e.g. Shanghai, Hamburg, Jebel Ali"
                      maxLength={120}
                      value={form.origin}
                      onChange={(e) => setForm({ ...form, origin: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="quote-destination" className="block text-sm font-semibold text-primary">
                      Destination (City / Port / Airport)
                    </label>
                    <Input
                      id="quote-destination"
                      className="h-11 rounded-xl"
                      placeholder="e.g. Alexandria, Sokhna, Cairo Airport"
                      maxLength={120}
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="quote-cargo" className="block text-sm font-semibold text-primary">
                    Cargo Description
                  </label>
                  <Textarea
                    id="quote-cargo"
                    rows={3}
                    className="rounded-xl"
                    placeholder="Commodity, container size (20'/40'HC) or LCL volume/weight, number of packages"
                    maxLength={1500}
                    value={form.cargo_description}
                    onChange={(e) => setForm({ ...form, cargo_description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="quote-message" className="block text-sm font-semibold text-primary">
                    Additional Details
                  </label>
                  <Textarea
                    id="quote-message"
                    rows={3}
                    className="rounded-xl"
                    placeholder="Target readiness date, Incoterms (FOB/EXW/CIF), customs clearance, or special handling needs"
                    maxLength={2500}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />

                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full h-12 rounded-xl bg-accent hover:bg-accent/90 text-white font-bold text-base shadow-lg shadow-accent/25 transition-all"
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
                  Information submitted through this form is used solely by Tact Freight to prepare and respond to your quotation request.
                </p>
              </form>
            </div>

            {/* Right: Commercial Confidence & Urgent Escalation Sidebar */}
            <aside className="space-y-5">
              <div className="rounded-3xl bg-primary text-white p-6 sm:p-7 shadow-xl">
                <div className="flex items-center gap-2.5 mb-5">
                  <ShieldCheck className="w-5 h-5 text-accent-bright" aria-hidden="true" />
                  <h3 className="text-lg font-extrabold text-white">What Happens Next</h3>
                </div>
                <ol className="space-y-4">
                  {[
                    {
                      step: "01",
                      title: "Commercial Desk Review",
                      text: "A freight and customs specialist reviews your lane, equipment requirements, and Egyptian port touchpoints.",
                    },
                    {
                      step: "02",
                      title: "Tailored Option & Clarification",
                      text: "We return a clear shipping option—or reach out quickly if dimensions, HS code, or Incoterms need alignment.",
                    },
                    {
                      step: "03",
                      title: "Smooth Booking & Visibility",
                      text: "Once approved, active corporate accounts monitor milestones and documents inside Tact Tracking.",
                    },
                  ].map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center text-xs font-extrabold text-white shrink-0 tabular-nums shadow-sm shadow-accent/30">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">{item.title}</p>
                        <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  Urgent Air or Port Clearance?
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For time-critical cargo or immediate customs support, contact our Cairo operations desk directly.
                </p>
                <div className="space-y-2.5 pt-1">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    onClick={() => trackEvent("phone_click", { location: "quote_sidebar" })}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background hover:border-accent/40 px-4 py-3 text-sm font-bold text-primary transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <a
                    href={CONTACT_INFO.emailHref}
                    onClick={() => trackEvent("email_click", { location: "quote_sidebar" })}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background hover:border-accent/40 px-4 py-3 text-sm font-bold text-primary transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-portal/20 bg-portal/5 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-portal mb-1.5">
                  Existing Client or Staff?
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Access live clearance stages, shared documents, and bilingual statements directly in Tracking.
                </p>
                <a
                  href={TRACKING_ENTRY.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("tracking_click", { location: "quote_sidebar" })}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-portal hover:underline"
                >
                  Open {TRACKING_ENTRY.label}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
