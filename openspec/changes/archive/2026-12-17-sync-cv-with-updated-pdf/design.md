## Context

The site's content is transcribed from the root PDF into `src/data/cv.ts`; the downloadable copy lives in `public/` and had to be copied by hand. The owner updated the PDF (React/Next.js emphasis, Optimizely CMS, new GECU project, tightened wording) and the `public/` copy was left behind. The 3D scene, layout and data model are unaffected.

## Goals / Non-Goals

**Goals:**
- The site and the downloadable PDF match the updated CV.
- Future CV updates only need the root PDF replaced plus `cv.ts` edited; the served PDF follows automatically.

**Non-Goals:**
- Parsing the PDF automatically, changing the data model, or any visual change.

## Decisions

### D1 — Split "React and Next.js (hands-on)" into two skill chips
The CV lists one combined item; the site shows `React (hands-on)` and `Next.js (hands-on)`. Each technology then gets its own chip and sphere tag (`shortLabel` strips the qualifier), and the "hands-on" nuance is kept. Allowed by the "presentation-only refinements" clause. The technologies stat becomes 32.
*Alternative:* one long chip "React and Next.js (hands-on)", which reads poorly on the sphere and hides Next.js as a separate skill.

### D2 — Editorial follow-ups that reflect the new emphasis
Add a `React` project filter (matches GECU), `React` and `Next.js` highlight terms (they appear in the new summary), the hero phrase "React components with Next.js" (wording from the GECU contribution) and "Angular and React interfaces" in the Skills lead. All stay marked `✎ editorial` in `cv.ts`. The website mentioned inside the GECU purpose becomes the card link (`gecu.com`), like UCLA.

### D3 — Root PDF is the single source, synced by npm pre-scripts
`scripts/sync-cv-pdf.mjs` copies every `*.pdf` in the repository root into `public/` when the content differs. `package.json` runs it as `predev`, `pretest` and `prebuild`, so local work and the GitHub Pages workflow (`npm test`, `npm run build`) always ship the current CV. A data test asserts both copies are identical for runs that bypass npm scripts (`npx vitest`).
*Alternatives:* a Vite plugin that emits the PDF (more machinery, still needs a dev-server path); a test-only guard (fails, but leaves the copy to the human).

## Risks / Trade-offs

- [Renaming the PDF] → `cvFile.href` in `cv.ts` must follow; the existing data test ("ships the PDF CV that the site links to") fails until it does.
- [Two committed copies of the PDF] → acceptable (≈90 kB); the sync script and the equality test keep them identical.

## Migration Plan

None. Commit the updated `public/` PDF together with `cv.ts`; the next push redeploys.

## Open Questions

None.
