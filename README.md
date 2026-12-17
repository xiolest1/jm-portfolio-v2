# Portfolio V2

Joan Morillo's portfolio and HireFlux engineering case study. Built with React 19,
TypeScript, Vite 8, and CSS Modules. This is a static multi-page application; it
does not use a client-side router or require an application server.

## Pages and entry points

- `/`: `index.html` -> `src/main.tsx` -> `App` -> `SiteLayout` and `PortfolioHome`.
- `/hireflux`: `hireflux.html` -> `src/hireflux.tsx` -> `SiteLayout` and
  `HireFluxCaseStudy`.

`vite.config.ts` declares both HTML inputs and `appType: 'mpa'`. Keep these entries
when changing component organization. The case study's interactive examples are
portfolio illustrations, not requests to a running HireFlux backend.

## Source organization

```text
src/
  App.tsx, main.tsx, hireflux.tsx   Page composition and React entries
  index.css                       Shared colors, type, focus and motion defaults
  components/
    site/                         SiteLayout, site styles and optional BootSequence
    home/                         Homepage, projects, professional journey,
                                  technical foundation, coursework and entrance hook
    hireflux/                     Case study, interactive scenes and source notebook
  content/                        TypeScript content and evidence records
public/
  favicon.svg, profile.jpg
  projects/                       Product screenshots and project photography
```

CSS Modules remain beside their components. `site/HomepageSpatial.module.css`
styles the homepage variant of the shared layout. `home/useJourneyMotion.ts`
belongs to the homepage. Case-study components share their existing case-study
stylesheet.

## Content and assets

- `src/content/site.ts`: identity, pronunciation, portrait path, contact and profiles.
- `src/content/resume.ts`: professional experience, education and credentials.
- `src/content/projects.ts`: project metadata, image paths and repository links.
- `src/content/softwareFoundation.ts`: technical skills and completed coursework.
- `src/content/hirefluxCaseStudy.ts`: chapters, revision references and source evidence.

Some presentation copy remains in JSX; editing a content module does not replace
every label or paragraph. Public assets use root-relative URLs such as
`/projects/library-search.png`, independent of component file locations.
HireFlux screenshot captions identify their captured milestone; they should not
be assumed to show the latest HireFlux revision. DM Sans and IBM Plex Mono are
loaded from Google Fonts through `src/index.css`.

## Development and validation

Use a Node.js release supported by the installed Vite version, then install the
locked dependencies:

```bash
npm ci
npm run dev
```

For a production build and local inspection:

```bash
npm run lint
npm run build
npm run preview
git diff --check
```

Open both `/` and `/hireflux` using the URL printed by Vite. Check direct loading,
refresh, navigation anchors, keyboard access, reduced motion and mobile layouts.
The repository currently has no test script or owned browser-capture tooling.
Vite preview serves the local `dist/` build; it does not establish what is deployed.

On Windows, the default npm command shell can fail when the checkout path contains
an ampersand. If PowerShell 7 is available on `PATH`, select it per command without
changing global npm configuration:

```bash
npm --script-shell pwsh run lint
npm --script-shell pwsh run build
npm --script-shell pwsh run dev
```

## BIOS and motion

Content loads immediately. **Replay system boot** in the footer opens an optional
native dialog; Close or Escape dismisses it. There is no mandatory boot gate,
remembered intro flag, or full-page Canvas background.

Homepage entrances use CSS and `useJourneyMotion` with an IntersectionObserver.
Coursework and technical glyphs are static. The HireFlux page uses scene/chapter
observers and finite, optional system/concurrency playback. Existing CSS and
component logic respect reduced-motion preferences. No animation library is used.

## Build and hosting

`npm run build` runs TypeScript checking and Vite, emitting both pages and assets
into `dist/`. Vercel uses build command `npm run build` and output directory `dist`.
`vercel.json` enables `cleanUrls` and disables trailing slashes. It contains no
blanket SPA rewrite; preserve the two-page configuration when changing paths.

## Generated development material

Keep local screenshots, recordings, traces, temporary validation reports and
generated archives under `tmp/visual-review/`, which is ignored. Dependencies and
build output are also ignored. Permanent, approved website assets belong in
`public/` and remain tracked.

This output convention does not provide a capture command, an archival system, or
a backup. Historical development material outside this checkout is a separate
preservation concern and should not be moved or deleted by routine cleanup.
