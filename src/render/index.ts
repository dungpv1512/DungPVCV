/**
 * Page assembly. Pure functions (no DOM): run at build time by vite.config.ts.
 * Section order comes from src/scene/sections.ts.
 */
import { DEFAULT_LANG } from '../data/i18n';
import type { Cv, Lang } from '../data/types';
import type { SectionId } from '../scene/sections';
import { SCENE_SECTIONS } from '../scene/sections';
import { createContext, type RenderContext } from './context';
import {
  renderBackdrop,
  renderBoot,
  renderFooter,
  renderHeader,
  renderHud,
  renderLiveRegion,
  renderRuntimeData,
  renderSkipLink,
} from './layout';
import { renderAbout } from './sections/about';
import { renderContact } from './sections/contact';
import { renderExperience } from './sections/experience';
import { renderHero } from './sections/hero';
import { renderHonors } from './sections/honors';
import { renderProjects } from './sections/projects';
import { renderSkills } from './sections/skills';

export { renderHead } from './head';

const SECTION_RENDERERS: Record<SectionId, (ctx: RenderContext) => string> = {
  hero: renderHero,
  about: renderAbout,
  skills: renderSkills,
  experience: renderExperience,
  projects: renderProjects,
  honors: renderHonors,
  contact: renderContact,
};

/** Body of the page for `lang`; `cv` must already be resolved to that language (see resolveCv). */
export function renderPage(cv: Cv, now: Date = new Date(), lang: Lang = DEFAULT_LANG): string {
  const ctx = createContext(cv, now, lang);
  return [
    renderSkipLink(ctx),
    renderBoot(ctx),
    renderBackdrop(),
    renderHeader(ctx),
    `<main id="main" tabindex="-1">`,
    ...SCENE_SECTIONS.map((s) => SECTION_RENDERERS[s.id](ctx)),
    `</main>`,
    renderFooter(ctx),
    renderHud(ctx),
    renderLiveRegion(),
    renderRuntimeData(ctx),
  ].join('\n');
}
