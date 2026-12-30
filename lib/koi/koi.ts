import { REFERENCE_PITCH } from "./artwork";
import { SPINE_SEGMENTS, type KoiBody } from "./body";
import {
  clamp,
  ease,
  textBlock,
  wrapAngle,
  type PondLayout,
  type Rect,
  type Vec,
} from "./geometry";

export interface Temperament {
  /** Wandering speed in body lengths per second. */
  cruise: number;
}

/*
 * Distances are in lattice cells (multiply by `cell` for px) or, where noted,
 * body lengths, so behaviour is identical at every display size.
 */

/** Room a nose leaves beside an edge for the body and fins, in cells. */
export const BERTH = 14;
/** Room a nose leaves beside the heading and links, in cells. */
export const TEXT_BERTH = 11;
/** Distance each spine node must keep from the top, in cells. */
const TOP_ROOM = Array.from({ length: SPINE_SEGMENTS + 1 }, (_, i) => {
  const s = i / SPINE_SEGMENTS;
  if (s < 0.24) return 6 + 8 * Math.sin((s / 0.24) * (Math.PI / 2)) ** 2;
  if (s < 0.45) return 14;
  return 14 - 6 * Math.sin(((s - 0.45) / 0.55) * (Math.PI / 2)) ** 2;
});

/** Distance the whole spine is eased back to from the sides, in cells. */
const SIDE_ROOM = 6;

/** Tightest circle a koi can swim, in body lengths. */
export const TURN_RADIUS = 0.34;
/** Tightest end of a lap: a little easier, to have some turn in hand. */
export const LAP_RADIUS = 0.36;
/** Seconds to lean into a turn, or out of it. */
const TURN_EASE = 0.28;
/** Quickest it hurries to a spot, and slowest it turns, in lengths per second. */
const HURRY = 0.75;
const TURNING = 0.3;
/** Settles this close to its mark, and sets off again beyond the second. */
const SETTLED = 0.1;
const UNSETTLED = 0.3;
/** How far ahead of a koi on a lap its next spot stays, in body lengths. */
const LOOKAHEAD = 0.32;
/** Berth a koi steers to leave around another, in cells. */
const ELBOW_ROOM = 24;

/** Most the whole body can curl, nose to tail, spread over its joints. */
const JOINT_LIMIT = 2.1 / SPINE_SEGMENTS;
/**
 * Half waves along the body as it swims. Around one, it sways as a whole; with
 * more, the dots visibly bunch up and spread as each wave passes.
 */
const WAVES = 0.9;
/** Seconds for a joint to give way to the pull of the one before it. */
const BEND_GIVE = 0.05;
/** Seconds for a bend to even out along the body, and to straighten. */
const BEND_SPREAD = 0.02;
const BEND_RECOVERY = 5;

/**
 * A koi that can only turn by swimming through a curve. The nose is steered;
 * the body is drawn along the same path, with a wave travelling down it.
 */
export class Koi {
  /** Current spine and unit normals as x, y pairs, nose to tail, in px. */
  readonly spine = new Float32Array((SPINE_SEGMENTS + 1) * 2);
  readonly normals = new Float32Array((SPINE_SEGMENTS + 1) * 2);
  /** Pectoral fin sweep in radians: [left, right]. */
  readonly finAngles: [number, number] = [0, 0];

  cell = REFERENCE_PITCH;
  heading = 0;
  speed = 0;

  /** The body before the swimming wave is added. */
  private readonly joints = new Float32Array((SPINE_SEGMENTS + 1) * 2);
  /** Direction of each segment, never wrapped, so a curl cannot flip over. */
  private readonly angles = new Float64Array(SPINE_SEGMENTS + 1);
  private readonly bends = new Float32Array(SPINE_SEGMENTS + 1);
  private readonly evened = new Float32Array(SPINE_SEGMENTS + 1);

  /** Curve being swum, -1 to 1 of the tightest, and where it is heading. */
  private curve = 0;
  private lean = 0;
  /** Direction of a U-turn under way, or 0. */
  private wayRound = 0;
  private settled = false;
  /** The heading and links, for the body to be eased clear of. */
  private text: Rect | null = null;
  /** Too long to turn above the text, so it keeps to the water beside it. */
  staysBeside = false;

  /** Eases from 0, the drawn pose, to 1, swimming freely. */
  private animation = 0;
  private clock: number;
  private beat: number;
  private effort = 0.3;

  /** Position along its lap, and which way round it goes. */
  private lapAngle: number | null = null;
  private lapWay = 1;

  constructor(
    readonly body: KoiBody,
    readonly temperament: Temperament,
    random: () => number,
  ) {
    this.clock = random() * 100;
    this.beat = random() * Math.PI * 2;
  }

  get x() {
    return this.joints[0];
  }

  get y() {
    return this.joints[1];
  }

  get length() {
    return this.body.length * this.cell;
  }

  /** Points along the middle of the body, nose to tail. */
  get midline(): Vec[] {
    return Array.from({ length: SPINE_SEGMENTS + 1 }, (_, i) => ({
      x: this.joints[i * 2],
      y: this.joints[i * 2 + 1],
    }));
  }

  /** Adopt the exact pose drawn in the reference, centred on a point. */
  pose(centerX: number, centerY: number, cell: number) {
    const { restSpine, width, height } = this.body;
    this.cell = cell;
    const samples = restSpine.length / 2 - 1;
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      const k = Math.round((i / SPINE_SEGMENTS) * samples) * 2;
      this.joints[i * 2] = centerX + (restSpine[k] - width / 2) * cell;
      this.joints[i * 2 + 1] = centerY + (restSpine[k + 1] - height / 2) * cell;
    }
    this.heading = this.jointAngle(1);
    this.angles[0] = this.heading;
    for (let i = 1; i <= SPINE_SEGMENTS; i++) {
      const before = this.angles[i - 1];
      this.angles[i] = before + wrapAngle(this.jointAngle(i) - before);
    }
    this.speed = 0;
    this.curve = 0;
    this.lean = 0;
    this.wayRound = 0;
    this.animation = 0;
    this.lapAngle = null;
    this.shape();
  }

  /** Follow a layout change without restarting the swim. */
  rescale(scaleX: number, scaleY: number, cell: number) {
    const ratio = cell / this.cell;
    const { x, y } = this;
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      this.joints[i * 2] = x * scaleX + (this.joints[i * 2] - x) * ratio;
      this.joints[i * 2 + 1] =
        y * scaleY + (this.joints[i * 2 + 1] - y) * ratio;
    }
    this.speed *= ratio;
    this.cell = cell;
    this.shape();
  }

  /** Whether a point is on, or within a few cells of, this koi. */
  touches({ x, y }: Vec, leeway = 0) {
    return this.nearest(x, y).gap < (9 + leeway) * this.cell;
  }

  /** Forget the lap it was on, to join the next from wherever it is. */
  leaveLap() {
    this.lapAngle = null;
  }

  /** Swim to a point and hover there. */
  swimTo(target: Vec, pond: PondLayout, others: Koi[], dt: number) {
    this.lapAngle = null;
    this.text = this.blockIn(pond);
    // Stay off the edges, where there would be no room to turn away again
    const side = BERTH * this.cell;
    const mark = this.clearOfText(
      {
        x: clamp(target.x, side, pond.width - side),
        y: clamp(target.y, side, Math.max(side, pond.height - side * 0.6)),
      },
      pond,
    );
    const range = Math.hypot(mark.x - this.x, mark.y - this.y) / this.length;
    this.settled = range < (this.settled ? UNSETTLED : SETTLED);
    if (this.settled) {
      this.hover(pond, dt);
      return;
    }
    const facing = this.steer(this.wayTo(mark, pond), pond, others, dt);
    const straight = clamp(range * 0.9, 0.1, HURRY);
    const turning = Math.min(straight, TURNING);
    this.swim(turning + (straight - turning) * facing, pond, dt);
  }

  /** Come to rest, sculling gently. */
  private hover(pond: PondLayout, dt: number) {
    this.bank(0, dt);
    this.swim(0, pond, dt);
  }

  /** Swim lap after lap of an oval, a little different every time. */
  lap(oval: Rect, pond: PondLayout, others: Koi[], dt: number) {
    this.settled = false;
    this.text = this.blockIn(pond);
    const tightest = LAP_RADIUS * this.length;
    const cx = (oval.left + oval.right) / 2;
    const cy = (oval.top + oval.bottom) / 2;
    const breadth = 0.9 + 0.1 * Math.sin(this.clock * 0.11);
    const depth = 0.9 + 0.1 * Math.sin(this.clock * 0.17 + 2);
    const rx = Math.max(tightest, ((oval.right - oval.left) / 2) * breadth);
    const ry = Math.max(tightest, ((oval.bottom - oval.top) / 2) * depth);

    if (this.lapAngle === null) {
      // Join wherever it is, going the way it already faces
      const angle = Math.atan2((this.y - cy) / ry, (this.x - cx) / rx);
      const along =
        -Math.sin(angle) * rx * Math.cos(this.heading) +
        Math.cos(angle) * ry * Math.sin(this.heading);
      this.lapWay = along < 0 ? -1 : 1;
      this.lapAngle = angle;
    }

    // Stay a steady way ahead, however fast the koi comes along behind
    const spot = { x: 0, y: 0 };
    for (let i = 0; i < 90; i++) {
      spot.x = cx + Math.cos(this.lapAngle) * rx;
      spot.y = cy + Math.sin(this.lapAngle) * ry;
      const gap = Math.hypot(spot.x - this.x, spot.y - this.y);
      if (gap > LOOKAHEAD * this.length) break;
      this.lapAngle += this.lapWay * 0.01;
    }
    // The lap itself is clear of the text, so only the edges matter
    this.steer(spot, { ...pond, protectedRects: [] }, others, dt);
    const breath = 1 + 0.18 * Math.sin(this.clock * 0.6);
    this.swim(this.temperament.cruise * breath, pond, dt);
  }

  /** Update the drawn spine: the body plus its swimming wave. */
  shape() {
    const { spine, normals, joints, length } = this;
    spine.set(joints);
    this.updateNormals();
    const strength = (0.32 + 0.68 * this.effort) * length * this.animation;
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      // Hardly any sway at the shoulders, most at the tail
      const s = i / SPINE_SEGMENTS;
      const envelope = 0.012 - 0.045 * s + 0.115 * s * s;
      const offset =
        Math.sin(this.beat - s * Math.PI * WAVES) * envelope * strength;
      spine[i * 2] += normals[i * 2] * offset;
      spine[i * 2 + 1] += normals[i * 2 + 1] * offset;
    }
    this.updateNormals();
  }

  /** Closest point of the body to a point, and how far away it is. */
  nearest(x: number, y: number) {
    let best = { gap: Infinity, x: 0, y: 0 };
    for (let i = 0; i <= SPINE_SEGMENTS; i += 2) {
      const jx = this.joints[i * 2];
      const jy = this.joints[i * 2 + 1];
      const gap = Math.hypot(jx - x, jy - y);
      if (gap < best.gap) best = { gap, x: jx, y: jy };
    }
    return best;
  }

  /**
   * Pick the curve that leads to a point, then lean into it. Returns how
   * squarely the koi faces the point, 0-1.
   */
  private steer(target: Vec, pond: PondLayout, others: Koi[], dt: number) {
    const dx = target.x - this.x;
    const dy = target.y - this.y;
    const distance = Math.hypot(dx, dy);
    const bearing = Math.atan2(dy, dx) - this.heading;
    const facing = Math.max(0, Math.cos(bearing)) ** 2;
    let off = wrapAngle(
      bearing + this.veer(others) * Math.min(1, distance / this.length),
    );

    // Commit to one way round, through open water rather than off an edge
    if (Math.abs(off) < 1) this.wayRound = 0;
    else if (Math.abs(off) > 1.8 && !this.wayRound) {
      const way = Math.sign(off) || 1;
      const awkward = this.outside(pond, -way) + 4 * this.cell;
      this.wayRound = awkward < this.outside(pond, way) ? -way : way;
    }
    if (this.wayRound && off * this.wayRound < 0) {
      off += this.wayRound * Math.PI * 2;
    }

    const radius = TURN_RADIUS * this.length;
    const reach = clamp(distance, 0.25 * this.length, 0.7 * this.length);
    let curve =
      Math.abs(off) > Math.PI / 2
        ? Math.sign(off)
        : clamp((2 * Math.sin(off) * radius) / reach, -1, 1);

    // Too close alongside to turn onto: carry on past, then come about
    const way = Math.sign(off);
    const hub = {
      x: this.x - Math.sin(this.heading) * radius * way,
      y: this.y + Math.cos(this.heading) * radius * way,
    };
    if (
      this.lapAngle === null &&
      Math.abs(off) > 0.5 &&
      Math.hypot(target.x - hub.x, target.y - hub.y) < radius * 0.9
    ) {
      curve = 0;
    }

    this.bank(this.shyFromEdges(curve, pond), dt);
    return facing;
  }

  /** The heading and links, with the water above if there is no turning in it. */
  private blockIn(pond: PondLayout): Rect | null {
    const block = textBlock(pond, TURN_RADIUS * 2 * this.length);
    return block && this.staysBeside && block.right !== Infinity
      ? { ...block, top: -Infinity }
      : block;
  }

  /** The heading and links with room around them, which koi keep out of. */
  private textIn(pond: PondLayout): Rect | null {
    const block = this.blockIn(pond);
    if (!block) return null;
    const room = TEXT_BERTH * this.cell;
    return { ...block, top: block.top - room, right: block.right + room };
  }

  /** The nearest point to one over the text that is in open water. */
  private clearOfText(point: Vec, pond: PondLayout): Vec {
    const text = this.textIn(pond);
    if (!text || point.y <= text.top || point.x >= text.right) return point;
    return text.right - point.x < point.y - text.top
      ? { x: text.right, y: point.y }
      : { x: point.x, y: text.top };
  }

  /** Where to aim for to reach a point: round the corner of the text. */
  private wayTo(point: Vec, pond: PondLayout): Vec {
    const text = this.textIn(pond);
    if (!text || text.right === Infinity || this.staysBeside) return point;
    const above = (p: Vec) => p.y <= text.top + 1;
    const beside = (p: Vec) => p.x >= text.right - 1;
    if ((above(this) && above(point)) || (beside(this) && beside(point))) {
      return point;
    }
    // Near enough to the corner to turn for the mark itself
    const corner = { x: text.right, y: text.top };
    if (Math.hypot(corner.x - this.x, corner.y - this.y) < 0.4 * this.length) {
      return point;
    }
    // Which side of the corner the straight line passes
    const dx = point.x - this.x;
    const dy = point.y - this.y;
    const t = clamp((text.right - this.x) / (dx || 1), 0, 1);
    return this.y + dy * t <= text.top ? point : corner;
  }

  /** How far into the text a point is, and the way out of it. */
  private outOfText(x: number, y: number, text: Rect | null, room = 0): Vec {
    if (!text) return { x: 0, y: 0 };
    const up = y + room - text.top;
    const across = text.right + room - x;
    if (up <= 0 || across <= 0) return { x: 0, y: 0 };
    return across < up ? { x: across, y: 0 } : { x: 0, y: -up };
  }

  /** Ease into a curve in two stages, so turns swell and fade. */
  private bank(curve: number, dt: number) {
    this.lean = ease(this.lean, curve, TURN_EASE, dt);
    this.curve = ease(this.curve, this.lean, TURN_EASE, dt);
  }

  /** How far a U-turn one way would stray over the edges. */
  private outside(pond: PondLayout, way: number) {
    const radius = TURN_RADIUS * this.length;
    const x =
      this.x + (Math.cos(this.heading) - Math.sin(this.heading) * way) * radius;
    const y =
      this.y + (Math.sin(this.heading) + Math.cos(this.heading) * way) * radius;
    const room = BERTH * this.cell;
    const text = this.outOfText(x, y, this.textIn(pond));
    return (
      Math.hypot(text.x, text.y) +
      Math.max(0, room - y) * 2 +
      Math.max(0, room - x, x + room - pond.width) +
      Math.max(0, y + room * 0.5 - pond.height)
    );
  }

  /** Bend the curve inward when the water ahead runs out. */
  private shyFromEdges(curve: number, pond: PondLayout) {
    const cos = Math.cos(this.heading);
    const sin = Math.sin(this.heading);
    const reach = TURN_RADIUS * 1.1 * this.length;
    const x = this.x + cos * reach;
    const y = this.y + sin * reach;
    const room = BERTH * this.cell;
    const inward = {
      x: Math.max(0, room * 0.7 - x) - Math.max(0, x + room * 0.7 - pond.width),
      y: Math.max(0, room - y) - Math.max(0, y + room * 0.3 - pond.height),
    };
    const text = this.outOfText(x, y, this.textIn(pond));
    // Better to brush the text than to leave the pond
    if (!inward.x && !inward.y) {
      inward.x = text.x;
      inward.y = text.y;
    }
    const depth = Math.hypot(inward.x, inward.y);
    if (!depth || cos * inward.x + sin * inward.y > 0) return curve;
    const cross = cos * inward.y - sin * inward.x;
    // Nose-on to an edge, either way will do: keep turning the same way
    const way =
      Math.abs(cross) > depth * 0.15
        ? Math.sign(cross)
        : Math.sign(this.curve) || 1;
    const urgency = Math.min(1, depth / (0.22 * this.length));
    return curve + (way - curve) * urgency;
  }

  /** Angle to bear away by, to swim round another koi just ahead. */
  private veer(others: Koi[]) {
    let turn = 0;
    const cos = Math.cos(this.heading);
    const sin = Math.sin(this.heading);
    for (const other of others) {
      for (const reach of [8, 20, 32]) {
        const x = this.x + cos * reach * this.cell;
        const y = this.y + sin * reach * this.cell;
        const near = other.nearest(x, y);
        const closeness = 1 - near.gap / (ELBOW_ROOM * this.cell);
        if (closeness <= 0) continue;
        const side = (near.x - this.x) * -sin + (near.y - this.y) * cos;
        turn -= Math.tanh(side / (4 * this.cell)) * closeness * 0.6;
      }
    }
    return clamp(turn, -1, 1);
  }

  /** Move along the curve at an eased speed, in body lengths per second. */
  private swim(lengthsPerSecond: number, pond: PondLayout, dt: number) {
    this.clock += dt;
    this.animation = ease(this.animation, 1, 0.8, dt);
    const wanted = lengthsPerSecond * this.length;
    this.speed = ease(this.speed, wanted, wanted > this.speed ? 0.9 : 0.5, dt);

    const travelled = this.speed * dt;
    const turned = (this.curve * travelled) / (TURN_RADIUS * this.length);
    const course = this.heading + turned / 2;
    this.heading += turned;
    this.joints[0] += Math.cos(course) * travelled;
    this.joints[1] += Math.sin(course) * travelled;
    this.drawBodyAlong(
      { x: Math.cos(course) * travelled, y: Math.sin(course) * travelled },
      dt,
    );
    this.keepBelowTop(dt);
    this.keepBetweenSides(pond.width, dt);
    this.keepOffText(dt);
    this.beatTail(wanted, dt);
  }

  /** Each joint trails the one before it, as far as the body can bend. */
  private drawBodyAlong(moved: Vec, dt: number) {
    const { joints, angles, bends, evened } = this;
    const segment = this.length / SPINE_SEGMENTS;
    const recovery = Math.exp(-dt / BEND_RECOVERY);
    const give = 1 - Math.exp(-dt / BEND_GIVE);
    let previous = this.heading;
    for (let i = 1; i <= SPINE_SEGMENTS; i++) {
      const cos = Math.cos(angles[i]);
      const sin = Math.sin(angles[i]);
      const along = moved.x * cos + moved.y * sin;
      const across = moved.y * cos - moved.x * sin;
      // Never less than a full segment, or wobbles would grow down the body
      const swing = Math.atan2(across, segment + Math.max(0, along));
      // Muscle and water give way gradually rather than snapping across
      const bend = angles[i] - angles[i - 1];
      // Stiffens toward its limit rather than stopping dead against it
      const drawn =
        JOINT_LIMIT * Math.tanh((angles[i] + swing - previous) / JOINT_LIMIT);
      bends[i] = (bend + (drawn - bend) * give) * recovery;
      previous += bends[i];
      // How far this joint has moved, which draws the next one after it
      moved.x += segment * (cos - Math.cos(previous));
      moved.y += segment * (sin - Math.sin(previous));
    }

    // Even the bends out along the body so it never kinks
    const spread = (1 - Math.exp(-dt / BEND_SPREAD)) * 0.5;
    for (let pass = 0; pass < 4; pass++) {
      evened.set(bends);
      for (let i = 1; i <= SPINE_SEGMENTS; i++) {
        const before = evened[Math.max(1, i - 1)];
        const after = evened[Math.min(SPINE_SEGMENTS, i + 1)];
        bends[i] += ((before + after) / 2 - evened[i]) * spread;
      }
    }

    previous = this.heading;
    angles[0] = previous;
    for (let i = 1; i <= SPINE_SEGMENTS; i++) {
      previous += bends[i];
      angles[i] = previous;
      joints[i * 2] = joints[i * 2 - 2] - Math.cos(previous) * segment;
      joints[i * 2 + 1] = joints[i * 2 - 1] - Math.sin(previous) * segment;
    }
  }

  /** A last resort: ease the whole body out from behind the text. */
  private keepOffText(dt: number) {
    const { joints, cell } = this;
    let push = { x: 0, y: 0 };
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      const out = this.outOfText(
        joints[i * 2],
        joints[i * 2 + 1],
        this.text,
        TOP_ROOM[i] * cell,
      );
      if (Math.hypot(out.x, out.y) > Math.hypot(push.x, push.y)) push = out;
    }
    const give = 1 - Math.exp(-dt / 0.15);
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      joints[i * 2] += push.x * give;
      joints[i * 2 + 1] += push.y * give;
    }
  }

  /** A last resort: ease the whole body down before the top cuts it off. */
  private keepBelowTop(dt: number) {
    const { joints, cell } = this;
    let over = 0;
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      over = Math.max(over, TOP_ROOM[i] * cell - joints[i * 2 + 1]);
    }
    const shift = over * (1 - Math.exp(-dt / 0.15));
    for (let i = 0; i <= SPINE_SEGMENTS; i++) joints[i * 2 + 1] += shift;
  }

  /** A last resort: ease the whole body back in from the sides. */
  private keepBetweenSides(width: number, dt: number) {
    const { joints, cell } = this;
    const room = SIDE_ROOM * cell;
    let shift = 0;
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      const x = joints[i * 2];
      const back = Math.max(0, room - x) - Math.max(0, x + room - width);
      if (Math.abs(back) > Math.abs(shift)) shift = back;
    }
    shift *= 1 - Math.exp(-dt / 0.5);
    for (let i = 0; i <= SPINE_SEGMENTS; i++) joints[i * 2] += shift;
  }

  /**
   * The tail beats as fast as the speed calls for, so that the koi pushes
   * itself along rather than gliding over the page. Fins fold back at speed.
   */
  private beatTail(wanted: number, dt: number) {
    const speed = this.speed / this.length;
    const push = Math.max(0, wanted / this.length - speed);
    const effort = Math.min(1, speed * 0.9 + push * 0.8);
    this.effort = ease(this.effort, effort, 0.5, dt);
    this.beat += dt * Math.PI * 2 * (0.32 + 1.1 * this.effort);

    const scull = Math.sin(this.clock * 1.3) * 0.09;
    const glide = Math.sin(this.clock * 0.8 + 1) * 0.05;
    const open = 0.12 - 0.3 * this.effort;
    const brace = this.curve * 0.12;
    this.finAngles[0] = (open + scull + glide - brace) * this.animation;
    this.finAngles[1] = (open + scull - glide + brace) * this.animation;
  }

  private jointAngle(i: number) {
    return Math.atan2(
      this.joints[i * 2 - 1] - this.joints[i * 2 + 1],
      this.joints[i * 2 - 2] - this.joints[i * 2],
    );
  }

  private updateNormals() {
    const { spine, normals } = this;
    for (let i = 0; i <= SPINE_SEGMENTS; i++) {
      const a = Math.max(0, i - 1) * 2;
      const b = Math.min(SPINE_SEGMENTS, i + 1) * 2;
      const dx = spine[b] - spine[a];
      const dy = spine[b + 1] - spine[a + 1];
      const size = Math.hypot(dx, dy) || 1;
      normals[i * 2] = -dy / size;
      normals[i * 2 + 1] = dx / size;
    }
  }
}
