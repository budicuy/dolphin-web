# Release Changelog (`07 / CHANGELOG`) Design

**Date:** 2026-12-24
**Status:** Draft (awaiting user approval)
**Size:** Small change

## Intent & Why
Add a live **Release Changelog** section at the bottom of `dolphin-web` (below `06 / INSTALL`, above `Footer`) so visitors can read Dolphin Launcher's release history directly on the landing page without leaving for GitHub, matching the visual feel of the launcher's own changelog view while integrating seamlessly with the website's architectural design system.

## Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Show **Dolphin Launcher** releases only (`budicuy/dolphin-launcher`), 5 releases initially with the newest release expanded by default (`Latest` badge, `Beta` badge for prereleases).
  - Support loading **all** older releases (currently 27+) progressively via a **Load More** button using a Next.js **Server Action (`"use server"`)** backed by `"use cache"` (30-minute TTL).
  - Use **Gaya 1 (Architectural Hairline)** matching `06 / INSTALL` FAQ: sharp 0px edges, full-width hairline dividers, glowing `#f33ce9` left bar on open/hover, `CornerStar`, `ChapterBar` (`07 / CHANGELOG`), and smooth accordion animation via `AnimatePresence`.
  - Parse and safely render GitHub release markdown (`### Added`/`Changed`/`Fixed`/`Security` section headers with color-coded dots, bullet lists, `**bold**`, `*italic*`, `` `code` ``, and inline links) with zero new npm dependencies.
  - Localize section chrome (title, subtitle, buttons, empty/error states, badges) in EN and ID via `lib/i18n`. Release body text stays as published on GitHub.
- **Non-Goals:**
  - Tabs or feeds for `dolphin-proton` or `dolphin-hud`.
  - REST API route (`app/api/changelog/route.ts`).
  - Searching, filtering, or pinning releases.
- **Anti-Goals:**
  - Client-side direct fetches to `api.github.com` (exposes visitor IPs to GitHub's 60 req/hr rate limit).
  - Sending all 27+ release bodies in the initial SSR/RSC payload.
  - Raw unrendered markdown symbols (such as literal `*Wuthering Waves*`) or unsafe `dangerouslySetInnerHTML`.

## Constraints
- Next.js 16 (`cacheComponents: true`, `reactCompiler: true`) — dynamic fetches must stay inside `"use cache"` + `<Suspense>`.
- No new dependencies (`package.json` stays unchanged).
- Validation uses `./node_modules/.bin/biome check`, `./node_modules/.bin/tsc --noEmit`, and `./node_modules/.bin/next build`.
- Keep Server Action input clamped (`page >= 1`, integer, max safe page cap e.g. `50`, fixed `perPage = 5`) so callers cannot request arbitrary sizes.

## Approaches Considered
1. **API Route (`/api/changelog`) + Server Cache (`"use cache"`):** Lightweight initial HTML, shields visitors from GitHub rate limits, paginates beyond 100 releases. *Tradeoff:* Adds an extra route handler endpoint.
2. **Fetch all upfront (`per_page=100`) on server, slice on client:** Instant Load More with 1 GitHub request. *Tradeoff:* Bloats initial HTML/RSC payload as releases grow and caps at 100 releases.
3. **Direct client fetch to GitHub API:** Zero server endpoint. *Tradeoff:* Fragile under GitHub's 60 req/hr per-IP rate limit.

**Chosen Approach:** Variant of **Pendekatan 1 using a Server Action (`"use server"`) instead of an API route** — user specifically preferred `"use server"` over creating `/api/changelog`. Keeps initial HTML small (5 releases), protects visitors from GitHub rate limits via `"use cache"` (30-min TTL), and avoids adding an API route.

## Decided Design Details
- **Data layer (`lib/releases.ts`):**
  - Export `ChangelogEntry` (`version`, `title`, `body`, `publishedAt`, `htmlUrl`, `prerelease`) and `ChangelogPage` (`entries`, `page`, `hasMore`).
  - Export `getLiveChangelogPage(page = 1, perPage = 5): Promise<ChangelogPage>` with `"use cache"` and `cacheLife({ stale: 1800, revalidate: 1800, expire: 1800 })`.
  - Filter out drafts and entries missing `tag_name`. Derive `hasMore` from `rawLength === perPage` (exact boundary check via GitHub `Link: rel="next"` header when available, falling back to `rawLength === perPage`).
  - Return empty `entries: []` gracefully on fetch failure so the landing page never crashes; keep `getLiveReleaseSummary()` working unchanged.
- **Server Action (`app/actions/changelog.ts`):**
  - `"use server"` exporting `loadMoreChangelog(page: number): Promise<ChangelogPage>` that validates/clamps `page` (`Math.max(1, Math.min(50, Math.floor(page)))`) and delegates to `getLiveChangelogPage(safePage, 5)`.
- **Markdown renderer (`lib/changelog-markdown.ts` or helper inside component):**
  - Pure React-element parser (no `dangerouslySetInnerHTML`) splitting `### Heading` sections and `- ` bullet items, with inline formatting for `**bold**`, `*italic*`, `` `code` ``, and `[label](https://...)` (only `https://`/`http://` URLs allowed).
- **UI component (`components/sections/changelog-section.tsx`):**
  - Architectural Hairline layout (`section#changelog`, `max-w-[1280px]`, `border-x border-line`, `CornerStar`, `ChapterBar` `07 / CHANGELOG`, `LAST 5+ RELEASES · GITHUB` / `GitHub Releases` link button).
  - First release (`index === 0`) expanded by default; clicking toggles accordion with `AnimatePresence` smooth height/opacity animation and `#f33ce9` glowing left bar.
  - Per-row metadata: chevron, monospace version tag, `YYYY-MM-DD` date, `Latest` badge (first item only), `Beta` badge (when `prerelease`), and external GitHub tag link icon (`↗`) positioned outside the `<button>` trigger for valid HTML/a11y.
  - Footer bar under the list: shows loaded count (`5 loaded` / `5 rilis dimuat`) + **Load More** button when `hasMore` is true (with loading spinner & inline retry message on error).
- **Wiring & i18n:**
  - Add `<Suspense>`-wrapped `<LiveChangelog />` in `app/page.tsx` between `<LiveInstallFaq />` and `<Footer />`.
  - Add `changelog` link to `Footer` section navigation (`sectionLinks`).
  - Add `changelog` keys to `lib/i18n/types.ts`, `lib/i18n/en.ts`, and `lib/i18n/id.ts`.

## Left to the Builder
- Exact spacing/responsive breakpoints and spinner icon choice (`CircleNotch` from `@phosphor-icons/react`).
- Whether to share the `fetch` helper inside `lib/releases.ts` with `getLiveReleaseSummary()`.
- Exact `en.ts` / `id.ts` copy phrasing matching the site's existing tone.
- Subtle empty/fallback skeleton while `<Suspense>` streams `LiveChangelog`.
