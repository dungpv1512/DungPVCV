/**
 * Device quality tiers and the frame-rate governor.
 * Spec: openspec/specs/particle-scene → "Adaptive quality".
 */

export type QualityTier = 'high' | 'medium' | 'low';

export interface QualitySettings {
  tier: QualityTier;
  /** Number of particles (identical for every shape). */
  count: number;
  maxPixelRatio: number;
}

const SETTINGS: Record<QualityTier, Omit<QualitySettings, 'tier'>> = {
  high: { count: 18000, maxPixelRatio: 1.75 },
  medium: { count: 12000, maxPixelRatio: 1.5 },
  low: { count: 7000, maxPixelRatio: 1.25 },
};

export interface DeviceSignals {
  width: number;
  coarsePointer: boolean;
  cores: number;
  /** GB, when the browser exposes navigator.deviceMemory. */
  memory?: number;
}

export function detectTier(s: DeviceSignals): QualityTier {
  if (s.coarsePointer || s.width < 768 || s.cores <= 4 || (s.memory !== undefined && s.memory <= 4)) return 'low';
  if (s.cores >= 8 && s.width >= 1200) return 'high';
  return 'medium';
}

export function qualityFor(tier: QualityTier): QualitySettings {
  return { tier, ...SETTINGS[tier] };
}

export function readDeviceSignals(): DeviceSignals {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return {
    width: window.innerWidth,
    coarsePointer: window.matchMedia('(pointer: coarse)').matches,
    cores: nav.hardwareConcurrency || 4,
    memory: nav.deviceMemory,
  };
}

/**
 * Calls `onStepDown(step)` when the frame rate stays below `threshold` for
 * `slowSeconds` consecutive one-second windows (after a warm-up), at most `maxSteps` times.
 */
export class FrameRateGovernor {
  private frames = 0;
  private elapsed = 0;
  private slow = 0;
  private steps = 0;
  private warmup: number;

  constructor(
    private readonly onStepDown: (step: number) => void,
    private readonly threshold = 45,
    private readonly slowSeconds = 3,
    private readonly maxSteps = 3,
    warmupSeconds = 2,
  ) {
    this.warmup = warmupSeconds;
  }

  /** Restart measuring (e.g. after the tab becomes visible again). */
  reset(warmupSeconds = 1.5): void {
    this.frames = 0;
    this.elapsed = 0;
    this.slow = 0;
    this.warmup = warmupSeconds;
  }

  tick(dt: number): void {
    if (this.steps >= this.maxSteps) return;
    if (this.warmup > 0) {
      this.warmup -= dt;
      return;
    }
    this.frames++;
    this.elapsed += dt;
    if (this.elapsed < 1) return;
    const fps = this.frames / this.elapsed;
    this.frames = 0;
    this.elapsed = 0;
    if (fps >= this.threshold) {
      this.slow = 0;
      return;
    }
    if (++this.slow >= this.slowSeconds) {
      this.steps++;
      this.reset();
      this.onStepDown(this.steps);
    }
  }
}
