import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Clock, ChevronDown, ChevronUp, Send, CheckCircle2, Briefcase, Users, TrendingUp, Award } from "lucide-react";
import { trackEvent } from "../lib/analytics";

const HERO_IMG = "/service-images/Careers.jpg";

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
  { icon: TrendingUp, title: "Career growth", desc: "Structured paths and internal progression across departments." },
  { icon: Users, title: "Collaborative team", desc: "Work alongside experienced Egyptian freight and customs professionals." },
  { icon: Award, title: "Industry training", desc: "Continuous practical learning and professional development." },
  { icon: Briefcase, title: "Real responsibility", desc: "Meaningful work on complex, high-value logistics operations." },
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
  const submissionIdRef = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `a-${Date.now()}`
  );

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
    setTimeout(() => document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setError(null);

    const localErrors = {};
    if (!form.position) localErrors.position = "Please select the position you are applying for.";
    if (!form.years_experience) localErrors.years_experience = "Please select your years of experience.";
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setError("Please complete the required selection fields before submitting.");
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
          submission_id: submissionIdRef.current,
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
        title="Join Tact Freight"
        subtitle="Build your career with our Cairo freight forwarding and customs team."
        image={HERO_IMG}
      />

      {/* Why join us */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Life at Tact" title="Why Work With Us" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {perks.map((p) => (
              <div
                key={p.title}
                className="bg-card border border-border rounded-xl p-6 text-center"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <p.icon className="w-6 h-6 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-primary text-lg mb-2">{p.title}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions — semantic keyboard-accessible accordion buttons */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading label="Open Positions" title="Current Openings" centered />
          <div className="mt-12 space-y-4">
            {openings.map((job) => {
              const isOpen = expanded === job.id;
              const panelId = `job-panel-${job.id}`;
              return (
                <div
                  key={job.id}
                  className="bg-card border border-border rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpanded(isOpen ? null : job.id)}
                    className="w-full text-left flex items-start justify-between gap-4 p-6 hover:bg-muted/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                          {job.department}
                        </span>
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="font-bold text-primary text-xl">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <span className="flex items-center gap-1 text-[13px] text-muted-foreground">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-[13px] text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <span className="flex-shrink-0 mt-1 text-muted-foreground" aria-hidden="true">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 border-t border-border pt-5">
                          <p className="text-[15px] text-muted-foreground leading-relaxed mb-5">{job.description}</p>
                          <h4 className="text-[15px] font-bold text-primary mb-3">Requirements</h4>
                          <ul className="space-y-2 mb-6">
                            {job.requirements.map((r, ri) => (
                              <li key={ri} className="flex items-start gap-2 text-[15px] text-muted-foreground">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
                                {r}
                              </li>
                            ))}
                          </ul>
                          <Button
                            type="button"
                            onClick={() => openApplication(job)}
                            className="bg-accent hover:bg-accent/90 text-white"
                          >
                            Apply for this position
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application form with accessible labels & select validation */}
      <section className="py-20 pb-28 bg-background" id="apply-form">
        <div className="max-w-2xl mx-auto px-6">
          <SectionHeading
            label="Apply Now"
            title={applyingTo ? `Apply — ${applyingTo.title}` : "Send Your Application"}
            subtitle={applyingTo ? undefined : "Don't see a suitable role? Send us your details and we will reach out when a matching role opens."}
            centered
          />

          <div
            className="mt-10 bg-card border border-border rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm"
            ref={formCardRef}
          >
            {submitted ? (
              <div className="text-center py-8" role="status" aria-live="polite">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Application Received</h3>
                <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                  Thank you for your interest in joining Tact Freight. Our team will review your application and be in touch if there is a suitable match.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setApplyingTo(null);
                    setForm(EMPTY_FORM);
                  }}
                  className="mt-6 text-sm text-accent font-medium hover:underline"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <>
                {error && (
                  <div role="alert" className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                    {error}
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot field */}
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
                      <label htmlFor="career-full-name" className="block text-sm font-medium text-primary">
                        Full Name *
                      </label>
                      <Input
                        id="career-full-name"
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
                      <label htmlFor="career-email" className="block text-sm font-medium text-primary">
                        Email *
                      </label>
                      <Input
                        id="career-email"
                        className="h-11"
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
                      <label htmlFor="career-phone" className="block text-sm font-medium text-primary">
                        Phone *
                      </label>
                      <Input
                        id="career-phone"
                        className="h-11"
                        placeholder="Enter your phone number"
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
                      <label htmlFor="career-linkedin" className="block text-sm font-medium text-primary">
                        LinkedIn Profile URL
                      </label>
                      <Input
                        id="career-linkedin"
                        className="h-11"
                        type="url"
                        placeholder="https://www.linkedin.com/in/..."
                        maxLength={300}
                        aria-invalid={Boolean(fieldErrors.linkedin)}
                        value={form.linkedin}
                        onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                      />
                      {fieldErrors.linkedin && <p className="text-xs text-red-700">{fieldErrors.linkedin}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="career-position" className="block text-sm font-medium text-primary">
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
                        className={fieldErrors.position ? "border-red-300 ring-red-200" : ""}
                      >
                        <SelectValue placeholder="Select a position" />
                      </SelectTrigger>
                      <SelectContent>
                        {openings.map((j) => (
                          <SelectItem key={j.id} value={j.title}>
                            {j.title}
                          </SelectItem>
                        ))}
                        <SelectItem value="general">General / Speculative Application</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldErrors.position && <p className="text-xs text-red-700">{fieldErrors.position}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="career-experience" className="block text-sm font-medium text-primary">
                      Years of Experience in Logistics *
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
                        className={fieldErrors.years_experience ? "border-red-300 ring-red-200" : ""}
                      >
                        <SelectValue placeholder="Select experience range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0–1 years (graduate / entry level)</SelectItem>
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

                  <div className="space-y-2">
                    <label htmlFor="career-cover-letter" className="block text-sm font-medium text-primary">
                      Cover Letter / Introduction *
                    </label>
                    <Textarea
                      id="career-cover-letter"
                      placeholder="Tell us about your background and why you would like to join Tact Freight"
                      rows={5}
                      maxLength={4000}
                      aria-invalid={Boolean(fieldErrors.cover_letter)}
                      value={form.cover_letter}
                      onChange={(e) => setForm({ ...form, cover_letter: e.target.value })}
                      required
                    />
                    {fieldErrors.cover_letter && <p className="text-xs text-red-700">{fieldErrors.cover_letter}</p>}
                  </div>

                  <TurnstileWidget onToken={setTurnstileToken} resetKey={turnstileResetKey} />

                  <p className="text-sm text-muted-foreground">
                    After submitting, our team will contact you if your CV or supporting documents are required. Submitted details are used solely for recruitment evaluation.
                  </p>

                  <Button
                    type="submit"
                    disabled={sending}
                    className="bg-accent hover:bg-accent/90 text-white w-full py-6 text-base font-semibold"
                  >
                    <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                    {sending ? "Submitting..." : "Submit Application"}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
