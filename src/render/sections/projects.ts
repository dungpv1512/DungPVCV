import { fill, formatSpan, stackMatches } from '../../data/derive';
import type { Project } from '../../data/types';
import type { RenderContext } from '../context';
import { sectionIntro, sectionOpen } from '../context';
import { each, esc } from '../html';
import { icon } from '../icons';

export function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function projectCard(ctx: RenderContext, p: Project, index: number): string {
  const { ui } = ctx.cv;
  const id = `project-${slug(p.name)}`;
  const badges = [
    p.featured ? `<span class="badge badge--accent">${esc(ui.featured)}</span>` : '',
    ...(p.tags ?? []).map((t) => `<span class="badge">${esc(t)}</span>`),
  ].join('');
  const details: Array<[string, string]> = [
    [ui.purpose, p.purpose],
    [ui.contribution, p.contribution],
  ];
  if (p.client) details.push([ui.client, p.client]);

  return `
  <article class="card project-card${p.featured ? ' project-card--featured' : ''} reveal" data-project data-stack="${esc(p.stack.join('|').toLowerCase())}" data-tilt aria-labelledby="${id}" style="--reveal-delay:${(index % 2) * 90}ms">
    <div class="project-card__top">
      <span class="project-card__period">${icon('calendar')}${esc(formatSpan(p.period, ui.present, ctx.lang))}</span>
      ${badges ? `<span class="project-card__badges">${badges}</span>` : ''}
    </div>
    <h3 class="project-card__title" id="${id}">${esc(p.name)}</h3>
    <p class="project-card__subtitle">${esc(p.subtitle)}</p>
    <dl class="project-card__details">
      ${each(details, ([term, text]) => `<div class="project-card__detail"><dt>${esc(term)}</dt><dd>${esc(text)}</dd></div>`)}
    </dl>
    <ul class="chips chips--stack" aria-label="${esc(ui.techStack)}">
      ${each(p.stack, (s) => `<li class="chip">${esc(s)}</li>`)}
    </ul>
    ${
      p.teamSize || p.link
        ? `<div class="project-card__foot">
      ${p.teamSize ? `<span class="project-card__team">${icon('users')}${esc(fill(ui.teamSize, { n: p.teamSize }))}</span>` : ''}
      ${p.link ? `<a class="project-card__link" href="${esc(p.link.href)}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>${esc(p.link.label)}</span></a>` : ''}
    </div>`
        : ''
    }
  </article>`;
}

export function renderProjects(ctx: RenderContext): string {
  const { cv } = ctx;
  const { ui } = cv;
  const filters = cv.projectFilters
    .map((term) => ({ term, count: cv.projects.filter((p) => stackMatches(p.stack, term)).length }))
    .filter((f) => f.count > 0);

  return `
  ${sectionOpen('projects')}
    <div class="container">
      ${sectionIntro(ctx, 'projects')}
      <div class="project-filter" role="group" aria-label="${esc(ui.filterLabel)}" data-project-filter>
        <button class="filter-btn" type="button" aria-pressed="true" data-filter="*">${esc(ui.allFilter)}<span class="filter-btn__count">${cv.projects.length}</span></button>
        ${each(
          filters,
          (f) =>
            `<button class="filter-btn" type="button" aria-pressed="false" data-filter="${esc(f.term.toLowerCase())}">${esc(f.term)}<span class="filter-btn__count">${f.count}</span></button>`,
        )}
      </div>
      <div class="projects-grid">
        ${each(cv.projects, (p, i) => projectCard(ctx, p, i))}
      </div>
      ${
        cv.otherProjects.length
          ? `<div class="other-projects reveal">
        <h3 class="other-projects__title">${esc(ui.otherProjects)}</h3>
        <ul class="other-projects__list">
          ${each(cv.otherProjects, (o) => `<li class="other-project"><span class="other-project__name">${esc(o.name)}</span><span class="other-project__desc">${esc(o.description)}</span></li>`)}
        </ul>
      </div>`
          : ''
      }
    </div>
  </section>`;
}
