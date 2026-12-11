import React, { useEffect, useRef } from "react";

let sharedObserver = null;

function getSharedObserver() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "120px 0px", threshold: 0 }
    );
  }
  return sharedObserver;
}

/**
 * SSG-safe progressive glide component.
 * Content is ALWAYS rendered at opacity: 1 in static HTML and after hydration so
 * neither crawlers nor fast-scrolling users ever encounter invisible sections.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Component = "div",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      node.setAttribute("data-reveal", "visible");
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    // Never offset elements already inside, above, or approaching the initial viewport
    if (rect.top < window.innerHeight * 1.1) {
      node.setAttribute("data-reveal", "visible");
      return undefined;
    }

    const observer = getSharedObserver();
    if (!observer) {
      node.setAttribute("data-reveal", "visible");
      return undefined;
    }

    node.setAttribute("data-reveal", "pending");
    observer.observe(node);

    return () => {
      observer.unobserve(node);
    };
  }, []);

  const style = delay ? { "--reveal-delay": `${delay}ms` } : undefined;

  return (
    <Component ref={ref} className={`reveal-item ${className}`} style={style} {...rest}>
      {children}
    </Component>
  );
}
