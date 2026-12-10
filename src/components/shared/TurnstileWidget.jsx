import React, { useEffect, useRef, useState } from "react";

const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY || "").trim();

export function isTurnstileEnabled() {
  return Boolean(TURNSTILE_SITE_KEY);
}

export default function TurnstileWidget({ onToken, resetKey = 0 }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  const [localRetry, setLocalRetry] = useState(0);
  const [widgetError, setWidgetError] = useState("");

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !containerRef.current) return undefined;

    let cancelled = false;
    setWidgetError("");

    const renderWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current !== null) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
        widgetIdRef.current = null;
      }

      try {
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          callback: (token) => {
            setWidgetError("");
            onTokenRef.current?.(token);
          },
          "expired-callback": () => {
            onTokenRef.current?.("");
            setWidgetError("Security check expired. Please verify again before submitting.");
          },
          "error-callback": () => {
            onTokenRef.current?.("");
            setWidgetError(
              "Security check could not complete. Please click Retry below, or reach us directly at operation@tactfreight.com or (202) 4042643."
            );
          },
        });
      } catch {
        onTokenRef.current?.("");
        setWidgetError(
          "Security check failed to initialize. Please click Retry below, or email operation@tactfreight.com."
        );
      }
    };

    const handleScriptError = () => {
      if (cancelled) return;
      onTokenRef.current?.("");
      setWidgetError(
        "Security verification could not load (possibly blocked by a network filter). Please retry or contact operation@tactfreight.com / (202) 4042643."
      );
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      let script = document.querySelector('script[data-turnstile-script="true"]');
      if (script && script.getAttribute("data-turnstile-failed") === "true") {
        script.remove();
        script = null;
      }
      if (!script) {
        script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-turnstile-script", "true");
        script.addEventListener("error", () => script.setAttribute("data-turnstile-failed", "true"));
        document.head.appendChild(script);
      }
      script.addEventListener("load", renderWidget);
      script.addEventListener("error", handleScriptError);
      return () => {
        cancelled = true;
        script.removeEventListener("load", renderWidget);
        script.removeEventListener("error", handleScriptError);
      };
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [resetKey, localRetry]);

  if (!TURNSTILE_SITE_KEY) return null;

  return (
    <div className="my-2 space-y-2">
      <div ref={containerRef} />
      {widgetError && (
        <div
          role="alert"
          className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2"
        >
          <span>{widgetError}</span>
          <button
            type="button"
            onClick={() => setLocalRetry((n) => n + 1)}
            className="font-semibold underline hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded px-1"
          >
            Retry security check
          </button>
        </div>
      )}
    </div>
  );
}
