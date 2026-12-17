/**
 * Boot overlay controller ("dotnet run" terminal).
 * Spec: openspec/specs/interactive-effects → "Boot sequence".
 */
const MIN_MS = 1400;
const MAX_MS = 2500;

export function initBoot(sceneReady: Promise<unknown>, onDone: () => void): void {
  const root = document.documentElement;
  const overlay = document.querySelector<HTMLElement>('[data-boot]');

  if (!root.classList.contains('booting') || !overlay) {
    root.classList.remove('booting');
    overlay?.remove();
    onDone();
    return;
  }

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(maxTimer);
    window.removeEventListener('keydown', finish);
    overlay.removeEventListener('click', finish);
    try {
      sessionStorage.setItem('cv:booted', '1');
    } catch {
      /* storage may be blocked; the overlay simply shows again next time */
    }
    overlay.classList.add('boot--out');
    root.classList.remove('booting');
    onDone();
    window.setTimeout(() => overlay.remove(), 700);
  };

  // performance.now() counts from navigation start, so these are absolute page-age limits.
  const maxTimer = window.setTimeout(finish, Math.max(0, MAX_MS - performance.now()));
  sceneReady.finally(() => window.setTimeout(finish, Math.max(0, MIN_MS - performance.now())));
  window.addEventListener('keydown', finish);
  overlay.addEventListener('click', finish);
}
