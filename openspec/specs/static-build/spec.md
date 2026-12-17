# static-build Specification

## Purpose
Define how the project is built, tested and deployed as a portable static site that runs on the owner's Node.js version and publishes automatically to GitHub Pages.
Implemented in `package.json`, `vite.config.ts`, `tsconfig.json`, `tests/` and `.github/workflows/deploy.yml`.

## Requirements
### Requirement: Project scripts
The project SHALL provide npm scripts: `dev` (local server with reload), `build` (TypeScript type-check, then production build into `dist/`), `preview` (serve `dist/`) and `test` (run unit tests once).

#### Scenario: Type error blocks the build
- **WHEN** a TypeScript type error exists in `src/`
- **THEN** `npm run build` exits with a non-zero code and does not produce a new `dist/`

### Requirement: Portable static output
`npm run build` SHALL produce a self-contained static site in `dist/` that uses relative asset URLs, so it works from a domain root or any sub-path (for example GitHub Pages project sites), and includes the PDF CV and favicon.

#### Scenario: Served from a sub-path
- **WHEN** `dist/` is served under `/portfolio/`
- **THEN** scripts, styles, fonts, the favicon and the PDF all load without 404 errors

### Requirement: No third-party runtime requests
At runtime the site MUST NOT request resources from third-party hosts: fonts are self-hosted from npm packages and `three` is bundled. Outbound links (mail, phone, project websites) are allowed.

#### Scenario: Network audit
- **WHEN** the built site is loaded with the network panel open
- **THEN** every request goes to the site's own origin

### Requirement: Unit tests for pure logic
The project SHALL include Vitest unit tests for date and duration derivations, HTML escaping and term highlighting, page and head rendering (all sections, all projects, valid JSON-LD, single `h1`), data integrity (valid dates, filters that match at least one project) and the geometric shape generators (buffer length and bounds).

#### Scenario: Data integrity guard
- **WHEN** a maintainer adds an experience entry whose end month is before its start month
- **THEN** `npm test` fails with a message that names the entry

### Requirement: Supported Node.js version
The toolchain SHALL run on Node.js 20.11 or newer (Vite 6). Upgrading to a newer Vite major MUST be done in its own change because it raises the minimum Node.js version.

#### Scenario: Local machine on Node 20.11
- **WHEN** `npm ci`, `npm test` and `npm run build` are run on Node.js 20.11
- **THEN** all three succeed

### Requirement: Automated GitHub Pages deployment
The repository SHALL include a GitHub Actions workflow that, on push to `main` or manual dispatch, installs dependencies, runs the tests, builds and deploys `dist/` to GitHub Pages.

#### Scenario: Push to main
- **WHEN** a commit is pushed to `main` in a GitHub repository with Pages enabled for GitHub Actions
- **THEN** the workflow tests, builds and publishes the site

