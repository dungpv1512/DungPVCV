## ADDED Requirements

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
