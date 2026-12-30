"use client";

import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DURATION = 500;

/** Shuffles its letters on hover. The real text always holds the width. */
export default function ScrambleText({ text }: { text: string }) {
  const overlayRef = useRef<HTMLSpanElement | null>(null);
  const frameRef = useRef(0);

  const scramble = () => {
    if (prefersReducedMotion()) return;
    cancelAnimationFrame(frameRef.current);
    const start = performance.now();
    const tick = (now: number) => {
      const overlay = overlayRef.current;
      if (!overlay) return;
      const settled = ((now - start) / DURATION) * text.length;
      overlay.textContent = Array.from(text, (char, i) =>
        i < settled ? char : CHARS[Math.floor(Math.random() * CHARS.length)],
      ).join("");
      if (settled < text.length) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  };

  return (
    <span className="relative inline-block" onMouseEnter={scramble}>
      <span className="opacity-0">{text}</span>
      <span ref={overlayRef} aria-hidden="true" className="absolute inset-0">
        {text}
      </span>
    </span>
  );
}
