import { formatSpan } from '../../data/derive';
import type { Honor } from '../../data/types';
import type { RenderContext } from '../context';
import { sectionIntro, sectionOpen } from '../context';
import { each, esc } from '../html';
import { icon } from '../icons';

interface HonorGroup {
  title: string;
  years: string[];
  context?: string;
}

/** Groups repeated honors ("Best Employee of the Year" 2021 + 2022) into one card. */
export function groupHonors(honors: readonly Honor[]): HonorGroup[] {
  const groups = new Map<string, HonorGroup>();
  for (const h of honors) {
    const group = groups.get(h.title) ?? { title: h.title, years: [], context: h.context };
    group.years.push(h.year);
    groups.set(h.title, group);
  }
  return [...groups.values()];
}

export function renderHonors(ctx: RenderContext): string {
  const { cv } = ctx;
  const { ui } = cv;
  return `
  ${sectionOpen('honors')}
    <div class="container">
      ${sectionIntro(ctx, 'honors')}
      <div class="honors-layout">
        <div class="honors-layout__main">
          ${each(
            cv.education,
            (e) => `
          <article class="card edu-card reveal">
            <div class="edu-card__head">
              <span class="edu-card__icon">${icon('cap')}</span>
              <div>
                <p class="edu-card__label">${esc(ui.education)} · <span class="edu-card__period">${esc(formatSpan(e.period, ui.present, ctx.lang))}</span></p>
                <h3 class="edu-card__school">${esc(e.school)}</h3>
                <p class="edu-card__field">${esc(e.field)}</p>
              </div>
            </div>
            ${e.distinction ? `<p class="badge badge--gold edu-card__distinction">${icon('trophy')}${esc(e.distinction)}</p>` : ''}
            ${
              e.project
                ? `<div class="edu-card__project">
              <p class="edu-card__project-label">${esc(ui.academicProject)}</p>
              <h4 class="edu-card__project-name">${esc(e.project.name)} <span>(${esc(e.project.year)})</span></h4>
              <p class="edu-card__project-desc">${esc(e.project.description)}</p>
              <ul class="chips chips--sm">${each(e.project.stack, (s) => `<li class="chip">${esc(s)}</li>`)}</ul>
            </div>`
                : ''
            }
          </article>`,
          )}
          <article class="card lang-card reveal">
            <h3 class="lang-card__title">${icon('globe')}${esc(ui.languages)}</h3>
            <ul class="lang-card__list">
              ${each(cv.languages, (l) => `<li><span class="lang-card__name" lang="${esc(l.code)}">${esc(l.name)}</span><span class="lang-card__level">${esc(l.level)}</span></li>`)}
            </ul>
          </article>
        </div>
        <div class="awards">
          <h3 class="sr-only">${esc(ui.honors)}</h3>
          ${each(
            groupHonors(cv.honors),
            (h, i) => `
          <article class="card award reveal" data-tilt style="--reveal-delay:${i * 90}ms">
            <span class="award__icon">${icon(h.years.length > 1 ? 'trophy' : i === 0 ? 'cap' : 'medal')}</span>
            <div class="award__body">
              <h4 class="award__title">${esc(h.title)}</h4>
              ${h.context ? `<p class="award__context">${esc(h.context)}</p>` : ''}
              <p class="award__years">${each(h.years, (y) => `<span class="year-chip">${esc(y)}</span>`)}</p>
            </div>
            ${h.years.length > 1 ? `<span class="award__times" aria-hidden="true">×${h.years.length}</span>` : ''}
          </article>`,
          )}
        </div>
      </div>
    </div>
  </section>`;
}
