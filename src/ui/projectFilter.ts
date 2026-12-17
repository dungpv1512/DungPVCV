/**
 * Technology filter for the Projects section.
 * Spec: openspec/specs/interactive-effects → "Project filter".
 */
import { announce, type RuntimeData } from './runtime';

export function initProjectFilter(labels: RuntimeData['labels']): void {
  const bar = document.querySelector<HTMLElement>('[data-project-filter]');
  if (!bar) return;
  const buttons = [...bar.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-project]')];

  bar.addEventListener('click', (e) => {
    const button = e.target instanceof Element ? e.target.closest<HTMLButtonElement>('[data-filter]') : null;
    if (!button) return;
    const filter = button.dataset.filter ?? '*';
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));

    let shown = 0;
    for (const card of cards) {
      const stack = (card.dataset.stack ?? '').split('|');
      const match = filter === '*' || stack.some((s) => s.includes(filter));
      card.hidden = !match;
      if (!match) continue;
      shown++;
      card.classList.add('is-visible');
      card.classList.remove('is-entering');
      void card.offsetWidth; // restart the entrance animation
      card.classList.add('is-entering');
    }
    announce(shown === 1 ? labels.projectShownOne : labels.projectsShownMany.replace('{n}', String(shown)));
  });
}
