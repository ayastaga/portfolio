export interface Vec {
  x: number;
  y: number;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface PondLayout {
  width: number;
  height: number;
  /** Regions the pond life must keep out of (heading and links). */
  protectedRects: Rect[];
}

export const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

/** Frame-rate independent easing toward a target. */
export const ease = (from: number, to: number, seconds: number, dt: number) =>
  to + (from - to) * Math.exp(-dt / seconds);

export const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** Negative inside the rectangle. */
export function distanceToRect(x: number, y: number, r: Rect) {
  const dx = Math.max(r.left - x, x - r.right);
  const dy = Math.max(r.top - y, y - r.bottom);
  return dx > 0 && dy > 0 ? Math.hypot(dx, dy) : Math.max(dx, dy);
}

/** Height of the open water above the text. */
export const openWater = (layout: PondLayout) =>
  Math.min(layout.height, ...layout.protectedRects.map((rect) => rect.top));

/**
 * The heading and links as one block in the bottom left corner. Where there is
 * no room to swim beside them, it reaches right across the pond.
 */
export function textBlock(layout: PondLayout, roomBeside: number): Rect | null {
  const { protectedRects, width, height } = layout;
  if (!protectedRects.length) return null;
  const right = Math.max(...protectedRects.map((rect) => rect.right));
  return {
    left: -Infinity,
    top: Math.min(...protectedRects.map((rect) => rect.top)),
    right: width - right > roomBeside ? right : Infinity,
    bottom: Math.max(height, ...protectedRects.map((rect) => rect.bottom)),
  };
}
