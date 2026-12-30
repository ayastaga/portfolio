import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => (lenis = instance);

/**
 * Moves the page at once. A trackpad keeps sending scroll events after the
 * fingers lift, which would carry on into the new page, so those are dropped
 * for a moment.
 */
export function jumpTo(top: number) {
  window.scrollTo({ top, behavior: "instant" });
  const current = lenis;
  if (!current) return;
  // Its height is still that of the page before
  current.resize();
  current.scrollTo(top, { immediate: true, force: true });
  current.stop();
  setTimeout(() => current.start(), 400);
}
