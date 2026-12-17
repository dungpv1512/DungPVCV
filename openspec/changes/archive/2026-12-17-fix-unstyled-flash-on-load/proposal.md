## Why

Reloading the site under `npm run dev` shows the pre-rendered page without any styling for a moment: raw boot-terminal text, the "Skip to content" link and a brand SVG blown up to the full window width. The stylesheet (and the self-hosted fonts) are imported from `src/main.ts`, so in dev Vite only injects them after the JavaScript module graph has loaded, while the pre-rendered HTML is painted immediately. It looks broken and undermines the first impression the site is meant to make.

## What Changes

- Load `src/styles/main.css` through a render-blocking `<link rel="stylesheet">` in `index.html`, in dev and in the production build; the stylesheet `@import`s the fontsource packages itself.
- Remove the CSS and font imports from `src/main.ts`.
- Add a tiny inline critical style in the `<head>` so that anything painted before the stylesheet arrives is the dark page background (no white flash).
- Give every inline SVG (brand mark, icons) intrinsic `width`/`height` attributes so it can never render at full width even if CSS fails to load.
- Note the convention in `AGENTS.md` so future changes keep styles out of JavaScript imports.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `accessibility-seo`: adds the requirement "Styled first paint" (no flash of unstyled content in dev or production; dark background before styles load; SVGs keep a sane intrinsic size without CSS).

## Non-goals

- No change to content (`src/data/cv.ts` is untouched), layout or the 3D scene.
- No loading spinner or splash screen beyond the existing first-visit boot overlay.
- No font preloading or critical-CSS extraction tooling.

## Impact

- `index.html`, `src/main.ts`, `src/styles/main.css`, `src/render/icons.ts`, `src/render/layout.ts`, `AGENTS.md`.
- Build output: the stylesheet is emitted from the HTML entry instead of the JS entry (same content, still one CSS file).
