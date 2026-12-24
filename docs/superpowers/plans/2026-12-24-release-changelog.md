# Release Changelog (`07 / CHANGELOG`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a live, paginated **Release Changelog** section (`07 / CHANGELOG`) for **Dolphin Launcher** at the bottom of `dolphin-web` using Gaya 1 (Architectural Hairline), Next.js Server Action (`"use server"`) pagination backed by `"use cache"` (30 min), and a zero-dependency React markdown renderer.

**Architecture:** `lib/releases.ts` adds a pure pagination/normalization helper plus cached `getLiveChangelogPage(page, perPage)`. `app/actions/changelog.ts` exposes a validated `"use server"` wrapper `loadMoreChangelog(page)` so the client fetches older releases 5 at a time without creating an API route or exposing visitor IPs to GitHub rate limits. `lib/changelog-markdown.ts` parses release markdown into plain AST nodes (zero `dangerouslySetInnerHTML`, safe URL filtering) rendered by `components/sections/changelog-section.tsx`.

**Tech Stack:** Next.js 16 (`cacheComponents`, `reactCompiler`, Server Actions), React 19, TypeScript 5, Tailwind CSS 4, `motion/react`, `@phosphor-icons/react`, Node 26 built-in `node:test`.

**Spec:** [docs/superpowers/specs/2026-12-24-release-changelog-design.md](../specs/2026-12-24-release-changelog-design.md)

## Global Constraints
- **Dolphin Launcher only** (`budicuy/dolphin-launcher`), 5 releases per page, newest expanded by default (`Latest` badge, `Beta` badge for prereleases).
- **Server Action (`"use server"`)**, NOT an API route (`app/api/changelog/route.ts` must NOT be created).
- **`"use cache"` + `cacheLife({ stale: 1800, revalidate: 1800, expire: 1800 })`** on server release fetches; initial render wrapped in `<Suspense>`.
- **Zero new npm dependencies** (`package.json` unchanged).
- **No `dangerouslySetInnerHTML`**; inline links allow only `http://` and `https://` URLs.
- **No edits to `ScrollRuler` / `ChapterId`** (keep the 7-star Delphinus constellation intact).
- **Validation tools:** `./node_modules/.bin/biome check`, `./node_modules/.bin/tsc --noEmit`, `./node_modules/.bin/next build`, `node --test`.
- **Commit policy:** Do NOT commit unless requested; or keep working tree ready for user review if combining with existing uncommitted edits. (Note: repo currently has uncommitted edits from earlier tasks — never revert or stage unrelated files.)

## Review Focus
1. **GitHub API error, timeout, or non-array response** -> `parseChangelogResponse` / `getLiveChangelogPage` returns `{ entries: [], page, hasMore: false }` without throwing or crashing SSR.
2. **CRLF (`\r\n`) line endings and missing `###` headings in GitHub release bodies** -> parser normalizes `\r\n` and groups orphan bullets under a default section (empty title) instead of dropping text.
3. **Malformed or unsafe markdown links** (e.g. `[click](javascript:alert(1))` or unclosed `*` / `` ` ``) -> unsafe schemes render as plain text, unclosed delimiters never loop infinitely or crash.
4. **Pagination boundary & duplicate tags when a new release ships between page loads** -> `hasMore` checks GitHub `Link: rel="next"` header first (falling back to `rawLength === perPage`), and client deduplicates appended entries by `version`.
5. **Invalid Server Action `page` argument** (`NaN`, `0`, `-5`, `3.9`, `999`) -> `clampChangelogPage` clamps cleanly to integer in `[1, 50]`.

---

## File Structure
- **Create:** `lib/changelog-markdown.ts` — Pure markdown AST parser (blocks + inline tokens + safe URL check).
- **Create:** `lib/changelog-utils.ts` — Pure helpers shared by `lib/releases.ts` and `app/actions/changelog.ts`: `clampChangelogPage`, `hasNextPageLink`, `normalizeChangelogEntries`, `mergeChangelogEntries`.
- **Create:** `app/actions/changelog.ts` — `"use server"` Server Action `loadMoreChangelog(page: number)`.
- **Create:** `components/sections/changelog-section.tsx` — Client component implementing Gaya 1 Architectural Hairline accordion, markdown rendering, and Load More button.
- **Create:** `tests/changelog.test.ts` — Node built-in `node:test` suite covering all pure helpers and markdown edge cases.
- **Modify:** `lib/releases.ts` — Export `ChangelogEntry`, `ChangelogPage`, `DEFAULT_CHANGELOG_PAGE`, and `"use cache"` `getLiveChangelogPage(page = 1, perPage = 5)`.
- **Modify:** `lib/i18n/types.ts`, `lib/i18n/en.ts`, `lib/i18n/id.ts` — Add `changelog` dictionary block.
- **Modify:** `app/page.tsx` — Render `<Suspense fallback={<ChangelogSection initialPage={DEFAULT_CHANGELOG_PAGE} />}><LiveChangelog /></Suspense>` between `<LiveInstallFaq />` and `<Footer />`.
- **Modify:** `components/layout/footer.tsx` — Add `changelog` link to `sectionLinks`.

---

### Task 1: Pure changelog helpers & pagination safety

**Files:**
- Create: `lib/changelog-utils.ts`
- Test: `tests/changelog.test.ts`

**Interfaces:**
- Produces:
  - `export interface ChangelogEntry { version: string; title: string; body: string; publishedAt: string; htmlUrl: string; prerelease: boolean; }`
  - `export interface ChangelogPage { entries: ChangelogEntry[]; page: number; hasMore: boolean; }`
  - `export const CHANGELOG_PAGE_SIZE = 5;`
  - `export const CHANGELOG_MAX_PAGE = 50;`
  - `export function clampChangelogPage(page: number): number`
  - `export function hasNextPageLink(linkHeader: string | null): boolean | null`
  - `export function normalizeChangelogEntries(raw: unknown): ChangelogEntry[]`
  - `export function mergeChangelogEntries(existing: ChangelogEntry[], incoming: ChangelogEntry[]): ChangelogEntry[]`

- [ ] **Step 1: Write failing tests in `tests/changelog.test.ts`**
  - `clampChangelogPage`: `NaN` → `1`, `0` → `1`, `-5` → `1`, `3.9` → `3`, `999` → `50`, `2` → `2`.
  - `hasNextPageLink`: `'<https://api.github.com/...?page=2>; rel="next", <...>; rel="last"'` → `true`; `'<...>; rel="prev"'` → `false`; `null` → `null`.
  - `normalizeChangelogEntries`: filters out `draft: true` and missing `tag_name`; returns `[]` for non-array (`{ message: "API rate limit" }`); maps `tag_name`/`name`/`body`/`published_at`/`html_url`/`prerelease` cleanly with safe defaults.
  - `mergeChangelogEntries`: appends only entries whose `version` is not already in `existing` while preserving order.

- [ ] **Step 2: Run test to verify it fails**
  - Run: `node --test tests/changelog.test.ts`
  - Expected: FAIL (`ERR_MODULE_NOT_FOUND` for `lib/changelog-utils.ts`).

- [ ] **Step 3: Implement `lib/changelog-utils.ts`**
  - Export exact types, constants, and pure functions listed in Interfaces.

- [ ] **Step 4: Run test to verify it passes**
  - Run: `node --test tests/changelog.test.ts`
  - Expected: PASS (all Task 1 tests green).

---

### Task 2: Zero-dependency safe markdown AST parser

**Files:**
- Create: `lib/changelog-markdown.ts`
- Modify: `tests/changelog.test.ts`

**Interfaces:**
- Produces:
  - `export type InlineNode = { type: "text"; value: string } | { type: "strong"; value: string } | { type: "em"; value: string } | { type: "code"; value: string } | { type: "link"; label: string; href: string };`
  - `export interface ChangelogSectionGroup { heading: string | null; category: "added" | "changed" | "fixed" | "security" | "other"; items: InlineNode[][]; }`
  - `export function parseChangelogMarkdown(markdown: string): ChangelogSectionGroup[]`
  - `export function parseInlineMarkdown(text: string): InlineNode[]`

- [ ] **Step 1: Add failing tests for markdown parsing in `tests/changelog.test.ts`**
  - Parses CRLF (`\r\n`) `### Added` / `### Changed` / `### Fixed` / `### Security` sections with bullet items into matching `category` values.
  - Preserves orphan bullets (no preceding `###` heading) under `heading: null, category: "other"`.
  - Parses inline `**bold**`, `*Wuthering Waves*`, `` `code` ``, and nested italic inside bold (or handles `**Delta (*Wuthering Waves*)**` without leaving raw `*` around *Wuthering Waves*).
  - Allows `https://` and `http://` links; converts `[click](javascript:alert(1))` to plain text `{ type: "text", value: "click" }`.
  - Handles unclosed `*`, `**`, `` ` ``, and empty string `""` cleanly without throwing or hanging.

- [ ] **Step 2: Run test to verify it fails**
  - Run: `node --test tests/changelog.test.ts`
  - Expected: FAIL (`ERR_MODULE_NOT_FOUND` for `lib/changelog-markdown.ts`).

- [ ] **Step 3: Implement `lib/changelog-markdown.ts`**
  - Normalize `\r\n` → `\n`; group `### Heading` lines and `- ` / `* ` bullet lines; strip outer formatting inside `parseInlineMarkdown` cleanly (and support nested `*italic*` inside `**bold**` by making `strong` hold plain string or allowing recursive children — keep `InlineNode` clean: if `strong` needs nested italic/code, define `children: InlineNode[]` on `strong` and `em` in this task!).
  - *Type refinement locked before implementation:* use `children: InlineNode[]` on `strong` and `em` so `**Delta updates for Kuro Games (*Wuthering Waves* & *Punishing: Gray Raven*):**` (exact string from real `v0.17.0` release!) renders both bold AND italic properly!

- [ ] **Step 4: Run test to verify it passes**
  - Run: `node --test tests/changelog.test.ts`
  - Expected: PASS (all Task 1 & 2 tests green).

---

### Task 3: Cached server fetcher & `"use server"` Server Action

**Files:**
- Modify: `lib/releases.ts`
- Create: `app/actions/changelog.ts`

**Interfaces:**
- Consumes: `ChangelogEntry`, `ChangelogPage`, `CHANGELOG_PAGE_SIZE`, `clampChangelogPage`, `hasNextPageLink`, `normalizeChangelogEntries` from `@/lib/changelog-utils`.
- Produces:
  - In `lib/releases.ts`:
    - Re-export `type ChangelogEntry`, `type ChangelogPage`.
    - `export const DEFAULT_CHANGELOG_PAGE: ChangelogPage = { entries: [], page: 1, hasMore: false };`
    - `export async function getLiveChangelogPage(page = 1, perPage = CHANGELOG_PAGE_SIZE): Promise<ChangelogPage>` (marked `"use cache"` with `cacheLife({ stale: 1800, revalidate: 1800, expire: 1800 })`).
  - In `app/actions/changelog.ts`:
    - `"use server"`
    - `export async function loadMoreChangelog(page: number): Promise<ChangelogPage>`

- [ ] **Step 1: Extend `lib/releases.ts`**
  - Add `DEFAULT_CHANGELOG_PAGE` and `getLiveChangelogPage(page = 1, perPage = CHANGELOG_PAGE_SIZE)` fetching `https://api.github.com/repos/budicuy/dolphin-launcher/releases?page=${safePage}&per_page=${perPage}` with `GITHUB_HEADERS` and `AbortSignal.timeout(3500)`.
  - Derive `hasMore` using `hasNextPageLink(res.headers.get("link")) ?? (Array.isArray(raw) && raw.length === perPage)`.
  - Return `{ entries: [], page: safePage, hasMore: false }` on non-OK HTTP status or error.
  - Keep existing `getLiveReleaseSummary()` behavior intact.

- [ ] **Step 2: Create `app/actions/changelog.ts`**
  - `"use server"` directive at top of file.
  - `loadMoreChangelog(page: number)` clamps `page` via `clampChangelogPage(page)` and returns `getLiveChangelogPage(safePage, CHANGELOG_PAGE_SIZE)`.

- [ ] **Step 3: Type-check & lint**
  - Run: `cd /home/budicuy/Dokumen/PROJEK/PROJEK/dolphin-web && ./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/biome check lib/releases.ts app/actions/changelog.ts lib/changelog-utils.ts lib/changelog-markdown.ts`
  - Expected: Exit 0, zero errors.

---

### Task 4: i18n keys & Gaya 1 `ChangelogSection` UI + page/footer wiring

**Files:**
- Modify: `lib/i18n/types.ts`
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/id.ts`
- Create: `components/sections/changelog-section.tsx`
- Modify: `app/page.tsx`
- Modify: `components/layout/footer.tsx`

**Interfaces:**
- Consumes: `ChangelogPage` from `@/lib/changelog-utils`, `loadMoreChangelog` from `@/app/actions/changelog`, `parseChangelogMarkdown` & `type InlineNode` from `@/lib/changelog-markdown`, `DEFAULT_CHANGELOG_PAGE` & `getLiveChangelogPage` from `@/lib/releases`.
- Produces: `export function ChangelogSection({ initialPage }: { initialPage: ChangelogPage })`

- [ ] **Step 1: Add `changelog` copy to `lib/i18n/types.ts`, `en.ts`, and `id.ts`**
  - Fields: `chapterCode` (`"07"`), `chapterTitle` (`"CHANGELOG"`), `chapterMeta`, `titleLead`, `titleAccent`, `subtitle`, `githubCta`, `latestBadge`, `betaBadge`, `loadMore`, `loading`, `loadedCount` (template string or `(count)` pattern matching repo style — use plain suffix string e.g. `loadedLabel` so it stays serializable), `allLoaded`, `emptyState`, `errorState`, `openReleaseAria`, `footerNavLabel`.

- [ ] **Step 2: Create `components/sections/changelog-section.tsx`**
  - Client component (`"use client"`) matching Gaya 1 Architectural Hairline:
    - `<section id="changelog" className="section-star-zone border-t border-line">` with `max-w-[1280px] border-x border-line`, `CornerStar` (`tl`, `tr`), `ChapterBar`, `blurRevealVariant` header with `titleLead` + italic serif `#f33ce9` `titleAccent` + `GitHub Releases` link button.
    - Accordion rows: `#f33ce9` glowing left bar on open/hover, chevron rotating smoothly, monospace `version`, `YYYY-MM-DD` date (`publishedAt.slice(0, 10)`), `Latest` badge (`index === 0`), `Beta` badge (`prerelease`).
    - External GitHub tag link (`ArrowSquareOut` / `ArrowUpRight`) placed as a sibling outside the `<button>` trigger (valid accessible HTML).
    - `AnimatePresence initial={false}` height/opacity transition matching `InstallFaq`.
    - Color-coded category dots: `added` `#f33ce9`, `changed` `#a855f7`, `fixed` `#22c55e`, `security` `#f59e0b`, `other` `var(--muted)`.
    - Bottom bar: displays loaded release count, inline error message if Server Action fails, and **Load More** button (`CircleNotch` spinning when loading) calling `loadMoreChangelog(currentPage + 1)` and merging via `mergeChangelogEntries`.

- [ ] **Step 3: Wire `<LiveChangelog />` into `app/page.tsx` and add link in `components/layout/footer.tsx`**
  - Add `<Suspense fallback={<ChangelogSection initialPage={DEFAULT_CHANGELOG_PAGE} />}><LiveChangelog /></Suspense>` between `<LiveInstallFaq />` and `<Footer />` in `app/page.tsx`.
  - Add `{ id: "changelog", label: dict.changelog.footerNavLabel }` to `sectionLinks` in `components/layout/footer.tsx`.

- [ ] **Step 4: Run full verification**
  - Run: `cd /home/budicuy/Dokumen/PROJEK/PROJEK/dolphin-web && node --test tests/changelog.test.ts && ./node_modules/.bin/biome check && ./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/next build`
  - Expected: All unit tests pass, biome clean, zero TypeScript errors, Next.js build succeeds cleanly (and confirms `"use server"` + `"use cache"` + `<Suspense>` compile with `cacheComponents: true`).

- [ ] **Step 5: Verify live in dev server**
  - Curl `http://localhost:3000` (check HTML contains `07` / `CHANGELOG` and `v0.17.0` with zero hydration/server errors in task-244 dev log).

---

## Self-Review Check
- **Spec coverage:** Gaya 1 layout, 5 initial + newest open, `Latest`/`Beta`, all releases via **Load More**, `"use server"` (no `/api/changelog`), `"use cache"` 30 min, safe markdown AST (zero `dangerouslySetInnerHTML`, no new deps), EN/ID i18n, `<Suspense>`, `Footer` link — all covered across Tasks 1–4.
- **Type consistency:** `strong` and `em` in `InlineNode` both use `children: InlineNode[]` so nested `**bold (*italic*)**` from real `v0.17.0` release notes renders accurately.
- **Review Focus coverage:** Every listed failure mode has a dedicated unit test in `tests/changelog.test.ts`.
