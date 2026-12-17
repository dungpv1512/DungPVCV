## Why

The owner updated `Pham_Van_Dung_CSharp_DotNet_CV.pdf`: the summary now positions Angular as the primary frontend stack with hands-on React and Next.js, the frontend skills gained Optimizely CMS, a new remote side project (GECU, a US credit-union website built with React/Next.js) was added, and a few descriptions were tightened. The site still shows the old content, and `public/` still serves the old PDF for download, so recruiters would see and download outdated information. The `cv-content` spec also hard-codes "seven selected projects" and their names, so it goes stale on every CV update.

## What Changes

- Update `src/data/cv.ts` to match the new PDF: summary, frontend skills (`Angular (11, 17, 20; primary)`, `React (hands-on)`, `Next.js (hands-on)`, `Optimizely CMS`), the new GECU project (after UCLA, with a link to gecu.com), the reworded Industracom and IT Helpdesk contributions and the two shortened "other project" descriptions.
- Editorial follow-ups in `cv.ts`: a "React" project filter, React/Next.js highlight terms, a React hero phrase and React in the Skills lead.
- Keep the downloadable PDF in sync automatically: the repository-root PDF becomes the single source and is copied into `public/` before `npm run dev`, `npm test` and `npm run build`.
- Make the `cv-content` spec independent of the current project count.
- Derived numbers update by themselves (13 projects, 32 technologies); tests are updated accordingly.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `cv-content`: "Content parity with the PDF CV" no longer hard-codes the number and names of projects and requires `cv.ts` to follow PDF updates; "Downloadable PDF CV" makes the root PDF the single source that is copied into `public/` automatically.

## Non-goals

- No layout, styling or 3D-scene changes.
- No change to how content is modelled (`src/data/types.ts` stays as is).
- No automatic PDF-to-data extraction; content is still transcribed into `cv.ts`.

## Impact

- `src/data/cv.ts` changes (content).
- New `scripts/sync-cv-pdf.mjs`; `package.json` gains `predev`, `pretest` and `prebuild` scripts.
- `public/Pham_Van_Dung_CSharp_DotNet_CV.pdf` is replaced by the new PDF.
- Tests: `tests/derive.test.ts` (new counts) and `tests/data.test.ts` (PDF copies identical).
