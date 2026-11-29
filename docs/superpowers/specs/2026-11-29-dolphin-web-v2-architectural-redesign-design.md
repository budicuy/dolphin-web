# Desain Rombak Total Website Dolphin Launcher (`dolphin-web` v2 — Architectural Blueprint)

**Tanggal:** 2026-11-29  
**Status:** Menunggu Persetujuan Pengguna (Sudah Lolos Builder Check)  
**Lokasi Proyek:** `/home/budicuy/Dokumen/PROJEK/dolphin-web`  
**Referensi Estetika:** Prinsip arsitektural `getartcraft.com` (Swiss blueprint / drafting table, tipografi stretched + serif italic, permukaan matte obsidian, garis hairline `1px`, precision scroll ruler) diterjemahkan 100% ke identitas **Dolphin Launcher** & **Dolphin Proton**.

---

## 1. Tujuan & Diagnosa Masalah v1 (*Intent & Why*)

Versi v1 `dolphin-web` terlalu menyerupai template AI SaaS generik: kartu `rounded-3xl` melayang dengan kabut glow ungu berlebihan, *gradient text* di banyak judul, eyebrow pill bulat di atas setiap section, frame screenshot yang sempit (8:4), dan copy yang masih memakai slogan generik.

Rombak total v2 ini membangun ulang tampilan dan seluruh copy website agar terasa **megah, tenang, tajam, editorial, dan autentik milik Dolphin Launcher**:
1. **Disiplin Arsitektural (`max-w-[1280px] border-x`):** seluruh halaman terkunci di dalam 1 kolom vertikal berbingkai garis `1px`, dibagi oleh sel-sel hairline (`gap-px bg-line`), corner `+` registration crosshairs, sticky chapter bars (`01 / ...`), dan right-edge precision scroll ruler (`000%–100%`).
2. **Permukaan Matte Obsidian & Aksen Logo yang Hemat:** meninggalkan kabut neon & kaca buram murahan; memakai 3 tingkat matte gelap (`#07080B` sunken, `#0D0E12` base, `#12141A` raised), bone ink hangat (`#F2F1EE` / `#FFFFFF`), dan aksen **Dolphin Violet (`#9B5CFF` / `#B47CFF`)** hanya untuk 1–2 kata kunci, kursor ruler, serta tab aktif (+ `#F030D0` Magenta hanya pada jejak cahaya mikro canvas orbital Hero).
3. **Screenshot Raksasa Selebar `1280px` & Sangat Informatif:** di `01 / INTERFACE`, screenshot `1600×900` tidak lagi diperkecil oleh panel kanan, melainkan tampil **lebar penuh** di dalam stage gelap `#07080B` dengan 3 crosshair pin di atas gambar dan **strip spesifikasi 3-kolom `1px` tepat di bawah gambar**.
4. **Copywriting 100% Bebas AI Slop (`no-ai-slop`):** kalimat pendek deklaratif 3–6 kata, fakta/mekanisme konkret (`Rust + GPUI`, `60fps`, `0 MiB VRAM`, `glibc 2.35+`, `SHA-256 atomic swap`, `DXVK 3.1.1`), lolos *portability test*, nol buzzword terlarang, nol em-dash dekoratif, dalam **2 bahasa natural (`EN | ID`)**.

---

## 2. Hukum Anti-Slop (Visual & Copywriting — Wajib Patuh)

### Visual Anti-Slop
- **Nol `rounded-full` eyebrow pill** di atas judul section — gunakan sticky architectural bar `01 / INTERFACE` dengan `Geist Mono` `11px` uppercase (`tracking: 0.15em`).
- **Nol *gradient text*** pada judul — gunakan `#FFFFFF` solid pada `Archivo` extended, dengan maksimal **1 kata kunci** beraksen `#B47CFF` atau kontras *`Instrument Serif Italic`*.
- **Nol kartu `rounded-2xl`/`rounded-3xl` melayang dengan drop-shadow** — semua kartu/tombol utama tajam (**`rounded-none`**) dan dipisahkan garis `1px` (`gap-px bg-line`).
- **Ikon:** tetap 100% **`@phosphor-icons/react`** (bukan Lucide).

### Copywriting Anti-Slop (`no-ai-slop`)
- **Kata terlarang (banned):** `delve`, `foster`, `leverage`, `utilize`, `facilitate`, `empower`, `streamline`, `robust`, `cutting-edge`, `paradigm shift`, `game changer`, `tapestry`, `realm`, `beacon`, `multifaceted`, `meticulous`, `intricate`, `paramount`, `transformative`, `elevate`, `embark`, `supercharge`, `harness`, `ever-evolving`, `seamless`, `next-gen`, `effortless`, `console-grade`.
- **Pola terlarang:** kontras biner (*"Not X. It's Y."*), *colon reveals* dramatis (*"The best part: ..."*), klausa `-ing` hampa (*"highlighting...", "showcasing..."*), klaster em-dash (`—`), emoji pada heading, serta kalimat generik yang bisa dipindah ke produk lain.
- **Standar wajib:** setiap deskripsi harus memuat fakta, angka, mekanisme, atau konsekuensi nyata bagi gamer Linux, baik di `en.ts` maupun `id.ts`.

---

## 3. Pendekatan yang Dipilih (*Approaches*)

| Pendekatan | Ringkasan | Trade-off | Status |
|---|---|---|---|
| **A. Architectural Blueprint + Matte Obsidian/Dolphin Violet + HTML5 2D Orbital Canvas + Lenis Smooth Scroll** | Grid `max-w-[1280px] border-x`, 4 font (`Archivo`, `Instrument Serif`, `Inter`, `Geist Mono`), `<canvas>` 2D 60fps ringan (~4 KB), `lenis`, `motion/react` blur-to-sharp reveals, dan full-width `1280px` Screenshot Stage. | Tambah 1 package ringan (`lenis`) + custom `<canvas>` 2D & scroll ruler; performa 60fps tanpa beban bundle WebGL 600 KB, sangat ringan di laptop Linux. | **Dipilih** |
| **B. Sama Seperti A + Three.js WebGL 3D Penuh** | Menggunakan `three` di hero. | Menambah ~550 KB bundle & risiko lambat di iGPU/Wayland tanpa akselerasi WebGL penuh. | Ditolak |
| **C. Pure Swiss Grid Tanpa Canvas & Tanpa Lenis** | Hanya CSS grid + `motion/react`. | Kehilangan kedalaman sinematik hero dan kelembutan scroll khas referensi. | Ditolak |

---

## 4. Sistem Desain, Tipografi, & Warna (`app/globals.css`, `app/layout.tsx`)

### 4.1 Empat Font Editorial (`next/font/google`)
1. **`Archivo`** (`weight: "variable"`, `axes: ["wdth"]`, `--font-archivo`):
   - `.font-display`: `font-family: var(--font-archivo), system-ui, sans-serif; font-weight: 620; font-stretch: 118%;`
   - Hero wordmark `DOLPHIN`: `font-weight: 750; font-stretch: 125%; line-height: 0.95; letter-spacing: -0.04em;`
2. **`Instrument_Serif`** (`weight: "400"`, `style: ["normal", "italic"]`, `--font-instrument`):
   - `.font-serif-editorial`: dipakai selektif pada aksen judul miring (`One engine.`, `tuned for Linux.`) untuk kontras editorial tinggi.
3. **`Inter`** (`--font-inter`): body copy bersih (`16px`–`18px`, `leading-relaxed`).
4. **`Geist_Mono`** (`--font-geist-mono`):
   - `.hud-label`: `font-family: var(--font-geist-mono); font-size: 11px; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase;`

### 4.2 Palet Warna Matte Obsidian + Aksen Logo Dolphin
- `--bg: #0D0E12` (kanvas utama)
- `--bg-raised: #12141A` (sel interaktif / hover / navbar)
- `--bg-sunken: #07080B` (stage screenshot, panel recessed Dolphin Proton, terminal)
- `--ink-strong: #FFFFFF` (judul & teks utama)
- `--ink: #F2F1EE` (warm bone ink)
- `--muted: rgba(242, 241, 238, 0.62)` (deskripsi)
- `--faint: rgba(242, 241, 238, 0.38)` (indeks & metadata mikro)
- `--line: rgba(242, 241, 238, 0.14)` (hairline `1px` grid)
- `--line-strong: rgba(242, 241, 238, 0.36)` (border tombol & elemen aktif)
- `--accent: #8F55F5` (Dolphin Purple primer)
- `--accent-ink: #B47CFF` (aksen teks kontras tinggi pada latar gelap)
- `--accent-magenta: #F030D0` (aksen mikro comet orbital & status dot)
- `--invert-bg: #FFFFFF` / `--invert-fg: #0B0B0C` (tombol CTA tajam & `.invert-block`)
- `--semantic-green: #22C55E` (status `Copied!`)

### 4.3 Utilitas Arsitektural (`app/globals.css`)
- **`.invert-block`:** transisi `0.12s linear` yang menukar `background: var(--invert-bg); color: var(--invert-fg)` saat hover/focus.
- **`.tick` (corner `+` crosshair):** pseudo-element `9px × 1px` & `1px × 9px` berwarna `--line-strong` di sudut panel penting.
- **Blur-to-sharp reveal (`lib/motion.ts`):** `initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}` → `whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}` (`viewport={{ once: true, amount: 0.15 }}`, durasi `0.55s`, easing `[0.22, 1, 0.36, 1]`), dibungkus `<MotionConfig reducedMotion="user">` (fallback tanpa blur/motion saat `prefers-reduced-motion`).

---

## 5. Arsitektur Komponen & 6 Bab Halaman

Seluruh layout dibungkus kontainer `xl:pr-[60px]` agar **Right-Edge Fixed Precision Scroll Ruler (`60px`)** tidak pernah menutupi konten utama. Setiap bab konten (`01`..`05` + Footer) berada di dalam `max-w-[1280px] mx-auto border-x border-line`.

**Pembaruan & Pembersihan File dari v1 (Zero Dead Code):**
- **Hapus komponen v1 yang digantikan arsitektur baru:** `components/sections/final-cta.tsx`, `components/ui/release-badges.tsx`, dan `components/ui/section-header.tsx` (beserta key `finalCta` & `releaseBadges` yang tidak terpakai di `lib/i18n/*`).
- **Tambahkan komponen arsitektural baru:** `components/ui/chapter-bar.tsx` (sticky chapter header `01 / ...`), `components/ui/orbital-canvas.tsx` (HTML5 2D orbital rings), `components/layout/scroll-ruler.tsx` (right-edge `000%–100%` precision ruler), `components/providers/smooth-scroll.tsx` (Lenis smooth scroll), dan `components/sections/proton-spotlight.tsx` (`04 / DOLPHIN PROTON`).
- **`app/page.tsx` `<Suspense>` boundaries:** 3 boundary ringan untuk data `getLiveReleaseSummary()`: `<LiveHero>`, `<LiveProtonSpotlight>`, dan `<LiveInstallFaq>` (masing-masing ber-fallback `DEFAULT_RELEASE_SUMMARY` nol CLS).

1. **Sticky Architectural Navbar (`components/layout/navbar.tsx`, `49px` tinggi):**
   - `sticky top-0 z-50 h-[49px] border-b border-line bg-bg/95 backdrop-blur-sm`.
   - Kiri: sel logo (`border-r border-line`) menampilkan `dolphin-icon-512.png` (`24×24`) + `DOLPHIN` (`font-display`, `13px`, uppercase, tracking `0.08em`).
   - Tengah: 5 tautan `hud-label` (`OVERVIEW`, `INTERFACE`, `ENGINE`, `GAMES`, `PROTON`), tautan aktif/hover berlatar invert putih tajam.
   - Kanan: switcher **`EN` / `ID`** tajam (`border-l border-line`, tombol aktif invert putih), ikon GitHub (`GithubLogo`, `border-l border-line`), dan 1 tombol CTA tajam **`INSTALL`** (`bg-invert-bg text-invert-fg rounded-none h-full px-5 border-l border-line`).
   - Mobile (`< lg`): tombol menu tajam + panel dropdown solid `#07080B` (`border-b border-line`) tanpa bleed teks hero.

2. **Fixed Right-Edge Precision Scroll Ruler (`components/layout/scroll-ruler.tsx`, `hidden xl:flex`):**
   - Lebar `60px`, `fixed inset-y-0 right-0 z-40 border-l border-line bg-bg/90 backdrop-blur-sm`, tampil di bawah navbar (`top-[49px]`).
   - Menampilkan skala tick `000`–`100`, indikator kursor `--accent-ink` (`#B47CFF`) yang mengikuti progres scroll real-time (`042%`), serta 6 penanda bab klik-able (`00`..`05`) yang menggulir halus via Lenis ke `#hero`, `#interface`, `#engine`, `#games`, `#proton`, `#install`.

3. **Bab `00` — Hero Monumental (`components/sections/hero-section.tsx`, `id="hero"`):**
   - **Bagian Atas (Full-Bleed Viewport Stage `min-h-[72svh]`):**
     - `<OrbitalCanvas>` dirender **full-bleed selebar viewport** (di luar pembatas `1280px` agar cincin orbital menyapu penuh seperti `getartcraft.com`), merender cincin orbital konsentris tipis (`rgba(242,241,238,0.08)`), radial gauge ticks, dan 3 jejak cahaya comet lambat (`#8F55F5`, `#F030D0`, `#38BDF8`); berhenti otomatis via `IntersectionObserver` saat offscreen & statis saat `prefers-reduced-motion`.
     - Konten teks berada di dalam kolom tengah `max-w-[1280px] mx-auto border-x border-line`, dilindungi radial-masked backdrop blur halo agar kontras sempurna di atas canvas.
     - Mono status strip live (`LAUNCHER ROLLING · DOLPHIN PROTON v11.0-20261129 · RUST + GPUI`, klik-able ke GitHub Releases).
     - Wordmark display masif **`DOLPHIN`** (`Archivo` `125%`, `clamp(3.25rem, 8.5vw, 6.25rem)`), diikuti H1 singkat (`Native Linux game launcher.` / `Launcher game native Linux.`) dan 1 kalimat konkret `no-ai-slop` (Rust, GPUI, Dolphin Proton, zero `sudo`).
     - 2 tombol persegi tajam **`rounded-none`** (`h-12 px-6`):
       - Primary putih solid (`COPY CURL INSTALL`): klik **hanya menyalin di tempat** (tanpa auto-scroll agar feedback `COPIED ✓` 1.8s terbaca jelas); menyalin perintah `stable` jika `releases.hasStableRelease === true`, atau perintah `rolling` jika masih `false`. Di bawah tombol terdapat micro-link mono (`ALL INSTALL OPTIONS ↓` → `#install`).
       - Secondary outline `.invert-block` (`EXPLORE INTERFACE` → `#interface`).
   - **Bagian Bawah Hero (Full-Width `1280px` Architectural App Frame, `border-t border-line bg-bg-sunken`):**
     - Baris header 4 sel `grid-cols-2 sm:grid-cols-4 gap-px bg-line border-b border-line`: `01 GENSHIN IMPACT`, `02 HONKAI: STAR RAIL`, `03 WUTHERING WAVES`, `04 ZENLESS ZONE ZERO` (sel aktif ber-aksen garis atas `#B47CFF` & teks putih; auto-cycle 6s berhenti saat user klik).
     - Stage `16:9` penuh (`1600×900` WebP) dengan crossfade tajam & bar footer teknis (`GPUI 60FPS · CLASSIC DESKTOP · WAYLAND & X11`).

4. **Bab `01 / INTERFACE` (`components/sections/screenshot-tour.tsx`, `id="interface"`):**
   - Sticky section bar (`top-[49px] z-30 border-y border-line bg-bg/85 backdrop-blur-md`): `01 / INTERFACE` di kiri, deskriptor `CLASSIC & GAMEPAD` di kanan.
   - Header blok besar (`px-6 md:px-10 py-14`): `Two modes.` `<span class="font-serif-editorial italic font-normal text-accent-ink">One engine.</span>` + 1 kalimat padat.
   - Bar kontrol tajam (`border-y border-line`): Mode switcher (`01 CLASSIC DESKTOP` | `02 GAMEPAD CONSOLE`) + tab 5 layar Classic (`Home`, `Dynamic Island`, `Download Wizard`, `Global Settings`, `Per-Game Settings`) & 3 layar Gamepad (`Console Home`, `Game Detail`, `Controller Settings`).
   - **Full-Width `1280px` Sunken Stage (`bg-bg-sunken`):**
     - Technical chrome bar di atas gambar (`SLIDE 01/08 · 1600×900 · [ZOOM ↗]` — nol overlap dengan pin!).
     - Gambar `16:9` penuh `1600×900` dengan **3 marker crosshair bernomor (`01`, `02`, `03`)** berbentuk persegi tajam (`rounded-none`, zona aman `x: 5..95`, `y: 8..91`, `focus-visible:ring-2`).
     - **3-Column Specification Strip (`grid-cols-1 md:grid-cols-3 gap-px bg-line border-t border-line`) tepat di bawah gambar:** menampilkan ketiga penjelasan pin secara penuh tanpa perlu menyempitkan screenshot! Klik pin di gambar atau sel di bawah langsung menyinkronkan sorotan (`border-t-2 border-accent-ink`).
     - Modal Lightbox `1600×900` tajam (`Esc`, `←`, `→`).

5. **Bab `02 / ENGINE` (`components/sections/bento-features.tsx`, `id="engine"`):**
   - Sticky section bar: `02 / ENGINE`.
   - Headline besar: `Built the ` `<span class="text-accent-ink">native</span>` ` way.`
   - **Grid Arsitektural 3×2 (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-line border-y border-line`):** 6 sel tajam `bg-bg p-6 md:p-8` (nol rounded box, nol drop shadow), masing-masing menampilkan nomor `01`..`06`, ikon `@phosphor-icons/react`, crop WebP intrinsik asli (`proton-card.webp` `592×148`, `island-pill.webp` `316×42`, `download-panel.webp` `716×712`, `prefix-card.webp` `728×278`, `gamepad-carousel.webp` `1160×175`) + sel `06 / UNIVERSAL LINUX`, serta fakta konkret `no-ai-slop`.

6. **Bab `03 / GAMES` (`components/sections/supported-games.tsx`, `id="games"`):**
   - Sticky section bar: `03 / GAMES`.
   - Headline: `Four worlds. One click.`
   - **4-Column Lineup Grid ala Artcraft `#lineup` (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-line border-y border-line`):**
     - Tiap kolom: header indeks `01`..`04` + tag genre, preview screenshot `16:9` tajam (hover scale halus `1.03`), judul `Archivo`, 1 kalimat konkret, micro-tags mono berbingkai `border border-line` (`DIRECT CDN`, `DOLPHIN PROTON`, `CONTROLLER`).
   - Baris penuh di bawah grid (`border-b border-line p-6 md:p-8`): **Import Existing Installs** — memindai instalasi game yang sudah ada di disk tanpa mengunduh ulang puluhan gigabyte.

7. **Bab `04 / DOLPHIN PROTON` (`components/sections/proton-spotlight.tsx`, `id="proton"`):**
   - Sticky section bar: `04 / DOLPHIN PROTON`.
   - Recessed dark stage (`bg-bg-sunken border-b border-line px-6 py-16 md:px-10 md:py-24 relative` dengan corner `+` ticks):
     - Eyebrow mono: `RUNTIME · LIVE ${releases.protonVersion}`
     - Headline masif (`text-4xl sm:text-5xl md:text-6xl`): `Compatibility layer,` `<span class="font-serif-editorial italic font-normal text-accent-ink">tuned for Linux.</span>`
     - 1 paragraf padat menjelaskan cara kerja Dolphin Proton (Wine + DXVK 3.1.1 + VKD3D-Proton 3.1 + NTSYNC/FSYNC, otomatis diunduh & diperbarui dari dalam launcher).
     - Grid metrik 4 kolom `gap-px bg-line border border-line`: `DXVK 3.1.1`, `VKD3D-PROTON 3.1`, `NTSYNC / FSYNC`, `MIN GLIBC 2.38`.
     - Tombol tajam `.invert-block` menuju `https://github.com/budicuy/dolphin-proton`.

8. **Bab `05 / INSTALL` (`components/sections/install-faq.tsx`, `id="install"`) & Architectural Footer (`components/layout/footer.tsx`):**
   - Sticky section bar: `05 / INSTALL`.
   - Headline: `One line.` `<span class="text-accent-ink">Every distro.</span>`
   - **Sharp Terminal `InstallCommandBar` (`rounded-none border border-line-strong bg-bg-sunken`):** tab `ROLLING` (default aktif) | `STABLE` (dengan guard `hasStableRelease` — menampilkan badge amber `COMING SOON` & tombol Copy disabled bila `false`), perintah `curl -fsSL ...`, tombol `COPY` persegi invert.
   - Grid 3 langkah `gap-px bg-line border-y border-line` (`01 RUN`, `02 LAUNCH`, `03 PLAY`).
   - Blok transparan `--uninstall` memakai perintah CLI native **`dolphin-launcher --uninstall`** (+ tombol Copy; FAQ #4 juga menyebutkan `install.sh --uninstall` bekerja identik, keduanya menjaga `games/` dan `prefixes/` tetap utuh).
   - Tabel matriks Distro (`Arch`, `Ubuntu 24.04+`, `Fedora`, `Debian Testing/13`, `SteamOS`, `Bazzite`, `NixOS`, dengan catatan akurat `Launcher: glibc 2.35+ · Dolphin Proton: glibc 2.38+`) & DE/WM (`GNOME`, `KDE Plasma`, `Hyprland`, `Niri`, `Sway`, `XFCE`) dalam grid hairline `1px`.
   - 5 FAQ dengan garis pemisah `border-b border-line` (nol kotak membulat!).
   - **Footer Arsitektural (`border-t border-line`):** 4 kolom vertikal `divide-y md:divide-y-0 md:divide-x divide-line` (`Brand & tagline`, `Navigation`, `Repositories`, `Runtime Specs`) + bottom bar (`© 2026 DOLPHIN LAUNCHER` · `MIT LICENSE · RUST + GPUI`).

---

## 6. Smooth Scroll (`Lenis`) & Integrasi Next.js 16

- Tambah 1 package: **`lenis`**.
- `components/providers/smooth-scroll.tsx` (`"use client"`): inisialisasi `new Lenis({ duration: 1.05, smoothWheel: true })` hanya ketika `!window.matchMedia("(prefers-reduced-motion: reduce)").matches`, menjalankan `requestAnimationFrame` loop dengan cleanup `cancelAnimationFrame` + `lenis.destroy()` pada unmount, serta mengekspor helper scroll anchor yang dipakai Navbar & Scroll Ruler!
- Tetap mempertahankan `lib/releases.ts` (`"use cache"` + `cacheLife("hours")` + `Promise.allSettled` + `3500ms` timeout) di dalam `<Suspense>` pada `app/page.tsx` (100% kompatibel `cacheComponents: true`).
- Tetap mempertahankan 11/11 screenshot WebP & 5/5 crop WebP yang sudah dikonversi di `public/images/` (nol file mubazir!).

---

## 7. Strategi Verifikasi
1. `npm run lint` (`biome check`) → 0 error, 0 warning.
2. `npx tsc --noEmit` → exit 0.
3. `npm run build` (`next build`) → exit 0.
4. Audit `no-ai-slop` otomatis terhadap `lib/i18n/{en,id}.ts` (0 kata terlarang, 0 em-dash dekoratif, 0 `hyperx`).
5. Audit kode & build oleh `gemini-4-neon-high` (`VERDICT: PASS`) + verifikasi visual langsung di browser (Desktop `1440×900` & Mobile `390×844` — termasuk cek scroll ruler, orbital canvas, full-width `1280px` screenshot stage, pin alignment, Lenis scroll, switcher `EN | ID`, dan 0 console/hydration/overflow errors!).
