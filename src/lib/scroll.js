export const HEADER_OFFSET = 92;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Smoothly scroll an element to just below the fixed navbar.
 *
 * Uses `window.scrollTo` with an explicit target position rather than
 * `element.scrollIntoView({ behavior: "smooth" })`: combining Chromium's
 * CSS `scroll-behavior: smooth` with programmatic `scrollIntoView` can
 * cancel the first long scroll mid-flight.
 */
export function scrollToElement(target, { offset = HEADER_OFFSET, behavior } = {}) {
  const el =
    typeof target === "string" ? document.getElementById(target) : target;
  if (!el) return false;

  const top = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - offset,
  );

  window.scrollTo({
    top,
    left: 0,
    behavior: behavior ?? (prefersReducedMotion() ? "auto" : "smooth"),
  });
  return true;
}

export function scrollToTop({ behavior } = {}) {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: behavior ?? (prefersReducedMotion() ? "auto" : "smooth"),
  });
}
