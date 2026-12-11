import React from "react";

/**
 * SSG-safe wrapper preserving layout structure with zero forced synchronous
 * reflows during React hydration and immediate crawlable/visible content.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Component = "div",
  ...rest
}) {
  void delay;
  return (
    <Component className={className} {...rest}>
      {children}
    </Component>
  );
}
