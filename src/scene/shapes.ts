/**
 * Particle shape generators. Every generator returns exactly `count` points
 * (Float32Array of length count × 3) so any shape can morph into any other.
 * Geometric shapes are pure and deterministic (seeded RNG) and unit-tested;
 * glyph shapes sample text drawn on an offscreen 2D canvas (browser only).
 * Spec: openspec/specs/particle-scene → "One shape per section".
 */

export type Rng = () => number;

/** Shapes roughly fit inside a sphere of this radius (world units, before scaling). */
export const SHAPE_RADIUS = 1.6;

/** Small, fast, seedable PRNG (mulberry32). */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Standard normal sample (Box–Muller). */
export function gaussian(rng: Rng): number {
  let u = 0;
  while (u === 0) u = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng());
}

function randomUnit(rng: Rng): [number, number, number] {
  const z = rng() * 2 - 1;
  const t = rng() * Math.PI * 2;
  const r = Math.sqrt(1 - z * z);
  return [r * Math.cos(t), r * Math.sin(t), z];
}

/** In-place Fisher–Yates shuffle of xyz triples (so draw-range subsets stay uniform). */
export function shufflePoints(points: Float32Array, rng: Rng): Float32Array {
  for (let i = points.length / 3 - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    for (let k = 0; k < 3; k++) {
      const tmp = points[i * 3 + k];
      points[i * 3 + k] = points[j * 3 + k];
      points[j * 3 + k] = tmp;
    }
  }
  return points;
}

/** Hero: energy core — Fibonacci sphere shell + dense nucleus + tilted orbit ring. */
export function coreShape(count: number, rng: Rng): Float32Array {
  const out = new Float32Array(count * 3);
  const shell = Math.floor(count * 0.64);
  const nucleus = Math.floor(count * 0.12);
  const golden = Math.PI * (3 - Math.sqrt(5));
  let o = 0;
  for (let i = 0; i < shell; i++) {
    const y = 1 - ((i + 0.5) / shell) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = i * golden;
    const radius = 1.1 + gaussian(rng) * 0.025;
    out[o++] = Math.cos(theta) * r * radius + gaussian(rng) * 0.008;
    out[o++] = y * radius + gaussian(rng) * 0.008;
    out[o++] = Math.sin(theta) * r * radius + gaussian(rng) * 0.008;
  }
  for (let i = 0; i < nucleus; i++) {
    const [x, y, z] = randomUnit(rng);
    const radius = 0.48 * Math.pow(rng(), 1.8);
    out[o++] = x * radius;
    out[o++] = y * radius;
    out[o++] = z * radius;
  }
  const tiltX = 1.2;
  const tiltZ = 0.35;
  for (let i = shell + nucleus; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const radius = 1.6 + gaussian(rng) * 0.035;
    let x = Math.cos(a) * radius;
    let y = gaussian(rng) * 0.02;
    let z = Math.sin(a) * radius;
    [y, z] = [y * Math.cos(tiltX) - z * Math.sin(tiltX), y * Math.sin(tiltX) + z * Math.cos(tiltX)];
    [x, y] = [x * Math.cos(tiltZ) - y * Math.sin(tiltZ), x * Math.sin(tiltZ) + y * Math.cos(tiltZ)];
    out[o++] = x;
    out[o++] = y;
    out[o++] = z;
  }
  return shufflePoints(out, rng);
}

/** Skills: 3×3×3 lattice of cubes ("building blocks"), edges emphasised. */
export function blocksShape(count: number, rng: Rng): Float32Array {
  const out = new Float32Array(count * 3);
  const step = 0.76;
  const half = 0.25;
  const centers: Array<[number, number, number]> = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) if (x || y || z) centers.push([x * step, y * step, z * step]);

  for (let i = 0; i < count; i++) {
    const c = centers[Math.floor(rng() * centers.length)];
    const axis = Math.floor(rng() * 3);
    const p: [number, number, number] = [0, 0, 0];
    if (rng() < 0.74) {
      // edge: one coordinate free, the other two on ±half
      p[axis] = (rng() * 2 - 1) * half;
      p[(axis + 1) % 3] = rng() < 0.5 ? -half : half;
      p[(axis + 2) % 3] = rng() < 0.5 ? -half : half;
    } else {
      // face: one coordinate on ±half, the other two free
      p[axis] = rng() < 0.5 ? -half : half;
      p[(axis + 1) % 3] = (rng() * 2 - 1) * half;
      p[(axis + 2) % 3] = (rng() * 2 - 1) * half;
    }
    out[i * 3] = c[0] + p[0] + gaussian(rng) * 0.004;
    out[i * 3 + 1] = c[1] + p[1] + gaussian(rng) * 0.004;
    out[i * 3 + 2] = c[2] + p[2] + gaussian(rng) * 0.004;
  }
  return out;
}

/** Experience: DNA-like double helix with rungs and a little dust. */
export function helixShape(count: number, rng: Rng): Float32Array {
  const out = new Float32Array(count * 3);
  const turns = 2.6;
  const height = 3.1;
  const radius = 0.72;
  const rungs = 28;
  const strandN = Math.floor(count * 0.6);
  const rungN = Math.floor(count * 0.28);
  let o = 0;
  for (let i = 0; i < strandN; i++) {
    const t = rng();
    const angle = t * turns * Math.PI * 2 + (i % 2) * Math.PI;
    out[o++] = Math.cos(angle) * radius + gaussian(rng) * 0.035;
    out[o++] = (t - 0.5) * height + gaussian(rng) * 0.02;
    out[o++] = Math.sin(angle) * radius + gaussian(rng) * 0.035;
  }
  for (let i = 0; i < rungN; i++) {
    const k = Math.floor(rng() * rungs);
    const t = (k + 0.5) / rungs;
    const angle = t * turns * Math.PI * 2;
    const u = 1 - 2 * rng();
    out[o++] = Math.cos(angle) * radius * u + gaussian(rng) * 0.012;
    out[o++] = (t - 0.5) * height + gaussian(rng) * 0.012;
    out[o++] = Math.sin(angle) * radius * u + gaussian(rng) * 0.012;
  }
  for (let i = strandN + rungN; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const r = 0.3 + Math.sqrt(rng()) * 1.0;
    out[o++] = Math.cos(a) * r;
    out[o++] = (rng() - 0.5) * height * 1.05;
    out[o++] = Math.sin(a) * r;
  }
  return shufflePoints(out, rng);
}

/** Projects: three-armed spiral galaxy with a bright bulge (disc in the XZ plane). */
export function galaxyShape(count: number, rng: Rng): Float32Array {
  const out = new Float32Array(count * 3);
  const arms = 3;
  const maxRadius = 1.7;
  const twist = 1.9;
  const bulge = Math.floor(count * 0.14);
  let o = 0;
  for (let i = 0; i < count - bulge; i++) {
    const r = maxRadius * Math.pow(rng(), 1.35) + 0.05;
    const angle = ((i % arms) / arms) * Math.PI * 2 + r * twist;
    const spread = 0.3 * (0.35 + r / maxRadius);
    const jitter = () => Math.pow(rng(), 2.6) * (rng() < 0.5 ? 1 : -1) * spread;
    out[o++] = Math.cos(angle) * r + jitter();
    out[o++] = jitter() * 0.35;
    out[o++] = Math.sin(angle) * r + jitter();
  }
  for (let i = 0; i < bulge; i++) {
    out[o++] = gaussian(rng) * 0.2;
    out[o++] = gaussian(rng) * 0.11;
    out[o++] = gaussian(rng) * 0.2;
  }
  return shufflePoints(out, rng);
}

function pointInPolygon(poly: ReadonlyArray<[number, number]>, x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Honors: extruded five-pointed star with crisp outlines. */
export function starShape(count: number, rng: Rng): Float32Array {
  const out = new Float32Array(count * 3);
  const tips = 5;
  const outer = 1.55;
  const inner = 0.66;
  const depth = 0.17;
  const poly: Array<[number, number]> = [];
  for (let k = 0; k < tips * 2; k++) {
    const r = k % 2 ? inner : outer;
    const a = Math.PI / 2 + (k * Math.PI) / tips;
    poly.push([Math.cos(a) * r, Math.sin(a) * r - 0.08]);
  }
  const edges = poly.map((p, i) => {
    const q = poly[(i + 1) % poly.length];
    return { p, q, len: Math.hypot(q[0] - p[0], q[1] - p[1]) };
  });
  const perimeter = edges.reduce((n, e) => n + e.len, 0);
  const onPerimeter = (): [number, number] => {
    let d = rng() * perimeter;
    for (const e of edges) {
      if (d <= e.len) {
        const t = d / e.len;
        return [e.p[0] + (e.q[0] - e.p[0]) * t, e.p[1] + (e.q[1] - e.p[1]) * t];
      }
      d -= e.len;
    }
    return edges[0].p;
  };
  for (let i = 0; i < count; i++) {
    const roll = rng();
    let x: number;
    let y: number;
    let z: number;
    if (roll < 0.34) {
      [x, y] = onPerimeter();
      z = rng() < 0.5 ? -depth : depth;
    } else if (roll < 0.48) {
      [x, y] = onPerimeter();
      z = (rng() * 2 - 1) * depth;
    } else {
      do {
        x = (rng() * 2 - 1) * outer;
        y = (rng() * 2 - 1) * outer;
      } while (!pointInPolygon(poly, x, y));
      z = (rng() < 0.5 ? -depth : depth) + gaussian(rng) * 0.01;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

export interface GlyphOptions {
  /** CSS font family list used to draw the glyphs. */
  font: string;
  maxWidth: number;
  maxHeight: number;
  /** Half thickness of the extruded text. */
  depth: number;
  /** Share of particles placed on glyph outlines (crisper edges). */
  outline: number;
}

/**
 * Samples `text` drawn on an offscreen canvas. Returns null outside the browser
 * or when nothing could be drawn (caller falls back to a geometric shape).
 */
export function glyphShape(text: string, count: number, rng: Rng, opts: GlyphOptions): Float32Array | null {
  if (typeof document === 'undefined') return null;
  const W = 720;
  const H = 420;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  let size = 340;
  ctx.font = `700 ${size}px ${opts.font}`;
  const measured = ctx.measureText(text).width;
  if (measured > W * 0.9) {
    size = Math.floor((size * W * 0.9) / measured);
    ctx.font = `700 ${size}px ${opts.font}`;
  }
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, H / 2);

  const { data } = ctx.getImageData(0, 0, W, H);
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && data[(y * W + x) * 4 + 3] > 127;
  const filled: number[] = [];
  const edge: number[] = [];
  let minX = W;
  let minY = H;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (!on(x, y)) continue;
      const idx = y * W + x;
      filled.push(idx);
      if (!on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1)) edge.push(idx);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (filled.length < 50) return null;

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const scale = Math.min(opts.maxWidth / bw, opts.maxHeight / bh);
  const cx = minX + bw / 2;
  const cy = minY + bh / 2;
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const fromEdge = edge.length > 0 && rng() < opts.outline;
    const pool = fromEdge ? edge : filled;
    const idx = pool[Math.floor(rng() * pool.length)];
    const px = (idx % W) + rng();
    const py = Math.floor(idx / W) + rng();
    out[i * 3] = (px - cx) * scale;
    out[i * 3 + 1] = -(py - cy) * scale;
    out[i * 3 + 2] = fromEdge ? (rng() < 0.5 ? -1 : 1) * opts.depth : (rng() * 2 - 1) * opts.depth;
  }
  return out;
}
