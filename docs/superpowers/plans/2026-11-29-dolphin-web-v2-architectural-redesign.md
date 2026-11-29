# Dolphin Web v2 Architectural Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use Swarm-driven execution (default proyek ini: implementer `gemini-4-hydrogen-low` atau model pilihan pengguna + verifier wajib `gemini-4-neon-high`) atau `superpowers:subagent-driven-development` / `superpowers:executing-plans` untuk mengeksekusi rencana ini task demi task. Langkah-langkah menggunakan format checkbox (`- [ ]`).

**Goal:** Merombak total tampilan dan seluruh copywriting website promosi **Dolphin Launcher** (`/home/budicuy/Dokumen/PROJEK/dolphin-web`) menjadi desain *Architectural Blueprint* ala `getartcraft.com` dalam palet matte obsidian + aksen logo Dolphin yang hemat, 4 font editorial, HTML5 2D Orbital Canvas, Lenis Smooth Scroll, stage screenshot selebar `1280px`, dan copy bilingual `EN | ID` bebas AI slop (`no-ai-slop`).

**Architecture:** Seluruh halaman dikunci di dalam rel vertikal terbingkai `max-w-[1280px] mx-auto border-x border-line` (sejajar piksel demi piksel dari Navbar hingga Footer melalui padding luar `xl:pr-[60px]`) dengan fixed right-edge Precision Scroll Ruler `60px` (`000%–100%`), garis hairline `1px` (`gap-px bg-line`), sudut tajam (`rounded-none`), dan 6 bab bernomor (`00`..`05`). Data rilis GitHub live tetap di-cache melalui `lib/releases.ts` (`"use cache"`) dan dibungkus 3 `<Suspense>` boundary (`LiveHero`, `LiveProtonSpotlight`, `LiveInstallFaq`) agar kompatibel penuh dengan Next.js `16.4.6` (`cacheComponents: true`). Seluruh 11 screenshot WebP & 5 UI crop WebP yang sudah tersedia di `public/images/` dipakai ulang tanpa konversi ulang.

**Tech Stack:** Next.js `16.4.6` (App Router, `cacheComponents: true`, `reactCompiler: true`), React `19.3.0`, TypeScript 5, Tailwind CSS `4.3.3`, `motion` (`motion/react`), `lenis`, `@phosphor-icons/react`, `next/font/google` (`Archivo`, `Instrument_Serif`, `Inter`, `Geist_Mono`), Biome `2.4.2`.

**Spec:** `docs/superpowers/specs/2026-11-29-dolphin-web-v2-architectural-redesign-design.md`

## Global Constraints

- **Lokasi proyek:** `/home/budicuy/Dokumen/PROJEK/dolphin-web` (tetap di branch `main`; jangan `git push` kecuali diminta pengguna).
- **Dependency baru maksimal 1:** hanya tambahkan `lenis` via `npm install lenis`. Dilarang menambah `three`, `lucide-react`, atau library UI/CSS eksternal lain.
- **Ikon:** 100% `@phosphor-icons/react` (0 import `lucide-react`).
- **Hukum Visual Anti-Slop:** nol `rounded-full` eyebrow pill di atas judul section, nol *gradient text* pada heading, nol kartu `rounded-2xl`/`rounded-3xl` melayang dengan drop-shadow, nol kabut glow ungu berlebihan; semua kartu, kontrol, terminal, dan tombol utama tajam (`rounded-none`) dipisahkan hairline `1px` (`gap-px bg-line`).
- **Hukum Copywriting Anti-Slop (`no-ai-slop`):** nol kata terlarang (`delve`, `foster`, `leverage`, `utilize`, `facilitate`, `empower`, `streamline`, `robust`, `cutting-edge`, `paradigm shift`, `game changer`, `tapestry`, `realm`, `beacon`, `multifaceted`, `meticulous`, `intricate`, `paramount`, `transformative`, `elevate`, `embark`, `supercharge`, `harness`, `ever-evolving`, `seamless`, `next-gen`, `effortless`, `console-grade`), nol pola kontras biner (*"Not X. It's Y."*), nol *colon reveals* dramatis, nol em-dash (`—`) pada seluruh copy di `lib/i18n/{en,id}.ts`, nol emoji pada heading, nol kebocoran kata `hyperx` (case-insensitive).
- **Fakta teknis wajib akurat:** binary launcher membutuhkan `glibc 2.35+` (Ubuntu 22.04 CI), Dolphin Proton membutuhkan `glibc 2.38+` (Ubuntu 24.04 CI), matriks distro mencantumkan `Ubuntu 24.04+` dan `Debian Testing/13` dengan catatan pemisahan `glibc`, perintah uninstall native adalah `dolphin-launcher --uninstall` (FAQ #4 mencatat `install.sh --uninstall` bekerja identik, keduanya menjaga `games/` & `prefixes/` tetap utuh).
- **Aset media:** pakai ulang 11 screenshot `1600×900` WebP dan 5 crop WebP dengan dimensi intrinsik persis (`proton-card.webp` `592×148`, `island-pill.webp` `316×42`, `download-panel.webp` `716×712`, `prefix-card.webp` `728×278`, `gamepad-carousel.webp` `1160×175`).
- **Gerbang verifikasi wajib lulus bersih:** `node scripts/check-copy.mjs`, `npm run lint` (`biome check`, 0 error, 0 warning), `npx tsc --noEmit`, dan `npm run build`.

## Review Focus

1. **`prefers-reduced-motion: reduce` aktif:** Lenis tidak boleh membajak scroll wheel, `<OrbitalCanvas>` hanya merender 1 frame statis tanpa loop `requestAnimationFrame`, dan elemen reveal tidak boleh tertahan di `opacity: 0` atau `blur(6px)` (dipin di Task 1 & Task 3).
2. **Clipboard API diblokir atau `hasStableRelease === false`:** Klik tombol copy di Hero CTA maupun `InstallCommandBar` wajib aman dengan `try/catch`; saat `hasStableRelease === false`, tab `STABLE` wajib menonaktifkan tombol copy (`disabled`), menampilkan `line-through` + badge amber `COMING SOON`, sedangkan Hero CTA otomatis menyalin perintah `rolling` tanpa auto-scroll (dipin di Task 3 & Task 4).
3. **Scroll Ruler `60px` & Mobile `390×844` tanpa overlap/overflow:** `ScrollRuler` wajib `hidden xl:flex` sinkron dengan `xl:pr-[60px]` di wrapper Navbar + halaman agar rel `max-w-[1280px] border-x` sejajar persis pada `>= 1280px` dan tidak memotong viewport pada `< 1280px`; semua blok `<code>` curl memiliki `overflow-x-auto` agar `scrollWidth <= clientWidth` di `390px` (dipin di Task 3, Task 5, & Task 6).
4. **Sticky Chapter Bar (`top-[49px]`) & Pin Screenshot `01 / INTERFACE` bebas tabrakan:** Tombol `[ZOOM ↗]` berada di technical header bar di atas gambar (bukan overlay), semua 24 pin tetap di zona aman `x: 5..95, y: 8..91`, dan perpindahan mode Classic ↔ Gamepad wajib mereset slide ke indeks pertama mode tersebut serta `activePinIndex` ke `0` (dipin di Task 4).
5. **Next.js 16 `cacheComponents: true` & Hydration `EN | ID`:** Seluruh panggilan `getLiveReleaseSummary()` wajib berada di dalam `<Suspense fallback={... DEFAULT_RELEASE_SUMMARY}>` (3 boundary: `LiveHero`, `LiveProtonSpotlight`, `LiveInstallFaq`) dan `AppProviders` memulai state SSR dengan `"en"` lalu sinkron `localStorage` di `useEffect` agar 0 hydration error (dipin di Task 1 & Task 6).

---

## Peta Gelombang & Kepemilikan File (Zero Overlap untuk Swarm)

- **Wave 1 (Paralel — Fondasi):**
  - `Task 1`: `package.json`, `package-lock.json`, `app/globals.css`, `lib/motion.ts`, `lib/install-commands.ts`, `components/providers/smooth-scroll.tsx`, `components/providers/app-providers.tsx`
  - `Task 2`: `scripts/check-copy.mjs`, `lib/i18n/types.ts`, `lib/i18n/en.ts`, `lib/i18n/id.ts`, `lib/i18n/index.ts`
- **Wave 2 (Paralel — Komponen & 6 Bab Halaman):**
  - `Task 3`: `components/ui/chapter-bar.tsx`, `components/ui/orbital-canvas.tsx`, `components/layout/scroll-ruler.tsx`, `components/ui/install-command-bar.tsx`, `components/layout/navbar.tsx`, `components/layout/footer.tsx`, serta hapus `components/sections/final-cta.tsx`, `components/ui/release-badges.tsx`, `components/ui/section-header.tsx`
  - `Task 4`: `components/sections/hero-section.tsx`, `components/sections/screenshot-tour.tsx`
  - `Task 5`: `components/sections/bento-features.tsx`, `components/sections/supported-games.tsx`, `components/sections/proton-spotlight.tsx`, `components/sections/install-faq.tsx`
- **Wave 3 (Integrasi & Verifikasi Penuh):**
  - `Task 6`: `app/layout.tsx`, `app/page.tsx` + verifikasi penuh seluruh gerbang.

---

### Task 1: Fondasi Design System, Lenis Smooth Scroll, Motion Reveal, & Shared Install Commands

**Files:**
- Modify: `package.json`, `package-lock.json`
- Modify: `app/globals.css`
- Modify: `lib/motion.ts`
- Create: `lib/install-commands.ts`
- Create: `components/providers/smooth-scroll.tsx`
- Modify: `components/providers/app-providers.tsx`

**Interfaces:**
- Consumes: `@/lib/i18n` (`getDictionary`, `Locale`, `SiteDictionary`)
- Produces:
  - `lib/install-commands.ts`:
    - `export type InstallChannel = "rolling" | "stable";`
    - `export const INSTALL_COMMANDS: Record<InstallChannel, string>` (`rolling`: `curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh -s -- --channel rolling`; `stable`: `curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh`)
    - `export const UNINSTALL_COMMAND = "dolphin-launcher --uninstall";`
    - `export function getDefaultInstallChannel(hasStableRelease: boolean): InstallChannel`
    - `export function getDefaultInstallCommand(hasStableRelease: boolean): string`
  - `lib/motion.ts`:
    - `export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;`
    - `export const blurRevealVariant: Variants`
    - `export const staggerContainer: Variants`
    - `export const viewportOnce = { once: true, amount: 0.15 } as const;`
  - `components/providers/smooth-scroll.tsx`:
    - `export function SmoothScrollProvider({ children }: { children: React.ReactNode })`
    - `export function scrollToSection(id: string): void`
  - `components/providers/app-providers.tsx`:
    - `export function AppProviders({ children }: { children: React.ReactNode })` (membungkus `<MotionConfig reducedMotion="user">`, `<SmoothScrollProvider>`, dan `LocaleContext.Provider`)
    - `export function useLocale(): { locale: Locale; setLocale: (locale: Locale) => void; dict: SiteDictionary }`
  - `app/globals.css`:
    - Tailwind v4 `@theme inline` tokens: `--color-bg`, `--color-bg-raised`, `--color-bg-sunken`, `--color-ink-strong`, `--color-ink`, `--color-muted`, `--color-faint`, `--color-line`, `--color-line-strong`, `--color-accent`, `--color-accent-ink`, `--color-accent-magenta`, `--color-invert-bg`, `--color-invert-fg`, `--color-semantic-green`, `--font-sans`, `--font-mono`, `--font-display`, `--font-serif`.
    - Utility classes: `.font-display`, `.font-wordmark`, `.font-serif-editorial`, `.hud-label`, `.invert-block`, `.tick`, `.hero-halo`.

- [ ] **Step 1: Install `lenis` di direktori proyek**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && npm install lenis`
Expected: `lenis` muncul di `package.json` `dependencies` dan `node_modules/lenis` terpasang tanpa error.

- [ ] **Step 2: Buat `lib/install-commands.ts` dan uji kontrak helper**

Buat `lib/install-commands.ts` dengan export `InstallChannel`, `INSTALL_COMMANDS`, `UNINSTALL_COMMAND`, `getDefaultInstallChannel(hasStableRelease: boolean)`, dan `getDefaultInstallCommand(hasStableRelease: boolean)` (mengembalikan `"stable"` jika `hasStableRelease === true`, selain itu `"rolling"`).

Run verifikasi cepat:
```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web && node --experimental-strip-types -e '
import assert from "node:assert/strict";
import { getDefaultInstallChannel, getDefaultInstallCommand, INSTALL_COMMANDS, UNINSTALL_COMMAND } from "./lib/install-commands.ts";
assert.equal(getDefaultInstallChannel(false), "rolling");
assert.equal(getDefaultInstallChannel(true), "stable");
assert.equal(getDefaultInstallCommand(false), INSTALL_COMMANDS.rolling);
assert.equal(getDefaultInstallCommand(true), INSTALL_COMMANDS.stable);
assert.equal(UNINSTALL_COMMAND, "dolphin-launcher --uninstall");
console.log("PASS install-commands");
'
```
Expected: `PASS install-commands`.

- [ ] **Step 3: Tulis ulang `app/globals.css` dengan palet Matte Obsidian & utilitas arsitektural**

Hapus seluruh kelas v1 (`glass-panel`, `dolphin-gradient-text`, `dolphin-gradient-bg`, `bg-obsidian-*`, `text-ink-50` lama) dan ganti dengan:
- `:root` custom properties persis sesuai spec Bagian 4.2 (`--bg: #0D0E12`, `--bg-raised: #12141A`, `--bg-sunken: #07080B`, `--ink-strong: #FFFFFF`, `--ink: #F2F1EE`, `--muted: rgba(242, 241, 238, 0.62)`, `--faint: rgba(242, 241, 238, 0.38)`, `--line: rgba(242, 241, 238, 0.14)`, `--line-strong: rgba(242, 241, 238, 0.36)`, `--accent: #8F55F5`, `--accent-ink: #B47CFF`, `--accent-magenta: #F030D0`, `--invert-bg: #FFFFFF`, `--invert-fg: #0B0B0C`, `--semantic-green: #22C55E`).
- `@theme inline` memetakan setiap `--color-*` ke variabel `:root` dan memetakan `--font-sans: var(--font-inter), system-ui, sans-serif`, `--font-mono: var(--font-geist-mono), ui-monospace, monospace`, `--font-display: var(--font-archivo), system-ui, sans-serif`, `--font-serif: var(--font-instrument), Georgia, serif`.
- `.font-display`: `font-family: var(--font-archivo), system-ui, sans-serif; font-weight: 620; font-stretch: 118%; letter-spacing: -0.025em;`
- `.font-wordmark`: `font-family: var(--font-archivo), system-ui, sans-serif; font-weight: 750; font-stretch: 125%; line-height: 0.95; letter-spacing: -0.04em;`
- `.font-serif-editorial`: `font-family: var(--font-instrument), Georgia, serif;`
- `.hud-label`: `font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase;`
- `.invert-block`: `transition: background-color 0.12s linear, color 0.12s linear, border-color 0.12s linear;` dengan `:hover` dan `:focus-visible` menukar `background-color: var(--invert-bg); color: var(--invert-fg); border-color: var(--invert-bg);`.
- `.tick`: posisi relatif/absolut crosshair `+` (`9px × 1px` & `1px × 9px`, warna `var(--line-strong)`, `pointer-events: none`) via `::before` dan `::after` agar komponen bisa memasang 4 titik registrasi di sudut panel.
- `.hero-halo`: backdrop blur lembut dengan `mask-image: radial-gradient(ellipse 68% 62% at 50% 48%, #000 45%, transparent 100%)` untuk menjaga keterbacaan teks di atas `<OrbitalCanvas>`.
- `@media (prefers-reduced-motion: reduce)`: mematikan transisi halus dan memastikan elemen reveal tidak tertahan pada `filter: blur(...)`.
- Scrollbar tipis gelap minimal & `scroll-margin-top: 98px` pada `section[id]` (kompensasi tinggi Navbar `49px` + Sticky ChapterBar `41px`).

- [ ] **Step 4: Perbarui `lib/motion.ts` dengan blur-to-sharp reveal**

Implementasikan `SMOOTH_EASE = [0.22, 1, 0.36, 1] as const`, `blurRevealVariant` (`hidden: { opacity: 0, y: 14, filter: "blur(6px)" }`, `visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: SMOOTH_EASE } }`), `staggerContainer` (`staggerChildren: 0.06, delayChildren: 0.03`), dan `viewportOnce = { once: true, amount: 0.15 } as const`.

- [ ] **Step 5: Buat `components/providers/smooth-scroll.tsx` dan integrasikan ke `components/providers/app-providers.tsx`**

Implementasikan `SmoothScrollProvider` (`"use client"`):
- Simpan referensi instance `Lenis | null` pada module-level ref yang diakses `scrollToSection(id: string)`.
- Di `useEffect`, cek `window.matchMedia("(prefers-reduced-motion: reduce)").matches`. Jika `true`, JANGAN inisialisasi Lenis (fallback scroll native). Jika `false`, buat `new Lenis({ duration: 1.05, smoothWheel: true })`, jalankan loop `requestAnimationFrame`, dan bersihkan via `cancelAnimationFrame` + `lenis.destroy()` + reset ref ke `null` saat unmount.
- Dengarkan event perubahan `matchMedia("(prefers-reduced-motion: reduce)")` agar jika preferensi berubah saat runtime, Lenis langsung dihancurkan.
- `scrollToSection(id: string)`: bersihkan prefix `#`, cari `document.getElementById(cleanId)`. Jika ditemukan dan Lenis aktif, panggil `lenis.scrollTo(el, { offset: -49 })`; jika tidak, panggil `el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })`.
- Di `components/providers/app-providers.tsx`, bungkus `children` dengan `<MotionConfig reducedMotion="user"><SmoothScrollProvider><LocaleContext.Provider ...>{children}</LocaleContext.Provider></SmoothScrollProvider></MotionConfig>`. Pertahankan inisialisasi state SSR `"en"` dan sinkronisasi `localStorage` di `useEffect` (Review Focus #5).

- [ ] **Step 6: Verifikasi lint & tipe file Task 1, lalu commit**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && npx biome check app/globals.css lib/motion.ts lib/install-commands.ts components/providers/smooth-scroll.tsx components/providers/app-providers.tsx`
Expected: 0 error, 0 warning.

```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
git add package.json package-lock.json app/globals.css lib/motion.ts lib/install-commands.ts components/providers/smooth-scroll.tsx components/providers/app-providers.tsx
git commit -m "feat(design): add v2 matte obsidian tokens, lenis smooth scroll, and blur reveal"
```

---

### Task 2: Kamus Bilingual `EN | ID` Bebas AI Slop (`no-ai-slop`) & Script Audit Copy

**Files:**
- Create: `scripts/check-copy.mjs`
- Modify: `lib/i18n/types.ts`
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/id.ts`
- Modify: `lib/i18n/index.ts`

**Interfaces:**
- Consumes: tidak bergantung pada task lain (bisa berjalan paralel dengan Task 1).
- Produces:
  - `lib/i18n/types.ts` & `lib/i18n/index.ts` mengekspor `Locale`, `TourMode`, `TourSlideId`, `GameId`, `ChapterId` (`"hero" | "interface" | "engine" | "games" | "proton" | "install"`), `RulerChapterCopy`, `TourPinCopy`, `TourSlideCopy`, `BentoCardCopy`, `GameItemCopy`, `ProtonMetricCopy`, `InstallStepCopy`, `FaqItemCopy`, `SiteDictionary`, `getDictionary(locale: Locale): SiteDictionary`.
  - Struktur exact `SiteDictionary`:
    - `nav`: `{ overview, interface, engine, games, proton, install, github, openMenu, closeMenu }`
    - `ruler`: `{ chapters: [RulerChapterCopy, RulerChapterCopy, RulerChapterCopy, RulerChapterCopy, RulerChapterCopy, RulerChapterCopy] }` (masing-masing `{ id: ChapterId; code: string; label: string }`)
    - `hero`: `{ statusRolling, statusStable, statusProtonPrefix, statusRuntime, title, subtitle, primaryCta, primaryCtaCopied, secondaryCta, allInstallOptions, frameTechBar }`
    - `installBar`: `{ rollingLabel, stableLabel, stableComingSoon, copy, copied, rollingHint, stableHint, disabledHint }`
    - `tour`: `{ chapterCode, chapterTitle, chapterMeta, titleLead, titleAccent, subtitle, classicMode, gamepadMode, zoomButton, closeLightbox, prevSlide, nextSlide, slideLabel, slides: Record<TourSlideId, TourSlideCopy> }`
    - `bento`: `{ chapterCode, chapterTitle, chapterMeta, titleLead, titleAccent, titleTail, subtitle, cards: { proton, island, downloads, prefix, gamepad, distros } }` (setiap `BentoCardCopy` = `{ code: string; badge: string; title: string; description: string; highlights: [string, string, string] }`)
    - `games`: `{ chapterCode, chapterTitle, chapterMeta, title, subtitle, importCard: { code: string; title: string; description: string }, items: Record<GameId, GameItemCopy> }`
    - `protonSpotlight`: `{ chapterCode, chapterTitle, chapterMeta, eyebrowPrefix, titleLead, titleAccent, description, metrics: [ProtonMetricCopy, ProtonMetricCopy, ProtonMetricCopy, ProtonMetricCopy], repoCta }` (`ProtonMetricCopy = { label: string; value: string; detail: string }`)
    - `installFaq`: `{ chapterCode, chapterTitle, chapterMeta, titleLead, titleAccent, subtitle, steps: [InstallStepCopy, InstallStepCopy, InstallStepCopy], uninstall: { label: string; title: string; description: string; command: string; copy: string; copied: string; note: string }, matrix: { title: string; subtitle: string; distrosLabel: string; desktopsLabel: string; distros: string[]; desktops: string[] }, faqTitle: string, faqs: [FaqItemCopy, FaqItemCopy, FaqItemCopy, FaqItemCopy, FaqItemCopy] }`
    - `footer`: `{ tagline, navTitle, reposTitle, specsTitle, launcherRepo, protonRepo, releasesLink, specs: [string, string, string, string], copyright, license }`

- [ ] **Step 1: Tulis test audit copy terlebih dahulu di `scripts/check-copy.mjs`**

Buat `scripts/check-copy.mjs` yang mengimpor `en` dan `id` (via Node ESM `--experimental-strip-types` atau langsung import TS di Node 22+) dan menjalankan seluruh assertion berikut:
1. Semua key di `en` dan `id` memiliki struktur identik dan tidak ada string kosong.
2. Tidak ada key mati dari v1 (`finalCta`, `releaseBadges`).
3. Scan rekursif semua string di `en` dan `id` terhadap daftar 28 kata/frasa terlarang `no-ai-slop` (case-insensitive word boundary): `delve`, `foster`, `leverage`, `utilize`, `facilitate`, `empower`, `streamline`, `robust`, `cutting-edge`, `paradigm shift`, `game changer`, `tapestry`, `realm`, `beacon`, `multifaceted`, `meticulous`, `intricate`, `paramount`, `transformative`, `elevate`, `embark`, `supercharge`, `harness`, `ever-evolving`, `seamless`, `next-gen`, `effortless`, `console-grade`.
4. Scan nol em-dash (`—`) di seluruh string `en` dan `id`.
5. Scan nol string `hyperx` (case-insensitive) di seluruh `en` dan `id`.
6. Verifikasi fakta teknis exact di kedua bahasa:
   - `installFaq.uninstall.command === "dolphin-launcher --uninstall"`
   - `installFaq.matrix.distros` mengandung `"Ubuntu 24.04+"` dan `"Debian Testing/13"`
   - `installFaq.matrix.subtitle` mengandung `"2.35"` dan `"2.38"`
   - `installFaq.faqs[3].a` mengandung `"install.sh --uninstall"` serta `"games/"` dan `"prefixes/"`
   - `ruler.chapters.length === 6` dengan ID urut `["hero", "interface", "engine", "games", "proton", "install"]`
   - `protonSpotlight.metrics.length === 4` dengan nilai mencakup `"3.1.1"`, `"3.1"`, `"NTSYNC"`, `"2.38"`.

- [ ] **Step 2: Jalankan `scripts/check-copy.mjs` untuk memastikan gagal pada kamus v1 saat ini (RED)**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && node --experimental-strip-types scripts/check-copy.mjs`
Expected: FAIL (karena kamus v1 masih memuat key lama `finalCta`/`releaseBadges`, em-dash, kata terlarang, serta belum punya `protonSpotlight`/`ruler`).

- [ ] **Step 3: Tulis ulang `lib/i18n/types.ts`, `lib/i18n/index.ts`, `lib/i18n/en.ts`, dan `lib/i18n/id.ts`**

Tulis ulang seluruh copy `en.ts` dan `id.ts` dengan suara editorial teknis yang tajam, ringkas (kalimat deklaratif pendek 3–6 kata untuk heading, fakta konkret untuk deskripsi), 100% lolos *portability test* (spesifik Dolphin Launcher: 31 crate Rust/GPUI, `DLVID001`, 0 MiB VRAM saat idle, Dolphin Proton Wine 11.0-3 + DXVK 3.1.1 + VKD3D-Proton 3.1 + NTSYNC/FSYNC, SHA-256 atomic binary swap, `EXIT_RESTART_FOR_UPDATE = 43`, XDG user-space tanpa `sudo`, 4 game gacha utama + import disk).
Pastikan teks heading utama mengikuti exact copy dari spec:
- Hero title: `"Native Linux game launcher."` (`en`) / `"Launcher game native Linux."` (`id`)
- Tour title: `titleLead: "Two modes."`, `titleAccent: "One engine."` (`en`) / `titleLead: "Dua mode."`, `titleAccent: "Satu mesin."` (`id`)
- Engine title: `titleLead: "Built the "`, `titleAccent: "native"`, `titleTail: " way."` (`en`) / `titleLead: "Dibangun secara "`, `titleAccent: "native"`, `titleTail: "."` (`id`)
- Games title: `"Four worlds. One click."` (`en`) / `"Empat dunia. Satu klik."` (`id`)
- Proton title: `titleLead: "Compatibility layer,"`, `titleAccent: "tuned for Linux."` (`en`) / `titleLead: "Lapisan kompatibilitas,"`, `titleAccent: "diracik untuk Linux."` (`id`)
- Install title: `titleLead: "One line."`, `titleAccent: "Every distro."` (`en`) / `titleLead: "Satu baris."`, `titleAccent: "Semua distro."` (`id`)

- [ ] **Step 4: Jalankan `scripts/check-copy.mjs` dan `biome check` untuk memastikan lulus (GREEN)**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && node --experimental-strip-types scripts/check-copy.mjs && npx biome check scripts/check-copy.mjs lib/i18n/`
Expected: `PASS copy audit (EN + ID)` dan Biome 0 error, 0 warning.

- [ ] **Step 5: Commit Task 2**

```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
git add scripts/check-copy.mjs lib/i18n/types.ts lib/i18n/en.ts lib/i18n/id.ts lib/i18n/index.ts
git commit -m "feat(i18n): rewrite EN/ID copy with strict no-ai-slop audit"
```

---

### Task 3: Architectural Chrome, UI Primitives, Orbital Canvas, Scroll Ruler, & Cleanup v1

**Files:**
- Create: `components/ui/chapter-bar.tsx`
- Create: `components/ui/orbital-canvas.tsx`
- Create: `components/layout/scroll-ruler.tsx`
- Modify: `components/ui/install-command-bar.tsx`
- Modify: `components/layout/navbar.tsx`
- Modify: `components/layout/footer.tsx`
- Delete: `components/sections/final-cta.tsx`
- Delete: `components/ui/release-badges.tsx`
- Delete: `components/ui/section-header.tsx`

**Interfaces:**
- Consumes:
  - `@/components/providers/app-providers` (`useLocale`)
  - `@/components/providers/smooth-scroll` (`scrollToSection`)
  - `@/lib/install-commands` (`INSTALL_COMMANDS`, `type InstallChannel`)
- Produces:
  - `components/ui/chapter-bar.tsx`: `export function ChapterBar({ code, title, meta }: { code: string; title: string; meta: string })`
  - `components/ui/orbital-canvas.tsx`: `export function OrbitalCanvas()`
  - `components/layout/scroll-ruler.tsx`: `export function ScrollRuler()`
  - `components/ui/install-command-bar.tsx`: `export function InstallCommandBar({ hasStableRelease }: { hasStableRelease: boolean })`
  - `components/layout/navbar.tsx`: `export function Navbar()`
  - `components/layout/footer.tsx`: `export function Footer()`

- [ ] **Step 1: Hapus 3 file v1 yang dipensiunkan (`final-cta.tsx`, `release-badges.tsx`, `section-header.tsx`)**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && rm -f components/sections/final-cta.tsx components/ui/release-badges.tsx components/ui/section-header.tsx`
Expected: ketiga file terhapus.

- [ ] **Step 2: Buat `components/ui/chapter-bar.tsx`**

Implementasikan sticky architectural bar tepat di bawah Navbar:
- `sticky top-[49px] z-30 border-y border-line bg-bg/85 backdrop-blur-md`
- Di dalamnya bar flex setinggi `41px` dengan padding `px-6 md:px-10`, kiri menampilkan `<span className="hud-label text-accent-ink">{code}</span> <span className="hud-label text-faint">/</span> <span className="hud-label text-ink-strong">{title}</span>`, kanan menampilkan `<span className="hud-label text-faint">{meta}</span>`.

- [ ] **Step 3: Buat `components/ui/orbital-canvas.tsx` (HTML5 2D Orbital Rings)**

Implementasikan komponen `"use client"` ringan (`<canvas aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />`):
- Mendukung `window.devicePixelRatio` (cap maksimal `2`) dan `ResizeObserver` pada parent container.
- Menggambar 4 cincin orbital konsentris elips tipis (`rgba(242, 241, 238, 0.08)`), 36 radial gauge ticks halus (`rgba(242, 241, 238, 0.14)`), dan 3 arc comet lambat berwarna `#8F55F5`, `#F030D0`, dan `#38BDF8`.
- **Wajib hemat daya & ramah `prefers-reduced-motion` (Review Focus #1):** gunakan `IntersectionObserver` untuk menghentikan `requestAnimationFrame` saat canvas keluar viewport, dan cek `window.matchMedia("(prefers-reduced-motion: reduce)").matches` — bila `true`, render 1 frame statis lalu keluar tanpa menjadwalkan `requestAnimationFrame`. Cleanup observer + `cancelAnimationFrame` saat unmount.

- [ ] **Step 4: Buat `components/layout/scroll-ruler.tsx` (Right-Edge Fixed Precision Scroll Ruler)**

Implementasikan `"use client"`:
- `<aside aria-label="Page scroll ruler" className="fixed top-[49px] bottom-0 right-0 z-40 hidden w-[60px] flex-col justify-between border-l border-line bg-bg/90 py-4 backdrop-blur-sm xl:flex">` (Review Focus #3).
- Menghitung `progress` scroll `0..100` dan `activeChapter` via `scroll` + `resize` listener pasif (dibatasi `requestAnimationFrame` agar ringan).
- Bagian atas: pembacaan persentase 3 digit monospace (`000%`..`100%`) berwarna `text-accent-ink`.
- Bagian tengah: skala tick vertikal (`000`–`100`, major tick tiap 10%, minor tick tiap 5%) dengan indikator kursor `--accent-ink` bergerak sesuai `progress%`, ditambah 6 tombol penanda bab (`00`..`05`) dari `dict.ruler.chapters` dengan `title={chapter.label}` dan `aria-label` yang memanggil `scrollToSection(chapter.id)` saat diklik (bab aktif berlatar `--accent` / teks `#FFFFFF`).
- Bagian bawah: indikator label `1280` atau panah kecil ke atas (`scrollToSection("hero")`).

- [ ] **Step 5: Tulis ulang `components/ui/install-command-bar.tsx` dalam gaya terminal persegi tajam**

- Hapus seluruh `rounded-2xl`, `rounded-full`, `glass-panel`, dan `dolphin-gradient-bg`.
- Kontainer tajam `rounded-none border border-line-strong bg-bg-sunken` dengan corner `+` ticks.
- Header bar `border-b border-line`: 2 tab persegi tajam (`ROLLING` default aktif | `STABLE`), tab aktif `bg-invert-bg text-invert-fg`, non-aktif `text-muted hover:text-ink-strong`. Di sisi kanan: jika `channel === "stable" && !hasStableRelease`, tampilkan badge tajam `border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 hud-label text-amber-300` (`COMING SOON`); selain itu tampilkan `SH · X86_64 · NO SUDO` dengan ikon `TerminalWindow` dari `@phosphor-icons/react`.
- Baris perintah: `<code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-[13px] ...">` (`line-through text-faint` bila stable disabled) + tombol `COPY` persegi `rounded-none` `.invert-block` (`disabled={isStableDisabled}`, saat sukses menampilkan `Check` hijau `--semantic-green` selama `1800ms`, aman dengan `try/catch`, cleanup timeout saat unmount — Review Focus #2).

- [ ] **Step 6: Tulis ulang `components/layout/navbar.tsx` (`49px`) & `components/layout/footer.tsx` (4-col vertical hairline)**

- `navbar.tsx`:
  - `<header className="sticky top-0 z-50 h-[49px] w-full border-b border-line bg-bg/95 backdrop-blur-sm xl:pr-[60px]">`
  - Kontainer dalam: `mx-auto flex h-full max-w-[1280px] items-stretch justify-between border-x border-line`.
  - Kiri (`border-r border-line px-4`): `<button>`/`<a>` ke `#hero` memakai `scrollToSection("hero")`, logo `/images/brand/dolphin-icon-512.png` (`24×24`, `next/image`) + `DOLPHIN` (`font-display text-[13px] uppercase tracking-[0.08em] text-ink-strong`).
  - Tengah (`hidden lg:flex items-stretch divide-x divide-line border-r border-line`): 5 link `hud-label` (`OVERVIEW`, `INTERFACE`, `ENGINE`, `GAMES`, `PROTON`), hover/active menggunakan `.invert-block`.
  - Kanan: switcher `EN` / `ID` persegi tajam (`border-l border-line`, tombol aktif `bg-invert-bg text-invert-fg`), link GitHub (`GithubLogo` dari `@phosphor-icons/react`, `border-l border-line px-3.5 .invert-block`), CTA `INSTALL` (`bg-invert-bg text-invert-fg hover:bg-accent hover:text-ink-strong h-full px-5 border-l border-line hud-label`).
  - Mobile `< lg`: tombol toggle menu tajam (`List` / `X` dari `@phosphor-icons/react`) membuka dropdown solid `bg-bg-sunken border-b border-line` dengan daftar navigasi + `EN | ID` + CTA `INSTALL` (nol transparansi bleed teks hero).
- `footer.tsx`:
  - Kontainer `mx-auto max-w-[1280px] border-x border-t border-line bg-bg`.
  - 4 kolom vertikal `grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0 xl:grid-cols-4 xl:divide-x`:
    1. Brand (`dolphin-icon-512.png` `28×28` + `DOLPHIN` + `dict.footer.tagline`)
    2. Navigation (`#hero`, `#interface`, `#engine`, `#games`, `#proton`, `#install`)
    3. Repositories (`dolphin-launcher`, `dolphin-proton`, `Releases`)
    4. Runtime Specs (`dict.footer.specs` dalam font mono)
  - Bottom bar `border-t border-line px-6 py-4 md:px-10 flex flex-wrap items-center justify-between gap-2 hud-label text-faint` (`© 2026 DOLPHIN LAUNCHER` · `MIT LICENSE · RUST + GPUI`).

- [ ] **Step 7: Verifikasi lint file Task 3 dan commit**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && npx biome check components/ui/chapter-bar.tsx components/ui/orbital-canvas.tsx components/layout/scroll-ruler.tsx components/ui/install-command-bar.tsx components/layout/navbar.tsx components/layout/footer.tsx`
Expected: 0 error, 0 warning.

```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
git add -A components/ui/ components/layout/ components/sections/final-cta.tsx
git commit -m "feat(chrome): build v2 architectural navbar, scroll ruler, orbital canvas, and footer"
```

---

### Task 4: Bab `00` Hero Monumental & Bab `01 / INTERFACE` Full-Width `1280px` Screenshot Stage

**Files:**
- Modify: `components/sections/hero-section.tsx`
- Modify: `components/sections/screenshot-tour.tsx`

**Interfaces:**
- Consumes:
  - `@/lib/releases` (`type ReleaseSummary`)
  - `@/lib/screenshots` (`HERO_GAMES`, `TOUR_SLIDES`)
  - `@/lib/install-commands` (`getDefaultInstallCommand`)
  - `@/lib/motion` (`blurRevealVariant`, `viewportOnce`)
  - `@/components/providers/app-providers` (`useLocale`)
  - `@/components/providers/smooth-scroll` (`scrollToSection`)
  - `@/components/ui/orbital-canvas` (`OrbitalCanvas`)
  - `@/components/ui/chapter-bar` (`ChapterBar`)
- Produces:
  - `components/sections/hero-section.tsx`: `export function HeroSection({ releases }: { releases: ReleaseSummary })`
  - `components/sections/screenshot-tour.tsx`: `export function ScreenshotTour()`

- [ ] **Step 1: Tulis ulang `components/sections/hero-section.tsx` (Full-Bleed Orbital Canvas + 1280px 4-Game Frame)**

Implementasikan struktur dua tingkat persis sesuai spec Bagian 5.3:
- `<section id="hero" className="relative overflow-x-clip border-b border-line">`
- **Bagian Atas (`relative min-h-[72svh] flex flex-col`):**
  - `<OrbitalCanvas />` dirender **full-bleed selebar viewport** di latar belakang (`absolute inset-0`).
  - Konten berada di dalam `<div className="relative z-10 mx-auto flex flex-1 w-full max-w-[1280px] flex-col justify-center border-x border-line px-6 py-16 md:px-10 md:py-24">`:
    - Bungkus blok teks dengan `.hero-halo` agar keterbacaan teks maksimal di atas garis orbital.
    - **Mono status strip live:** bar inline berbingkai tipis `border border-line bg-bg/85 px-3 py-1.5 hud-label` dengan dot mikro `bg-accent-magenta` (`h-1.5 w-1.5`) menampilkan versi launcher live (`releases.hasStableRelease ? releases.launcherStable : releases.launcherRolling`) + `DOLPHIN PROTON ${releases.protonVersion}` + `RUST + GPUI` (tautan ke `releases.launcherReleaseUrl` & `releases.protonReleaseUrl`).
    - **Wordmark masif `DOLPHIN`:** `<p aria-hidden="true" className="font-wordmark mt-8 text-[clamp(3.25rem,8.5vw,6.25rem)] uppercase text-ink-strong">DOLPHIN</p>`
    - **H1 deklaratif singkat:** `<h1 className="font-display mt-3 max-w-2xl text-2xl text-ink sm:text-3xl md:text-4xl">{dict.hero.title}</h1>`
    - **Subtitle konkret:** 1 kalimat padat (`max-w-xl text-base text-muted sm:text-lg`).
    - **2 Tombol persegi tajam `rounded-none` (`h-12 px-6`):**
      - Primary solid putih (`bg-invert-bg text-invert-fg hover:bg-accent hover:text-ink-strong`): klik menyalin `getDefaultInstallCommand(releases.hasStableRelease)` di tempat (**tanpa** auto-scroll, dengan `try/catch`), menampilkan ikon `Check` + `dict.hero.primaryCtaCopied` selama `1800ms` (Review Focus #2).
      - Secondary outline (`border border-line-strong bg-bg/80 text-ink-strong .invert-block`): `EXPLORE INTERFACE` memanggil `scrollToSection("interface")`.
    - Micro-link mono tepat di bawah tombol: `<button type="button" onClick={() => scrollToSection("install")} className="hud-label mt-4 inline-flex items-center gap-1.5 text-muted hover:text-accent-ink">...</button>` (`ALL INSTALL OPTIONS ↓`).
- **Bagian Bawah Hero (Full-Width `1280px` Architectural App Frame, `border-t border-line bg-bg-sunken`):**
  - Kontainer `mx-auto max-w-[1280px] border-x border-line bg-bg-sunken relative` dengan corner `+` `.tick` di 4 sudut.
  - Header switcher 4 game `grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border-b border-line`: `01 GENSHIN IMPACT`, `02 HONKAI: STAR RAIL`, `03 WUTHERING WAVES`, `04 ZENLESS ZONE ZERO`. Tab aktif menyorot `border-t-2 border-accent-ink bg-bg-raised text-ink-strong`. Auto-cycle tiap `6000ms` berhenti permanen saat user mengklik tab (dan tidak berjalan jika `prefers-reduced-motion: reduce`).
  - Stage gambar `16:9` penuh `1600×900` (`next/image`, `priority` untuk gambar pertama, `sizes="(max-width: 1280px) 100vw, 1280px"`, transisi crossfade tajam).
  - Bar footer teknis `border-t border-line px-4 py-2.5 flex items-center justify-between hud-label text-faint` menampilkan `dict.hero.frameTechBar` dan nama game aktif.

- [ ] **Step 2: Tulis ulang `components/sections/screenshot-tour.tsx` (`01 / INTERFACE`, Full-Width `1280px` Stage + 3-Col Bottom Spec Strip)**

Implementasikan Bab `01 / INTERFACE` persis sesuai spec Bagian 5.4:
- `<section id="interface" className="mx-auto max-w-[1280px] border-x border-line">`
- `<ChapterBar code={dict.tour.chapterCode} title={dict.tour.chapterTitle} meta={dict.tour.chapterMeta} />`
- Header blok besar (`px-6 py-12 md:px-10 md:py-16`):
  - `<h2>` `font-display text-3xl sm:text-5xl text-ink-strong`: `{dict.tour.titleLead} <span className="font-serif-editorial italic font-normal text-accent-ink">{dict.tour.titleAccent}</span>`
  - Subtitle singkat (`max-w-2xl text-muted mt-4`).
- Bar kontrol tajam (`border-y border-line bg-bg`):
  - Mode switcher 2 kolom tajam (`01 CLASSIC DESKTOP` | `02 GAMEPAD CONSOLE`, ikon `Monitor` & `GameController` dari `@phosphor-icons/react`, tombol aktif `bg-invert-bg text-invert-fg`). Saat berganti mode, wajib mereset `slideId` ke slide pertama mode baru dan `activePinIndex` ke `0` (Review Focus #4).
  - Baris tab slide (`border-t border-line flex overflow-x-auto divide-x divide-line`): 5 slide Classic atau 3 slide Gamepad, tab aktif diberi garis bawah `border-b-2 border-accent-ink text-ink-strong bg-bg-raised`.
- **Full-Width `1280px` Sunken Stage (`bg-bg-sunken`):**
  - **Technical chrome bar DI ATAS gambar** (`border-b border-line px-4 py-2.5 md:px-6 flex items-center justify-between gap-4`):
    - Kiri: `hud-label` `SLIDE 01/08 · 1600×900 · ${slideCopy.title}`
    - Kanan: tombol tajam `[ZOOM ↗]` (`ArrowsOutSimple` dari `@phosphor-icons/react`, `.invert-block border border-line-strong px-3 py-1 hud-label`) — memastikan nol tumpang tindih dengan pin! (Review Focus #4).
  - **Area Screenshot `16:9` penuh (`relative aspect-video w-full overflow-hidden bg-bg-sunken`):**
    - `next/image` `width={1600} height={900}` `sizes="(max-width: 1280px) 100vw, 1280px"`.
    - 3 marker pin persegi tajam (`rounded-none h-7 w-7 font-mono text-[11px] font-semibold`) pada posisi `left: ${pin.xPercent}%`, `top: ${pin.yPercent}%` (tetap di `TOUR_SLIDES`, zona aman `x: 5..95, y: 8..91`), `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink`. Pin aktif `bg-accent text-ink-strong border border-ink-strong`, pin non-aktif `bg-bg-sunken/90 text-ink-strong border border-line-strong hover:bg-invert-bg hover:text-invert-fg`.
  - **3-Column Specification Strip tepat di bawah gambar (`grid grid-cols-1 md:grid-cols-3 gap-px bg-line border-t border-line`):**
    - Setiap kolom adalah tombol/kartu interaktif tajam (`bg-bg p-5 md:p-6 text-left transition-colors`), menampilkan indeks mono `01`, `02`, `03`, judul pin, dan deskripsi pin.
    - Kolom yang cocok dengan `activePinIndex` mendapat sorotan `border-t-2 border-t-accent-ink bg-bg-raised` sehingga klik pin di atas atau klik kolom di bawah saling sinkron.
- **Lightbox Modal `1600×900` tajam:**
  - `rounded-none border border-line-strong bg-bg-sunken`, mendukung keyboard `Escape`, `ArrowLeft`, `ArrowRight`, tombol navigasi prev/next tajam, dan `aria-modal="true" role="dialog"`.

- [ ] **Step 3: Verifikasi lint file Task 4 dan commit**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && npx biome check components/sections/hero-section.tsx components/sections/screenshot-tour.tsx`
Expected: 0 error, 0 warning.

```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
git add components/sections/hero-section.tsx components/sections/screenshot-tour.tsx
git commit -m "feat(sections): rebuild monumental hero and 1280px full-width interface stage"
```

---

### Task 5: Bab `02 / ENGINE`, Bab `03 / GAMES`, Bab `04 / DOLPHIN PROTON`, & Bab `05 / INSTALL`

**Files:**
- Modify: `components/sections/bento-features.tsx`
- Modify: `components/sections/supported-games.tsx`
- Create: `components/sections/proton-spotlight.tsx`
- Modify: `components/sections/install-faq.tsx`

**Interfaces:**
- Consumes:
  - `@/lib/releases` (`type ReleaseSummary`)
  - `@/lib/screenshots` (`BENTO_CROPS`, `SUPPORTED_GAMES`)
  - `@/lib/motion` (`blurRevealVariant`, `staggerContainer`, `viewportOnce`)
  - `@/components/providers/app-providers` (`useLocale`)
  - `@/components/ui/chapter-bar` (`ChapterBar`)
  - `@/components/ui/install-command-bar` (`InstallCommandBar`)
- Produces:
  - `components/sections/bento-features.tsx`: `export function BentoFeatures()`
  - `components/sections/supported-games.tsx`: `export function SupportedGames()`
  - `components/sections/proton-spotlight.tsx`: `export function ProtonSpotlight({ releases }: { releases: ReleaseSummary })`
  - `components/sections/install-faq.tsx`: `export function InstallFaq({ releases }: { releases: ReleaseSummary })`

- [ ] **Step 1: Tulis ulang `components/sections/bento-features.tsx` (`02 / ENGINE`, Grid 3×2 Hairline)**

- `<section id="engine" className="mx-auto max-w-[1280px] border-x border-line">`
- `<ChapterBar code={dict.bento.chapterCode} title={dict.bento.chapterTitle} meta={dict.bento.chapterMeta} />`
- Header blok (`px-6 py-12 md:px-10 md:py-16`): `font-display text-3xl sm:text-5xl text-ink-strong` menampilkan `{dict.bento.titleLead}<span className="text-accent-ink">{dict.bento.titleAccent}</span>{dict.bento.titleTail}` + subtitle.
- Grid 3×2 tajam (`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-line border-y border-line`):
  - 6 sel `bg-bg p-6 md:p-8 flex flex-col justify-between gap-6 hover:bg-bg-raised transition-colors` (nol `rounded-*`, nol shadow!).
  - Setiap sel menampilkan header (`code` `01`..`06` + `badge` dalam `hud-label` + ikon `@phosphor-icons/react`: `Cpu`, `Sparkle`, `DownloadSimple`, `FolderLock`, `GameController`, `TerminalWindow`), judul `font-display text-xl text-ink-strong`, deskripsi `text-sm text-muted leading-relaxed`, frame preview tajam (`border border-line bg-bg-sunken p-3`) dengan dimensi intrinsik WebP persis:
    - `01`: `BENTO_CROPS.protonCard` (`width={592} height={148}`)
    - `02`: `BENTO_CROPS.islandPill` (`width={316} height={42}`)
    - `03`: `BENTO_CROPS.downloadPanel` (`width={716} height={712}`, `max-h-[200px] w-auto mx-auto object-contain`)
    - `04`: `BENTO_CROPS.prefixCard` (`width={728} height={278}`)
    - `05`: `BENTO_CROPS.gamepadCarousel` (`width={1160} height={175}`)
    - `06`: blok terminal ringkas monospace menampilkan path XDG (`~/.local/share/dolphin-launcher/bin`, `games/`, `prefixes/`, `glibc 2.35+`).
  - Daftar 3 highlight teknis berbingkai tipis `border-t border-line pt-4 flex flex-wrap gap-2` (chip tajam `rounded-none border border-line px-2 py-0.5 font-mono text-[11px] text-muted`).

- [ ] **Step 2: Tulis ulang `components/sections/supported-games.tsx` (`03 / GAMES`, 4-Column Lineup Grid)**

- `<section id="games" className="mx-auto max-w-[1280px] border-x border-line">`
- `<ChapterBar code={dict.games.chapterCode} title={dict.games.chapterTitle} meta={dict.games.chapterMeta} />`
- Header blok (`px-6 py-12 md:px-10 md:py-16`): `font-display text-3xl sm:text-5xl text-ink-strong` (`{dict.games.title}`) + subtitle.
- Grid 4 kolom ala Artcraft `#lineup` (`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-line border-y border-line`):
  - Tiap sel (`bg-bg flex flex-col justify-between group`):
    - Bar atas (`border-b border-line px-5 py-3 flex items-center justify-between hud-label`): `01`..`04` (`text-accent-ink`) + genre (`text-faint`).
    - Preview screenshot `16:9` (`overflow-hidden border-b border-line bg-bg-sunken`, `next/image` `width={1600} height={900}` `className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"`).
    - Isi (`p-5 flex-1 flex flex-col justify-between gap-4`): judul `font-display text-xl text-ink-strong`, deskripsi konkret `text-sm text-muted`, dan micro-tags tajam (`rounded-none border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted`).
- Baris penuh Import Existing Installs (`border-b border-line bg-bg-raised/60 px-6 py-6 md:px-10 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4`): menampilkan `FolderOpen` dari `@phosphor-icons/react`, `dict.games.importCard.code`, judul, dan deskripsi.

- [ ] **Step 3: Buat `components/sections/proton-spotlight.tsx` (`04 / DOLPHIN PROTON`)**

- `<section id="proton" className="mx-auto max-w-[1280px] border-x border-line">`
- `<ChapterBar code={dict.protonSpotlight.chapterCode} title={dict.protonSpotlight.chapterTitle} meta={dict.protonSpotlight.chapterMeta} />`
- Recessed dark stage (`relative border-b border-line bg-bg-sunken px-6 py-16 md:px-10 md:py-24`) dengan 4 corner `+` `.tick`:
  - Eyebrow mono (`hud-label text-accent-ink`): `{dict.protonSpotlight.eyebrowPrefix} · {releases.protonVersion}`
  - Headline masif (`font-display mt-5 max-w-4xl text-4xl sm:text-5xl md:text-6xl text-ink-strong leading-[1.05]`): `{dict.protonSpotlight.titleLead} <span className="font-serif-editorial italic font-normal text-accent-ink">{dict.protonSpotlight.titleAccent}</span>`
  - 1 paragraf padat (`mt-6 max-w-2xl text-base sm:text-lg text-muted leading-relaxed`).
  - Grid metrik 4 kolom tajam (`mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line`): 4 sel `bg-bg p-5 md:p-6` menampilkan `metric.label` (`hud-label text-faint`), `metric.value` (`font-display text-2xl text-ink-strong mt-2`), dan `metric.detail` (`font-mono text-xs text-muted mt-1`).
  - Tombol CTA persegi tajam `.invert-block` (`mt-10 inline-flex h-12 items-center gap-2.5 border border-line-strong bg-bg px-6 hud-label text-ink-strong`) menuju `releases.protonReleaseUrl` (atau `https://github.com/budicuy/dolphin-proton`) dengan ikon `ArrowUpRight` dari `@phosphor-icons/react`.

- [ ] **Step 4: Tulis ulang `components/sections/install-faq.tsx` (`05 / INSTALL`)**

- `<section id="install" className="mx-auto max-w-[1280px] border-x border-line">`
- `<ChapterBar code={dict.installFaq.chapterCode} title={dict.installFaq.chapterTitle} meta={dict.installFaq.chapterMeta} />`
- Header blok (`px-6 py-12 md:px-10 md:py-16`): `font-display text-3xl sm:text-5xl text-ink-strong` (`{dict.installFaq.titleLead} <span className="text-accent-ink">{dict.installFaq.titleAccent}</span>`) + subtitle.
- Terminal `InstallCommandBar`: ditempatkan di dalam `px-6 pb-12 md:px-10` dengan prop `hasStableRelease={releases.hasStableRelease}`.
- Grid 3 langkah (`grid grid-cols-1 md:grid-cols-3 gap-px bg-line border-y border-line`): `01 RUN`, `02 LAUNCH`, `03 PLAY`, masing-masing sel tajam `bg-bg p-6 md:p-8`.
- Blok transparan `--uninstall` (`border-b border-line bg-bg-sunken px-6 py-8 md:px-10`):
  - Menampilkan `dict.installFaq.uninstall.label`, judul, deskripsi, blok perintah terminal `<code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-[13px] text-ink-strong">$ {dict.installFaq.uninstall.command}</code>` (`dolphin-launcher --uninstall`) + tombol Copy persegi `.invert-block` (dengan `try/catch` & timeout cleanup `1800ms`), serta catatan `dict.installFaq.uninstall.note`.
- Matriks Distro & DE/WM dalam grid hairline `1px` (`grid grid-cols-1 lg:grid-cols-2 gap-px bg-line border-b border-line`):
  - Header matriks (`px-6 py-8 md:px-10 border-b border-line`): judul + catatan `glibc` eksplisit (`Launcher: glibc 2.35+ · Dolphin Proton: glibc 2.38+`).
  - Kolom kiri (`bg-bg p-6 md:p-8`): Distros dalam tag kotak tajam `rounded-none border border-line px-3 py-1.5 font-mono text-xs text-ink` (`Arch Linux`, `Ubuntu 24.04+`, `Fedora`, `Debian Testing/13`, `SteamOS`, `Bazzite`, `NixOS`).
  - Kolom kanan (`bg-bg p-6 md:p-8`): DE/WM dalam tag kotak tajam (`GNOME`, `KDE Plasma`, `Hyprland`, `Niri`, `Sway`, `XFCE`).
- 5 FAQ dengan garis pemisah `divide-y divide-line border-b border-line` (nol kotak membulat!):
  - Accordion aksesibel (`aria-expanded`, `aria-controls`, ikon `Plus` / `Minus` dari `@phosphor-icons/react`), indeks `01`..`05` monospace di kiri, jawaban bersih `text-sm text-muted leading-relaxed`.

- [ ] **Step 5: Verifikasi lint file Task 5 dan commit**

Run: `cd /home/budicuy/Dokumen/PROJEK/dolphin-web && npx biome check components/sections/bento-features.tsx components/sections/supported-games.tsx components/sections/proton-spotlight.tsx components/sections/install-faq.tsx`
Expected: 0 error, 0 warning.

```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
git add components/sections/bento-features.tsx components/sections/supported-games.tsx components/sections/proton-spotlight.tsx components/sections/install-faq.tsx
git commit -m "feat(sections): rebuild engine grid, games lineup, proton spotlight, and install faq"
```

---

### Task 6: Root Layout (4 Font Editorial), Page Assembly (`app/page.tsx`), & Verifikasi Penuh

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes:
  - `next/font/google` (`Archivo`, `Instrument_Serif`, `Inter`, `Geist_Mono`)
  - `@/components/providers/app-providers` (`AppProviders`)
  - `@/components/layout/navbar` (`Navbar`)
  - `@/components/layout/footer` (`Footer`)
  - `@/components/layout/scroll-ruler` (`ScrollRuler`)
  - `@/components/sections/hero-section` (`HeroSection`)
  - `@/components/sections/screenshot-tour` (`ScreenshotTour`)
  - `@/components/sections/bento-features` (`BentoFeatures`)
  - `@/components/sections/supported-games` (`SupportedGames`)
  - `@/components/sections/proton-spotlight` (`ProtonSpotlight`)
  - `@/components/sections/install-faq` (`InstallFaq`)
  - `@/lib/releases` (`DEFAULT_RELEASE_SUMMARY`, `getLiveReleaseSummary`)
- Produces: halaman produksi lengkap `app/layout.tsx` & `app/page.tsx` yang lolos seluruh gerbang build, lint, typecheck, dan audit copy.

- [ ] **Step 1: Perbarui `app/layout.tsx` dengan 4 Google Fonts & metadata bersih**

Muat 4 font Google dengan variabel exact:
- `Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: "variable", axes: ["wdth"] })`
- `Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] })`
- `Inter({ variable: "--font-inter", subsets: ["latin"] })`
- `Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })`

Pasang seluruh 4 `.variable` pada `<html lang="en" className="...">` (tanpa `scroll-smooth` yang bentrok dengan Lenis).
Pada `<body>`: `min-h-full bg-bg text-ink font-sans selection:bg-accent/35 selection:text-ink-strong flex flex-col`.
Perbarui `SITE_TITLE` (`"Dolphin Launcher | Native Linux Game Launcher"`) dan `SITE_DESCRIPTION` agar bebas em-dash & bebas AI-slop, tetap menyertakan dimensi OG `1600×900` untuk `/images/screenshots/classic-home-wuwa.webp`.

- [ ] **Step 2: Perbarui `app/page.tsx` dengan 6 bab, 3 `<Suspense>` boundary, & wrapper `xl:pr-[60px]`**

Susun `app/page.tsx` dengan tepat 3 async Server Component wrappers (`LiveHero`, `LiveProtonSpotlight`, `LiveInstallFaq`), masing-masing memanggil `await getLiveReleaseSummary()` dan dibungkus `<Suspense fallback={... releases={DEFAULT_RELEASE_SUMMARY} ...}>` (Review Focus #5):
- `<Navbar />`
- `<div className="flex flex-1 flex-col xl:pr-[60px]">`
  - `<main className="flex-1">`
    - `<Suspense fallback={<HeroSection releases={DEFAULT_RELEASE_SUMMARY} />}><LiveHero /></Suspense>`
    - `<ScreenshotTour />`
    - `<BentoFeatures />`
    - `<SupportedGames />`
    - `<Suspense fallback={<ProtonSpotlight releases={DEFAULT_RELEASE_SUMMARY} />}><LiveProtonSpotlight /></Suspense>`
    - `<Suspense fallback={<InstallFaq releases={DEFAULT_RELEASE_SUMMARY} />}><LiveInstallFaq /></Suspense>`
  - `</main>`
  - `<Footer />`
- `</div>`
- `<ScrollRuler />`

- [ ] **Step 3: Jalankan seluruh gerbang verifikasi produksi & audit anti-slop**

Run:
```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
node --experimental-strip-types scripts/check-copy.mjs
npm run lint
npx tsc --noEmit
npm run build
```
Expected:
- `PASS copy audit (EN + ID)`
- `biome check`: Checked all files, 0 errors, 0 warnings
- `tsc --noEmit`: exit 0
- `next build`: exit 0, Static/Cache routes sukses tanpa error `cacheComponents`

Run juga audit grep cepat:
```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
! grep -rnI -i "hyperx" app components lib scripts
! grep -rnI "lucide-react" app components lib
! grep -rnI "rounded-3xl\|dolphin-gradient-text\|glass-panel\|final-cta\|release-badges\|section-header" app components lib
```
Expected: semua exit 0 (nol temuan).

- [ ] **Step 4: Commit Task 6**

```bash
cd /home/budicuy/Dokumen/PROJEK/dolphin-web
git add app/layout.tsx app/page.tsx
git commit -m "feat(app): assemble dolphin-web v2 architectural layout with 4 editorial fonts"
```
