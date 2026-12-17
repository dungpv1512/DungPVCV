/**
 * Header state, active section, scroll progress, HUD and the mobile menu.
 * Spec: openspec/specs/portfolio-page → "Navigation and progress".
 */
import type { RuntimeData } from './runtime';

const pad2 = (n: number) => String(n).padStart(2, '0');

export function initNav(runtime: RuntimeData): void {
  const root = document.documentElement;
  const header = document.querySelector<HTMLElement>('[data-header]');
  const progress = document.querySelector<HTMLElement>('[data-progress]');
  const hudIndex = document.querySelector<HTMLElement>('[data-hud-index]');
  const hudLabel = document.querySelector<HTMLElement>('[data-hud-label]');
  const hudBar = document.querySelector<HTMLElement>('[data-hud-bar]');
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
  const langLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]')];
  const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];

  // ----- Scroll-driven chrome (rAF-throttled) -----
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 8);
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, y / max) : 0;
    progress?.style.setProperty('--p', p.toFixed(4));
    hudBar?.style.setProperty('--p', p.toFixed(4));
  };
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();

  // ----- Active section: whichever section crosses a line at ~45% of the viewport -----
  const setActive = (id: string) => {
    for (const a of links) {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    const index = sections.findIndex((s) => s.id === id);
    if (hudIndex && index >= 0) hudIndex.textContent = pad2(index);
    if (hudLabel) hudLabel.textContent = runtime.sections[id] ?? id;
    // The VI | EN switcher keeps the reader's place: point both links at the section in view
    // (spec: openspec/specs/i18n → "Language switcher").
    for (const a of langLinks) {
      const base = a.dataset.hrefBase ?? a.getAttribute('href') ?? './';
      a.setAttribute('href', id === 'hero' ? base : `${base}#${id}`);
    }
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach((s) => io.observe(s));
  }

  // ----- Mobile menu -----
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!toggle || !menu) return;
  const label = toggle.querySelector<HTMLElement>('[data-menu-label]');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    root.classList.toggle('menu-open', open);
    if (label) label.textContent = (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '';
  };
  toggle.addEventListener('click', () => setOpen(!isOpen()));
  menu.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => e.matches && setOpen(false));
}
