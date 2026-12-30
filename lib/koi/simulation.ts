import { REFERENCE_PITCH } from "./artwork";
import type { KoiBody } from "./body";
import {
  clamp,
  openWater,
  textBlock,
  type PondLayout,
  type Rect,
  type Vec,
} from "./geometry";
import { BERTH, Koi, LAP_RADIUS, TEXT_BERTH, type Temperament } from "./koi";

/** Below this width the koi share the water one above the other. */
const NARROW_WIDTH = 600;
/** Distance a koi keeps behind the nose it follows, in body lengths. */
const FOLLOWING_DISTANCE = 1.35;
/** Longest frame simulated, and the steps it is divided into, in seconds. */
const MAX_FRAME = 1 / 15;
const MAX_STEP = 1 / 120;

export class KoiPondSimulation {
  koi: Koi[] = [];
  /** Koi that follow the cursor, in the order they were tapped. */
  private followers: Koi[] = [];
  private layout: PondLayout | null = null;
  private homes: Rect[] = [];
  private started = false;
  private pointer: Vec | null = null;
  /** Where each koi's nose has been, latest first. */
  private readonly trails = new Map<Koi, Vec[]>();

  constructor(
    private readonly residents: { body: KoiBody; temperament: Temperament }[],
    private readonly random: () => number = Math.random,
  ) {}

  setLayout(layout: PondLayout) {
    const previous = this.layout;
    this.layout = layout;
    if (!layout.width || !layout.height) return;
    const cells = this.cellsFor(layout);

    // Follow a window being dragged; after a sudden jump, such as a rotated
    // phone, there may be no graceful way on, so arrange the pond afresh
    const jumped =
      !previous ||
      Math.abs(layout.width / previous.width - 1) > 0.12 ||
      Math.abs(layout.height / previous.height - 1) > 0.12;
    if (this.started && !jumped) {
      const scaleX = layout.width / previous.width;
      const scaleY = layout.height / previous.height;
      this.koi.forEach((koi, i) => koi.rescale(scaleX, scaleY, cells[i]));
      this.trails.clear();
    } else {
      this.compose(layout, cells);
    }
    this.koi[1].staysBeside = cells[1] > cells[0];
    this.homes = this.homesFor(layout);
  }

  /** Cursor position in pond coordinates, or null when it is elsewhere. */
  setPointer(pointer: Vec | null) {
    this.pointer = pointer;
  }

  /** The koi at a point, the uppermost if there are two. */
  koiAt(point: Vec, leeway = 0) {
    return this.koi.findLastIndex((koi) => koi.touches(point, leeway));
  }

  /** Tapping a koi has it follow the cursor; tapping again lets it go. */
  tap(index: number) {
    const koi = this.koi[index];
    const following = this.followers.includes(koi);
    this.followers = this.followers.filter((other) => other !== koi);
    if (!following) this.followers.push(koi);
    koi.leaveLap();
  }

  step(elapsed: number) {
    const { layout } = this;
    if (!layout || !this.koi.length) return;
    this.started = true;
    const frame = clamp(elapsed, 0, MAX_FRAME);
    const steps = Math.ceil(frame / MAX_STEP);
    for (let i = 0; i < steps; i++) this.advance(layout, frame / steps);
    for (const koi of this.koi) koi.shape();
  }

  private advance(layout: PondLayout, dt: number) {
    this.koi.forEach((koi, i) => {
      this.guide(koi, this.homes[i], layout, dt);
      this.leaveTrail(koi);
    });
  }

  /** The first tapped goes to the cursor, the next along the path behind it. */
  private guide(koi: Koi, home: Rect, layout: PondLayout, dt: number) {
    const others = this.koi.filter((other) => other !== koi);
    const place = this.followers.indexOf(koi);
    if (place < 0 || !this.pointer) {
      koi.lap(home, layout, others, dt);
      return;
    }
    const ahead = this.followers[place - 1];
    const mark = ahead ? this.behind(ahead) : this.pointer;
    koi.swimTo(mark, layout, others, dt);
  }

  private leaveTrail(koi: Koi) {
    let trail = this.trails.get(koi);
    if (!trail) {
      // Start with the body itself, carried on straight past the tail
      trail = koi.midline;
      const tail = trail[trail.length - 1];
      const before = trail[trail.length - 5];
      for (let i = 1; i <= 12; i++) {
        trail.push({
          x: tail.x + ((tail.x - before.x) * i) / 4,
          y: tail.y + ((tail.y - before.y) * i) / 4,
        });
      }
      this.trails.set(koi, trail);
    }
    const [last] = trail;
    if (Math.hypot(koi.x - last.x, koi.y - last.y) < koi.cell) return;
    trail.unshift({ x: koi.x, y: koi.y });
    if (trail.length > 400) trail.length = 300;
  }

  /** The spot on a koi's path that keeps a clear gap behind its tail. */
  private behind(koi: Koi): Vec {
    const trail = this.trails.get(koi) ?? koi.midline;
    let left = FOLLOWING_DISTANCE * koi.length;
    let from: Vec = koi;
    for (const point of trail) {
      const hop = Math.hypot(point.x - from.x, point.y - from.y);
      if (hop >= left) {
        const t = left / (hop || 1);
        return {
          x: from.x + (point.x - from.x) * t,
          y: from.y + (point.y - from.y) * t,
        };
      }
      left -= hop;
      from = point;
    }
    return from;
  }

  /**
   * Size each koi to the browser: about two fifths of a phone's width, down to
   * a third of a wide window or less. Never too long to come about in its own
   * water, or it would have to swim behind the text: the first has the water
   * above the text, the second all that is beside it, where there is any.
   */
  private cellsFor(layout: PondLayout): number[] {
    const { width, height } = layout;
    const water = openWater(layout);
    const longest = Math.max(...this.residents.map(({ body }) => body.length));
    const lap = LAP_RADIUS * 2 * longest;
    const wanted =
      Math.min(36 + width * 0.33, 180 + width * 0.23, water * 1.6) / longest;
    const fit = (room: number) =>
      clamp(Math.min(wanted, room), 1.8, REFERENCE_PITCH * 1.4);

    const above = fit(water / (BERTH + lap + TEXT_BERTH));
    const text = textBlock(layout, 0);
    if (width < NARROW_WIDTH || !text) return [above, above];
    const beside = Math.min(
      (width - text.right) / (BERTH + lap + TEXT_BERTH),
      height / (BERTH * 2 + lap),
    );
    return [above, Math.max(above, fit(beside))];
  }

  /** The lap each koi swims when left alone: roomy, and clear of the text. */
  private homesFor(layout: PondLayout): Rect[] {
    const { width, height } = layout;
    const [{ cell, length }] = this.koi;
    const berth = BERTH * cell;
    // Always deep enough to come about in
    const depth = LAP_RADIUS * 2 * length;
    const text = textBlock(layout, depth);
    const water = (text?.top ?? height) - TEXT_BERTH * cell;
    const above = Math.max(berth + depth, water);
    const across = { left: berth, right: width - berth };
    if (width < NARROW_WIDTH) {
      return [
        { ...across, top: berth, bottom: berth + depth },
        { ...across, top: Math.max(berth, above - depth), bottom: above },
      ];
    }
    if (!text || text.right === Infinity) {
      const middle = width / 2;
      return [
        { left: berth, right: middle - berth, top: berth, bottom: above },
        {
          left: middle + berth,
          right: across.right,
          top: berth,
          bottom: above,
        },
      ];
    }
    // The second koi may be the larger of the two
    const second = this.koi[1];
    const edge = BERTH * second.cell;
    const left = Math.max(width * 0.6, text.right + TEXT_BERTH * second.cell);
    const right = width - edge;
    return [
      { left: berth, right: width * 0.52, top: berth, bottom: above },
      {
        left: Math.min(left, right - LAP_RADIUS * 2 * second.length),
        right,
        top: edge,
        bottom: height - edge,
      },
    ];
  }

  /** Arrange the koi as they appear in the design reference. */
  private compose(layout: PondLayout, cells: number[]) {
    this.koi = this.residents.map(
      ({ body, temperament }, i) =>
        this.koi[i] ?? new Koi(body, temperament, this.random),
    );
    this.trails.clear();
    const water = openWater(layout);
    const [first, second] = this.koi;
    const [one, two] = cells;
    if (layout.width < NARROW_WIDTH) {
      first.pose(layout.width * 0.42, water * 0.27, one);
      second.pose(layout.width * 0.62, water * 0.66, two);
      return;
    }
    first.pose(layout.width * 0.44, water * 0.5, one);
    second.pose(layout.width * 0.85, layout.height * 0.55, two);
  }
}
