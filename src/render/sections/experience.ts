import { formatDuration, formatPeriod, roleMonths } from '../../data/derive';
import type { RenderContext } from '../context';
import { sectionIntro, sectionOpen } from '../context';
import { each, esc, highlight } from '../html';

export function renderExperience(ctx: RenderContext): string {
  const { cv, now } = ctx;
  const { ui } = cv;
  return `
  ${sectionOpen('experience')}
    <div class="container">
      ${sectionIntro(ctx, 'experience')}
      <ol class="timeline" data-timeline>
        ${each(cv.experience, (job) => {
          const current = !job.end;
          return `
        <li class="timeline__item${current ? ' timeline__item--current' : ''}">
          <span class="timeline__dot" aria-hidden="true"></span>
          <article class="card xp-card reveal">
            <header class="xp-card__head">
              <div class="xp-card__who">
                <h3 class="xp-card__company">${esc(job.company)}</h3>
                <p class="xp-card__role">${esc(job.role)}</p>
              </div>
              <div class="xp-card__meta">
                ${current ? `<span class="badge badge--live"><span class="status-dot" aria-hidden="true"></span>${esc(ui.current)}</span>` : ''}
                <span class="xp-card__period">${esc(formatPeriod(job.start, job.end, ui.present, ctx.lang))}</span>
                <span class="xp-card__duration" data-from="${esc(job.start)}" data-to="${esc(job.end ?? '')}">${esc(formatDuration(roleMonths(job, now), ui.duration))}</span>
              </div>
            </header>
            <ul class="xp-card__bullets">
              ${each(job.bullets, (b) => `<li>${highlight(b, cv.highlightTerms)}</li>`)}
            </ul>
          </article>
        </li>`;
        })}
      </ol>
    </div>
  </section>`;
}
