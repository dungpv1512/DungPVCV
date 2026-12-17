/**
 * Scroll reveals and the experience timeline fill.
 * Spec: openspec/specs/interactive-effects → "Scroll reveals and timeline progress".
 */
import { clamp01 } from './runtime';

export function initReveal(motion: boolean): void {
  const items = document.querySelectorAll<HTMLElement>('.reveal');
  if (!motion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
  );
  items.forEach((el) => io.observe(el));
}

export function initTimeline(motion: boolean): void {
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  if (!timeline) return;
  const items = [...timeline.querySelectorAll<HTMLElement>('.timeline__item')];

  if (!motion) {
    timeline.style.setProperty('--progress', '1');
    items.forEach((item) => item.classList.add('is-reached'));
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = timeline.getBoundingClientRect();
    const progress = clamp01((window.innerHeight * 0.6 - rect.top) / rect.height);
    timeline.style.setProperty('--progress', progress.toFixed(4));
    const fillBottom = rect.top + progress * rect.height;
    for (const item of items) {
      const dot = item.querySelector('.timeline__dot');
      if (dot) item.classList.toggle('is-reached', dot.getBoundingClientRect().top <= fillBottom);
    }
  };
  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}
