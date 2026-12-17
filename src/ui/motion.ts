/**
 * Motion mode: the system preference is the default, the header "Motion" toggle overrides it
 * at runtime and the choice is stored in localStorage ("cv:motion" = "on" | "off").
 * The inline script in index.html applies the stored choice before first paint.
 * Spec: openspec/specs/interactive-effects → "Motion toggle".
 */
const root = document.documentElement;
const STORAGE_KEY = 'cv:motion';

/** Live check: modules call this instead of caching the value at start-up. */
export const isMotion = (): boolean => root.classList.contains('motion');

export interface MotionAware {
  setReducedMotion(reduced: boolean): void;
}

export function initMotionToggle(scene: Promise<MotionAware | null>): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');

  const sync = () => {
    if (!toggle) return;
    const on = isMotion();
    toggle.setAttribute('aria-pressed', String(on));
    toggle.title = (on ? toggle.dataset.titleOn : toggle.dataset.titleOff) ?? '';
  };

  const set = (on: boolean) => {
    root.classList.toggle('motion', on);
    root.classList.toggle('reduced-motion', !on);
    root.classList.remove('motion-system-off');
    try {
      localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      /* private mode: the choice lasts for this page view only */
    }
    sync();
    void scene.then((s) => s?.setReducedMotion(!on));
  };

  toggle?.addEventListener('click', () => set(!isMotion()));
  document.querySelectorAll<HTMLButtonElement>('[data-motion-enable]').forEach((button) =>
    button.addEventListener('click', () => {
      set(true);
      toggle?.focus();
    }),
  );
  sync();
}
