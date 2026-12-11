import React, { useEffect, useRef, useState } from "react";

function LogoRailItem({ item, accent = false, eager = false }) {
  return (
    <div
      className={`w-[184px] sm:w-[212px] shrink-0 rounded-2xl border px-5 py-4 transition-all duration-300 hover:-translate-y-1 ${
        accent
          ? "border-accent/15 bg-gradient-to-br from-white via-white to-accent/5 shadow-[0_14px_34px_-24px_rgba(220,30,30,0.28)] hover:border-accent/35 hover:shadow-[0_18px_40px_-22px_rgba(220,30,30,0.38)]"
          : "border-border/70 bg-white shadow-[0_14px_34px_-24px_rgba(11,19,34,0.22)] hover:border-accent/25 hover:shadow-[0_18px_40px_-22px_rgba(11,19,34,0.3)]"
      }`}
    >
      {item.hasLogo ? (
        <div className="flex h-16 sm:h-[72px] items-center justify-center">
          <img
            src={item.logo}
            alt={`${item.name} logo`}
            width={item.width}
            height={item.height}
            loading={eager ? "eager" : "lazy"}
            fetchpriority="low"
            decoding="async"
            className="max-h-11 sm:max-h-12 w-auto max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex h-16 sm:h-[72px] items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 px-4 text-center">
          <span className="text-sm font-semibold text-muted-foreground">{item.name}</span>
        </div>
      )}
      <div className="mt-2.5 text-center">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
          {item.name}
        </div>
      </div>
    </div>
  );
}

/**
 * Automatically moving seamless infinite full-color logo strip.
 * Preserves owner-approved automatic movement WITHOUT visible playback controls,
 * while pausing cleanly on mouse hover, keyboard focus (with Space/Enter pause toggle
 * via keyboard-only sr-only hint), and offscreen viewport state to keep mobile CPU idle.
 */
export default function LogoRail({
  items,
  duration = 38,
  reverse = false,
  accent = false,
  backgroundTone = "background",
  label = "Company logos",
}) {
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const railRef = useRef(null);

  useEffect(() => {
    if (!railRef.current || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setNear(true);
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "900px 0px" }
    );
    observer.observe(railRef.current);
    return () => observer.disconnect();
  }, []);

  const fadeFrom =
    backgroundTone === "muted"
      ? "from-muted/80 via-muted/40"
      : backgroundTone === "card"
      ? "from-white via-white/90"
      : "from-background via-background/90";

  const handleKeyDown = (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      setUserPaused((prev) => !prev);
    }
  };

  return (
    <div
      ref={railRef}
      className="logo-rail group relative"
      data-visible={visible ? "true" : "false"}
      data-user-paused={userPaused ? "true" : "false"}
      role="region"
      aria-roledescription="marquee"
      aria-label={label}
    >
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`${label}. Automatically scrolling. Focus pauses motion; press Space or Enter to toggle.`}
        className="logo-rail-viewport relative overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
      >
        <span className="sr-only">
          {userPaused ? "Scrolling paused. Press Space or Enter to resume." : "Press Space or Enter to pause scrolling."}
        </span>

        {/* Soft edge fade masks */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-24 bg-gradient-to-r ${fadeFrom} to-transparent`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-14 sm:w-24 bg-gradient-to-l ${fadeFrom} to-transparent`}
        />

        {/* Seamless two-copy infinite CSS track */}
        <div
          className="logo-rail-track flex w-max py-2"
          style={{
            "--logo-rail-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          <div className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5">
            {items.map((item, idx) => (
              <LogoRailItem key={`${item.name}-a`} item={item} accent={accent} eager={near || idx < 6} />
            ))}
          </div>
          <div className="logo-rail-duplicate flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5" aria-hidden="true">
            {items.map((item, idx) => (
              <LogoRailItem key={`${item.name}-b`} item={item} accent={accent} eager={near || idx < 4} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
