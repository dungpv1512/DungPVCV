/**
 * About stats count-up and the Engineer.cs typing trigger.
 * Spec: openspec/specs/interactive-effects → "Animated stats and code typing".
 */
import { onceVisible } from './runtime';

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function countUp(el: HTMLElement, target: number, duration = 1600): void {
  const start = performance.now();
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = String(Math.round(target * easeOutExpo(t)));
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

export function initCounters(motion: boolean): void {
  if (!motion) return; // final values are already in the HTML
  const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  counters.forEach((el) => (el.textContent = '0'));
  onceVisible(counters, (el) => countUp(el, Number(el.dataset.count) || 0), { threshold: 0.5 });
}

export function initCodeTyping(motion: boolean): void {
  const card = document.querySelector<HTMLElement>('[data-code-card]');
  if (!card) return;
  if (!motion) {
    // Mark as typed so turning motion on later never hides the code again.
    card.classList.add('is-typed');
    return;
  }
  onceVisible(
    [card],
    () => {
      card.classList.add('is-typing');
      const total = parseFloat(getComputedStyle(card).getPropertyValue('--total')) || 3000;
      window.setTimeout(() => {
        card.classList.add('is-typed');
        card.classList.remove('is-typing');
      }, total + 150);
    },
    { threshold: 0.35 },
  );
}
