import { describe, expect, it, vi } from 'vitest';
import { FrameRateGovernor, detectTier } from '../src/scene/quality';
import { morphProgress, readingDepth } from '../src/scene/scrollDriver';
import { SCENE_SECTIONS } from '../src/scene/sections';
import {
  SHAPE_RADIUS,
  blocksShape,
  coreShape,
  galaxyShape,
  glyphShape,
  helixShape,
  mulberry32,
  shufflePoints,
  starShape,
} from '../src/scene/shapes';

const GENERATORS = { coreShape, blocksShape, helixShape, galaxyShape, starShape };

describe('shape generators', () => {
  for (const [name, generate] of Object.entries(GENERATORS)) {
    it(`${name} returns exactly count points, finite and bounded`, () => {
      const count = 2000;
      const points = generate(count, mulberry32(7));
      expect(points).toBeInstanceOf(Float32Array);
      expect(points.length).toBe(count * 3);
      let maxRadius = 0;
      for (let i = 0; i < points.length; i += 3) {
        expect(Number.isFinite(points[i] + points[i + 1] + points[i + 2])).toBe(true);
        maxRadius = Math.max(maxRadius, Math.hypot(points[i], points[i + 1], points[i + 2]));
      }
      expect(maxRadius).toBeLessThan(SHAPE_RADIUS * 1.4);
    });

    it(`${name} is deterministic for a given seed`, () => {
      expect(generate(300, mulberry32(42))).toEqual(generate(300, mulberry32(42)));
    });
  }

  it('glyphShape needs a browser canvas and returns null in Node', () => {
    expect(glyphShape('C#', 100, mulberry32(1), { font: 'sans-serif', maxWidth: 3, maxHeight: 2, depth: 0.1, outline: 0.3 })).toBeNull();
  });

  it('shufflePoints keeps every xyz triple', () => {
    const points = new Float32Array([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const key = (p: Float32Array) => [0, 3, 6].map((i) => `${p[i]},${p[i + 1]},${p[i + 2]}`).sort();
    expect(key(shufflePoints(points.slice(), mulberry32(3)))).toEqual(key(points));
  });

  it('configures one known shape per section', () => {
    expect(SCENE_SECTIONS.map((s) => s.shape)).toEqual(['core', 'csharp', 'blocks', 'helix', 'galaxy', 'star', 'at']);
  });
});

describe('scroll → morph', () => {
  const tops = [0, 1000, 2000];
  const vh = 800;

  it('is 0 at the top and completes when the next section reaches 40% of the viewport', () => {
    expect(morphProgress(tops, 0, vh)).toBe(0);
    expect(morphProgress(tops, 200, vh)).toBe(0); // next section top at the viewport bottom
    expect(morphProgress(tops, 440, vh)).toBeCloseTo(0.5); // halfway through the transition zone
    expect(morphProgress(tops, 680, vh)).toBe(1); // top at 40%
    expect(morphProgress(tops, 5000, vh)).toBe(2);
  });

  it('never decreases while scrolling down (and is therefore reversible)', () => {
    let last = -1;
    for (let y = 0; y <= 2500; y += 25) {
      const m = morphProgress(tops, y, vh);
      expect(m).toBeGreaterThanOrEqual(last);
      last = m;
    }
  });

  it('dims after the intro on wide screens and earlier on narrow ones', () => {
    const intro = { top: 1300, bottom: 1700 };
    expect(readingDepth(intro, 1000, vh, true)).toBe(0);
    expect(readingDepth(intro, 1700, vh, true)).toBe(1);
    expect(readingDepth(intro, 860, vh, false)).toBe(0);
    expect(readingDepth(intro, 1100, vh, false)).toBe(1);
  });
});

describe('quality', () => {
  it('detects tiers from device signals', () => {
    expect(detectTier({ width: 1440, coarsePointer: false, cores: 8 })).toBe('high');
    expect(detectTier({ width: 1024, coarsePointer: false, cores: 8 })).toBe('medium');
    expect(detectTier({ width: 1440, coarsePointer: false, cores: 8, memory: 4 })).toBe('low');
    expect(detectTier({ width: 390, coarsePointer: true, cores: 8 })).toBe('low');
  });

  it('steps down after three slow seconds, at most three times', () => {
    const onStepDown = vi.fn();
    const governor = new FrameRateGovernor(onStepDown);
    const run = (fps: number, seconds: number) => {
      for (let i = 0; i < fps * seconds; i++) governor.tick(1 / fps);
    };
    run(60, 10);
    expect(onStepDown).not.toHaveBeenCalled();
    run(30, 6);
    expect(onStepDown).toHaveBeenCalledTimes(1);
    expect(onStepDown).toHaveBeenLastCalledWith(1);
    run(20, 60);
    expect(onStepDown).toHaveBeenCalledTimes(3);
  });
});
