## MODIFIED Requirements

### Requirement: Boot sequence
On the first visit of a browser session, the site SHALL show a terminal-styled `dotnet run` boot overlay whose output lines include counts derived from the data. It SHALL disappear as soon as the 3D scene is ready (minimum about 1 second, maximum 2.5 seconds), can be skipped with a click or any key, MUST disappear by itself through CSS even if JavaScript fails, and MUST NOT be shown again in the same session or while the visitor has motion turned off.

#### Scenario: Returning within the session
- **WHEN** a visitor reloads the page in the same browser tab session
- **THEN** no boot overlay is shown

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
