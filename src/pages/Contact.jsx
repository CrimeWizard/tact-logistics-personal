import React, { useState, useEffect, useRef } from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Globe, Send, CheckCircle2 } from "lucide-react";
import { trackEvent } from "../lib/analytics";

const HERO_IMG = "/service-images/contact_us.jpg";

const contactItems = [
  {
    icon: MapPin,
    label: "Address",
    value: "29 Ahmad Kassem Gouda St., Nasr City, Cairo 11371, Egypt",
    href: "https://maps.google.com/?q=29+Ahmad+Kassem+Gouda+St+Nasr+City+Cairo+Egypt",
    external: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(202) 4042643",
    href: "tel:20240426430",
    event: "phone_click",
  },
  {
    icon: Mail,
    label: "Email",
    value: "operation@tactfreight.com",
    href: "mailto:operation@tactfreight.com",
    event: "email_click",
  },
  {
    icon: Globe,
    label: "Website",
    value: "tactfreight.com",
    href: "https://tactfreight.com",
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
  const submissionIdRef = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `c-${Date.now()}`
  );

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
          submission_id: submissionIdRef.current,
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
      <PageHero title="Contact Us" subtitle="Get in touch with our team today." image={HERO_IMG} />

      <section className="py-20 pb-28 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-16">
            <div>
              <SectionHeading label="Get in Touch" title="We're Here to Help" centered={false} />
              <p className="text-base text-muted-foreground mb-8 max-w-md">
                Reach the Tact Freight team directly through the channel that works best for you, or send a message and we will respond within one business day.
              </p>
              <div className="space-y-4">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={item.event ? () => trackEvent(item.event, { location: "contact_page" }) : undefined}
                    className="flex items-start gap-4 group rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent/10 group-hover:bg-accent flex items-center justify-center flex-shrink-0 transition-colors">
                      <item.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">{item.label}</h3>
                      <p className="text-[15px] text-muted-foreground group-hover:text-accent transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div
                className="bg-card border border-border rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm"
                ref={formRef}
              >
                {submitted ? (
                  <div className="text-center py-8" role="status" aria-live="polite">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-600" aria-hidden="true" />
                    </div>
                    <h2 className="text-xl font-bold text-primary mb-2">Message Sent</h2>
                    <p className="text-muted-foreground text-sm">
                      Thank you for reaching out. Our team will get back to you within one business day.
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-primary mb-6">Send Us a Message</h2>
                    {error && (
                      <div role="alert" className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                        {error}
                      </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
                      {/* Honeypot field for automated bot filtering */}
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
                          <label htmlFor="contact-full-name" className="block text-sm font-medium text-primary">
                            Full Name *
                          </label>
                          <Input
                            id="contact-full-name"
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
                          <label htmlFor="contact-email" className="block text-sm font-medium text-primary">
                            Email *
                          </label>
                          <Input
                            id="contact-email"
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
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label htmlFor="contact-phone" className="block text-sm font-medium text-primary">
                            Phone
                          </label>
                          <Input
                            id="contact-phone"
                            className="h-11"
                            placeholder="Add a phone number"
                            autoComplete="tel"
                            inputMode="tel"
                            maxLength={40}
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="contact-company" className="block text-sm font-medium text-primary">
                            Company
                          </label>
                          <Input
                            id="contact-company"
                            className="h-11"
                            placeholder="Company name"
                            autoComplete="organization"
                            maxLength={150}
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="contact-message" className="block text-sm font-medium text-primary">
                          Your Message *
                        </label>
                        <Textarea
                          id="contact-message"
                          className="min-h-[140px]"
                          placeholder="Tell us what you need help with"
                          rows={5}
                          maxLength={3000}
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
                        className="bg-accent hover:bg-accent/90 text-white w-full py-6 text-base font-semibold"
                      >
                        <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                        {sending ? "Sending..." : "Send Message"}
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
