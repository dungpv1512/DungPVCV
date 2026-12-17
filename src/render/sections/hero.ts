import { currentRole } from '../../data/derive';
import type { RenderContext } from '../context';
import { sectionMeta } from '../context';
import { each, esc, join } from '../html';
import { icon } from '../icons';

/** "Pham Van Dung" → ["Pham Van", "Dung"] (given name last, as in Vietnamese order). */
function splitName(name: string): [string, string] {
  const i = name.lastIndexOf(' ');
  return i > 0 ? [name.slice(0, i), name.slice(i + 1)] : [name, ''];
}

/**
 * One span per character so CSS can reveal the name letter by letter.
 * `--i` = global index (animation delay), `--k` = index within the line (gradient slice).
 */
function letters(text: string, offset: number): string {
  return [...text]
    .map((ch, i) =>
      ch === ' '
        ? `<span class="ch ch--space" style="--i:${offset + i};--k:${i}"> </span>`
        : `<span class="ch" style="--i:${offset + i};--k:${i}">${esc(ch)}</span>`,
    )
    .join('');
}

export function renderHero(ctx: RenderContext): string {
  const { cv } = ctx;
  const { side } = sectionMeta('hero');
  const [first, last] = splitName(cv.person.name);
  const role = currentRole(cv.experience);
  const firstPhrase = cv.hero.phrases[0] ?? '';
  const { location } = cv.person;

  return `
  <section id="hero" class="hero" data-section="hero" aria-labelledby="hero-title">
    <div class="container hero__inner" data-side="${side}">
      <div class="hero__content">
        <p class="hero__hello"><span class="hero__prompt" aria-hidden="true">&gt;</span> ${esc(cv.hero.greeting)}</p>
        <h1 class="hero__name" id="hero-title">
          <span class="sr-only">${esc(cv.person.name)}</span>
          <span class="hero__line" aria-hidden="true" style="--n:${[...first].length}">${letters(first, 0)}</span>
          ${last ? `<span class="hero__line hero__line--accent" aria-hidden="true" style="--n:${[...last].length}">${letters(last, first.length + 1)}</span>` : ''}
        </h1>
        <p class="hero__role"><strong>${esc(cv.person.role)}</strong><span class="hero__role-sep" aria-hidden="true">/</span><span>${esc(cv.person.focus)}</span></p>
        <p class="hero__tagline">
          <span class="sr-only">${esc(cv.hero.taglinePrefix)} ${esc(cv.hero.phrases.join(', '))}.</span>
          <span aria-hidden="true"><span class="hero__tagline-prefix">${esc(cv.hero.taglinePrefix)}</span> <span class="typewriter" data-typewriter>${esc(firstPhrase)}</span><span class="caret"></span></span>
        </p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="#projects"><span>${esc(cv.ui.viewProjects)}</span>${icon('arrowRight')}</a>
          <a class="btn btn--glass" href="${esc(cv.cvFile.href)}" download>${icon('download')}<span>${esc(cv.ui.downloadCv)}</span></a>
          <a class="btn btn--ghost" href="#contact"><span>${esc(cv.ui.getInTouch)}</span></a>
        </div>
        <ul class="hero__meta">
          ${role ? `<li class="hero__meta-item"><span class="status-dot" aria-hidden="true"></span><span>${esc(role.role)} <span class="hero__at">@</span> <strong>${esc(role.company)}</strong></span></li>` : ''}
          <li class="hero__meta-item">${icon('pin')}<span>${esc(location.city)}, ${esc(location.country)}${location.coordinates ? ` <span class="hero__coords">${esc(location.coordinates)}</span>` : ''}</span></li>
          ${join([
            cv.person.links.length > 0 &&
              `<li class="hero__meta-item hero__links">${each(cv.person.links, (l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${icon('link')}<span>${esc(l.label)}</span></a>`)}</li>`,
          ])}
        </ul>
        <p class="motion-hint" data-motion-hint>${icon('sparkles')}<span>${esc(cv.ui.motionHint)}</span> <button type="button" class="motion-hint__btn" data-motion-enable>${esc(cv.ui.motionEnable)}</button></p>
      </div>
      <div class="hero__visual" data-scene-anchor aria-hidden="true">
        <span class="hero__ring hero__ring--1"></span>
        <span class="hero__ring hero__ring--2"></span>
        <span class="hero__ring hero__ring--3"></span>
      </div>
    </div>
    <a class="scroll-cue" href="#about"><span class="scroll-cue__track" aria-hidden="true"><span></span></span><span class="scroll-cue__label">${esc(cv.ui.scroll)}</span></a>
  </section>`;
}
