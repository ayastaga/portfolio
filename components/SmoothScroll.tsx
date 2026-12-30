"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { setLenis } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/utils";

/** Smooth wheel scrolling. Renders nothing; the page scrolls natively without it. */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth but snappy
      autoRaf: true,
    });
    setLenis(lenis);

    // Ease to anchors on the current page; other links go through the router
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname !== location.pathname) {
        // Leftover momentum would otherwise scroll the next page
        lenis.scrollTo(lenis.scroll, { immediate: true });
        return;
      }
      // As in browsers, "#top" is the start of the page
      const toTop = url.hash === "#top";
      if (toTop) url.hash = "";
      const target = toTop
        ? 0
        : url.hash
          ? document.getElementById(decodeURIComponent(url.hash.slice(1)))
          : link.getAttribute("href") === location.pathname && 0;
      if (target === null || target === false) return;
      event.preventDefault();
      // Replace, so that "back" leaves the page and does not replay its anchors
      history.replaceState(null, "", url);
      lenis.scrollTo(target, {
        // The whole page goes by, so set off and arrive gently
        ...(toTop && {
          duration: 2.2,
          easing: (t: number) => (1 - Math.cos(Math.PI * t)) / 2,
        }),
        onComplete: () => {
          if (target) {
            // Keyboard users continue from the section they jumped to
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }
        },
      });
    };
    // Capture, so this runs before next/link handles the click
    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
