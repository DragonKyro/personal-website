# CLAUDE.md

Kyle Lui's personal site plus a launchpad linking every GitHub Pages project under `DragonKyro`. It's the one page the user bookmarks. Vite 8 + React 19 + TypeScript 7, plain CSS, `lucide-react` icons. No router, no CSS framework, no animation library.

## Commands

- `npm run dev`: dev server at `/personal-website/`
- `npm run build`: `tsc --noEmit` + `vite build` into `dist/`. Run it after every change; there are no unit tests.
- `npm run preview`: serve `dist/`
- `npm run check:lockfile`: confirm the lockfile only uses registry.npmjs.org

## Layout

- `index.html`, `apps/index.html` and `photos/index.html` are real Vite entries (`build.rolldownOptions.input`), so `/apps/` and `/photos/` are clean URLs on GitHub Pages without client routing or 404 tricks. Entries are `src/main.tsx`, `src/apps-main.tsx` and `src/photos-main.tsx`. The two sub-pages share `<SubPage>` (`components/PageHeader.tsx`).
- **Photos page.** `components/Gallery.tsx` renders `src/content/photos.json`, which is written by `npm run photos` (`scripts/add_photos.py`, Python + Pillow). The masonry deals photos into the shortest column using their stored width/height, and the viewer is a `<dialog>`. Don't hand-add images to `public/photos`: always go through the script, because it strips metadata.
- `src/content/` holds all personal data and copy (site, apps, projects, experience, seasons). Content edits go here, not in components. Filler is marked `PLACEHOLDER`.
- `src/shell/Shell.tsx` provides the theme, season, command-palette and toast contexts, and renders `<CommandPalette>` and `<Toaster>`. Both pages are wrapped in it.
- `src/lib/`
  - `github.ts`: `useHostedApps()` merges the curated `apps.ts` with an unauthenticated GitHub API call, cached 30 min in localStorage. It falls back to the static list.
  - `motion.ts`: `useInView`, `useSpotlight`, `useTilt`, `useMagnetic`
  - `seasons.ts`: date matching and choice resolution
  - `text.ts`: fuzzy search, relative time
- `src/components/`: one component per section, each with a co-located CSS file. Shared primitives are in `ui.tsx`.

## Conventions and gotchas

- **Base path.** The site lives under `/personal-website/`. Build internal URLs from `BASE` / `APPS_PAGE` in `content/site.ts`; never hardcode `/`.
- **Accent colours** derive from the OKLCH hues `--accent-h` / `--accent2-h`, which seasons set at runtime. Use `var(--accent)` / `var(--accent-2)`; never hardcode an accent colour. Per-app icon colours come from each app's `hue`.
- **Seasonal styling** is limited to the accent hues and the hero particle canvas (`SeasonalEffect.tsx`). Keep it out of the content sections; the user doesn't want the theming to compete with the content.
- **Motion.** Every animation must respect `prefers-reduced-motion`: the global CSS kill-switch covers CSS animations, and JS effects check `prefersReducedMotion()`. Pointer effects only run when `hasFinePointer()` is true. Throttle pointer and scroll handlers with rAF.
- **Performance.** The user noticed lag, and profiling traced it to the patterns below. Keep animations compositor-only:
  - Animate only `transform` and `opacity`. Never animate `filter`, `box-shadow`, `background-position`, or custom properties via `@property`. Looping effects use an oversized layer that moves or rotates (the portrait border, the WIP caution tape).
  - Don't put a CSS `mask` or `opacity` on anything that redraws every frame. The particle fade is done inside the canvas.
  - Don't put `backdrop-filter` over animated or scrolling content. The nav is a 92%-opaque bar for that reason.
  - Per-frame JS writes `style.transform` directly. Don't set a CSS variable on an ancestor every frame, because it cascades a style recalc through the subtree. Read every rect first, then write.
  - Cursor-following glows move small pre-rendered layers rather than repainting a gradient: see `.hero__lit` and `<SpotlightRing>` / `.spotlight__blob`.
- **CSS order.** Import `global.css` first in the entry files so component CSS can override it.
- **Top offsets.** The fixed nav, mobile sheet, sticky apps header and `scroll-margin-top` all add `var(--banner-h)`. It's 0 unless the work-in-progress banner (`site.wipBanner`, `WipBanner.tsx`) is showing. Anything new pinned to the top needs the same offset.
- **Fixed-position children** of an element with `backdrop-filter` or `transform` get trapped by it. That's why the mobile `.nav-sheet` is rendered outside `<header>`.
- **Spotlight groups.** `useSpotlight` attaches to a stable element. Don't put the ref on something that is re-keyed (the launchpad grid is re-keyed to replay its entrance animation). Each card needs `className="spotlight"`, `data-spotlight` and a `<SpotlightRing />` as its first child. Don't give the card `overflow: hidden`, because that clips the 1px ring; clip inner parts instead, as `.project__cover` does.
- **Selected work vs Launchpad.** `projects.ts` is for research, coursework and side projects. Never feature anything that's already in the launchpad (`apps.ts`): the user wants the two kept separate.
- **Search.** `searchScore` requires every query word to match. Names are fuzzy-matched; long text is substring-only.
- **Privacy.** The user asked to keep contact details away from spam scrapers, and the repo is public.
  - No phone number or street address, anywhere.
  - The email lives only as `site.email = { user, domain }` and is joined by `emailAddress()` inside click handlers. Never render it, put it in an `href`, or write it whole in any committed file, including docs. Check with `grep -rn "@gmail" src dist`.
  - Photos are published only as resized copies with metadata stripped (Pillow: `ImageOps.exif_transpose`, then save a fresh image). Camera originals carry GPS, so never commit them. Gallery photos go through `npm run photos`; the originals live in the git-ignored `photo-inbox/`.
  - Don't publish the résumé PDF as-is: it contains the phone number and address.

## Dependencies and the lockfile

- The author's machine resolves npm through a corporate Artifactory mirror. Public registry.npmjs.org is **not reachable** from it, so don't add an `.npmrc` that points this project at the public registry.
- `package-lock.json` must contain only `https://registry.npmjs.org/` URLs. Never commit private-registry hostnames. `scripts/public-lockfile.mjs` runs on `postinstall` to rewrite them, and CI runs it with `--check`. After any `npm install <pkg>`, confirm with `npm run check:lockfile`.

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds on every push to `master` and deploys through `actions/deploy-pages`. It's the same workflow as the user's other repos, with an added lockfile check. The repo's Pages source must be set to "GitHub Actions". The old `gh-pages` branch flow is gone.

## Verifying UI changes

Chrome is installed at `C:/Program Files/Google/Chrome/Application/chrome.exe`. To screenshot or drive the built site, install `puppeteer-core` in a temp directory outside the repo, point it at that executable, and run it against `npm run preview` (`http://localhost:4173/personal-website/`). Check 390 px, 768 px and 1440 px widths, in both colour schemes.

Puppeteer gotchas:

- `screenshot({ clip })` takes page coordinates, but `boundingBox()` returns viewport coordinates. After scrolling, take full-viewport screenshots instead.
- Tracing returns a `Uint8Array`. Decode it with `Buffer.from(buf).toString()`.

For performance work, use `page.tracing` at `deviceScaleFactor: 2` and sum event durations per second. The useful events are `DirectRenderer::DrawFrame` (compositing), `RasterTask`, `UpdateLayoutTree` (style recalc), `Paint` and `FunctionCall`. Headless Chrome on this machine uses a software renderer, so the absolute numbers are inflated; compare before and after. To find which feature is responsible, inject a CSS override that switches it off (`page.addStyleTag`) and re-measure.
