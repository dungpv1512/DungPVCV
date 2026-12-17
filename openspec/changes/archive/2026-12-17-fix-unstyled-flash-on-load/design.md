## Context

The page HTML is pre-rendered at build/dev time (`vite.config.ts` → `src/render/*`), so the browser can paint real content as soon as the document arrives. Styles were imported from `src/main.ts` (`import './styles/main.css'` and three `@fontsource-variable/*` imports). In production Vite extracts JS-imported CSS into a `<link>` in the head, so the problem was hidden; under `npm run dev` Vite injects that CSS from JavaScript after the module graph loads, producing a flash of unstyled content (FOUC) on every reload. Unsized inline SVGs make the flash especially ugly (the brand mark fills the window).

## Goals / Non-Goals

**Goals:**
- Identical, render-blocking stylesheet loading in dev and production.
- A dark screen, never white or unstyled content, before the styles apply.
- Defensive SVG sizing when CSS is missing.

**Non-Goals:**
- Critical-CSS extraction, font preloading or a new loading screen.
- Any visual, content or 3D-scene change.

## Decisions

### D1 — Link the stylesheet from `index.html`
`<link rel="stylesheet" href="/src/styles/main.css" />` goes in the head of `index.html`. Vite serves it as plain CSS in dev (with HMR for linked CSS) and, at build time, bundles it, inlines its `@import`s and rewrites the link to the hashed asset (`./assets/…css`, relative thanks to `base: './'`).
*Alternatives:* keep the JS import and hide `<body>` until JavaScript marks the CSS as ready (needs a fail-safe timer and still delays first paint on JS); inline the whole stylesheet (~45 kB) in the HTML (bloats every page view and breaks caching).

### D2 — Fonts are imported by the stylesheet
`main.css` starts with `@import '@fontsource-variable/space-grotesk';` (and Inter, JetBrains Mono). The packages expose `index.css` through `exports.default`; Vite resolves the bare imports and rebases the `url(./files/…woff2)` references, so the font files are still emitted as hashed assets. `src/main.ts` no longer imports any CSS.

### D3 — Inline critical style
A few bytes of inline CSS in the head (`html { background: #05050c; color-scheme: dark }`) guarantee a dark canvas if the browser paints before the stylesheet arrives (e.g. paint-holding timeouts on slow networks) and avoid a white flash between navigations. The value mirrors `--bg` in `tokens.css`.

### D4 — Intrinsic SVG sizes
Icons get `width="20" height="20"` and the brand mark `width="34" height="34"`. CSS still controls the real size (`.icon`, `.brand__mark`); the attributes only matter when CSS is absent.

## Risks / Trade-offs

- [A future change re-adds `import '…css'` in TypeScript and brings the flash back] → `AGENTS.md` states the convention and the new "Styled first paint" requirement documents it.
- [Render-blocking CSS delays first paint until the stylesheet downloads] → it is one cached ~12 kB-gzip file, the same behaviour production already had.
- [Bare `@import` resolution of fontsource packages] → verified by the build output containing the `@font-face` rules and emitted `.woff2` assets.

## Migration Plan

None. Deploy as usual; no data or URL changes.

## Open Questions

None.
