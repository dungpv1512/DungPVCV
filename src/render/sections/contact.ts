import type { RenderContext } from '../context';
import { fromRoot, sectionIntro, sectionOpen } from '../context';
import { each, esc, telHref } from '../html';
import { icon, profileIcon } from '../icons';

export function renderContact(ctx: RenderContext): string {
  const { cv } = ctx;
  const { ui, person } = cv;
  // Email + location + CV are always present; phone and profile links are optional.
  const cardCount = 3 + (person.phone ? 1 : 0) + person.links.length;
  // Keep the two-column grid balanced: an odd number of cards makes the email card full width.
  const wide = cardCount % 2 === 1 ? ' contact-card--wide' : '';
  let delay = 0;
  const nextDelay = () => (delay += 90);

  return `
  ${sectionOpen('contact')}
    <div class="container">
      ${sectionIntro(ctx, 'contact')}
      <div class="contact-grid">
        <div class="card contact-card contact-card--email${wide} reveal" data-tilt>
          <a class="contact-card__link" href="mailto:${esc(person.email)}">
            <span class="contact-card__icon">${icon('mail')}</span>
            <span class="contact-card__label">${esc(ui.email)}</span>
            <span class="contact-card__value">${esc(person.email)}</span>
          </a>
          <button class="copy-btn" type="button" data-copy="${esc(person.email)}" aria-label="${esc(ui.copyEmail)}">
            <span class="copy-btn__icon copy-btn__icon--copy">${icon('copy')}</span>
            <span class="copy-btn__icon copy-btn__icon--done">${icon('check')}</span>
            <span class="copy-btn__text" data-copy-text>${esc(ui.copy)}</span>
          </button>
        </div>
        ${
          person.phone
            ? `<a class="card contact-card reveal" href="${esc(telHref(person.phone))}" data-tilt style="--reveal-delay:${nextDelay()}ms">
          <span class="contact-card__icon">${icon('phone')}</span>
          <span class="contact-card__label">${esc(ui.phone)}</span>
          <span class="contact-card__value">${esc(person.phone)}</span>
        </a>`
            : ''
        }
        <div class="card contact-card reveal" data-tilt style="--reveal-delay:${nextDelay()}ms">
          <span class="contact-card__icon">${icon('pin')}</span>
          <span class="contact-card__label">${esc(ui.location)}</span>
          <span class="contact-card__value">${esc(person.location.city)}, ${esc(person.location.country)}</span>
        </div>
        ${each(
          person.links,
          (link) => `
        <a class="card contact-card contact-card--profile reveal" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer" data-tilt style="--reveal-delay:${nextDelay()}ms">
          <span class="contact-card__icon">${profileIcon(link.href)}</span>
          <span class="contact-card__label">${esc(link.label)}</span>
          <span class="contact-card__value">${esc(link.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span>
        </a>`,
        )}
        <a class="card contact-card contact-card--cv reveal" href="${esc(fromRoot(ctx, cv.cvFile.href))}" download data-tilt style="--reveal-delay:${nextDelay()}ms">
          <span class="contact-card__icon">${icon('download')}</span>
          <span class="contact-card__label">${esc(ui.resume)}</span>
          <span class="contact-card__value">${esc(ui.downloadCv)} <span class="contact-card__meta">${esc(cv.cvFile.meta)}</span></span>
        </a>
      </div>
    </div>
  </section>`;
}
