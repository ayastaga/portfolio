"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Stays in view on wide screens while the column beside it scrolls. When it is
 * taller than the window, it scrolls until its end shows and stays there, so
 * that nothing in it is out of reach.
 */
export default function Pinned({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      element.style.setProperty("--height", `${element.offsetHeight}px`),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="fit-column lg:sticky lg:flex lg:min-h-[calc(100svh-var(--navbar)-1.5rem)] lg:flex-col lg:top-[min(2rem,calc(100svh-var(--height,0px)-2rem))] lg:self-start"
    >
      {children}
    </div>
  );
}
