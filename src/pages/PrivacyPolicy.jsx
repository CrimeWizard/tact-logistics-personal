import React from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/shared/PageHero";

const HERO_IMG = "/service-images/optimized/consultancy.webp";

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero
        title="Privacy Notice (Draft)"
        subtitle="Prepared for professional legal review — how tactfreight.com handles website inquiries and recruitment data."
        image={HERO_IMG}
        breadcrumb="Privacy Notice"
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <div
            role="note"
            className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-amber-950"
          >
            <p className="text-sm font-bold uppercase tracking-wider mb-1.5">
              Draft Legal Document — Pending Professional Legal Review
            </p>
            <p className="text-sm leading-relaxed">
              This document is a working draft prepared for review, customization, and formal approval by qualified Egyptian legal counsel prior to operational reliance. Publishing a website privacy notice is only one component of data-protection compliance under Egypt Personal Data Protection Law No. 151 of 2020 (and its Executive Regulations) and applicable international regulations; internal retention schedules, access controls, vendor agreements, and regulatory registration assessments must be finalized separately by company management and legal counsel.
            </p>
          </div>

          <div className="space-y-8 text-foreground">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">1. Data Controller Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                This website (<span className="font-medium text-primary">tactfreight.com</span>) is operated by <span className="font-medium text-primary">Tact Freight</span>, located at 29 Ahmad Kassem Gouda St., Nasr City, Cairo, Egypt.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                For privacy inquiries or requests regarding personal data submitted through this website, please contact: <a href="mailto:operation@tactfreight.com" className="text-accent underline hover:text-accent/80">operation@tactfreight.com</a> <span className="text-xs italic">[Legal review note: confirm dedicated privacy contact email and designated Data Protection Officer details if required.]</span>
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">2. Personal Data We Collect Through This Website</h2>
              <p className="text-muted-foreground leading-relaxed">
                We collect only the information you voluntarily submit through our public forms:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
                <li><strong>Quote Requests (/quote):</strong> Full name, company name, email address, phone number, requested service type, origin, destination, cargo description, and additional shipment notes.</li>
                <li><strong>General Contact Inquiries (/contact):</strong> Full name, email address, phone number, company name, and message details.</li>
                <li><strong>Career Applications (/careers):</strong> Full name, email address, phone number, LinkedIn profile URL (optional), target position, years of logistics experience, and cover letter text.</li>
                <li><strong>Technical &amp; Security Logs:</strong> Standard HTTP request metadata processed by our hosting infrastructure (Cloudflare) for delivery, security, and abuse prevention.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">3. Purpose of Processing</h2>
              <p className="text-muted-foreground leading-relaxed">
                Information submitted via tactfreight.com is used solely to respond to commercial freight forwarding and customs clearance inquiries, prepare quotations upon request, communicate regarding submitted recruitment applications, and protect the website against automated abuse or unauthorized activity. We do not sell personal data to third parties.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">4. Infrastructure Providers &amp; Cross-Border Processing</h2>
              <p className="text-muted-foreground leading-relaxed">
                This public website is hosted on Cloudflare Pages, and submitted website form entries are currently recorded in Tact Freight&apos;s workspace spreadsheets hosted on Google Workspace / Google Sheets for commercial or recruitment follow-up. These providers may process data on infrastructure located outside Egypt. <span className="text-xs italic">[Legal review note: confirm cross-border transfer disclosures, contractual safeguards, and any required Personal Data Protection Center (PDPC) permits.]</span>
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">5. Cookies &amp; Analytics</h2>
              <p className="text-muted-foreground leading-relaxed">
                Essential website features operate without advertising cookies. Optional analytics scripts are not active unless configured by Tact Freight and, where analytics cookies are used, are loaded only after explicit user consent. Users may decline optional analytics cookies without affecting access to quote, contact, or career forms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">6. Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed">
                Website inquiry and recruitment records are retained only for as long as necessary to respond to your request, manage an ongoing business relationship, or meet applicable Egyptian statutory record-keeping requirements. <span className="text-xs italic">[Legal review note: insert exact approved retention durations for commercial inquiries, recruitment submissions, and security logs.]</span>
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">7. Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed">
                Subject to applicable law (including Egypt Law No. 151 of 2020 and, where applicable, EU GDPR), individuals may request access to, correction of, deletion of, or restriction of processing for personal data submitted through this website, or withdraw consent for optional analytics. To submit a request, email <a href="mailto:operation@tactfreight.com" className="text-accent underline hover:text-accent/80">operation@tactfreight.com</a>.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">8. Client Portal Separation</h2>
              <p className="text-muted-foreground leading-relaxed">
                Existing corporate clients accessing <span className="font-medium text-primary">app.tactfreight.com</span> are governed by separate authenticated portal access controls and client service agreements. Do not submit confidential shipment numbers, customs credentials, or sensitive commercial invoices through public general-contact forms.
              </p>
            </section>

            <div className="pt-6 border-t border-border flex flex-wrap gap-4 text-sm">
              <Link to="/terms" className="text-accent font-medium hover:underline">
                View Terms of Use (Draft)
              </Link>
              <Link to="/contact" className="text-primary font-medium hover:underline">
                Contact Tact Freight
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
