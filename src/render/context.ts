import type { ContentSectionId, Cv, Lang } from '../data/types';
import { computeStats, type CvStats } from '../data/derive';
import { DEFAULT_LANG, rootOf } from '../data/i18n';
import { SCENE_SECTIONS, type SectionId } from '../scene/sections';
import { emphasis, esc, pad2 } from './html';

export interface RenderContext {
  /** The CV already resolved to `lang`. */
  cv: Cv;
  now: Date;
  stats: CvStats;
  lang: Lang;
  /** Relative path from this page to the site root: `''` (vi, at `/`) or `'../'` (en, at `/en/`). */
  root: string;
}

export function createContext(cv: Cv, now: Date, lang: Lang = DEFAULT_LANG): RenderContext {
  return { cv, now, stats: computeStats(cv, now), lang, root: rootOf(lang) };
}

/** URL of a file at the site root (e.g. a CV PDF), relative to the current page. */
export function fromRoot(ctx: RenderContext, path: string): string {
  return `${ctx.root}${path}`;
}

/** Section number ("01"…) and the side where its particle shape sits. */
export function sectionMeta(id: SectionId): { number: string; side: 'left' | 'right'; index: number } {
  const index = SCENE_SECTIONS.findIndex((s) => s.id === id);
  if (index < 0) throw new Error(`Unknown section "${id}"`);
  return { number: pad2(index), side: SCENE_SECTIONS[index].side, index };
}

/**
 * Standard section intro: kicker + title + lead on one side, an empty scene anchor on the other.
 * The particle scene reads `[data-scene-anchor]` to position the shape (src/scene/scrollDriver.ts).
 */
export function sectionIntro(ctx: RenderContext, id: ContentSectionId): string {
  const copy = ctx.cv.sections[id];
  const { number, side } = sectionMeta(id);
  return `
    <div class="section-intro" data-side="${side}">
      <header class="section-intro__text">
        <p class="kicker"><span class="kicker__num">${number}</span><span class="kicker__dash" aria-hidden="true"></span><span class="kicker__label" data-decode>${esc(copy.kicker)}</span></p>
        <h2 class="section-title" id="${id}-title">${emphasis(copy.title)}</h2>
        <p class="section-lead">${esc(copy.lead)}</p>
      </header>
      <div class="section-intro__anchor" data-scene-anchor aria-hidden="true"></div>
    </div>`;
}

/** Opening tag shared by all content sections. */
export function sectionOpen(id: ContentSectionId, extraClass = ''): string {
  return `<section id="${id}" class="section section--${id}${extraClass ? ` ${extraClass}` : ''}" data-section="${id}" aria-labelledby="${id}-title">`;
}
