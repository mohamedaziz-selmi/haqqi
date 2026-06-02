/**
 * Morph navigation. Wraps a navigation callback in the View Transitions API
 * when the browser supports it and the user has not asked for reduced motion.
 * Falls back to an instant navigation otherwise. This is the only place the
 * three morph moments (journey spine, language flip, route change) are wired.
 */
type DocWithViewTransition = Document & {
  startViewTransition?: (cb: () => void) => unknown;
};

export function withViewTransition(navigate: () => void) {
  if (typeof document === "undefined") return navigate();

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const doc = document as DocWithViewTransition;

  if (prefersReduced || typeof doc.startViewTransition !== "function") {
    return navigate();
  }
  doc.startViewTransition(() => navigate());
}
