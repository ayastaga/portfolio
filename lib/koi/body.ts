import { KOI_PALETTE, type KoiArtwork } from "./artwork";

/** Number of segments in a deformable spine. */
export const SPINE_SEGMENTS = 36;

/** Lateral distance (cells) at which the body ends and a fin begins. */
const FIN_ROOT = 5.8;

/**
 * Artwork re-expressed relative to its own midline: every dot keeps a fixed
 * distance along the spine and a fixed offset from it, so markings travel with
 * the body however the spine bends. Units are lattice cells.
 */
export interface KoiBody {
  length: number;
  width: number;
  height: number;
  /** Evenly spaced midline of the drawn pose, nose to tail, as x, y pairs. */
  restSpine: Float32Array;
  count: number;
  along: Float32Array;
  across: Float32Array;
  /** 0 on the body, rising to 1 toward the tip of a pectoral fin. */
  fin: Float32Array;
  finHinge: number;
  /** Dots are sorted by colour; each group is a contiguous run. */
  groups: { color: string; start: number; end: number }[];
}

const REST_SAMPLES = 144;

const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function resampleSpine(points: KoiArtwork["spine"]) {
  // Catmull-Rom through the control points, then even arc-length spacing
  const dense: [number, number][] = [];
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))];
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < 32; k++) {
      const t = k / 32;
      const axis = (a: 0 | 1) =>
        0.5 *
        (2 * p1[a] +
          (p2[a] - p0[a]) * t +
          (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t +
          (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t * t * t);
      dense.push([axis(0), axis(1)]);
    }
  }
  const last = points[points.length - 1];
  dense.push([last[0], last[1]]);

  const cumulative = [0];
  for (let i = 1; i < dense.length; i++) {
    cumulative.push(
      cumulative[i - 1] +
        Math.hypot(
          dense[i][0] - dense[i - 1][0],
          dense[i][1] - dense[i - 1][1],
        ),
    );
  }
  const length = cumulative[cumulative.length - 1];

  const spine = new Float32Array((REST_SAMPLES + 1) * 2);
  let j = 0;
  for (let i = 0; i <= REST_SAMPLES; i++) {
    const target = (i / REST_SAMPLES) * length;
    while (j < dense.length - 2 && cumulative[j + 1] < target) j++;
    const t = (target - cumulative[j]) / (cumulative[j + 1] - cumulative[j]);
    spine[i * 2] = dense[j][0] + (dense[j + 1][0] - dense[j][0]) * t;
    spine[i * 2 + 1] = dense[j][1] + (dense[j + 1][1] - dense[j][1]) * t;
  }
  return { spine, length };
}

/** Closest point on the midline; the end segments extend past nose and tail. */
function project(spine: Float32Array, length: number, x: number, y: number) {
  const step = length / REST_SAMPLES;
  let best = { distance: Infinity, along: 0, across: 0 };
  for (let i = 0; i < REST_SAMPLES; i++) {
    const ax = spine[i * 2];
    const ay = spine[i * 2 + 1];
    const tx = (spine[i * 2 + 2] - ax) / step;
    const ty = (spine[i * 2 + 3] - ay) / step;
    let t = (x - ax) * tx + (y - ay) * ty;
    if (i > 0) t = Math.max(0, t);
    if (i < REST_SAMPLES - 1) t = Math.min(step, t);
    const dx = x - (ax + tx * t);
    const dy = y - (ay + ty * t);
    const distance = Math.hypot(dx, dy);
    if (distance < best.distance) {
      best = { distance, along: i * step + t, across: dy * tx - dx * ty };
    }
  }
  return best;
}

export function buildKoiBody(art: KoiArtwork): KoiBody {
  const { spine, length } = resampleSpine(art.spine);
  const [finStart, finEnd] = art.fins;

  const dots: { along: number; across: number; fin: number; color: string }[] =
    [];
  art.rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const color = KOI_PALETTE[row[x] as keyof typeof KOI_PALETTE];
      if (!color) continue;
      const { along, across } = project(spine, length, x, y);
      const fin =
        smoothstep(FIN_ROOT, FIN_ROOT + 5, Math.abs(across)) *
        smoothstep(finStart, finStart + 3, along) *
        (1 - smoothstep(finEnd - 3, finEnd, along));
      dots.push({ along, across, fin, color });
    }
  });

  const groups: KoiBody["groups"] = [];
  const sorted = Object.values(KOI_PALETTE).flatMap((color) =>
    dots.filter((dot) => dot.color === color),
  );
  sorted.forEach((dot, i) => {
    const group = groups[groups.length - 1];
    if (group?.color === dot.color) group.end = i + 1;
    else groups.push({ color: dot.color, start: i, end: i + 1 });
  });

  return {
    length,
    width: Math.max(...art.rows.map((row) => row.length)) - 1,
    height: art.rows.length - 1,
    restSpine: spine,
    count: sorted.length,
    along: Float32Array.from(sorted, (dot) => dot.along),
    across: Float32Array.from(sorted, (dot) => dot.across),
    fin: Float32Array.from(sorted, (dot) => dot.fin),
    finHinge: finStart + 3,
    groups,
  };
}
