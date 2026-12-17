/**
 * Browser entry. The page HTML is pre-rendered at build time (vite.config.ts → src/render);
 * this file only enhances it. Three.js is loaded lazily in its own chunk.
 *
 * Styles and fonts are linked from index.html, never imported here (no flash of unstyled content).
 */
import { initBoot } from './ui/boot';
import { initCopy } from './ui/copy';
import { initCodeTyping, initCounters } from './ui/counters';
import { initLiveDates } from './ui/liveDates';
import { initNav } from './ui/nav';
import { initProjectFilter } from './ui/projectFilter';
import { initReveal, initTimeline } from './ui/reveal';
import { readRuntime } from './ui/runtime';
import { initSkillSphere } from './ui/skillSphere';
import { initKickers, initTypewriter } from './ui/text';
import { initTilt } from './ui/tilt';
import { initMotionToggle, isMotion } from './ui/motion';
import type { ParticleScene } from './scene/ParticleScene';

const root = document.documentElement;
root.classList.add('js-ready');
/** Motion state at start-up; modules that can change at runtime call isMotion() themselves. */
const motion = isMotion();
const runtime = readRuntime();

initLiveDates(runtime.labels);
initNav(runtime);
initReveal(motion);
initTimeline(motion);
initKickers();
initTypewriter(runtime.phrases);
initCounters(motion);
initCodeTyping(motion);
initSkillSphere();
initProjectFilter(runtime.labels);
initTilt();
initCopy(runtime.labels);

const scene = startScene(!motion);
initMotionToggle(scene);
initBoot(scene, () => {
  void scene.then((s) => s?.playIntro());
});

async function startScene(reducedMotion: boolean): Promise<ParticleScene | null> {
  const container = document.getElementById('scene');
  if (!container) return null;
  try {
    const { ParticleScene } = await import('./scene/ParticleScene');
    const instance = await ParticleScene.create(container, { reducedMotion });
    if (!instance) root.classList.add('no-webgl');
    return instance;
  } catch (error) {
    console.warn('[scene] disabled, falling back to the CSS background:', error);
    root.classList.add('no-webgl');
    return null;
  }
}
