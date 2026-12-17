## MODIFIED Requirements

### Requirement: Motion preferences
The site SHALL decide the motion mode before first paint (inline script in the head): motion is on unless the visitor turned it off with the Motion toggle, whose stored choice wins. When motion is off, smooth scrolling and non-essential animation SHALL be disabled. Content that moves automatically for more than five seconds (particles, skill sphere, tagline loop) SHALL be stoppable through the Motion toggle (WCAG 2.2.2). Without JavaScript, where no toggle exists, `prefers-reduced-motion: reduce` SHALL still disable CSS animations.

#### Scenario: Smooth scrolling disabled
- **WHEN** the visitor has turned motion off and activates a navigation link
- **THEN** the page jumps to the section without smooth scrolling

#### Scenario: No JavaScript and reduced motion requested
- **WHEN** JavaScript is disabled and the operating system requests reduced motion
- **THEN** no CSS animation runs
