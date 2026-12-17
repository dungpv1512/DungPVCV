/**
 * Copy-to-clipboard buttons (`[data-copy]`), announced via the live region.
 * Spec: openspec/specs/portfolio-page → "Contact section".
 */
import { announce, type RuntimeData } from './runtime';

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

export function initCopy(labels: RuntimeData['labels']): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    const text = button.querySelector<HTMLElement>('[data-copy-text]');
    let timer = 0;
    button.addEventListener('click', async () => {
      if (!(await copyText(button.dataset.copy ?? ''))) return;
      button.classList.add('is-copied');
      if (text) text.textContent = labels.copied;
      announce(labels.copied);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.classList.remove('is-copied');
        if (text) text.textContent = labels.copy;
      }, 2000);
    });
  });
}
