import React, { useEffect, useRef, useState } from "react";

function LogoRailItem({ item, eager = false }) {
  return (
    <div className="w-[172px] sm:w-[196px] shrink-0 rounded-lg border border-border/80 bg-white px-4 py-3.5 transition-all duration-200 hover:border-accent/40 hover:shadow-md">
      {item.hasLogo ? (
        <div className="flex h-14 sm:h-16 items-center justify-center">
          <img
            src={item.logo}
            alt={`${item.name} logo`}
            width={item.width}
            height={item.height}
            loading={eager ? "eager" : "lazy"}
            fetchpriority="low"
            decoding="async"
            className="max-h-10 sm:max-h-11 w-auto max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex h-14 sm:h-16 items-center justify-center rounded border border-dashed border-border bg-muted/40 px-3 text-center">
          <span className="text-sm font-semibold text-muted-foreground">{item.name}</span>
        </div>
      )}
      <div className="mt-2 text-center">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          {item.name}
        </div>
      </div>
    </div>
  );
}

/**
 * Automatically moving seamless infinite full-color logo strip without visible
 * playback controls (per explicit owner preference). Pauses on hover, keyboard
 * focus (with keyboard-only Space/Enter toggle), and offscreen visibility.
 */
export default function LogoRail({
  items,
  duration = 38,
  reverse = false,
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
      ? "from-muted via-muted/60"
      : backgroundTone === "card"
      ? "from-white via-white/85"
      : "from-background via-background/85";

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
        className="logo-rail-viewport relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-lg"
      >
        <span className="sr-only">
          {userPaused ? "Scrolling paused. Press Space or Enter to resume." : "Press Space or Enter to pause scrolling."}
        </span>

        {/* Soft edge fade masks */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r ${fadeFrom} to-transparent`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l ${fadeFrom} to-transparent`}
        />

        {/* Seamless two-copy infinite CSS track */}
        <div
          className="logo-rail-track flex w-max py-1.5"
          style={{
            "--logo-rail-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          <div className="flex shrink-0 gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
            {items.map((item, idx) => (
              <LogoRailItem key={`${item.name}-a`} item={item} eager={near || idx < 6} />
            ))}
          </div>
          <div className="logo-rail-duplicate flex shrink-0 gap-3.5 sm:gap-4 pr-3.5 sm:pr-4" aria-hidden="true">
            {items.map((item, idx) => (
              <LogoRailItem key={`${item.name}-b`} item={item} eager={near || idx < 4} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
