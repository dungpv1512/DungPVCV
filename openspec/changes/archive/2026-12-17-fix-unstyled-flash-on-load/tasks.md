## 1. Stylesheet loading

- [x] 1.1 Add `<link rel="stylesheet" href="/src/styles/main.css" />` and the inline critical style (`html { background: #05050c; color-scheme: dark }`) to the head of `index.html`
- [x] 1.2 Move the three `@fontsource-variable/*` imports into the top of `src/styles/main.css`
- [x] 1.3 Remove all CSS and font imports from `src/main.ts`

## 2. Defensive SVG sizing

- [x] 2.1 Add intrinsic `width`/`height` to the icon SVGs in `src/render/icons.ts` and to the brand mark in `src/render/layout.ts`

## 3. Guard and docs

- [x] 3.1 Add `tests/first-paint.test.ts`: every inline SVG in the page has `width` and `height`; `index.html` links the stylesheet after the dark critical style; no TypeScript file imports CSS or font packages; `main.css` imports the fonts
- [x] 3.2 Document in `AGENTS.md` that styles are linked from `index.html` and must never be imported from TypeScript

## 4. Verification

- [x] 4.1 `npm test` passes
- [x] 4.2 `npm run build` passes; `dist/index.html` links the stylesheet in the head, the CSS contains the `@font-face` rules and the `.woff2` files are emitted
- [x] 4.3 Dev server with the JavaScript entry delayed by 3 s: the first paint is styled (screenshot), no console errors
- [x] 4.4 Visual check at 1440px and 390px after a reload; production build checked the same way
- [x] 4.5 `openspec validate fix-unstyled-flash-on-load --strict` passes
