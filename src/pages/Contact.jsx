import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/shared/PageHero";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Globe, Send, CheckCircle2, ArrowRight } from "lucide-react";
import { CONTACT_INFO, TRACKING_ENTRY } from "../data/siteConfig";
import { trackEvent } from "../lib/analytics";

const HERO_IMG = "/service-images/optimized/contact-hero.webp";

const contactItems = [
  {
    icon: MapPin,
    label: "Cairo Headquarters",
    value: CONTACT_INFO.addressLine,
    href: CONTACT_INFO.mapsUrl,
    external: true,
  },
  {
    icon: Phone,
    label: "Telephone",
    value: CONTACT_INFO.phoneDisplay,
    href: CONTACT_INFO.phoneHref,
    event: "phone_click",
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_INFO.email,
    href: CONTACT_INFO.emailHref,
    event: "email_click",
  },
  {
    icon: Globe,
    label: "Website",
    value: CONTACT_INFO.websiteDisplay,
    href: CONTACT_INFO.websiteHref,
  },
];

const INITIAL_FORM = {
  full_name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  website_url: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const formRef = useRef(null);
  const submittingRef = useRef(false);
  const submissionIdRef = useRef("");

  useEffect(() => {
    if (!submissionIdRef.current) {
      submissionIdRef.current =
        typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `c-${Date.now()}`;
    }
  }, []);

  useEffect(() => {
    if (submitted && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setError(null);
    setFieldErrors({});

    const localErrors = {};
    if (!form.full_name.trim() || form.full_name.trim().length < 2) {
      localErrors.full_name = "Please enter your full name.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      localErrors.email = "Please enter a valid work email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      localErrors.message = "Please enter a brief message about your inquiry.";
    }
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setError("Please review the highlighted fields before sending your message.");
      return;
    }

    if (isTurnstileEnabled() && !turnstileToken) {
      setError("Please complete the security check before sending your message.");
      return;
    }

    submittingRef.current = true;
    setSending(true);
    try {
      const res = await fetch("/api/submit-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          submission_id: submissionIdRef.current || `c-${Date.now()}`,
          turnstile_token: turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setFieldErrors(data.errors);
        setError(data.error || "Something went wrong. Please email us at operation@tactfreight.com");
        setTurnstileToken("");
        setTurnstileResetKey((k) => k + 1);
        return;
      }
      trackEvent("contact_submit", { form_location: "contact_page" });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please email us at operation@tactfreight.com");
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    } finally {
      submittingRef.current = false;
      setSending(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setError(null);
    setFieldErrors({});
    setTurnstileToken("");
    setTurnstileResetKey((k) => k + 1);
    submissionIdRef.current =
      typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `c-${Date.now()}`;
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Tact Freight"
        subtitle="Speak with our Nasr City, Cairo operations and commercial desk regarding freight forwarding, Egyptian customs clearance, or agency partnerships."
        image={HERO_IMG}
        breadcrumb="Contact Us"
      />

      <section className="py-14 pb-24 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Cairo Office & Direct Shortcuts */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-border rounded-lg p-6">
                <h2 className="text-xl font-extrabold text-primary mb-2">
                  Cairo Office &amp; Direct Desk
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Contact us directly for shipment inquiries, customs documentation questions, or international agent cooperation.
                </p>

                <div className="divide-y divide-border border-t border-border">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        onClick={() => item.event && trackEvent(item.event, { location: "contact_page" })}
                        className="flex items-start gap-3 py-4 group"
                      >
                        <Icon className="w-4 h-4 text-[#c41717] shrink-0 mt-1" aria-hidden="true" />
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                            {item.label}
                          </div>
                          <div className="text-sm font-bold text-primary group-hover:text-accent transition-colors mt-0.5 tabular-nums">
                            {item.value}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg bg-primary text-white p-6 border-t-[3px] border-accent space-y-3">
                <h3 className="text-base font-extrabold text-white">Looking for a Freight Rate or Shipment Status?</h3>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-1.5 rounded-md bg-accent hover:bg-[#be1818] px-4 py-2 text-xs font-bold text-white transition-colors"
                  >
                    Request a Quote
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={TRACKING_ENTRY.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("tracking_click", { location: "contact_page" })}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/25 hover:border-white px-4 py-2 text-xs font-bold text-white transition-colors"
                  >
                    Open {TRACKING_ENTRY.label}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Hardened 7-Col Contact Form */}
            <div ref={formRef} className="lg:col-span-7">
              <div className="bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm">
                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" aria-hidden="true" />
                    <h2 className="text-2xl font-extrabold text-primary mb-2">Message Sent</h2>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed mb-6">
                      Thank you for contacting Tact Freight. Our Cairo team has received your inquiry and will follow up promptly.
                    </p>
                    <Button onClick={resetForm} variant="outline" className="rounded-md">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6 pb-5 border-b border-border">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-primary">
                        Send Us a Message
                      </h2>
                      <p className="text-sm text-muted-foreground mt-1">
                        Fields marked * are required.
                      </p>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="mb-5 p-4 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm font-medium"
                      >
                        {error}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      {/* Honeypot */}
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="contact-website-url">Website</label>
                        <input
                          id="contact-website-url"
                          type="text"
                          name="website_url"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.website_url}
                          onChange={(e) => setForm({ ...form, website_url: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="contact-full-name" className="block text-sm font-semibold text-primary">
                            Full Name *
                          </label>
                          <Input
                            id="contact-full-name"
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
                          <label htmlFor="contact-email" className="block text-sm font-semibold text-primary">
                            Work Email *
                          </label>
                          <Input
                            id="contact-email"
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
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="contact-phone" className="block text-sm font-semibold text-primary">
                            Phone / WhatsApp
                          </label>
                          <Input
                            id="contact-phone"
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
                        <div className="space-y-1.5">
                          <label htmlFor="contact-company" className="block text-sm font-semibold text-primary">
                            Company Name
                          </label>
                          <Input
                            id="contact-company"
                            className="h-11 rounded-md bg-white"
                            placeholder="Company or agency name"
                            autoComplete="organization"
                            maxLength={120}
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="contact-message" className="block text-sm font-semibold text-primary">
                          Message *
                        </label>
                        <Textarea
                          id="contact-message"
                          className="rounded-md bg-white min-h-[120px]"
                          placeholder="How can our team assist with your shipment, customs clearance, or agency inquiry?"
                          rows={5}
                          maxLength={2000}
                          aria-invalid={Boolean(fieldErrors.message)}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          required
                        />
                        {fieldErrors.message && <p className="text-xs text-red-700">{fieldErrors.message}</p>}
                      </div>

                      <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />

                      <Button
                        type="submit"
                        disabled={sending}
                        className="w-full h-11 rounded-md bg-accent hover:bg-[#be1818] text-white font-bold text-sm transition-colors"
                      >
                        {sending ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                            Send Message
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Information submitted here is used solely by Tact Freight to respond to your inquiry.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
