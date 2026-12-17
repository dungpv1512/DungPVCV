import { shortLabel } from '../../data/derive';
import type { RenderContext } from '../context';
import { sectionIntro, sectionOpen } from '../context';
import { each, esc } from '../html';
import { skillGroupIcon } from '../icons';

export function renderSkills(ctx: RenderContext): string {
  const { cv } = ctx;
  return `
  ${sectionOpen('skills')}
    <div class="container">
      ${sectionIntro(ctx, 'skills')}
      <div class="skills-layout">
        <div class="skill-groups">
          ${each(
            cv.skills,
            (g, i) => `
          <article class="card skill-group reveal" data-group="${esc(g.id)}" data-in-sphere="${g.inSphere !== false}" data-tilt tabindex="0" aria-labelledby="skill-${esc(g.id)}" style="--group:${esc(g.color)};--reveal-delay:${(i % 2) * 90}ms">
            <header class="skill-group__head">
              <span class="skill-group__icon">${skillGroupIcon(g.id)}</span>
              <h3 class="skill-group__title" id="skill-${esc(g.id)}">${esc(g.title)}</h3>
              <span class="skill-group__count" aria-hidden="true">${g.items.length}</span>
            </header>
            <ul class="chips">
              ${each(g.items, (item) => `<li class="chip" data-short="${esc(shortLabel(item))}">${esc(item)}</li>`)}
            </ul>
          </article>`,
          )}
        </div>
        <div class="skill-sphere-wrap reveal">
          <div class="skill-sphere" data-skill-sphere aria-hidden="true"></div>
          <p class="skill-sphere__hint" aria-hidden="true">${esc(cv.ui.sphereHint)}</p>
        </div>
      </div>
    </div>
  </section>`;
}
