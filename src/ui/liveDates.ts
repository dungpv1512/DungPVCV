/**
 * Recomputes date-dependent text in the browser so a stale build never shows wrong values.
 * Spec: openspec/specs/cv-content → "Static HTML does not go stale".
 */
import { formatDuration, roleMonths, yearsSince } from '../data/derive';
import type { RuntimeData } from './runtime';

export function initLiveDates(labels: RuntimeData['labels'], now = new Date()): void {
  document.querySelectorAll<HTMLElement>('[data-year]').forEach((el) => {
    el.textContent = String(now.getFullYear());
  });

  document.querySelectorAll<HTMLElement>('[data-from]').forEach((el) => {
    try {
      const months = roleMonths({ start: el.dataset.from ?? '', end: el.dataset.to || undefined }, now);
      el.textContent = formatDuration(months, labels.duration);
    } catch {
      /* keep the pre-rendered value */
    }
  });

  document.querySelectorAll<HTMLElement>('[data-since]').forEach((el) => {
    try {
      // data-until: last month of the last role when none is ongoing (years then stop growing).
      const { years, plus } = yearsSince(el.dataset.since ?? '', now, el.dataset.until || undefined);
      el.dataset.count = String(years);
      el.textContent = String(years);
      const suffix = el.parentElement?.querySelector('[data-since-plus]');
      if (suffix) suffix.textContent = plus ? '+' : '';
    } catch {
      /* keep the pre-rendered value */
    }
  });

  document.querySelectorAll<HTMLElement>('[data-years-since]').forEach((el) => {
    try {
      el.textContent = String(yearsSince(el.dataset.yearsSince ?? '', now, el.dataset.yearsUntil || undefined).years);
    } catch {
      /* keep the pre-rendered value */
    }
  });
}
