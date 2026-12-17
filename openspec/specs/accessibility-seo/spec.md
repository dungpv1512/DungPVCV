# accessibility-seo Specification

## Purpose
Make the portfolio discoverable and usable by everyone: the full content ships in the pre-rendered HTML, the head carries accurate metadata and structured data, the markup is semantic and keyboard accessible, text stays legible over the 3D scene, and motion preferences are respected.
Implemented in `vite.config.ts` (pre-render plugin), `src/render/head.ts`, the inline flag script in `index.html` and `src/styles/*`.
## Requirements
### Requirement: Pre-rendered HTML
The built `index.html` SHALL contain the complete markup and text of every section, generated at build time from `src/data/cv.ts` by the Vite pre-render plugin. Client JavaScript SHALL only enhance that markup.

#### Scenario: Crawling without JavaScript
- **WHEN** `dist/index.html` is fetched by a client that does not run JavaScript
- **THEN** it contains the name, summary, every experience bullet, every project and the contact links

### Requirement: Head metadata
The document head SHALL contain a title in the form "<name> — <headline>", a meta description built from the summary, Open Graph and Twitter card tags, `theme-color` and an SVG favicon. `canonical`, `og:url` and `og:image` SHALL be emitted only when `site.url` is configured in the data, so that they are absolute URLs.

#### Scenario: No site URL configured
- **WHEN** `site.url` is empty
- **THEN** the head contains no canonical link, `og:url` or `og:image` tag

### Requirement: Structured data
The head SHALL embed JSON-LD of type `Person` with name, job title, description, email, telephone, address (locality and country), current employer, alma mater, awards, known languages and the technical skills as `knowsAbout`. The JSON MUST be escaped so that it cannot close its `<script>` element.

#### Scenario: Valid JSON-LD
- **WHEN** the JSON-LD script content is parsed
- **THEN** it is valid JSON with `@type` equal to `Person` and `name` equal to the CV name

### Requirement: Semantic, keyboard-accessible markup
The page SHALL use `header`, `nav`, `main` and `footer` landmarks, exactly one `h1`, headings in logical order, a "Skip to content" link as the first focusable element, and a visible focus style. Every interactive control SHALL be reachable and operable by keyboard and have an accessible name. Purely decorative elements (canvas, skill sphere, background layers, boot overlay) MUST be hidden from assistive technology.

#### Scenario: Keyboard-only visitor
- **WHEN** a visitor presses Tab on page load
- **THEN** the "Skip to content" link appears first and activating it moves focus to the main content

### Requirement: Legible contrast
Body text SHALL keep a contrast ratio of at least 4.5:1 against its background, including text on glass cards over the particle scene.

#### Scenario: Muted text
- **WHEN** muted secondary text is measured against the darkest card background
- **THEN** the contrast ratio is at least 4.5:1

### Requirement: Motion preferences
The site SHALL decide the motion mode before first paint (inline script in the head): motion is on unless the visitor turned it off with the Motion toggle, whose stored choice wins. When motion is off, smooth scrolling and non-essential animation SHALL be disabled. Content that moves automatically for more than five seconds (particles, skill sphere, tagline loop) SHALL be stoppable through the Motion toggle (WCAG 2.2.2). Without JavaScript, where no toggle exists, `prefers-reduced-motion: reduce` SHALL still disable CSS animations.

#### Scenario: Smooth scrolling disabled
- **WHEN** the visitor has turned motion off and activates a navigation link
- **THEN** the page jumps to the section without smooth scrolling

#### Scenario: No JavaScript and reduced motion requested
- **WHEN** JavaScript is disabled and the operating system requests reduced motion
- **THEN** no CSS animation runs

### Requirement: Styled first paint
The page MUST NOT paint unstyled pre-rendered content, neither under the dev server nor in the production build. The main stylesheet, including the self-hosted font faces, SHALL be loaded through a render-blocking `<link rel="stylesheet">` in the document head and MUST NOT be injected by JavaScript. Anything painted before the stylesheet applies SHALL show only the dark page background. Inline SVGs SHALL carry intrinsic `width` and `height` attributes so they keep a small size even if CSS fails to load.

#### Scenario: Reload under the dev server
- **WHEN** a visitor reloads the page served by `npm run dev` while the JavaScript entry is still loading
- **THEN** the first painted frame is already styled: no raw boot-terminal text, no visible skip link and no oversized logo

#### Scenario: Production build
- **WHEN** `dist/index.html` is inspected after `npm run build`
- **THEN** its `<head>` links the stylesheet with `<link rel="stylesheet">` and the JavaScript entry contains no CSS imports

#### Scenario: Stylesheet fails to load
- **WHEN** the stylesheet request fails
- **THEN** the page background is still dark and the brand logo and icons render at their small intrinsic size instead of filling the window

