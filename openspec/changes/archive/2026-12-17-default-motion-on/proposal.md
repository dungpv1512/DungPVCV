## Why

The site currently follows the operating system's `prefers-reduced-motion` setting by default. Windows "Animation effects = off" is common (it is off on the owner's machine and on many corporate laptops), so a large share of recruiters only ever see the static site plus a notice asking them to turn animations on. The owner wants the animated experience to be the default for everyone, while visitors keep an explicit way to stop it.

## What Changes

- Animations are on by default for every visitor with JavaScript, including when the OS requests reduced motion.
- Only the visitor's own choice through the header Motion toggle (stored as `cv:motion` in `localStorage`) turns motion off; that choice is restored on later visits.
- Remove the hero notice "Animations are reduced by your system settings — Turn them on", the `motion-system-off` flag and the two related UI labels.
- Without JavaScript (no toggle available) the CSS `prefers-reduced-motion` media query still disables CSS animations.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `interactive-effects`: "Boot sequence" (skipped while motion is turned off), "Reduced motion" (in effect only when the visitor turned motion off), "Motion toggle" (motion on by default, no hero notice, stored choice restored).
- `accessibility-seo`: "Motion preferences" (motion on unless turned off by the visitor; the toggle stops auto-moving content per WCAG 2.2.2; without JavaScript the OS preference still applies).

## Non-goals

- No change to which effects exist or how they behave while motion is on.
- `src/data/cv.ts` only loses the two notice labels; no CV content changes.

## Impact

- `index.html` (inline motion flag script), `src/ui/motion.ts`, `src/render/sections/hero.ts`, `src/styles/sections.css`, `src/styles/effects.css`, `src/data/types.ts`, `src/data/cv.ts`, tests.
- Accessibility trade-off: the OS reduced-motion preference is no longer applied automatically when JavaScript runs (see design.md).
