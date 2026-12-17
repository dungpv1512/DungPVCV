/** Hand-drawn 24×24 stroke icons (styled by `.icon` in CSS). */
const PATHS = {
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5 12 13l8.5-5.5"/>',
  phone:
    '<path d="M6.5 3.5h3l1.6 4.4-2.2 1.4a11.5 11.5 0 0 0 5.8 5.8l1.4-2.2 4.4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.2 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5.5 15H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h8.5A1.5 1.5 0 0 1 15 5v.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  external: '<path d="M14 4h6v6M20 4l-8.5 8.5M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  trophy:
    '<path d="M8 4h8v5.5a4 4 0 0 1-8 0V4z"/><path d="M16 5.5h2.5a.5.5 0 0 1 .5.5v1a3.5 3.5 0 0 1-3.2 3.5M8 5.5H5.5a.5.5 0 0 0-.5.5v1a3.5 3.5 0 0 0 3.2 3.5M12 13.5V17M8.5 20h7M9.5 17h5"/>',
  medal: '<circle cx="12" cy="14.5" r="5"/><path d="M8.5 10.8 6 3.5h4l2 4.5 2-4.5h4l-2.5 7.3"/><path d="m12 12.2.8 1.6 1.7.2-1.3 1.2.4 1.7-1.6-.9-1.6.9.4-1.7-1.3-1.2 1.7-.2z"/>',
  cap: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3V11M21.5 9v5.5"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5z"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.2a6 6 0 0 1 3.5 5.3"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>',
  server: '<rect x="4" y="4" width="16" height="7" rx="1.8"/><rect x="4" y="13" width="16" height="7" rx="1.8"/><path d="M8 7.5h.01M8 16.5h.01"/>',
  database: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  layout: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.2"/><path d="M3.5 9h17M9 9v10.5"/>',
  container: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  sparkles: '<path d="M12 3.5 13.7 8l4.8 1.6-4.8 1.6L12 15.8l-1.7-4.6L5.5 9.6 10.3 8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  briefcase: '<rect x="3.5" y="7" width="17" height="13" rx="2.2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3.5 12.5h17"/>',
  linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.2"/><path d="M8 10.5V16.5M8 7.6v.01M11.5 16.5v-6M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2 1 2.2 2.6v3.5"/>',
} as const;

export type IconName = keyof typeof PATHS;

/** width/height are only a fallback when CSS is missing; `.icon` sets the real size. */
export function icon(name: IconName, className = 'icon'): string {
  return `<svg class="${className}" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${PATHS[name]}</svg>`;
}

/** Icon for a public profile link (LinkedIn gets its own mark). */
export function profileIcon(href: string, className = 'icon'): string {
  return icon(/linkedin\.com/i.test(href) ? 'linkedin' : 'link', className);
}

/** Icon used for each skill group id (falls back to `code`). */
export function skillGroupIcon(groupId: string): string {
  const map: Record<string, IconName> = {
    backend: 'server',
    data: 'database',
    frontend: 'layout',
    devops: 'container',
    practices: 'sparkles',
  };
  return icon(map[groupId] ?? 'code');
}
