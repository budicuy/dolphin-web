# Dolphin Launcher Promotional Website (`dolphin-web`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Eksekusi dengan Swarm-driven (`gemini-4-hydrogen-low` / `gemini-4-hydrogen-medium` implementer paralel + verifier `gemini-4-neon-high`) atau `superpowers:subagent-driven-development` / `superpowers:executing-plans`. Langkah menggunakan sintaks checkbox (`- [ ]`).

**Goal:** Membangun website promosi satu halaman interaktif bilingual (`EN | ID`) untuk **Dolphin Launcher** & **Dolphin Proton** di `/home/budicuy/Dokumen/PROJEK/dolphin-web` dengan palet Obsidian + gradien asli logo Dolphin, animasi spring 60fps (`motion`), ikon `@phosphor-icons/react`, 11 screenshot asli + 5 UI crop beranotasi, serta versi live dari GitHub Releases.

**Architecture:** Next.js 16 App Router (`cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`) + React 19 + Tailwind CSS v4 (`@theme inline`) + Biome. Shell halaman dirender instan dengan fallback versi aman sementara `<Suspense>` men-stream `getLiveReleaseSummary()` (`'use cache'` + `cacheLife('hours')`) ke badge versi dan `InstallCommandBar` (`hasStableRelease` guard). Seluruh copy diketik ketat via `SiteDictionary` (`en.ts` & `id.ts`), aset dikonversi ke WebP (`q=88`) di `public/images/`, dan seluruh interaksi UI (4-game hero switcher, 8-slide annotated Screenshot Tour + Lightbox, Bento Grid, FAQ accordion, switcher `EN | ID`) menggunakan `motion` GPU-composited + `<MotionConfig reducedMotion="user">`.

**Tech Stack:** Next.js `16.4.6`, React `19.3.0`, Tailwind CSS `4.3.3`, TypeScript `5`, Biome `2.4.2`, `motion`, `@phosphor-icons/react`.

**Spec:** `docs/superpowers/specs/2026-11-29-dolphin-launcher-promo-website-design.md`

## Global Constraints

- **Design system fidelity:** Tema Obsidian permanen (`#0A0B10` → `#171922`), hairline `rgba(255,255,255,0.09)`/`0.18`, gradien logo Dolphin `#6000C0 → #8F55F5 → #A020F0 → #F030D0`, font `Geist` + `Geist_Mono`.
- **Icons & Motion:** Hanya gunakan `@phosphor-icons/react` untuk ikon UI dan `motion/react` untuk animasi (wajib `<MotionConfig reducedMotion="user">`, hanya animasikan properti GPU-composited `transform`/`opacity`).
- **Bilingual parity & SSR safety:** Interface `SiteDictionary` menjamin 100% parity `en.ts` ↔ `id.ts`; default SSR `"en"`, sinkronisasi `localStorage` di `useEffect` tanpa hydration mismatch.
- **Asset hygiene & completeness:** Seluruh 11 screenshot (`public/images/screenshots/*.webp`) dan tepat 5 UI crop (`public/images/crops/*.webp`) aktif digunakan di halaman (0 gambar tak terpakai, 0 kemunculan `HyperX` di teks maupun gambar).
- **Next.js 16 `cacheComponents` safety:** Setiap server fetch (`getLiveReleaseSummary`) wajib memakai `'use cache'` + `cacheLife('hours')` dan dipanggil di dalam `<Suspense>` agar `next build` lulus tanpa error.
- **Channel safety:** `InstallCommandBar` default pada `Rolling`; ketika `hasStableRelease === false`, tab `Stable` menampilkan pratinjau perintah + badge "Coming soon" dengan tombol Copy nonaktif.
- **Quality gate:** `npm run lint` (`biome check`), `npx tsc --noEmit`, dan `npm run build` semuanya wajib lulus dengan 0 error & 0 warning.

## Review Focus

1. **Kompatibilitas Next.js 16 `cacheComponents: true` + React Compiler:** Pemanggilan `getLiveReleaseSummary()` di luar `<Suspense>` atau tanpa `'use cache'` akan mematahkan `next build`; serta mutasi state tidak valid akan memicu error React Compiler (diuji di Task 2 & Task 6).
2. **Hydration mismatch pada switcher bahasa `EN | ID`:** Membaca `localStorage` saat render awal menyebabkan hydration error; `LocaleProvider` wajib selalu render `"en"` di initial pass lalu sinkron di `useEffect` (diuji di Task 3 & Task 6).
3. **Tab `Stable` ketika `launcherStable === null`:** Pengunjung tidak boleh bisa menyalin perintah `curl ... | sh` yang menghasilkan 404 sebelum tag `v*` terbit; tombol Copy wajib disabled saat `channel === "stable" && !hasStableRelease` (diuji di Task 3).
4. **Akurasi koordinat pin Screenshot Tour & zero-overlap di Desktop (`1440×900`) & Mobile (`390×844`):** Pin bernomor 1–3 pada 8 slide harus tepat berada di elemen UI target tanpa menutupi teks UI utama dan tidak menyebabkan horizontal overflow di viewport 390px (diuji di Task 2, Task 4, & verifikasi visual browser).
5. **Nol referensi lama (`HyperX`) & Biome formatting compliance:** Seluruh file `app/`, `components/`, `lib/`, dan `public/` wajib lolos `rg -in 'hyperx'` = 0 baris dan `npm run lint` (`biome check`) = 0 warning/error (diuji di Task 6 & Verifier).

---

## Ringkasan Wave & Kepemilikan File (Zero Konflik Paralel)

- **Wave 1 (Paralel):** Task 1 (Dependencies, WebP Assets, `globals.css`, `lib/motion.ts`) || Task 2 (`lib/i18n/*`, `lib/screenshots.ts`, `lib/releases.ts`)
- **Wave 2 (Paralel):** Task 3 (`app-providers`, `ui/*`, `navbar`, `footer`, `hero-section`) || Task 4 (`screenshot-tour`, `bento-features`) || Task 5 (`supported-games`, `install-faq`, `final-cta`)
- **Wave 3 (Sekuensial):** Task 6 (`app/layout.tsx`, `app/page.tsx`, full `lint` + `tsc` + `next build` verification)

---

### Task 1: Dependencies, WebP Asset Pipeline, Design Tokens (`globals.css`), & Motion Presets

**Files:**
- Modify: `package.json`, `package-lock.json` (install `motion` dan `@phosphor-icons/react`)
- Create: `public/images/brand/logo-horizontal.png`, `public/images/brand/dolphin-icon-512.png`, `app/icon.png`
- Create: `public/images/screenshots/{classic-home-genshin,classic-home-hsr,classic-home-wuwa,classic-home-zzz,classic-island-menu,classic-download-wizard,classic-global-settings,classic-game-settings,gamepad-home,gamepad-detail,gamepad-settings}.webp`
- Create: `public/images/crops/{proton-card,download-panel,prefix-card,island-pill,gamepad-carousel}.webp`
- Remove: `public/{file,globe,next,vercel,window}.svg`, `app/favicon.ico` (diganti `app/icon.png`)
- Modify: `app/globals.css`
- Create: `lib/motion.ts`

**Interfaces:**
- Produces:
  - Semua 11 screenshot WebP (`1600×900`, `q=88`), 5 UI crop WebP (`q=88`), dan 2 aset brand PNG di `public/images/`.
  - `app/globals.css`: Tailwind v4 `@theme inline` tokens (`--color-obsidian-950`, `--color-obsidian-900`, `--color-obsidian-850`, `--color-obsidian-800`, `--color-ink-50`, `--color-ink-300`, `--color-ink-500`, `--color-brand-violet`, `--color-brand-purple`, `--color-brand-electric`, `--color-brand-magenta`), utility classes (`.glass-panel`, `.glass-card`, `.dolphin-gradient-text`, `.dolphin-gradient-bg`, `.dolphin-glow`), dan `scroll-behavior: smooth`.
  - `lib/motion.ts`: `ISLAND_SPRING`, `SMOOTH_EASE`, `fadeUpVariant`, `staggerContainer`, `viewportOnce`.

- [ ] **Step 1: Pasang `motion` dan `@phosphor-icons/react` via `npm install`**
- [ ] **Step 2: Konversi 11 screenshot + 5 crop ke WebP (`q=88`) via Python Pillow & salin aset brand + `app/icon.png`, hapus SVG bawaan starter**
- [ ] **Step 3: Implementasikan design tokens di `app/globals.css` dan shared spring presets di `lib/motion.ts`**
- [ ] **Step 4: Verifikasi daftar file `public/images/` (tepat 11 screenshots + 5 crops + 2 brand), `npx tsc --noEmit`, dan `npm run lint`**

---

### Task 2: Typed Bilingual i18n (`EN | ID`), Screenshot Tour Coordinates, & Live GitHub Releases Cache

**Files:**
- Create: `lib/i18n/types.ts`
- Create: `lib/i18n/en.ts`
- Create: `lib/i18n/id.ts`
- Create: `lib/i18n/index.ts`
- Create: `lib/screenshots.ts`
- Create: `lib/releases.ts`

**Interfaces:**
- Produces:
  - `Locale = "en" | "id"`, `SiteDictionary`, `getDictionary(locale: Locale): SiteDictionary`, `HERO_GAMES`, `TOUR_SLIDES` (8 slides: 5 `classic` + 3 `gamepad`, masing-masing dengan 3 hotspot pins `{ id, xPercent, yPercent, number }` yang diukur dari screenshot asli `1600×900` + `manifest.json`), `SUPPORTED_GAMES`.
  - `ReleaseSummary`: `{ launcherRolling: string; launcherStable: string | null; hasStableRelease: boolean; protonVersion: string; launcherReleaseUrl: string; protonReleaseUrl: string }`.
  - `DEFAULT_RELEASE_SUMMARY: ReleaseSummary` (fallback statis: `launcherRolling: "0.1.0-rolling"`, `launcherStable: null`, `hasStableRelease: false`, `protonVersion: "v11.0-20261129"`).
  - `getLiveReleaseSummary(): Promise<ReleaseSummary>` memakai `'use cache'` + `cacheLife("hours")` (import dari `next/cache`) dengan timeout `3500ms` dan fallback aman ke `DEFAULT_RELEASE_SUMMARY`.

- [ ] **Step 1: Inspeksi koordinat visual seluruh 8 layar Tour dari screenshot sumber `1600×900` + `manifest.json` untuk menentukan koordinat `(xPercent, yPercent)` presisi bagi 24 pin (3 per slide)**
- [ ] **Step 2: Implementasikan `lib/i18n/{types.ts,en.ts,id.ts,index.ts}` dengan copy natural bahasa Inggris & Indonesia untuk seluruh 7 section, 8 slide × 3 hotspot, 6 bento card, 4 game, & 5 FAQ**
- [ ] **Step 3: Implementasikan `lib/screenshots.ts` dan `lib/releases.ts` (`'use cache'` + `cacheLife("hours")`)**
- [ ] **Step 4: Verifikasi `npx tsc --noEmit` dan `npm run lint` pada `lib/`**

---

### Task 3: Providers, Shared UI Primitives, Navbar, Footer, & Hero Section

**Files:**
- Create: `components/providers/app-providers.tsx`
- Create: `components/ui/section-header.tsx`
- Create: `components/ui/install-command-bar.tsx`
- Create: `components/ui/release-badges.tsx`
- Create: `components/layout/navbar.tsx`
- Create: `components/layout/footer.tsx`
- Create: `components/sections/hero-section.tsx`

**Interfaces:**
- Consumes: `lib/i18n`, `lib/screenshots` (`HERO_GAMES`), `lib/releases` (`ReleaseSummary`), `lib/motion`, `@phosphor-icons/react`, `motion/react`.
- Produces:
  - `AppProviders({ children })`, `useLocale(): { locale: Locale; setLocale: (l: Locale) => void; dict: SiteDictionary }`.
  - `SectionHeader({ eyebrow, title, subtitle, align? })`.
  - `InstallCommandBar({ hasStableRelease, compact? })`: toggle `Rolling` (default) ↔ `Stable`, disable Copy + tampilkan badge amber "Coming soon" saat `Stable` dipilih & `!hasStableRelease`, feedback `Copied!` 1.8s dengan `Check` hijau.
  - `ReleaseBadges({ releases })`: live pill versi Launcher & Dolphin Proton dengan tautan GitHub Releases.
  - `Navbar()`, `Footer()`, `HeroSection({ releases })` (termasuk 4-game crossfade Hero Window interaktif dengan auto-cycle yang berhenti saat user klik).

- [ ] **Step 1: Implementasikan `AppProviders` (`LocaleContext` SSR-safe `"en"` + `localStorage` di `useEffect` + `<MotionConfig reducedMotion="user">`)**
- [ ] **Step 2: Implementasikan `SectionHeader`, `InstallCommandBar`, `ReleaseBadges`, `Navbar` (floating glass capsule + `layoutId="lang-pill"` + mobile drawer), dan `Footer`**
- [ ] **Step 3: Implementasikan `HeroSection` dengan 4-game interactive switcher & ambient logo glow**
- [ ] **Step 4: Verifikasi `npx tsc --noEmit` & `npm run lint`**

---

### Task 4: Interactive Annotated Screenshot Tour (8 Slides + Lightbox) & Feature Bento Grid

**Files:**
- Create: `components/sections/screenshot-tour.tsx`
- Create: `components/sections/bento-features.tsx`

**Interfaces:**
- Consumes: `useLocale()`, `TOUR_SLIDES` (`lib/screenshots.ts`), `SectionHeader`, `lib/motion`, `@phosphor-icons/react`, `motion/react`.
- Produces:
  - `ScreenshotTour()`: mode switcher `Classic Desktop` (5 slide) ↔ `Gamepad Console` (3 slide) dengan `layoutId="tour-mode"`, tab layar, gambar `1600×900` dengan 3 hotspot pin bernomor tersinkronisasi dua arah dengan Inspector Panel di kanan (desktop) / bawah (mobile), plus tombol Zoom Lightbox resolusi penuh (`Esc`, `←`, `→`).
  - `BentoFeatures()`: grid 12 kolom responsif dengan 6 kartu Obsidian Glass & border hover gradien logo menampilkan kelima UI crop (`proton-card.webp`, `island-pill.webp`, `download-panel.webp`, `prefix-card.webp`, `gamepad-carousel.webp`) + kartu Universal Linux Distro.

- [ ] **Step 1: Implementasikan `ScreenshotTour` lengkap dengan hotspot pin sinkron, Inspector Panel bilingual, dan Lightbox keyboard-accessible**
- [ ] **Step 2: Implementasikan `BentoFeatures` dengan 6 kartu asimetris memakai seluruh 5 crop WebP & ikon Phosphor**
- [ ] **Step 3: Verifikasi `npx tsc --noEmit` & `npm run lint`**

---

### Task 5: Supported Games Showcase, Quick Install & FAQ Accordion, & Final CTA

**Files:**
- Create: `components/sections/supported-games.tsx`
- Create: `components/sections/install-faq.tsx`
- Create: `components/sections/final-cta.tsx`

**Interfaces:**
- Consumes: `useLocale()`, `SUPPORTED_GAMES` (`lib/screenshots.ts`), `SectionHeader`, `InstallCommandBar`, `ReleaseSummary`, `lib/motion`, `@phosphor-icons/react`, `motion/react`.
- Produces:
  - `SupportedGames()`: 4 kartu game bawaan dengan latar WebP screenshot asli (`classic-home-{genshin,hsr,wuwa,zzz}.webp`), badge fitur (*Direct Official CDN*, *Dolphin Proton*, *Controller Ready*), dan callout *Import Existing Install*.
  - `InstallFaq({ releases })`: 3 langkah cepat, blok perintah `--uninstall` yang transparan (menjaga `games/` & `prefixes/`), matriks distro & DE/WM (`Arch`, `Ubuntu`, `Fedora`, `Debian`, `SteamOS`, `Bazzite`, `GNOME`, `KDE`, `Hyprland`, `Niri`), dan 5 FAQ interaktif dengan animasi accordion mulus.
  - `FinalCta({ releases })`: banner penutup dengan glow emblem `dolphin-icon-512.png` + `InstallCommandBar` + tombol GitHub.

- [ ] **Step 1: Implementasikan `SupportedGames`, `InstallFaq`, dan `FinalCta`**
- [ ] **Step 2: Verifikasi `npx tsc --noEmit` & `npm run lint`**

---

### Task 6: Root Layout, Streaming Page Assembly (`<Suspense>`), & Full Build Verification

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `AppProviders`, `Navbar`, `Footer`, `HeroSection`, `ScreenshotTour`, `BentoFeatures`, `SupportedGames`, `InstallFaq`, `FinalCta`, `getLiveReleaseSummary`, `DEFAULT_RELEASE_SUMMARY`.
- Produces: Halaman utama `/` lengkap yang merender shell statis cepat dan men-stream `ReleaseSummary` live via `<Suspense>` tanpa CLS.

- [ ] **Step 1: Perbarui `app/layout.tsx` dengan metadata SEO & OpenGraph Dolphin Launcher (`dolphin-icon-512.png`), kelas `dark bg-obsidian-950 text-ink-50`, font `Geist` + `Geist_Mono`, dan `AppProviders`**
- [ ] **Step 2: Susun `app/page.tsx` merender `Navbar`, `<Suspense fallback={<PageWithReleases releases={DEFAULT_RELEASE_SUMMARY} />}><LiveReleaseSections /></Suspense>` (atau Suspense pada blok yang membutuhkan `releases` sehingga seluruh halaman tetap streaming instan tanpa blocking!), dan `Footer`**
- [ ] **Step 3: Jalankan verifikasi penuh:**
  - `npm run lint` (`biome check`) → 0 errors, 0 warnings
  - `npx tsc --noEmit` → exit 0
  - `npm run build` (`next build`) → exit 0
  - `rg -in 'hyperx' app components lib public || true` → 0 baris
- [ ] **Step 4: Commit & lanjut ke verifikasi akhir + inspeksi visual browser (Desktop `1440×900` & Mobile `390×844`)**
