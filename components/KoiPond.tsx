"use client";

import { useEffect, useRef } from "react";
import { KOHAKU, YAMABUKI } from "@/lib/koi/artwork";
import { buildKoiBody } from "@/lib/koi/body";
import { PondRenderer } from "@/lib/koi/renderer";
import { KoiPondSimulation } from "@/lib/koi/simulation";

/**
 * Pond of koi that wander until tapped, then follow the cursor. Fills its
 * parent, which must be positioned.
 */
export default function KoiPond() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pond = canvas?.parentElement;
    if (!canvas || !pond) return;

    const renderer = new PondRenderer(canvas);
    const simulation = new KoiPondSimulation([
      {
        body: buildKoiBody(KOHAKU),
        temperament: {
          cruise: 0.24,
        },
      },
      {
        body: buildKoiBody(YAMABUKI),
        temperament: {
          cruise: 0.2,
        },
      },
    ]);

    const obstacles = Array.from(
      pond.querySelectorAll<HTMLElement>("[data-koi-avoid]"),
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    let frame = 0;
    let previousTime = 0;

    // Viewport coordinates, as scrolling moves the pond beneath a still cursor
    let cursor: { x: number; y: number } | null = null;
    let touchTimer = 0;

    const measure = () => {
      const bounds = pond.getBoundingClientRect();
      renderer.resize(bounds.width, bounds.height);
      simulation.setLayout({
        width: bounds.width,
        height: bounds.height,
        protectedRects: obstacles.map((element) => {
          const rect = element.getBoundingClientRect();
          // Letters start a little below the top of their line
          const blank = element.tagName === "H2" ? rect.height * 0.1 : 0;
          return {
            left: rect.left - bounds.left,
            top: rect.top + blank - bounds.top,
            right: rect.right - bounds.left,
            bottom: rect.bottom - bounds.top,
          };
        }),
      });
      renderer.draw(simulation);
    };

    const cursorInPond = () => {
      if (!cursor) return null;
      const bounds = pond.getBoundingClientRect();
      const x = cursor.x - bounds.left;
      const y = cursor.y - bounds.top;
      const inside =
        x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height;
      return inside ? { x, y } : null;
    };

    const tick = (time: number) => {
      const point = cursorInPond();
      simulation.setPointer(point);
      pond.style.cursor =
        point && simulation.koiAt(point) >= 0 ? "pointer" : "";
      simulation.step((time - previousTime) / 1000);
      previousTime = time;
      renderer.draw(simulation);
      frame = requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      const play = onScreen && !document.hidden && !reducedMotion.matches;
      if (play && !frame) {
        previousTime = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!play && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const handlePointer = (event: PointerEvent) => {
      window.clearTimeout(touchTimer);
      cursor = { x: event.clientX, y: event.clientY };
    };
    const handleClick = (event: MouseEvent) => {
      if (!frame || (event.target as Element).closest("a, button")) return;
      const bounds = pond.getBoundingClientRect();
      const point = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };
      const koi = simulation.koiAt(point, 5);
      if (koi >= 0) simulation.tap(koi);
    };
    const forgetCursor = () => {
      cursor = null;
    };
    // After a tap, leave the koi time to swim over
    const handlePointerEnd = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(forgetCursor, 5000);
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(pond);
    obstacles.forEach((element) => resizeObserver.observe(element));

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncPlayback();
    });
    intersectionObserver.observe(pond);

    const passive = { passive: true };
    pond.addEventListener("click", handleClick, passive);
    window.addEventListener("pointermove", handlePointer, passive);
    window.addEventListener("pointerdown", handlePointer, passive);
    window.addEventListener("pointerup", handlePointerEnd, passive);
    window.addEventListener("pointercancel", handlePointerEnd, passive);
    document.documentElement.addEventListener("mouseleave", forgetCursor);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(touchTimer);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      pond.style.cursor = "";
      pond.removeEventListener("click", handleClick);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerdown", handlePointer);
      window.removeEventListener("pointerup", handlePointerEnd);
      window.removeEventListener("pointercancel", handlePointerEnd);
      document.documentElement.removeEventListener("mouseleave", forgetCursor);
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
