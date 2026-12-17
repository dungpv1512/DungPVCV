/**
 * Turns an HTML shell (`index.html` or `en/index.html`) into the final page for one language.
 * Used by the pre-render plugin in vite.config.ts and by the tests.
 * Spec: openspec/specs/accessibility-seo → "Pre-rendered HTML"; openspec/specs/i18n.
 */
import { resolveCv } from '../data/i18n';
import type { CvSource, Lang } from '../data/types';
import { renderHead } from './head';
import { renderPage } from './index';

/** The shells open `<html>` without `lang`; the language is added here. */
export const SHELL_HTML_TAG = '<html class="no-js">';

export function renderDocument(shell: string, source: CvSource, lang: Lang, now: Date = new Date()): string {
  for (const marker of [SHELL_HTML_TAG, '<!--app-head-->', '<!--app-body-->']) {
    if (!shell.includes(marker)) throw new Error(`HTML shell is missing ${marker}`);
  }
  const cv = resolveCv(source, lang);
  // Function replacements: rendered text may contain "$" sequences that a string replacement would interpret.
  return shell
    .replace(SHELL_HTML_TAG, () => `<html lang="${lang}" class="no-js">`)
    .replace('<!--app-head-->', () => renderHead(cv, lang))
    .replace('<!--app-body-->', () => renderPage(cv, now, lang));
}
