## 1. Motion default

- [x] 1.1 `index.html`: motion mode = stored `cv:motion` choice only (default on); stop reading `prefers-reduced-motion` and drop the `motion-system-off` class
- [x] 1.2 Remove the hero notice: markup in `src/render/sections/hero.ts`, styles in `src/styles/sections.css`, `[data-motion-enable]` handling in `src/ui/motion.ts`, labels in `src/data/types.ts` and `src/data/cv.ts`
- [x] 1.3 `src/styles/effects.css`: keep `prefers-reduced-motion` only for `.no-js` pages
- [x] 1.4 Update the motion notes in `README.md` and `AGENTS.md`

## 2. Tests

- [x] 2.1 Add tests: the inline script does not read `prefers-reduced-motion` and reads `cv:motion`; the rendered page has no motion notice

## 3. Verification

- [x] 3.1 `npm test` passes
- [x] 3.2 `npm run build` passes
- [x] 3.3 Browser check with `prefers-reduced-motion: reduce` emulated at 1440px and 390px: motion on, toggle `aria-pressed="true"`, no notice; turning it off persists after reload; no console errors
- [x] 3.4 `openspec validate default-motion-on --strict` passes
