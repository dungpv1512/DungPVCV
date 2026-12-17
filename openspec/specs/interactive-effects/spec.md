# interactive-effects Specification

## Purpose
Define the motion and interaction layer that makes the page feel alive (boot overlay, hero text effects, kicker decode, counters, code typing, skill sphere, project filter, card tilt and spotlight, reveals, timeline progress) and how all of it behaves when motion is reduced or switched with the Motion toggle.
Implemented in `src/ui/*` and `src/styles/effects.css`.
## Requirements
### Requirement: Boot sequence
On the first visit of a browser session, the site SHALL show a terminal-styled `dotnet run` boot overlay whose output lines include counts derived from the data. It SHALL disappear as soon as the 3D scene is ready (minimum about 1 second, maximum 2.5 seconds), can be skipped with a click or any key, MUST disappear by itself through CSS even if JavaScript fails, and MUST NOT be shown again in the same session or while the visitor has motion turned off.

#### Scenario: Returning within the session
- **WHEN** a visitor reloads the page in the same browser tab session
- **THEN** no boot overlay is shown

### Requirement: Hero text effects
After the boot overlay, the hero name SHALL reveal letter by letter, and the tagline SHALL type, hold and erase the CV phrases from the data in a loop with a blinking caret. Assistive technology MUST receive the full name and the full phrase list as static text. The tagline loop SHALL pause while the hero is off-screen.

#### Scenario: Screen reader
- **WHEN** a screen reader reads the hero
- **THEN** it announces "Pham Van Dung" once and the tagline phrases as plain text, not individual animated letters

### Requirement: Section kicker decode
Each section kicker (for example "02 — Skills") SHALL decode from random characters into its final text the first time it enters the viewport.

#### Scenario: Kicker enters view
- **WHEN** the Skills section scrolls into view for the first time
- **THEN** its kicker scrambles briefly and settles on its final text, and does not animate again on later visits

### Requirement: Animated stats and code typing
The About stats SHALL count up from zero to their computed values the first time they are visible. The `Engineer.cs` code card SHALL reveal its lines in sequence like typing the first time it is visible.

#### Scenario: Stats appear
- **WHEN** the stats row first becomes visible
- **THEN** each number counts up and ends exactly on its computed value with its suffix

### Requirement: Interactive skill sphere
The skill sphere SHALL place the skills of the technical groups on a rotating 3D sphere rendered with DOM elements. It SHALL auto-rotate, rotate by pointer drag with inertia, and highlight one group's skills while that group card is hovered or focused. It SHALL stop animating while off-screen.

#### Scenario: Focus a skill group
- **WHEN** a visitor hovers or keyboard-focuses the "Data & integration" group card
- **THEN** the sphere emphasises that group's skills and dims the others until the hover or focus ends

### Requirement: Project filter
The Projects section SHALL offer filter buttons ("All" plus the technology filters listed in the data, each with its project count). Selecting a filter SHALL show only projects whose stack matches it, mark the selected button with `aria-pressed="true"`, and announce the number of shown projects in the page language. The filter controls MUST be hidden when JavaScript is unavailable.

#### Scenario: Filter by Three.js
- **WHEN** a visitor selects the "Three.js" filter
- **THEN** only the Smart Museum card remains visible and the live region announces that one project is shown ("1 project shown" on the English page, "Đang hiển thị 1 dự án" on the Vietnamese page)

### Requirement: Card tilt and spotlight
With a fine pointer and motion allowed, project, skill and contact cards SHALL tilt toward the cursor by at most 6 degrees and show a soft spotlight that follows the cursor, resetting smoothly when the pointer leaves.

#### Scenario: Touch device
- **WHEN** the site is used on a touch-only device
- **THEN** cards do not tilt

### Requirement: Scroll reveals and timeline progress
Content blocks SHALL fade and slide in once when they first enter the viewport; the experience timeline line SHALL fill in proportion to scroll progress through the section and mark entries as reached. Without JavaScript, all content MUST be visible.

#### Scenario: JavaScript disabled
- **WHEN** the page is loaded with JavaScript disabled
- **THEN** every content block is visible without any reveal animation

### Requirement: Reduced motion
When the visitor has turned motion off with the Motion toggle, every effect in this capability SHALL be disabled or replaced by an immediate state change, except user-driven sphere dragging. The operating system's `prefers-reduced-motion` setting alone MUST NOT turn these effects off while JavaScript runs.

#### Scenario: Reduced motion visitor
- **WHEN** a visitor who previously turned motion off with the Motion toggle opens the site
- **THEN** there is no boot overlay, no letter reveal, no typing loop, no count-up, no tilt and no auto-rotation, and all final values and texts are shown immediately

### Requirement: Motion toggle
The header SHALL contain a "Motion" toggle button (`aria-pressed` reflects whether animations are on) that switches all non-essential animation, including the particle scene, on or off at runtime without reloading. Animations SHALL be on by default for every visitor, including visitors whose operating system requests reduced motion. The visitor's choice SHALL be stored in `localStorage` and restored on later visits.

#### Scenario: Pausing animations
- **WHEN** a visitor activates the Motion toggle while animations are running
- **THEN** the particles, sphere rotation and tagline loop stop, the button reports `aria-pressed="false"`, and the choice persists after a reload

#### Scenario: System prefers reduced motion
- **WHEN** a visitor whose operating system disables animations opens the site for the first time
- **THEN** the animated version is shown, the Motion toggle reports `aria-pressed="true"`, and no notice about system settings is displayed

