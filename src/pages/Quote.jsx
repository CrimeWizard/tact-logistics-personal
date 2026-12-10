import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/shared/PageHero";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, CheckCircle2 } from "lucide-react";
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
  const initialService = validServiceValues.has(searchParams.get("service"))
    ? searchParams.get("service")
    : "";

  const [form, setForm] = useState({
    full_name: "",
    company: "",
    email: "",
    phone: "",
    service_type: initialService,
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
  const submissionIdRef = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `q-${Date.now()}`
  );

  useEffect(() => {
    const requested = searchParams.get("service");
    if (requested && validServiceValues.has(requested)) {
      setForm((prev) => ({ ...prev, service_type: requested }));
    }
  }, [searchParams]);

  useEffect(() => {
    if (submitted && topRef.current) {
      topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setError(null);
    setFieldErrors({});

    if (!form.service_type) {
      setFieldErrors({ service_type: "Please choose a service so our team can route your request correctly." });
      setError("Please select the service you need before submitting your quote request.");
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
          submission_id: submissionIdRef.current,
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
        <PageHero title="Request a Quote" subtitle="Get a competitive quote tailored to your needs." image={HERO_IMG} />
        <section className="py-24 bg-background" ref={topRef}>
          <div className="max-w-xl mx-auto px-6 text-center" role="status" aria-live="polite">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-primary mb-3">Quote Request Submitted</h2>
            <p className="text-muted-foreground leading-relaxed">
              Thank you for your inquiry. Our team will review your request and get back to you within one business day.
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero title="Request a Quote" subtitle="Get a competitive quote tailored to your needs." image={HERO_IMG} />
      <section className="py-20 pb-28 sm:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 md:p-12 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Tell Us About Your Shipment</h2>
            <p className="text-base text-muted-foreground mb-8 max-w-2xl">
              Fill in the details below and our team will prepare a tailored quotation with the most suitable transport option.
            </p>

            {error && (
              <div role="alert" className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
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
                  <label htmlFor="quote-full-name" className="block text-sm font-medium text-primary">
                    Full Name *
                  </label>
                  <Input
                    id="quote-full-name"
                    className="h-11"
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
                  <label htmlFor="quote-company" className="block text-sm font-medium text-primary">
                    Company
                  </label>
                  <Input
                    id="quote-company"
                    className="h-11"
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
                  <label htmlFor="quote-email" className="block text-sm font-medium text-primary">
                    Email *
                  </label>
                  <Input
                    id="quote-email"
                    className="h-11"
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
                  <label htmlFor="quote-phone" className="block text-sm font-medium text-primary">
                    Phone
                  </label>
                  <Input
                    id="quote-phone"
                    className="h-11"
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
                <label htmlFor="quote-service" className="block text-sm font-medium text-primary">
                  Service Needed *
                </label>
                <Select
                  value={form.service_type}
                  onValueChange={(value) => {
                    setForm({ ...form, service_type: value });
                    setFieldErrors((prev) => ({ ...prev, service_type: undefined }));
                    setError(null);
                  }}
                >
                  <SelectTrigger
                    id="quote-service"
                    aria-invalid={Boolean(fieldErrors.service_type)}
                    className={fieldErrors.service_type ? "border-red-300 ring-red-200" : ""}
                  >
                    <SelectValue placeholder="Select the service you need" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldErrors.service_type && (
                  <p className="text-sm text-red-700">{fieldErrors.service_type}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="quote-origin" className="block text-sm font-medium text-primary">
                    Origin
                  </label>
                  <Input
                    id="quote-origin"
                    className="h-11"
                    placeholder="City, port, or airport of origin"
                    maxLength={150}
                    value={form.origin}
                    onChange={(e) => setForm({ ...form, origin: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="quote-destination" className="block text-sm font-medium text-primary">
                    Destination
                  </label>
                  <Input
                    id="quote-destination"
                    className="h-11"
                    placeholder="Destination city, port, or airport"
                    maxLength={150}
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="quote-cargo" className="block text-sm font-medium text-primary">
                  Cargo Description
                </label>
                <Textarea
                  id="quote-cargo"
                  className="min-h-[96px]"
                  placeholder="Describe the cargo, volume, weight, or shipment type"
                  rows={3}
                  maxLength={1500}
                  value={form.cargo_description}
                  onChange={(e) => setForm({ ...form, cargo_description: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="quote-message" className="block text-sm font-medium text-primary">
                  Additional Details
                </label>
                <Textarea
                  id="quote-message"
                  className="min-h-[96px]"
                  placeholder="Add any timing, documentation, customs, or handling requirements"
                  rows={3}
                  maxLength={3000}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />

              <Button
                type="submit"
                disabled={sending}
                className="bg-accent hover:bg-accent/90 text-white w-full py-6 text-base font-semibold"
              >
                <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                {sending ? "Submitting..." : "Submit Quote Request"}
              </Button>

              <p className="text-xs text-muted-foreground leading-relaxed">
                Information submitted through this form is used solely by Tact Freight to prepare and respond to your quotation request.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
