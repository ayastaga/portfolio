import { DOT_RADIUS } from "./artwork";
import { SPINE_SEGMENTS } from "./body";
import type { Koi } from "./koi";
import type { KoiPondSimulation } from "./simulation";

const TAU = Math.PI * 2;
/** Footer background, used to hide what lies beneath a fish. */
const BACKDROP = "#ffffff";
const BACKING_RADIUS = 0.78;

/** Bend each dot's fixed body coordinates around the koi's current spine. */
export function placeDots(koi: Koi, out: Float32Array) {
  const { body, spine, normals, cell, finAngles } = koi;
  const perCell = SPINE_SEGMENTS / body.length;

  for (let i = 0; i < body.count; i++) {
    let along = body.along[i];
    let across = body.across[i];

    if (body.fin[i] > 0) {
      // Sweep about the shoulder; easing by `fin` keeps the skin continuous
      const side = across < 0 ? -1 : 1;
      const angle = finAngles[side < 0 ? 0 : 1] * body.fin[i] * side;
      const dx = along - body.finHinge;
      const dy = across - side * 5.8;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      along = body.finHinge + dx * cos - dy * sin;
      across = side * 5.8 + dx * sin + dy * cos;
    }

    const position = along * perCell;
    const node = Math.min(
      SPINE_SEGMENTS - 1,
      Math.max(0, Math.floor(position)),
    );
    // Position may run past the ends (nose and tail tips); normals may not
    const t = position - node;
    const tn = Math.min(1, Math.max(0, t));
    const a = node * 2;
    const nx = normals[a] + (normals[a + 2] - normals[a]) * tn;
    const ny = normals[a + 1] + (normals[a + 3] - normals[a + 1]) * tn;
    const reach = across * cell;
    out[i * 2] = spine[a] + (spine[a + 2] - spine[a]) * t + nx * reach;
    out[i * 2 + 1] =
      spine[a + 1] + (spine[a + 3] - spine[a + 1]) * t + ny * reach;
  }
}

export class PondRenderer {
  private readonly context: CanvasRenderingContext2D | null;
  private dots = new Float32Array(0);
  private width = 0;
  private height = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.context = canvas.getContext("2d");
  }

  resize(width: number, height: number) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  /** Paint from the bottom of the pond up. */
  draw({ koi }: KoiPondSimulation) {
    const { context } = this;
    if (!context) return;
    context.clearRect(0, 0, this.width, this.height);
    for (const fish of koi) this.drawKoi(context, fish);
  }

  private drawKoi(context: CanvasRenderingContext2D, koi: Koi) {
    if (this.dots.length < koi.body.count * 2) {
      this.dots = new Float32Array(koi.body.count * 2);
    }
    const { dots } = this;
    placeDots(koi, dots);

    // Opaque backing, so whatever is below does not show between the dots
    context.fillStyle = BACKDROP;
    context.beginPath();
    for (let i = 0; i < koi.body.count; i++) {
      this.addDot(context, dots, i, koi.cell * BACKING_RADIUS);
    }
    context.fill();

    for (const { color, start, end } of koi.body.groups) {
      context.fillStyle = color;
      context.beginPath();
      for (let i = start; i < end; i++) {
        this.addDot(context, dots, i, koi.cell * DOT_RADIUS);
      }
      context.fill();
    }
  }

  private addDot(
    context: CanvasRenderingContext2D,
    dots: Float32Array,
    i: number,
    radius: number,
  ) {
    const x = dots[i * 2];
    const y = dots[i * 2 + 1];
    context.moveTo(x + radius, y);
    context.arc(x, y, radius, 0, TAU);
  }
}
