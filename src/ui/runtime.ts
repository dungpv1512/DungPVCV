/** Shared browser-side helpers: runtime strings, visibility observer, live-region announcements. */
import type { DurationLabels } from '../data/derive';

export interface RuntimeData {
  phrases: string[];
  labels: {
    present: string;
    copied: string;
    copy: string;
    projectShownOne: string;
    projectsShownMany: string;
    duration: DurationLabels;
  };
  /** Section id → short label (HUD). */
  sections: Record<string, string>;
}

const FALLBACK: RuntimeData = {
  phrases: [],
  labels: {
    present: 'Present',
    copied: 'Copied!',
    copy: 'Copy',
    projectShownOne: '1 project shown',
    projectsShownMany: '{n} projects shown',
    duration: { year: 'yr', years: 'yrs', month: 'mo', months: 'mos' },
  },
  sections: {},
};

/** Reads the JSON island rendered by src/render/layout.ts → renderRuntimeData(). */
export function readRuntime(): RuntimeData {
  const el = document.getElementById('cv-runtime');
  if (!el?.textContent) return FALLBACK;
  try {
    const data = JSON.parse(el.textContent) as Partial<RuntimeData>;
    return { ...FALLBACK, ...data, labels: { ...FALLBACK.labels, ...data.labels } };
  } catch {
    return FALLBACK;
  }
}

/** Runs `callback` once per element, the first time it becomes visible. */
export function onceVisible<T extends Element>(
  elements: Iterable<T>,
  callback: (el: T) => void,
  options: IntersectionObserverInit = { threshold: 0.2 },
): void {
  const list = [...elements];
  if (!('IntersectionObserver' in window)) {
    list.forEach(callback);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      io.unobserve(entry.target);
      callback(entry.target as T);
    }
  }, options);
  list.forEach((el) => io.observe(el));
}

/** Announces a message through the polite live region. */
export function announce(message: string): void {
  const region = document.querySelector('[data-live-region]');
  if (!region) return;
  region.textContent = '';
  window.setTimeout(() => (region.textContent = message), 60);
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
