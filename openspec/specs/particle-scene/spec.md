# particle-scene Specification

## Purpose
Define the full-screen Three.js particle scene that morphs into one shape per section while the visitor scrolls, reacts to the pointer, adapts its quality to the device and degrades gracefully without WebGL or with reduced motion.
Implemented in `src/scene/*` (sections, shapes, shaders, scroll driver, quality, ParticleScene).

## Requirements
### Requirement: Full-screen background particle scene
The site SHALL render a Three.js particle system on a fixed, full-viewport, transparent canvas behind the page content. The canvas MUST NOT intercept clicks, taps, text selection or scrolling of the content, and MUST be hidden from assistive technology.

#### Scenario: Content stays interactive
- **WHEN** a visitor clicks a link that is drawn over particles
- **THEN** the link activates normally

### Requirement: One shape per section
Each section SHALL have its own particle shape, configured in `src/scene/sections.ts` together with its screen side, colour palette and intensity: hero → energy core (sphere with orbit ring), about → "C#" glyphs, skills → building-block lattice, experience → double helix, projects → spiral galaxy, honors → star, contact → "@" glyph. All shapes MUST use the same particle count so that any shape can morph into any other.

#### Scenario: Shape of the section in view
- **WHEN** the Experience section intro is in view and scrolling has stopped
- **THEN** the particles settle into the double helix

### Requirement: Scroll-linked morphing
The morph between two consecutive shapes SHALL be driven continuously by scroll position: it starts when the next section's top enters the viewport bottom and completes when that top reaches 40% of the viewport height. Morphing MUST be reversible when scrolling up, and particles SHALL scatter mid-transition and reassemble into the next shape. Position, scale, colours and intensity SHALL interpolate together with the shape.

#### Scenario: Scrolling back up
- **WHEN** a visitor scrolls from Projects back to Skills
- **THEN** the galaxy morphs back through the helix into the building-block lattice

### Requirement: Layout-aware placement
On viewports at least 900px wide the shape SHALL sit on the side configured for the section (the intro text sits on the other side); on narrower viewports it SHALL be centred, smaller and dimmer. While the visitor reads content below a section's intro, the shape SHALL dim so text stays legible.

#### Scenario: Reading a long section
- **WHEN** the visitor scrolls past the Projects intro into the project cards
- **THEN** the galaxy dims to at most half of its intro intensity

### Requirement: Pointer interaction
With a mouse (fine pointer), particles near the cursor SHALL be pushed away, the scene SHALL tilt slightly toward the cursor, and clicking an empty (non-interactive) area SHALL emit a shockwave ripple from the click point. Touch input MUST NOT trigger these effects.

#### Scenario: Shockwave on empty area
- **WHEN** a visitor clicks the background in the hero, away from any link or button
- **THEN** a ripple travels outward through the particles from the clicked point and fades within about two seconds

### Requirement: Adaptive quality
The scene SHALL choose a quality tier (particle count and maximum pixel ratio) from device signals (viewport width, pointer type, CPU cores, device memory). If the measured frame rate stays below 45 fps for three consecutive seconds, the scene SHALL step down quality (pixel ratio first, then particle count) at most three times.

#### Scenario: Slow device
- **WHEN** the frame rate stays at 30 fps on a laptop
- **THEN** the scene lowers its pixel ratio, then the number of drawn particles, until the frame rate recovers or the minimum quality is reached

### Requirement: Graceful fallback and lifecycle
If WebGL is unavailable or the context is lost, the scene SHALL remove itself, mark the document with a `no-webgl` class and leave the CSS gradient background, with no uncaught errors. While reduced motion is in effect, the scene SHALL show static shapes: no idle flow, spin, scatter, pointer or ripple effects, and shape changes follow scroll without autonomous animation. The scene SHALL switch between both modes at runtime when the Motion toggle changes. Rendering SHALL pause while the page is hidden and adapt to viewport resizes.

#### Scenario: Browser without WebGL
- **WHEN** the page is opened in a browser where WebGL cannot be created
- **THEN** the content renders normally over the gradient background and the console shows no uncaught error

