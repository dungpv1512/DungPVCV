import { engineerCode } from '../code';
import type { RenderContext } from '../context';
import { sectionIntro, sectionOpen } from '../context';
import { esc, highlight } from '../html';

const TYPE_MS_PER_CHAR = 7;

export function renderAbout(ctx: RenderContext): string {
  const { cv, stats } = ctx;
  const { ui } = cv;

  const statItems = [
    { value: stats.years, suffix: stats.yearsPlus ? '+' : '', label: ui.stats.years, since: stats.since },
    { value: stats.projects, suffix: '', label: ui.stats.projects },
    { value: stats.technologies, suffix: '', label: ui.stats.technologies },
    { value: stats.honors, suffix: '', label: ui.stats.honors },
  ];

  // Typing animation timing: each line reveals in `steps(chars)` after the previous one.
  let delay = 250;
  const code = engineerCode(cv, stats)
    .map((line) => {
      const chars = Math.max(1, line.text.length);
      const duration = line.text.length === 0 ? 60 : chars * TYPE_MS_PER_CHAR;
      let html = line.html || '&#8203;';
      if (/\bYears\b/.test(line.text)) {
        const until = stats.until ? ` data-years-until="${stats.until}"` : '';
        html = html.replace('<span class="tok-number">', `<span class="tok-number" data-years-since="${stats.since}"${until}>`);
      }
      const out = `<span class="code-line" style="--steps:${chars};--dur:${duration}ms;--delay:${delay}ms">${html}</span>`;
      delay += duration + 25;
      return out;
    })
    .join('');

  return `
  ${sectionOpen('about')}
    <div class="container">
      ${sectionIntro(ctx, 'about')}
      <div class="about-grid">
        <div class="about-grid__text">
          <p class="about-summary reveal">${highlight(cv.summary, cv.highlightTerms)}</p>
          <ul class="stats">
            ${statItems
              .map(
                (s, i) => `
            <li class="stat card reveal" style="--reveal-delay:${i * 90}ms">
              <span class="stat__value"><span data-count="${s.value}"${s.since ? ` data-since="${s.since}"` : ''}${s.since && stats.until ? ` data-until="${stats.until}"` : ''}>${s.value}</span><span class="stat__suffix"${s.since ? ' data-since-plus' : ''}>${s.suffix}</span></span>
              <span class="stat__label">${esc(s.label)}</span>
            </li>`,
              )
              .join('')}
          </ul>
        </div>
        <figure class="code-card reveal" data-code-card data-tilt style="--total:${delay}ms">
          <div class="code-card__bar">
            <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="code-card__file">${esc(cv.codeCard.fileName)}</span>
            <span class="code-card__lang">C#</span>
          </div>
          <pre class="code-card__pre"><code>${code}<span class="code-caret" aria-hidden="true"></span></code></pre>
          <figcaption class="sr-only">${esc(ui.codeCaption)}</figcaption>
        </figure>
      </div>
    </div>
  </section>`;
}
