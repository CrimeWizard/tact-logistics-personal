import React from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/shared/PageHero";

const HERO_IMG = "/service-images/optimized/consultancy.webp";

export default function TermsOfUse() {
  return (
    <>
      <PageHero
        title="Terms of Use (Draft)"
        subtitle="Prepared for professional legal review — conditions governing access to tactfreight.com."
        image={HERO_IMG}
        breadcrumb="Terms of Use"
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
              This document is a working draft prepared for review, customization, and formal approval by qualified Egyptian legal counsel. It does not constitute legal advice or replace formal freight forwarding, carriage, or customs brokerage contracts executed with Tact Freight.
            </p>
          </div>

          <div className="space-y-8 text-foreground">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">1. Scope &amp; Informational Nature</h2>
              <p className="text-muted-foreground leading-relaxed">
                Content published on <span className="font-medium text-primary">tactfreight.com</span> is provided for general corporate and commercial information regarding Tact Freight&apos;s freight forwarding, customs clearance, and logistics services. Nothing on this website constitutes a binding offer of carriage, guaranteed transit schedule, fixed tariff rate, or formal customs/regulatory legal opinion.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">2. Quotations &amp; Service Contracts</h2>
              <p className="text-muted-foreground leading-relaxed">
                Submitting a request through our quote or contact forms initiates a commercial inquiry only. Actual freight forwarding, customs brokerage, warehousing, and transport services are governed exclusively by written quotations, booking confirmations, bills of lading / air waybills, standard trading conditions, and signed agreements between the customer and Tact Freight.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">3. Acceptable Use</h2>
              <p className="text-muted-foreground leading-relaxed">
                Users agree not to misuse website forms, submit automated spam or malicious payloads, attempt unauthorized access to Tact Freight systems, or disrupt website availability. We reserve the right to restrict abusive traffic and reject invalid submissions.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">4. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                The Tact Freight name, logos, and original website text and design elements remain the property of Tact Freight. Third-party carrier, network, and client trademarks displayed on this site belong to their respective owners.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">5. External Links &amp; Client Portal</h2>
              <p className="text-muted-foreground leading-relaxed">
                Links to third-party services (such as mapping or messaging providers) are provided for convenience. Authenticated access to Tact Freight&apos;s client portal (<span className="font-medium text-primary">app.tactfreight.com</span>) is restricted to authorized users subject to separate access credentials and operational terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">6. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These draft terms are intended to be governed by the laws of the Arab Republic of Egypt. <span className="text-xs italic">[Legal review note: confirm exact jurisdiction, dispute resolution clause, and limitation of liability wording with Egyptian legal counsel.]</span>
              </p>
            </section>

            <div className="pt-6 border-t border-border flex flex-wrap gap-4 text-sm">
              <Link to="/privacy" className="text-accent font-medium hover:underline">
                View Privacy Notice (Draft)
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
