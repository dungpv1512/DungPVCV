/**
 * Languages, page paths and the `{ vi, en }` resolver.
 * Spec: openspec/specs/i18n.
 *
 * Pages: Vietnamese (default) at the site root, English under `en/`.
 */
import type { Cv, CvSource, Lang } from './types';

export const LANGS: readonly Lang[] = ['vi', 'en'];
export const DEFAULT_LANG: Lang = 'vi';

/** Directory of each language page, relative to the site root. */
export const LANG_DIR: Record<Lang, string> = { vi: '', en: 'en/' };

export const LANG_META: Record<Lang, { short: string; name: string; ogLocale: string }> = {
  vi: { short: 'VI', name: 'Tiếng Việt', ogLocale: 'vi_VN' },
  en: { short: 'EN', name: 'English', ogLocale: 'en_US' },
};

/** Relative path from a language page to the site root: `''` or `'../'`. */
export function rootOf(lang: Lang): string {
  return LANG_DIR[lang] ? '../' : '';
}

/** Relative link from the page of `from` to the page of `to`. */
export function linkBetween(from: Lang, to: Lang): string {
  if (from === to) return './';
  return `${rootOf(from)}${LANG_DIR[to]}` || './';
}

/** Absolute URL of a language page, e.g. `https://vandung.cv/en/`. */
export function pageUrl(siteUrl: string, lang: Lang): string {
  return new URL(LANG_DIR[lang], siteUrl).toString();
}

/** Language of an HTML entry from its public path (`/en/index.html` → `en`). */
export function langFromPath(path: string): Lang {
  return /(^|\/)en\/(index\.html)?$/.test(path) ? 'en' : DEFAULT_LANG;
}

function isPair(value: unknown): value is Record<Lang, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && keys.includes('vi') && keys.includes('en');
}

function pick(value: unknown, lang: Lang): unknown {
  if (Array.isArray(value)) return value.map((item) => pick(item, lang));
  if (isPair(value)) return value[lang];
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, pick(item, lang)]));
  }
  return value;
}

/** Replaces every `{ vi, en }` pair of the bilingual source with its text in `lang`. */
export function resolveCv(source: CvSource, lang: Lang): Cv {
  return pick(source, lang) as Cv;
}
