## 1. Content (src/data/cv.ts)

- [x] 1.1 Replace the professional summary with the new PDF text
- [x] 1.2 Update the Frontend skill group: `Angular (11, 17, 20; primary)`, `React (hands-on)`, `Next.js (hands-on)`, `Optimizely CMS`, then the unchanged items
- [x] 1.3 Add the GECU project after UCLA (2025; React, Next.js, Optimizely CMS; Remote + Side project; link gecu.com)
- [x] 1.4 Update the Industracom and IT Helpdesk contributions and the Bac Giang Digital Library / Ninh Binh Newspaper descriptions
- [x] 1.5 Editorial: `React` project filter, `React`/`Next.js` highlight terms, hero phrase "React components with Next.js", Skills lead mentions React

## 2. PDF sync

- [x] 2.1 Add `scripts/sync-cv-pdf.mjs` (copy root `*.pdf` into `public/` when different), wire it as `predev`, `pretest` and `prebuild` in `package.json`, and update the README note on replacing the PDF
- [x] 2.2 Run the sync so `public/` holds the new PDF

## 3. Tests

- [x] 3.1 Update expected counts in `tests/derive.test.ts` (13 projects, 32 technologies)
- [x] 3.2 Add a test in `tests/data.test.ts` asserting the public PDF is byte-identical to the root PDF

## 4. Verification

- [x] 4.1 `npm test` passes
- [x] 4.2 `npm run build` passes and `dist/` contains the new PDF (identical to the root file)
- [x] 4.3 Visual check at 1440px and 390px: About stats, Skills chips, the GECU card and the React filter
- [x] 4.4 `openspec validate sync-cv-with-updated-pdf --strict` passes
