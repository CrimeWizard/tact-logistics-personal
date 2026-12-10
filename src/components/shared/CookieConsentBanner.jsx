import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAnalyticsConsent, isGa4Configured, setAnalyticsConsent } from "../../lib/analytics";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only display if optional analytics is explicitly configured and no choice has been recorded yet
    if (isGa4Configured() && getAnalyticsConsent() === null) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleChoice = (choice) => {
    setAnalyticsConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Analytics consent preferences"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 rounded-xl border border-border bg-card p-5 shadow-2xl"
    >
      <p className="text-sm font-semibold text-primary mb-1.5">Analytics Preferences</p>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
        With your permission, we use optional analytics cookies to understand site usage and improve our logistics services. Essential site functionality does not require analytics cookies.{" "}
        <Link to="/privacy" className="text-accent underline hover:text-accent/80">
          Read Privacy Notice
        </Link>
        .
      </p>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice("granted")}
          className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => handleChoice("denied")}
          className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-xs font-semibold text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
