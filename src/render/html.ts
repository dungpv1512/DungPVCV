/** Small, dependency-free helpers for building HTML strings safely. */

const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escapes text for use in HTML content and quoted attribute values. */
export function esc(value: string | number): string {
  return String(value).replace(/[&<>"']/g, (c) => ENTITIES[c]);
}

/** Joins rendered fragments, skipping empty ones. */
export function join(parts: ReadonlyArray<string | false | null | undefined>, separator = ''): string {
  return parts.filter(Boolean).join(separator);
}

/** Maps a list to HTML and concatenates the result. */
export function each<T>(items: readonly T[], render: (item: T, index: number) => string): string {
  return items.map(render).join('');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Escapes `text` and wraps every configured term in `<mark>`.
 * Longer terms win ("StackExchange.Redis" before "Redis"); terms only match on Unicode word
 * boundaries, so Vietnamese terms never match inside a longer word.
 */
export function highlight(text: string, terms: readonly string[]): string {
  const escaped = esc(text);
  const unique = [...new Set(terms.filter((t) => t.trim().length > 0))];
  if (unique.length === 0) return escaped;
  const alternation = unique
    .sort((a, b) => b.length - a.length)
    .map((t) => escapeRegExp(esc(t)))
    .join('|');
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])(${alternation})(?![\\p{L}\\p{N}_])`, 'gu');
  return escaped.replace(pattern, '<mark>$1</mark>');
}

/** Escapes `text` and renders `*words*` with the gradient accent. */
export function emphasis(text: string): string {
  return esc(text).replace(/\*([^*]+)\*/g, '<em class="grad">$1</em>');
}

/** Removes the `*` emphasis markers (for plain-text contexts such as meta tags). */
export function plain(text: string): string {
  return text.replace(/\*([^*]+)\*/g, '$1');
}

/** Two-digit section number: 1 → "01". */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** Phone number → `tel:` URI ("+84 332 051 495" → "tel:+84332051495"). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
