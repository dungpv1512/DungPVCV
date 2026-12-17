/**
 * `Engineer.cs` code card: a C# record generated from the CV data, plus a tiny highlighter.
 * Spec: openspec/specs/portfolio-page → "About section".
 */
import type { Cv } from '../data/types';
import { currentRole, type CvStats } from '../data/derive';
import { esc } from './html';

export interface CodeLine {
  text: string;
  html: string;
}

const KEYWORDS = new Set([
  'namespace', 'public', 'private', 'sealed', 'record', 'class', 'string', 'int', 'bool',
  'get', 'init', 'new', 'var', 'return', 'true', 'false', 'await', 'async', 'static',
]);

const TOKEN = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b\d+\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([^\sA-Za-z0-9_"])/g;

/** Highlights one line of (simple) C#. Every token is escaped. */
export function highlightCSharp(line: string): string {
  const tokens = [...line.matchAll(TOKEN)];
  return tokens
    .map((m, i) => {
      const [whole, comment, str, num, ident, space] = m;
      if (comment) return `<span class="tok-comment">${esc(comment)}</span>`;
      if (str) return `<span class="tok-string">${esc(str)}</span>`;
      if (num) return `<span class="tok-number">${esc(num)}</span>`;
      if (space) return space;
      if (ident) {
        if (KEYWORDS.has(ident)) return `<span class="tok-keyword">${ident}</span>`;
        if (/^[A-Z]/.test(ident)) {
          // A PascalCase identifier followed by "{" or "=" is a property declaration.
          const next = tokens.slice(i + 1).find((t) => !t[5]);
          const isProperty = next && (next[0] === '{' || next[0] === '=');
          return `<span class="${isProperty ? 'tok-prop' : 'tok-type'}">${ident}</span>`;
        }
        return esc(ident);
      }
      return `<span class="tok-punct">${esc(whole)}</span>`;
    })
    .join('');
}

const quote = (s: string) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;

/** Builds the `Engineer.cs` lines from the data. */
export function engineerCode(cv: Cv, stats: CvStats): CodeLine[] {
  const role = currentRole(cv.experience);
  const props: Array<[type: string, name: string, value: string]> = [
    ['string', 'Name', quote(cv.person.name)],
    ['string', 'Role', quote(cv.person.role)],
    ['string', 'Location', quote(`${cv.person.location.city}, ${cv.person.location.country}`)],
  ];
  if (role) props.push(['string', 'Company', quote(role.company)]);
  props.push(['int', 'Years', String(stats.years)]);

  const typeWidth = Math.max(...props.map(([t]) => t.length));
  const nameWidth = Math.max(...props.map(([, n]) => n.length));
  const lines: string[] = [
    `// ${cv.codeCard.fileName}`,
    `namespace ${cv.codeCard.namespace};`,
    '',
    'public sealed record Engineer',
    '{',
    ...props.map(([t, n, v]) => `    public ${t.padEnd(typeWidth)} ${n.padEnd(nameWidth)} { get; } = ${v};`),
    `    public string[] Stack { get; } =`,
    '    [',
  ];
  // Balanced rows of at most 4 items: 6 → 3+3, 7 → 4+3, 8 → 4+4, 9 → 3+3+3.
  const stack = cv.codeCard.stack.map(quote);
  const perRow = Math.ceil(stack.length / Math.max(1, Math.ceil(stack.length / 4)));
  for (let i = 0; i < stack.length; i += perRow) {
    lines.push(`        ${stack.slice(i, i + perRow).join(', ')},`);
  }
  lines.push('    ];', '}');
  return lines.map((text) => ({ text, html: highlightCSharp(text) }));
}
