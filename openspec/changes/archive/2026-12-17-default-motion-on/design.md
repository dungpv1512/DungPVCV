## Context

`index.html` sets `html.motion` or `html.reduced-motion` before first paint. Until now the default came from `prefers-reduced-motion`, a stored `cv:motion` choice overrode it, and a hero notice (`html.motion-system-off`) offered "Turn them on" to visitors whose OS reduced motion. All modules already read the live mode (`isMotion()`, CSS classes) and the scene switches modes at runtime, so only the default changes. The particle scene is unaffected apart from receiving the new default.

## Goals / Non-Goals

**Goals:**
- Motion on by default for every JavaScript visitor; the visitor's stored toggle choice always wins.
- Keep a one-click way to stop all auto-moving content (header Motion toggle).

**Non-Goals:**
- Changing effects themselves, adding new notices, or removing the toggle.

## Decisions

### D1 — Default from the stored choice only
Inline script: `reduce = localStorage['cv:motion'] === 'off'`. The system preference is no longer read when JavaScript runs, and the `motion-system-off` class, hero notice markup and styles, `[data-motion-enable]` handling and the `motionHint`/`motionEnable` labels are removed.
*Alternative:* keep honouring the OS setting and only show a more visible "Turn on" call to action. Rejected by the owner: most affected visitors would still see the static site first.

### D2 — No-JS visitors keep the OS preference
Without JavaScript there is no toggle, so the `@media (prefers-reduced-motion: reduce)` block keeps disabling CSS animations for `.no-js` pages. Its `html { scroll-behavior: auto }` rule is dropped: with JavaScript, smooth scrolling now follows `html.motion` only, and without JavaScript smooth scrolling is never enabled.

### Performance and fallbacks (3D scene)
Visitors who previously received the static scene now get the animated one, so their GPU cost equals everyone else's: the existing tiers and FPS step-down still apply. No-WebGL behaviour is unchanged; turning motion off with the toggle still switches the scene to static mode at runtime.

## Risks / Trade-offs

- [Visitors with vestibular disorders no longer get reduced motion automatically] → the header Motion toggle (labelled, keyboard accessible, persisted) stops all auto-moving content, which satisfies WCAG 2.2.2 (level A); 2.3.3 (AAA) is knowingly not met by default. Recorded here so it can be revisited.
- [Battery or GPU cost on low-end devices whose users rely on the OS setting] → adaptive quality tiers and FPS step-down remain active.

## Migration Plan

None. A visitor who already stored `cv:motion = off` keeps motion off.

## Open Questions

None.
