/**
 * Cursor spotlight on every card and a subtle 3D tilt on `[data-tilt]` cards.
 * Fine pointers only; tilt also requires motion to be allowed.
 * Spec: openspec/specs/interactive-effects → "Card tilt and spotlight".
 */
import { isMotion } from './motion';

const MAX_TILT_DEG = 6;

export function initTilt(): void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    const tilts = card.hasAttribute('data-tilt');

    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      if (!tilts || !isMotion()) return;
      // Big cards tilt less, so their far edges don't swing too much.
      const max = Math.min(MAX_TILT_DEG, (MAX_TILT_DEG * 420) / Math.max(r.width, r.height));
      card.classList.add('is-tilting');
      card.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
    });

    card.addEventListener('pointerleave', () => {
      if (!tilts) return;
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}
