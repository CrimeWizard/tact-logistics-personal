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
    label: "Operations & Commercial Email",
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

  return (
    <>
      <PageHero
        eyebrow="Cairo Headquarters"
        title="Contact Tact Freight"
        subtitle="Connect with our Nasr City, Cairo operations and commercial team for inquiries, overseas agency cooperation, or shipment support."
        image={HERO_IMG}
        breadcrumb="Contact Us"
      />

      <section className="py-16 pb-28 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[0.95fr_1.25fr] gap-10 lg:gap-14 items-start">
            {/* Left Contact Directory */}
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent mb-3">
                <span className="w-5 h-[2px] bg-accent rounded-full" aria-hidden="true" />
                Get in Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight mb-4">
                Speak Directly With Our Cairo Team
              </h2>
              <p className="text-base text-muted-foreground mb-8 leading-relaxed">
                Reach Tact Freight through the channel that suits you best, or send us a message and our team will respond within one business day.
              </p>

              <div className="space-y-3.5 mb-8">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={item.event ? () => trackEvent(item.event, { location: "contact_page" }) : undefined}
                    className="flex items-start gap-4 group rounded-2xl border border-border bg-white p-4 shadow-sm transition-all hover:border-accent/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                  >
                    <div className="w-11 h-11 rounded-xl bg-accent/10 group-hover:bg-accent flex items-center justify-center flex-shrink-0 transition-colors">
                      <item.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-primary mb-0.5">{item.label}</h3>
                      <p className="text-sm sm:text-[15px] text-muted-foreground group-hover:text-accent transition-colors break-words">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Helpful routing shortcuts */}
              <div className="rounded-2xl bg-primary text-white p-6 space-y-4">
                <h3 className="text-base font-extrabold text-white">Looking for Something Specific?</h3>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Link
                    to="/quote"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent hover:bg-accent/90 px-4 py-2.5 text-xs font-bold text-white transition-colors"
                  >
                    Request a Freight Quote
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={TRACKING_ENTRY.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("tracking_click", { location: "contact_page" })}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition-colors"
                  >
                    Open {TRACKING_ENTRY.label}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Hardened Contact Form (Preserves Exact 7-Col API Schema) */}
            <div>
              <div
                className="bg-white border border-border rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm"
                ref={formRef}
              >
                {submitted ? (
                  <div className="text-center py-8" role="status" aria-live="polite">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-primary mb-2">Message Sent</h2>
                    <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out to Tact Freight. Our team will get back to you within one business day.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                        Direct Message
                      </span>
                      <h2 className="text-2xl font-extrabold text-primary mt-1">Send Us a Message</h2>
                    </div>

                    {error && (
                      <div role="alert" className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm font-medium">
                        {error}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      {/* Honeypot field */}
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="contact-website-url">Website</label>
                        <input
                          id="contact-website-url"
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
                          <label htmlFor="contact-full-name" className="block text-sm font-semibold text-primary">
                            Full Name *
                          </label>
                          <Input
                            id="contact-full-name"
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
                          <label htmlFor="contact-email" className="block text-sm font-semibold text-primary">
                            Email *
                          </label>
                          <Input
                            id="contact-email"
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
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label htmlFor="contact-phone" className="block text-sm font-semibold text-primary">
                            Phone
                          </label>
                          <Input
                            id="contact-phone"
                            className="h-11 rounded-xl"
                            placeholder="Add a phone number"
                            autoComplete="tel"
                            inputMode="tel"
                            maxLength={40}
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="contact-company" className="block text-sm font-semibold text-primary">
                            Company
                          </label>
                          <Input
                            id="contact-company"
                            className="h-11 rounded-xl"
                            placeholder="Company name"
                            autoComplete="organization"
                            maxLength={150}
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="contact-message" className="block text-sm font-semibold text-primary">
                          Message *
                        </label>
                        <Textarea
                          id="contact-message"
                          rows={5}
                          className="rounded-xl"
                          placeholder="Tell us how we can assist your business..."
                          maxLength={2500}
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
                        className="w-full h-12 rounded-xl bg-accent hover:bg-accent/90 text-white font-bold text-base shadow-lg shadow-accent/25"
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
                        Information submitted through this form is used solely by Tact Freight to respond to your inquiry.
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
