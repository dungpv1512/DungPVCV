## Context

`computeStats` counts years of experience with `yearsSince(earliestStart, now)`, and `src/ui/liveDates.ts` recomputes the About stat (`[data-since]`) and the `Engineer.cs` `Years` value (`[data-years-since]`) from the visitor's date. That is right while a role is ongoing; once every role has an end month the count would keep growing after the owner left the last job. The hero, code card, JSON-LD and Experience timeline already derive "current" from the entry without an end date and simply omit it when there is none.

## Goals / Non-Goals

**Goals:**
- iDAS shown as 04/2024 – 12/2026 everywhere (site in both languages, both PDFs).
- Years of experience that never outgrow the CV.

**Non-Goals:**
- Any new section, notice or layout change. The 3D scene is untouched.

## Decisions

### D1 — Count to the latest end month when nothing is ongoing
New pure helper `latestEnd(experience)`: `undefined` while any entry has no end date, otherwise the latest end month. `yearsSince(start, now, end?)` counts to `end` when given, else to `now`. `computeStats` exposes `until` next to `since`; the About stat and the code card carry `data-until` / `data-years-until` so the browser recomputation applies the same rule.
*Alternative:* store the years as a fixed number. Rejected: it breaks "Derived values are computed from the data" and goes stale when a new role is added.

### D2 — No replacement for the current-role line
With no ongoing role the hero shows location and profile links only, the code card has no `Company`, and the JSON-LD has no `worksFor`. Inventing an availability message is out of scope until the owner asks for one.

### Performance and fallbacks
No effect on the 3D scene, no-JS or reduced-motion behaviour: the pre-rendered values are already final; JavaScript only recomputes them.

## Risks / Trade-offs

- [The site loses its "current role" signal immediately, a few days before the role actually ends] → requested by the owner; adding the next role restores it (an entry without an end date becomes current again and years count to today).

## Migration Plan

None.

## Open Questions

None.
