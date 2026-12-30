"use client";

import { useEffect, useRef } from "react";

/** Orange dot that follows a mouse and swells over anything clickable. */
export default function Cursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia("(pointer: fine)").matches) return;

    const move = (event: PointerEvent) => {
      root.style.translate = `${event.clientX}px ${event.clientY}px`;
      root.dataset.visible = "true";
      root.dataset.link = String(
        !!(event.target as Element).closest?.("a, button"),
      );
    };
    const hide = () => (root.dataset.visible = "false");
    const press = () => (root.dataset.pressed = "true");
    const release = () => (root.dataset.pressed = "false");

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", hide);
    document.addEventListener("pointerdown", press);
    document.addEventListener("pointerup", release);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", release);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="cursor-dot group/cursor pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-200 data-[visible=true]:opacity-100"
    >
      <div className="size-8 -translate-1/2 scale-[0.375] rounded-full bg-custom transition-[scale,opacity] duration-150 group-data-[link=true]/cursor:scale-100 group-data-[link=true]/cursor:opacity-40 group-data-[pressed=true]/cursor:scale-[0.3] group-data-[pressed=true]/cursor:opacity-100" />
    </div>
  );
}
