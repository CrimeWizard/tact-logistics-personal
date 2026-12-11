import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

function LogoRailItem({ item, accent = false, near = false }) {
  return (
    <div
      className={`w-[196px] sm:w-[220px] shrink-0 rounded-[26px] border px-5 py-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${
        accent
          ? "border-accent/15 bg-gradient-to-br from-accent/5 via-background to-accent/5 shadow-[0_18px_48px_-40px_rgba(239,68,68,0.28)] hover:border-accent/30 hover:shadow-[0_22px_50px_-34px_rgba(239,68,68,0.4)]"
          : "border-border/50 bg-card/95 shadow-[0_18px_48px_-40px_rgba(15,23,42,0.24)] hover:border-accent/20 hover:shadow-[0_22px_50px_-34px_rgba(15,23,42,0.34)]"
      }`}
    >
      {item.hasLogo ? (
        <div className="flex h-20 items-center justify-center">
          <img
            src={item.logo}
            alt={`${item.name} logo`}
            width={item.width}
            height={item.height}
            loading={near ? "eager" : "lazy"}
            fetchPriority="low"
            decoding="async"
            className="max-h-12 w-auto max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex h-20 items-center justify-center rounded-2xl border border-dashed border-border/70 bg-muted/40 px-4 text-center">
          <span className="text-base font-semibold text-muted-foreground">{item.name}</span>
        </div>
      )}
      <div className="mt-3 text-center">
        <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {item.name}
        </div>
      </div>
    </div>
  );
}

export default function LogoRail({
  items,
  duration = 36,
  reverse = false,
  accent = false,
  backgroundTone = "background",
  label = "Company logos",
}) {
  const [motionChoice, setMotionChoice] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const paused = motionChoice === "pause" || (motionChoice === null && reducedMotion);
  const manual = reducedMotion && motionChoice !== "play";
  const viewportRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    setReducedMotion(query.matches);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function toggleMotion() {
    if (paused && viewportRef.current) viewportRef.current.scrollLeft = 0;
    setMotionChoice(paused ? "play" : "pause");
  }
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const railRef = useRef(null);

  useEffect(() => {
    if (!railRef.current || !("IntersectionObserver" in window)) {
      setNear(true);
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setNear(true);
    }, { rootMargin: "300px" });
    observer.observe(railRef.current);
    return () => observer.disconnect();
  }, []);

  const fadeFrom =
    backgroundTone === "muted"
      ? "from-muted/60 via-muted/40"
      : backgroundTone === "card"
      ? "from-card via-card/90"
      : "from-background via-background/90";

  return (
    <div
      ref={railRef}
      className="logo-rail group relative"
      data-visible={visible ? "true" : "false"}
      data-paused={paused ? "true" : "false"}
      data-motion={motionChoice ?? "auto"}
      data-manual={manual ? "true" : "false"}
      role="region"
      aria-roledescription="marquee"
      aria-label={label}
    >
      <div ref={viewportRef} className="logo-rail-viewport relative overflow-hidden" tabIndex={manual ? 0 : undefined} aria-label={manual ? `Scroll ${label.toLowerCase()} horizontally` : undefined}>
        {/* Soft left & right edge fade masks matching original presentation */}
        <div
          aria-hidden="true"
          className={`logo-rail-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r ${fadeFrom} to-transparent`}
        />
        <div
          aria-hidden="true"
          className={`logo-rail-fade pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l ${fadeFrom} to-transparent`}
        />

        {/* Seamless infinite two-set track (gap-5 + pr-5 guarantees exact -50% loop join) */}
        <div
          className="logo-rail-track flex w-max py-2"
          style={{
            "--logo-rail-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          <div className="flex shrink-0 gap-5 pr-5">
            {items.map((item) => (
              <LogoRailItem key={`${item.name}-a`} item={item} accent={accent} near={near} />
            ))}
          </div>
          <div className="logo-rail-duplicate flex shrink-0 gap-5 pr-5" aria-hidden="true">
            {items.map((item) => (
              <LogoRailItem key={`${item.name}-b`} item={item} accent={accent} near={near} />
            ))}
          </div>
        </div>
      </div>

      {/* Subtle accessible pause / play control */}
      <div className="logo-rail-controls mt-2 flex justify-end">
        <button
          type="button"
          onClick={toggleMotion}
          aria-label={paused ? `Resume scrolling ${label.toLowerCase()}` : `Pause scrolling ${label.toLowerCase()}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/90 px-3 py-1 text-[11px] font-medium text-muted-foreground hover:border-accent/30 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          {paused ? (
            <>
              <Play className="w-3 h-3 text-accent" aria-hidden="true" />
              Play
            </>
          ) : (
            <>
              <Pause className="w-3 h-3 text-accent" aria-hidden="true" />
              Pause
            </>
          )}
        </button>
      </div>
    </div>
  );
}
