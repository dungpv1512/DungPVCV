/**
 * Text effects: hero tagline typewriter and section kicker decode.
 * Spec: openspec/specs/interactive-effects → "Hero text effects", "Section kicker decode".
 */
import { isMotion } from './motion';
import { onceVisible } from './runtime';

const GLYPHS = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/** Scrambles an element's text and resolves it left to right. */
export function decode(el: HTMLElement, duration = 750): void {
  const final = el.textContent ?? '';
  const start = performance.now();
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const revealed = Math.floor(t * final.length);
    let out = '';
    for (let i = 0; i < final.length; i++) {
      const ch = final[i];
      out += i < revealed || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    }
    el.textContent = t < 1 ? out : final;
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

export function initKickers(): void {
  onceVisible(
    document.querySelectorAll<HTMLElement>('[data-decode]'),
    (el) => {
      if (isMotion()) decode(el);
    },
    { threshold: 0.6 },
  );
}

/**
 * Types, holds and erases the hero phrases in a loop. Pauses while the hero is off-screen,
 * the tab is hidden or motion is off (then the whole current phrase is shown).
 */
export function initTypewriter(phrases: readonly string[]): void {
  const el = document.querySelector<HTMLElement>('[data-typewriter]');
  const hero = document.getElementById('hero');
  if (!el || phrases.length < 2) return;

  let index = 0;
  let chars = phrases[0].length;
  let deleting = true;
  let visible = true;

  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(hero);
  }

  const step = () => {
    if (!isMotion()) {
      el.textContent = phrases[index];
      chars = phrases[index].length;
      deleting = true;
      window.setTimeout(step, 600);
      return;
    }
    if (!visible || document.hidden) {
      window.setTimeout(step, 500);
      return;
    }
    const phrase = phrases[index];
    if (deleting) {
      if (chars > 0) {
        el.textContent = phrase.slice(0, --chars);
        window.setTimeout(step, 26);
      } else {
        deleting = false;
        index = (index + 1) % phrases.length;
        window.setTimeout(step, 280);
      }
    } else if (chars < phrase.length) {
      el.textContent = phrase.slice(0, ++chars);
      window.setTimeout(step, 45 + Math.random() * 45);
    } else {
      deleting = true;
      window.setTimeout(step, 1800);
    }
  };
  // The first phrase is already rendered: hold it while the hero animates in.
  window.setTimeout(step, 3200);
}
