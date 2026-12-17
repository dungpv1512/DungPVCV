/** Page chrome: skip link, boot overlay, backdrop, header + mobile menu, HUD, footer, runtime data. */
import { fill } from '../data/derive';
import { LANG_META, LANGS, linkBetween } from '../data/i18n';
import { SCENE_SECTIONS } from '../scene/sections';
import type { ContentSectionId } from '../data/types';
import { fromRoot, type RenderContext } from './context';
import { each, esc, pad2 } from './html';
import { icon } from './icons';

const contentSections = () => SCENE_SECTIONS.filter((s) => s.id !== 'hero') as Array<{ id: ContentSectionId }>;

export function renderSkipLink({ cv }: RenderContext): string {
  return `<a class="skip-link" href="#main">${esc(cv.ui.skipToContent)}</a>`;
}

export function renderBackdrop(): string {
  return `
  <div class="backdrop" aria-hidden="true">
    <div class="backdrop__nebula"></div>
    <div class="backdrop__grid"></div>
    <div class="backdrop__noise"></div>
    <div class="backdrop__vignette"></div>
  </div>
  <div class="scene" id="scene" aria-hidden="true"></div>
  <div class="progress" aria-hidden="true"><span class="progress__bar" data-progress></span></div>`;
}

/** Terminal-styled boot overlay; only visible while <html> has the `booting` class. */
export function renderBoot({ cv, stats }: RenderContext): string {
  const project = `${cv.person.asciiName.replace(/\s+/g, '')}.Portfolio`;
  const values = {
    project,
    skillGroups: stats.skillGroups,
    technologies: stats.technologies,
    roles: stats.roles,
    projects: stats.projects,
    honors: stats.honors,
  };
  const lines = [
    `<span class="c-prompt">PS&gt;</span> ${esc(fill(cv.ui.boot.command, values))}`,
    ...cv.ui.boot.lines.map((l) => {
      const text = esc(fill(l, values));
      if (/^Build succeeded/.test(l)) return `<span class="c-ok">${text}</span>`;
      if (/^info:/.test(l)) return text.replace(/^info:/, '<span class="c-info">info:</span>');
      return `<span class="c-dim">  ${text}</span>`;
    }),
  ];
  return `
  <div class="boot" data-boot aria-hidden="true">
    <div class="boot__window">
      <div class="boot__bar"><span class="dots"><i></i><i></i><i></i></span><span class="boot__title">pwsh — ${esc(project)}</span></div>
      <pre class="boot__log">${lines.map((l, i) => `<span class="boot__line" style="--d:${i}">${l}</span>`).join('')}</pre>
      <div class="boot__progress"><span></span></div>
      <p class="boot__skip">${esc(cv.ui.boot.skip)}</p>
    </div>
  </div>`;
}

function navLinks(ctx: RenderContext, className: string): string {
  return each(contentSections(), (s, i) => {
    const copy = ctx.cv.sections[s.id];
    return `<li><a class="${className}" href="#${s.id}" data-nav="${s.id}"><span class="nav-num" aria-hidden="true">${pad2(i + 1)}</span>${esc(copy.nav)}</a></li>`;
  });
}

/**
 * VI | EN switcher: plain links between the two pages (works without JavaScript).
 * src/ui/nav.ts appends the section in view to both hrefs. Spec: openspec/specs/i18n.
 */
export function renderLangSwitch(ctx: RenderContext): string {
  const links = LANGS.map((lang) => {
    const href = linkBetween(ctx.lang, lang);
    const meta = LANG_META[lang];
    const current = lang === ctx.lang ? ' aria-current="page"' : '';
    return `<a class="lang-switch__link" href="${href}" data-lang-link data-href-base="${href}" hreflang="${lang}" lang="${lang}" aria-label="${esc(meta.name)} (${meta.short})"${current}>${meta.short}</a>`;
  }).join('');
  return `<nav class="lang-switch" aria-label="${esc(ctx.cv.ui.language)}">${links}</nav>`;
}

export function renderHeader(ctx: RenderContext): string {
  const { cv } = ctx;
  const cvHref = esc(fromRoot(ctx, cv.cvFile.href));
  return `
  <header class="site-header" data-header>
    <div class="container site-header__inner">
      <a class="brand" href="#hero" aria-label="${esc(cv.person.name)} — ${esc(cv.ui.backToTopBrand)}">
        <svg class="brand__mark" width="34" height="34" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><defs><linearGradient id="brand-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.12)"/><path d="M21 17h9.5C40.7 17 47 23.6 47 32s-6.3 15-16.5 15H21z" fill="none" stroke="url(#brand-g)" stroke-width="6" stroke-linejoin="round"/><circle cx="31" cy="32" r="3.4" fill="#22d3ee"/></svg>
        <span class="brand__name">${esc(cv.person.name)}</span>
      </a>
      <nav class="site-nav" aria-label="${esc(cv.ui.sectionsNav)}">
        <ul class="site-nav__list">${navLinks(ctx, 'site-nav__link')}</ul>
      </nav>
      ${renderLangSwitch(ctx)}
      <button class="motion-toggle" type="button" aria-pressed="true" data-motion-toggle data-title-on="${esc(cv.ui.motionTurnOff)}" data-title-off="${esc(cv.ui.motionTurnOn)}" title="${esc(cv.ui.motionTurnOff)}">
        <span class="motion-toggle__switch" aria-hidden="true"><span></span></span>
        <span class="motion-toggle__label">${esc(cv.ui.motion)}</span>
      </button>
      <a class="btn btn--glass btn--sm site-header__cta" href="${cvHref}" download>${icon('download')}<span>${esc(cv.ui.downloadCv)}</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle data-label-open="${esc(cv.ui.openMenu)}" data-label-close="${esc(cv.ui.closeMenu)}">
        <span class="sr-only" data-menu-label>${esc(cv.ui.openMenu)}</span>
        <span class="menu-toggle__icon menu-toggle__icon--open">${icon('menu')}</span>
        <span class="menu-toggle__icon menu-toggle__icon--close">${icon('close')}</span>
      </button>
    </div>
  </header>
  <!-- Sibling of the header on purpose: the header's backdrop-filter would otherwise become the
       containing block of this fixed-position overlay and clip it. -->
  <div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
    <nav aria-label="${esc(cv.ui.sectionsNav)}">
      <ul class="mobile-menu__list">${navLinks(ctx, 'mobile-menu__link')}</ul>
    </nav>
    <a class="btn btn--primary" href="${cvHref}" download>${icon('download')}<span>${esc(cv.ui.downloadCv)}</span></a>
  </div>`;
}

export function renderHud({ cv }: RenderContext): string {
  const total = pad2(SCENE_SECTIONS.length - 1);
  return `
  <div class="hud" aria-hidden="true" data-hud>
    <span class="hud__index" data-hud-index>00</span><span class="hud__total">/ ${total}</span>
    <span class="hud__bar"><span data-hud-bar></span></span>
    <span class="hud__label" data-hud-label>${esc(cv.ui.heroNav)}</span>
  </div>`;
}

export function renderFooter({ cv, now }: RenderContext): string {
  return `
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p class="site-footer__copy">© <span data-year>${now.getFullYear()}</span> ${esc(cv.person.name)}</p>
      <p class="site-footer__credit">${esc(cv.ui.builtWith)}</p>
      <a class="site-footer__top" href="#hero">${icon('arrowUp')}<span>${esc(cv.ui.backToTop)}</span></a>
    </div>
  </footer>`;
}

/** Live region for announcements (copy, filter). */
export function renderLiveRegion(): string {
  return `<div class="sr-only" aria-live="polite" aria-atomic="true" data-live-region></div>`;
}

/** Small JSON island with the strings the browser-side code needs. */
export function renderRuntimeData({ cv }: RenderContext): string {
  const data = {
    phrases: cv.hero.phrases,
    labels: {
      present: cv.ui.present,
      copied: cv.ui.copied,
      copy: cv.ui.copy,
      projectShownOne: cv.ui.projectShownOne,
      projectsShownMany: cv.ui.projectsShownMany,
      duration: cv.ui.duration,
    },
    sections: {
      hero: cv.ui.heroNav,
      ...Object.fromEntries(contentSections().map((s) => [s.id, cv.sections[s.id].nav])),
    },
  };
  // Escape "<" so the JSON can never close its <script> element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/json" id="cv-runtime">${json}</script>`;
}
