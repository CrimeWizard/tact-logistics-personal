import React, { useState, useEffect, useRef } from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import Reveal from "../components/shared/Reveal";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  MapPin,
  Clock,
  ChevronDown,
  Send,
  CheckCircle2,
  Briefcase,
  Users,
  TrendingUp,
  Award,
} from "lucide-react";
import { trackEvent } from "../lib/analytics";

const HERO_IMG = "/service-images/optimized/careers-hero.webp";

const openings = [
  {
    id: 1,
    title: "Senior Customs Clearance Specialist",
    department: "Operations",
    type: "Full-time",
    location: "Nasr City, Cairo",
    description:
      "Lead the customs clearance process for complex shipments, manage relationships with customs authorities, and ensure full regulatory compliance.",
    requirements: [
      "5+ years customs clearance experience",
      "Expert knowledge of Egyptian customs regulations",
      "Experience with ACI/GOEIC systems",
      "Strong communication and negotiation skills",
    ],
  },
  {
    id: 2,
    title: "Sea Freight Operations Coordinator",
    department: "Operations",
    type: "Full-time",
    location: "Nasr City, Cairo",
    description:
      "Coordinate sea freight bookings with shipping lines, manage documentation, and track shipments from origin to destination.",
    requirements: [
      "3+ years sea freight experience",
      "Knowledge of shipping documentation (BL, AWB, etc.)",
      "Experience with port community systems",
      "Proficiency in English",
    ],
  },
  {
    id: 3,
    title: "Business Development Executive",
    department: "Commercial",
    type: "Full-time",
    location: "Cairo (Hybrid)",
    description:
      "Identify and develop new client relationships across target industries, present Tact Freight's service portfolio, and manage the sales pipeline.",
    requirements: [
      "3+ years B2B sales experience in logistics",
      "Established network in Egyptian business community",
      "Strong presentation and negotiation skills",
      "English fluency required",
    ],
  },
  {
    id: 4,
    title: "Air Freight & Cold Chain Specialist",
    department: "Operations",
    type: "Full-time",
    location: "Cairo International Airport area",
    description:
      "Handle time-sensitive air freight shipments with a focus on pharmaceutical and perishable cargo requiring temperature-controlled handling.",
    requirements: [
      "3+ years air freight experience",
      "GDP/IATA CEIV Pharma certification is a plus",
      "Strong attention to detail and compliance mindset",
      "Ability to work under pressure",
    ],
  },
  {
    id: 5,
    title: "Logistics Operations Trainee",
    department: "Operations",
    type: "Internship",
    location: "Nasr City, Cairo",
    description:
      "A structured 6-month programme giving fresh graduates hands-on exposure to customs, sea freight, and air freight operations.",
    requirements: [
      "Recent graduate in logistics, business, or related field",
      "Eagerness to learn and grow",
      "Good command of English",
      "Strong organisational skills",
    ],
  },
];

const perks = [
  { icon: TrendingUp, title: "Career Growth", desc: "Structured paths and internal progression across operational and commercial teams." },
  { icon: Users, title: "Collaborative Team", desc: "Work alongside experienced Egyptian freight forwarding and customs professionals." },
  { icon: Award, title: "Practical Learning", desc: "Hands-on exposure to NAFEZA, ACI, carrier booking, and global agency networks." },
  { icon: Briefcase, title: "Real Responsibility", desc: "Meaningful ownership on high-value corporate supply chains from day one." },
];

const EMPTY_FORM = {
  full_name: "",
  email: "",
  phone: "",
  position: "",
  years_experience: "",
  linkedin: "",
  cover_letter: "",
  website_url: "",
};

export default function Careers() {
  const [expanded, setExpanded] = useState(null);
  const [applyingTo, setApplyingTo] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const formCardRef = useRef(null);
  const submittingRef = useRef(false);
  const submissionIdRef = useRef("");

  useEffect(() => {
    if (!submissionIdRef.current) {
      submissionIdRef.current =
        typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `a-${Date.now()}`;
    }
  }, []);

  useEffect(() => {
    if (submitted && formCardRef.current) {
      formCardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [submitted]);

  const openApplication = (job) => {
    setApplyingTo(job);
    setForm({ ...EMPTY_FORM, position: job.title });
    submissionIdRef.current =
      typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `a-${Date.now()}`;
    setSubmitted(false);
    setError(null);
    setFieldErrors({});
    setTimeout(
      () => document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      100
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setError(null);

    const localErrors = {};
    if (!form.full_name.trim() || form.full_name.trim().length < 2) {
      localErrors.full_name = "Please enter your full name.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      localErrors.email = "Please enter a valid email address.";
    }
    if (!form.position) localErrors.position = "Please select the position you are applying for.";
    if (!form.years_experience) localErrors.years_experience = "Please select your years of experience.";
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setError("Please review the highlighted fields before submitting your application.");
      return;
    }

    if (isTurnstileEnabled() && !turnstileToken) {
      setError("Please complete the security check before submitting your application.");
      return;
    }

    setFieldErrors({});
    submittingRef.current = true;
    setSending(true);
    try {
      const res = await fetch("/api/submit-career", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          form_type: "career_application",
          submission_id: submissionIdRef.current || `a-${Date.now()}`,
          turnstile_token: turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setFieldErrors(data.errors);
        setError(data.error || "Something went wrong. Please email your CV to operation@tactfreight.com");
        setTurnstileToken("");
        setTurnstileResetKey((k) => k + 1);
        return;
      }
      trackEvent("career_submit", { position: form.position });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please email your CV to operation@tactfreight.com");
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
        eyebrow="Careers in Cairo"
        title="Join Tact Freight"
        subtitle="Build your logistics and customs career with an established Cairo freight forwarding team."
        image={HERO_IMG}
        breadcrumb="Careers"
      />

      {/* Culture & Perks */}
      <section className="py-20 bg-white border-b border-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Life at Tact"
            title="Why Build Your Career Here"
            description="A collaborative, high-accountability environment working across international freight corridors and Egyptian trade gateways."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {perks.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 50}
                className="bg-background/60 border border-border/80 rounded-2xl p-6 hover:bg-white hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <p.icon className="w-6 h-6 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-extrabold text-primary text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions — Pure-CSS Accessible Accordions (Zero Framer Motion) */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Open Roles"
            title="Current Opportunities"
            description="Expand any role below to inspect responsibilities and apply directly."
          />
          <div className="space-y-4">
            {openings.map((job) => {
              const isOpen = expanded === job.id;
              const panelId = `job-panel-${job.id}`;
              return (
                <div
                  key={job.id}
                  className="bg-white border border-border/80 rounded-2xl overflow-hidden shadow-sm hover:border-accent/30 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpanded(isOpen ? null : job.id)}
                    className="w-full text-left flex items-start justify-between gap-4 p-6 hover:bg-background/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                          {job.department}
                        </span>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-primary text-xl">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                          <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                          <Clock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <span className="flex-shrink-0 mt-1 text-accent" aria-hidden="true">
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className="accordion-content"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <div>
                      <div className="px-6 pb-6 border-t border-border/80 pt-5">
                        <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed mb-5">
                          {job.description}
                        </p>
                        <h4 className="text-sm font-extrabold uppercase tracking-[0.12em] text-primary mb-3">
                          Key Requirements
                        </h4>
                        <ul className="space-y-2 mb-6">
                          {job.requirements.map((req, ri) => (
                            <li key={ri} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-muted-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
                              {req}
                            </li>
                          ))}
                        </ul>
                        <Button
                          type="button"
                          onClick={() => openApplication(job)}
                          className="rounded-xl bg-accent hover:bg-accent/90 text-white font-bold"
                        >
                          Apply for this position
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form — Preserves Exact 9-Col Careers API Schema */}
      <section className="py-20 pb-28 bg-white border-t border-border/80" id="apply-form">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Apply Now"
            title={applyingTo ? `Apply: ${applyingTo.title}` : "Submit Your Application"}
            description="Don't see an exact match? Send a general application and we will keep your profile on file."
          />

          <div
            className="bg-background/50 border border-border rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm"
            ref={formCardRef}
          >
            {submitted ? (
              <div className="text-center py-8" role="status" aria-live="polite">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-extrabold text-primary mb-2">Application Received</h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                  Thank you for applying to Tact Freight. Our recruitment team will review your profile and reach out if your experience matches our needs.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setApplyingTo(null);
                    setForm(EMPTY_FORM);
                    setFieldErrors({});
                    setTurnstileToken("");
                    setTurnstileResetKey((k) => k + 1);
                    submissionIdRef.current =
                      typeof crypto !== "undefined" && crypto.randomUUID
                        ? crypto.randomUUID()
                        : `a-${Date.now()}`;
                  }}
                  className="mt-6 text-sm text-accent font-bold hover:underline"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {error && (
                  <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm font-medium">
                    {error}
                  </div>
                )}

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="career-website-url">Website</label>
                  <input
                    id="career-website-url"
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
                    <label htmlFor="career-full-name" className="block text-sm font-semibold text-primary">
                      Full Name *
                    </label>
                    <Input
                      id="career-full-name"
                      className="h-11 rounded-xl bg-white"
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
                    <label htmlFor="career-email" className="block text-sm font-semibold text-primary">
                      Email *
                    </label>
                    <Input
                      id="career-email"
                      className="h-11 rounded-xl bg-white"
                      placeholder="name@example.com"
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
                    <label htmlFor="career-phone" className="block text-sm font-semibold text-primary">
                      Phone *
                    </label>
                    <Input
                      id="career-phone"
                      className="h-11 rounded-xl bg-white"
                      placeholder="Add your mobile or direct phone"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={40}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      required
                    />
                    {fieldErrors.phone && <p className="text-xs text-red-700">{fieldErrors.phone}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="career-linkedin" className="block text-sm font-semibold text-primary">
                      LinkedIn Profile URL
                    </label>
                    <Input
                      id="career-linkedin"
                      className="h-11 rounded-xl bg-white"
                      placeholder="https://www.linkedin.com/in/..."
                      type="url"
                      maxLength={300}
                      aria-invalid={Boolean(fieldErrors.linkedin)}
                      value={form.linkedin}
                      onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                    />
                    {fieldErrors.linkedin && <p className="text-xs text-red-700">{fieldErrors.linkedin}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="career-position" className="block text-sm font-semibold text-primary">
                      Position Applying For *
                    </label>
                    <Select
                      value={form.position}
                      onValueChange={(v) => {
                        setForm({ ...form, position: v });
                        setFieldErrors((prev) => ({ ...prev, position: undefined }));
                      }}
                    >
                      <SelectTrigger
                        id="career-position"
                        aria-invalid={Boolean(fieldErrors.position)}
                        className={`h-11 rounded-xl bg-white ${fieldErrors.position ? "border-red-500 ring-1 ring-red-500" : ""}`}
                      >
                        <SelectValue placeholder="Select a position" />
                      </SelectTrigger>
                      <SelectContent>
                        {openings.map((o) => (
                          <SelectItem key={o.id} value={o.title}>
                            {o.title}
                          </SelectItem>
                        ))}
                        <SelectItem value="General Application">General Application</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldErrors.position && <p className="text-xs text-red-700">{fieldErrors.position}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="career-experience" className="block text-sm font-semibold text-primary">
                      Years of Experience *
                    </label>
                    <Select
                      value={form.years_experience}
                      onValueChange={(v) => {
                        setForm({ ...form, years_experience: v });
                        setFieldErrors((prev) => ({ ...prev, years_experience: undefined }));
                      }}
                    >
                      <SelectTrigger
                        id="career-experience"
                        aria-invalid={Boolean(fieldErrors.years_experience)}
                        className={`h-11 rounded-xl bg-white ${fieldErrors.years_experience ? "border-red-500 ring-1 ring-red-500" : ""}`}
                      >
                        <SelectValue placeholder="Select experience range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0–1 years (Fresh Graduate)</SelectItem>
                        <SelectItem value="1-3">1–3 years</SelectItem>
                        <SelectItem value="3-5">3–5 years</SelectItem>
                        <SelectItem value="5-10">5–10 years</SelectItem>
                        <SelectItem value="10+">10+ years</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldErrors.years_experience && (
                      <p className="text-xs text-red-700">{fieldErrors.years_experience}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="career-cover-letter" className="block text-sm font-semibold text-primary">
                    Experience Summary / Cover Letter *
                  </label>
                  <Textarea
                    id="career-cover-letter"
                    rows={5}
                    className="rounded-xl bg-white"
                    placeholder="Tell us about your logistics or customs experience and why you'd like to join Tact Freight..."
                    maxLength={2500}
                    aria-invalid={Boolean(fieldErrors.cover_letter)}
                    value={form.cover_letter}
                    onChange={(e) => setForm({ ...form, cover_letter: e.target.value })}
                    required
                  />
                  {fieldErrors.cover_letter && (
                    <p className="text-xs text-red-700">{fieldErrors.cover_letter}</p>
                  )}
                </div>

                <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />

                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full h-12 rounded-xl bg-accent hover:bg-accent/90 text-white font-bold text-base shadow-lg shadow-accent/25"
                >
                  {sending ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                      Submit Application
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  Information submitted through this form is used solely by Tact Freight for recruitment review.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
