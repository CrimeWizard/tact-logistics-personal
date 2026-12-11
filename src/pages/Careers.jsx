import React, { useState, useEffect, useRef } from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeading from "../components/shared/SectionHeading";
import CustomSelect from "../components/shared/CustomSelect";
import TurnstileWidget, { isTurnstileEnabled } from "../components/shared/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Clock, ChevronDown, Send, CheckCircle2 } from "lucide-react";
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

const positionOptions = [
  ...openings.map((o) => ({ value: o.title, label: o.title })),
  { value: "General Application", label: "General Application" },
];

const experienceOptions = [
  { value: "0-1", label: "0–1 years (Fresh Graduate)" },
  { value: "1-3", label: "1–3 years" },
  { value: "3-5", label: "3–5 years" },
  { value: "5-10", label: "5–10 years" },
  { value: "10+", label: "10+ years" },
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
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      localErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.position) localErrors.position = "Please select the position you are applying for.";
    if (!form.years_experience) localErrors.years_experience = "Please select your years of experience.";
    if (!form.cover_letter.trim() || form.cover_letter.trim().length < 10) {
      localErrors.cover_letter = "Please include a brief cover letter (at least 10 characters).";
    }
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

  const resetApplication = () => {
    setSubmitted(false);
    setApplyingTo(null);
    setError(null);
    setFieldErrors({});
    setTurnstileToken("");
    setTurnstileResetKey((k) => k + 1);
    submissionIdRef.current =
      typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `a-${Date.now()}`;
    setForm(EMPTY_FORM);
  };

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Careers at Tact Freight"
        subtitle="Join our Cairo freight forwarding, Egyptian customs brokerage, and commercial operations team."
        image={HERO_IMG}
        breadcrumb="Careers"
      />

      {/* Open Roles (Clean Hairline Accordion List) */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Open Positions"
            title="Current Opportunities in Cairo"
            description="Select any role below to inspect responsibilities and requirements."
          />

          <div className="border-t border-border divide-y divide-border bg-white border rounded-lg px-5 sm:px-6">
            {openings.map((job) => {
              const isOpen = expanded === job.id;
              return (
                <div key={job.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : job.id)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-primary">{job.title}</h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="font-semibold text-[#c41717]">{job.department}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {job.type}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div className="accordion-content" data-open={isOpen ? "true" : "false"}>
                    <div className="pb-6">
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {job.description}
                      </p>
                      <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-primary mb-2">
                        Requirements
                      </h4>
                      <ul className="space-y-1.5 mb-5 list-disc pl-5 text-sm text-muted-foreground">
                        {job.requirements.map((req) => (
                          <li key={req}>{req}</li>
                        ))}
                      </ul>
                      <Button
                        type="button"
                        onClick={() => openApplication(job)}
                        className="bg-accent hover:bg-[#be1818] text-white rounded-md text-sm font-bold"
                      >
                        Apply for this Position
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form (Exact 9-Column Sheets Contract Preserved, CustomSelect Dropdowns) */}
      <section id="apply-form" className="py-16 pb-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div ref={formCardRef} className="bg-white border border-border rounded-lg p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-2xl font-extrabold text-primary mb-2">Application Submitted</h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed mb-6">
                  Thank you for applying to Tact Freight. Our team will review your profile and reach out if your experience matches an active opening.
                </p>
                <Button onClick={resetApplication} variant="outline" className="rounded-md">
                  Submit Another Application
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-6 pb-5 border-b border-border">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-primary">
                    {applyingTo ? `Apply for ${applyingTo.title}` : "Submit Your Application"}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Don&apos;t see a matching opening? Select &quot;General Application&quot; to share your background with our Cairo office.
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
                    <label htmlFor="career-website-url">Website</label>
                    <input
                      id="career-website-url"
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
                      <label htmlFor="career-full-name" className="block text-sm font-semibold text-primary">
                        Full Name *
                      </label>
                      <Input
                        id="career-full-name"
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
                      <label htmlFor="career-email" className="block text-sm font-semibold text-primary">
                        Email *
                      </label>
                      <Input
                        id="career-email"
                        className="h-11 rounded-md bg-white"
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
                    <div className="space-y-1.5">
                      <label htmlFor="career-phone" className="block text-sm font-semibold text-primary">
                        Phone *
                      </label>
                      <Input
                        id="career-phone"
                        className="h-11 rounded-md bg-white"
                        placeholder="Mobile or direct phone"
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
                    <div className="space-y-1.5">
                      <label htmlFor="career-linkedin" className="block text-sm font-semibold text-primary">
                        LinkedIn Profile URL
                      </label>
                      <Input
                        id="career-linkedin"
                        className="h-11 rounded-md bg-white"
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
                    <div className="space-y-1.5">
                      <span id="career-position-label" className="block text-sm font-semibold text-primary">
                        Position Applying For *
                      </span>
                      <CustomSelect
                        id="career-position"
                        labelId="career-position-label"
                        value={form.position}
                        onChange={(v) => {
                          setForm({ ...form, position: v });
                          setFieldErrors((prev) => ({ ...prev, position: undefined }));
                        }}
                        options={positionOptions}
                        placeholder="Select a position"
                        hasError={Boolean(fieldErrors.position)}
                      />
                      {fieldErrors.position && <p className="text-xs text-red-700">{fieldErrors.position}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <span id="career-experience-label" className="block text-sm font-semibold text-primary">
                        Years of Experience *
                      </span>
                      <CustomSelect
                        id="career-experience"
                        labelId="career-experience-label"
                        value={form.years_experience}
                        onChange={(v) => {
                          setForm({ ...form, years_experience: v });
                          setFieldErrors((prev) => ({ ...prev, years_experience: undefined }));
                        }}
                        options={experienceOptions}
                        placeholder="Select experience range"
                        hasError={Boolean(fieldErrors.years_experience)}
                      />
                      {fieldErrors.years_experience && (
                        <p className="text-xs text-red-700">{fieldErrors.years_experience}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="career-cover-letter" className="block text-sm font-semibold text-primary">
                      Brief Cover Letter / Summary *
                    </label>
                    <Textarea
                      id="career-cover-letter"
                      className="rounded-md bg-white min-h-[120px]"
                      placeholder="Summarize your freight forwarding, customs, or commercial logistics experience..."
                      rows={5}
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
                    className="w-full h-11 rounded-md bg-accent hover:bg-[#be1818] text-white font-bold text-sm transition-colors"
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
                    Information submitted here is used solely by Tact Freight to evaluate your application.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
