# Desain Website Promosi Dolphin Launcher (`dolphin-web`)

**Tanggal:** 2026-11-29  
**Status:** Disetujui Pengguna  
**Lokasi Proyek:** `/home/budicuy/Dokumen/PROJEK/dolphin-web`  
**Stack Eksisting:** Next.js `16.4.6` (App Router, `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`), React `19.3.0`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), Biome `2.4.2`, TypeScript `5`

---

## 1. Tujuan & Pengalaman Inti (*Intent & Why*)

Membangun website promosi satu halaman (*single-page interactive product landing*) untuk **Dolphin Launcher** (`budicuy/dolphin-launcher`) + **Dolphin Proton** (`budicuy/dolphin-proton`) yang dirancang agar gamer Linux langsung merasakan:

1. **Fresh & Konsisten dengan Aplikasi:** palet warna, permukaan obsidian glass, garis hairline tipis, tipografi, dan ritme animasi diturunkan langsung dari logo resmi **Dolphin Launcher** (`#6000C0 → #8F55F5 → #F030D0`) dan `RootPalette` GPUI di [tokens.rs](file:///home/budicuy/Dokumen/PROJEK/dolphin-launcher/components/src/tokens.rs).
2. **Animasi Super Smooth (60fps):** menggunakan spring physics dan shared-element morphing (`motion` / Framer Motion v12) yang meniru fluiditas Dynamic Island & Gamepad Mode pada launcher, strictly GPU-composited (`transform`/`opacity`), serta menghormati `prefers-reduced-motion`.
3. **Screenshot Asli yang Sangat Informatif:** seluruh **11 screenshot asli `1600×900`** dan **5 UI crop pilihan** (Classic Mode & Gamepad Mode) ditampilkan aktif di halaman dengan tata letak rapi, switcher interaktif, dan anotasi/pin terstruktur berbasis pengukuran koordinat visual UI sehingga pengunjung langsung memahami keunggulan fitur hanya dengan melihat gambar.
4. **Konversi Instan Lintas Distro:** perintah 1 baris `curl | sh` selalu mudah dijangkau dengan tombol 1-klik copy dan switcher channel (`Rolling` / `Stable`), dilengkapi info versi live dari GitHub Releases.
5. **Bilingual Inggris & Indonesia (`EN | ID`):** default `en` untuk audiens gamer Linux global, dengan switcher bahasa instan tanpa reload halaman (`localStorage` persistence).

---

## 2. Goals, Non-Goals, & Anti-Goals

### Goals
- **Visual & Brand Fidelity 100%:** warna, logo (`logo-horizontal.png` & `512x512.png`), favicon, OpenGraph metadata, dan icon set menggunakan **`@phosphor-icons/react`** (`duotone` / `regular` / `fill`).
- **Aset Teroptimasi:** salin & konversi aset sumber dari proyek lokal (`dolphin-launcher` & `dolphin-showcase-video`) ke format **WebP** berkualitas tinggi (`q=88`) di `public/images/` agar *First Contentful Paint* tetap cepat (<1s) meski kaya screenshot `1600×900`.
- **Single-Page 7 Section Rapi & Responsif:** desktop (`1440px`, `1280px`), tablet (`768px`), hingga mobile (`390px`), tanpa overflow horizontal.
- **Live GitHub Release Metadata dengan Fallback Aman:** menampilkan versi terbaru `budicuy/dolphin-launcher` (rolling/stable) & `budicuy/dolphin-proton` (`latest`) lewat Server Component `'use cache'` (`cacheLife('hours')`) yang dibungkus `<Suspense>` — kompatibel 100% dengan `cacheComponents: true` di Next.js 16 dan aman bila offline/rate-limited lewat fallback statis.
- **Kualitas Kode Ketat:** `npm run lint` (`biome check`), `npx tsc --noEmit`, dan `npm run build` (`next build`) lulus dengan 0 error & 0 warning.

### Non-Goals
- Multi-page documentation site (`/docs`), blog, sistem login/akun, atau CMS backend pada fase ini.
- Merename folder `/home/budicuy/Dokumen/PROJEK/dolphin-web` atau `package.json` secara sepihak (folder tetap `dolphin-web` sesuai yang disiapkan pengguna; dapat direname kapan saja nanti).
- Static export (`output: "export"`) / static-only hosting tanpa runtime Node.js — proyek mempertahankan konfigurasi bawaan Next.js 16 (`cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`, `next/image` optimizer) yang langsung siap di-deploy ke **Vercel**, **Node.js self-host**, atau **Cloudflare OpenNext (Node-compat)**.
- Mengunggah atau memutar video MP4 berukuran besar secara autoplay di hero (fokus utama adalah screenshot tajam & interaktif yang ringan).

### Anti-Goals
- **Jangan** menampilkan teks/brand lama (`HyperX` / `hyperx-launcher`) di mana pun — pastikan seluruh copy, URL, dan screenshot bersih 100% memakai **Dolphin Launcher** & **Dolphin Proton**.
- **Jangan** menutupi isi utama screenshot dengan badge/callout yang tumpang tindih atau memotong teks UI aplikasi.
- **Jangan** memakai animasi berat non-composited (`width`/`height`/`top`/`left` animation atau `backdrop-filter` berlapis banyak di elemen scroll) yang membuat scrolling terasa patah-patah di laptop/Linux browser.
- **Jangan** membuat teks copy bahasa Indonesia terasa kaku seperti terjemahan mesin — kedua bahasa (`en` & `id`) harus ditulis natural dan tajam.

---

## 3. Pendekatan yang Dipertimbangkan (*Approaches*)

| Pendekatan | Ringkasan | Trade-off | Status |
|---|---|---|---|
| **A. Obsidian Glass + `motion` Spring Physics + `@phosphor-icons/react` + Interactive Annotated Screenshot Explorer** | Tambah `motion` & `@phosphor-icons/react`, konversi aset ke WebP, 7 section terstruktur dengan tab switcher & hotspot pin koordinat persis. | Menambah 2 dependency ringan (`motion`, `@phosphor-icons/react`) & pipeline konversi WebP, namun menghasilkan transisi *shared-element* (`layoutId` ala Dynamic Island) paling mulus, responsif di semua layar, dan kontrol penuh bagi pengunjung. | **Dipilih** |
| **B. Cinematic Sticky Scroll-Storytelling** | Satu frame launcher sticky mengikuti panjang scroll vertikal. | Terasa dramatis di layar lebar, tetapi memaksa scroll panjang di mobile/laptop dan lebih rawan jank di beberapa browser Linux. | Ditolak |
| **C. Pure CSS Minimalist (Zero Animation Library)** | Hanya CSS transition + `IntersectionObserver`. | Bundle terkecil, namun tidak ada *spring physics* maupun *shared-element morphing* yang setara dengan kehalusan GPUI launcher. | Ditolak |

---

## 4. Sistem Desain & Palet Warna (Turunan Langsung Logo & `RootPalette`)

Semua variabel warna didefinisikan di `app/globals.css` sebagai `@theme inline` Tailwind v4 + CSS custom properties (tema gelap permanen *obsidian-first* sesuai aplikasi):

| Token | Nilai | Peran |
|---|---|---|
| `--bg-obsidian-950` | `#0A0B10` | Kanvas utama halaman (`RootPalette::SURFACE_950`) |
| `--bg-obsidian-900` | `#101219` | Kartu & panel elevated (`SURFACE_900`) |
| `--bg-obsidian-850` | `#171922` | Kartu aktif / hover & terminal bar (`SURFACE_850`) |
| `--bg-obsidian-800` | `#1F2230` | Pill switcher & badge kontras (`SURFACE_800`) |
| `--ink-50` | `#F3F4F8` | Teks judul & konten utama |
| `--ink-300` | `#B4B8C8` | Paragraf & deskripsi sekunder |
| `--ink-500` | `#7D8296` | Metadata, caption, shortcut hint |
| `--hairline-subtle` | `rgba(255, 255, 255, 0.09)` | Border kartu & divider halus |
| `--hairline-strong` | `rgba(255, 255, 255, 0.18)` | Border hover & fokus interaktif |
| `--brand-violet` | `#6000C0` | Pangkal gradien logo Dolphin (`512x512.png`) |
| `--brand-purple` | `#8F55F5` | Aksen utama (`RootPalette::ACCENT_PRIMARY` / Dolphin Purple) |
| `--brand-electric` | `#A020F0` | Glow aksen tengah dari logo |
| `--brand-magenta` | `#F030D0` | Ujung gradien neon-pink logo & aksen hati |
| `--semantic-green` | `#22C55E` | Status copied / online / verified |
| `--semantic-cyan` | `#38BDF8` | Badge info / Wayland / Proton highlight |

**Tipografi:** `Geist` (sans display & body, tracking ketat `-0.03em` pada judul besar) + `Geist_Mono` (perintah `curl | sh`, versi rilis, path XDG, badge teknis) — sudah terkonfigurasi di `app/layout.tsx`.

**Konvensi Motion (`lib/motion.ts`):**
- Spring utama (*Island Morph*): `{ type: "spring", stiffness: 360, damping: 32, mass: 0.9 }`
- Reveal viewport (`whileInView`): `initial={{ opacity: 0, y: 18 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.2 }}`, durasi `0.45s`, easing `[0.22, 1, 0.36, 1]`.
- Bungkus root aplikasi dengan `<MotionConfig reducedMotion="user">` agar pengguna dengan *Reduce Motion* tetap nyaman.

---

## 5. Aset Visual & Persiapan Gambar (`public/images/`)

Semua aset diambil dari file asli proyek lokal dan dikonversi satu kali ke **WebP** (`q=88`, mempertahankan rasio asli `1600×900` untuk screenshot penuh dan resolusi asli untuk crop/logo) agar tidak ada ketergantungan path eksternal saat deploy:

1. **Brand (`public/images/brand/`):**
   - `logo-horizontal.png` (copy dari `/home/budicuy/Dokumen/PROJEK/dolphin-launcher/assets/logo/logo-horizontal.png`, `704×264`)
   - `dolphin-icon-512.png` (copy dari `/home/budicuy/Dokumen/PROJEK/dolphin-launcher/assets/app_icons/512x512.png` — juga dijadikan `app/icon.png` untuk favicon Next.js!)
2. **Full Screenshots (`public/images/screenshots/*.webp`, seluruh 11/11 digunakan aktif):**
   - `classic-home-genshin.webp`, `classic-home-hsr.webp`, `classic-home-wuwa.webp`, `classic-home-zzz.webp` (Hero 4-game switcher + Supported Games + Tour Slide 1)
   - `classic-island-menu.webp`, `classic-download-wizard.webp`, `classic-global-settings.webp`, `classic-game-settings.webp` (Classic Tour Slides 2–5)
   - `gamepad-home.webp`, `gamepad-detail.webp`, `gamepad-settings.webp` (Gamepad Tour Slides 6–8)
3. **UI Crops (`public/images/crops/*.webp`, tepat 5/5 digunakan aktif di Bento Grid — nol file tak terpakai):**
   - `proton-card.webp`, `download-panel.webp`, `prefix-card.webp`, `island-pill.webp`, `gamepad-carousel.webp`

*(Audit kebersihan aset wajib di fase implementasi: periksa visual seluruh 11 screenshot & 5 crop sumber terhadap sisa teks lama `HyperX`; bila ada screenshot lama yang masih menampilkan label lama, ambil screenshot segar dari binary `dolphin-launcher` terbaru yang sudah terpasang di lokal atau bersihkan secara rapi sehingga 0 teks lama muncul di website.)*

---

## 6. Arsitektur Halaman & Komponen (7 Section)

### Struktur Direktori
```text
app/
├── globals.css                 # Tailwind v4 @theme tokens, glass utilities, subtle radial glow
├── icon.png                    # Favicon 512x512 Dolphin Launcher
├── layout.tsx                  # Metadata SEO/OG, Geist fonts, dark html, LocaleProvider + MotionConfig
└── page.tsx                    # Server Component utama + <Suspense> live GitHub release loader
components/
├── providers/
│   └── app-providers.tsx       # LocaleContext (EN|ID + localStorage) & <MotionConfig reducedMotion="user">
├── layout/
│   ├── navbar.tsx              # Floating Dynamic-Island style navbar, EN|ID pill, GitHub, Install CTA
│   └── footer.tsx              # Emblem glow, repo links, license MIT, copyright
├── sections/
│   ├── hero-section.tsx        # Headline, live release pill, 1-click curl installer bar, interactive 4-game hero preview
│   ├── screenshot-tour.tsx     # Interactive Annotated Screenshot Explorer (Classic ↔ Gamepad + hotspot pins + detail panel)
│   ├── bento-features.tsx      # 6-card Obsidian Glass Bento Grid dengan real UI crops
│   ├── supported-games.tsx     # 4-game showcase cards dengan real screenshot backgrounds
│   ├── install-faq.tsx         # Quick Install (Rolling/Stable/Uninstall), Distro & DE/WM matrix, FAQ accordion
│   └── final-cta.tsx           # Closing CTA banner dengan logo glow & terminal copy bar
└── ui/
    ├── install-command-bar.tsx # Reusable 1-click copy curl bar dengan channel toggle Rolling|Stable & feedback animasi
    ├── release-badges.tsx      # Menampilkan live version badge (Launcher & Dolphin Proton)
    └── section-header.tsx      # Eyebrow badge + judul + subtitle konsisten
lib/
├── i18n/
│   ├── types.ts                # Strongly-typed Dictionary interface (compile-time parity EN & ID!)
│   ├── en.ts                   # Copy Bahasa Inggris natural
│   └── id.ts                   # Copy Bahasa Indonesia natural & tajam
├── releases.ts                 # `'use cache'` GitHub Releases fetcher (`budicuy/dolphin-launcher` & `budicuy/dolphin-proton`) + fallback
├── screenshots.ts              # Data terstruktur 7 slide Screenshot Tour + koordinat % hotspot pin dari manifest.json
└── motion.ts                   # Shared spring presets & Framer Motion variants
```

### Detail Perilaku Interaktif Kunci

1. **Navbar Mengambang (`navbar.tsx`):**
   - Glass capsule terpusat di atas (`backdrop-blur-xl bg-obsidian-900/75 border-hairline-subtle`), logo horizontal di kiri, 4 link anchor (`Showcase`, `Features`, `Games`, `Install`), switcher bahasa `EN | ID` dengan indikator `layoutId="lang-pill"` yang meluncur mulus, tombol GitHub (`GithubLogo` Phosphor), dan tombol aksi gradien `Install` (`DownloadSimple`). Di mobile berubah rapi menjadi drawer/menu ringkas.
2. **Hero Section (`hero-section.tsx`):**
   - **Live Release Pill** di atas headline: menampilkan versi terbaru Launcher & Dolphin Proton (`v11.0-20261129`) yang klik-able ke GitHub Releases.
   - **Headline & Subheadline** tegas + **InstallCommandBar**:
     - Toggle `Rolling` (default, live sekarang!) ↔ `Stable` (tag `v*`):
       - Rolling: `curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh -s -- --channel rolling`
       - Stable: `curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh`
     - **Perlindungan channel `Stable` sebelum tag `v*` pertama terbit:** menerima prop `hasStableRelease: boolean` dari `getLiveReleaseSummary()` (default fallback `false` agar static shell & `<Suspense>` tetap nol CLS). Saat `hasStableRelease === false`, tab `Stable` tetap bisa dilihat untuk pratinjau perintah disertai badge amber **"Coming soon — use Rolling"** dan tombol Copy nonaktif (mencegah pengunjung menyalin perintah 404). Begitu tag `v0.1.0` terbit di GitHub, tab `Stable` otomatis aktif penuh tanpa edit kode!
     - Klik tombol Copy (pada channel aktif) → ikon `Copy` berubah halus menjadi `Check` hijau + teks `Copied!` (`1.8s`).
   - **Interactive Hero Window:** frame jendela desktop obsidian-glass dengan glow lembut gradien logo di belakangnya menampilkan screenshot asli `1600×900`. Di bawah frame terdapat **4 pill selector game** (*Genshin Impact*, *Honkai: Star Rail*, *Wuthering Waves*, *Zenless Zone Zero*) yang menukar screenshot hero dengan crossfade halus (`AnimatePresence`) plus auto-cycle opsional yang berhenti otomatis begitu user berinteraksi.
3. **Interactive Annotated Screenshot Tour (`screenshot-tour.tsx`) — Inti Informatif (8 Slide):**
   - **Mode Switcher** di atas: `Classic Desktop` (`Desktop` Phosphor icon) ↔ `Gamepad Console` (`GameController` Phosphor icon) dengan animasi pill `layoutId="tour-mode"`.
   - **Tab Layar per Mode (8 slide total):**
     - *Classic Desktop (5 layar):* `Home Stage` (`classic-home-wuwa.webp`), `Dynamic Island` (`classic-island-menu.webp`), `Download Wizard` (`classic-download-wizard.webp`), `Global Settings` (`classic-global-settings.webp`), `Per-Game Settings` (`classic-game-settings.webp`).
     - *Gamepad Console (3 layar):* `Console Home` (`gamepad-home.webp`), `Game Detail` (`gamepad-detail.webp`), `Controller Settings` (`gamepad-settings.webp`).
   - **Anatomi Informatif Tanpa Menutupi UI:**
     - Di atas screenshot muncul **3 hotspot pin bernomor (1, 2, 3)** dengan denyut lembut (*pulse ring*) tepat di koordinat `%` elemen UI aslinya (ditentukan lewat inspeksi visual langsung terhadap tiap screenshot `1600×900` + referensi `manifest.json` pada fase implementasi, lalu diverifikasi visual di browser desktop & mobile agar nol tumpang tindih dengan teks aplikasi!).
     - Di samping kanan (desktop) / bawah (mobile) terdapat **Inspector Panel** berisi 3 kartu penjelasan terstruktur (bilingual EN & ID) untuk pin-pin pada layar aktif. Klik pin di gambar atau klik kartu di panel langsung menyorot pasangan keduanya secara sinkron — sehingga pengunjung benar-benar mengerti tiap elemen UI tanpa teks besar menutupi screenshot!
     - Tombol **Zoom / Lightbox** (`ArrowsOutSimple`) untuk melihat screenshot resolusi penuh `1600×900` dengan navigasi keyboard (`Esc`, `←`, `→`).
4. **Bento Grid Fitur (`bento-features.tsx`):**
   - Grid asimetris 12 kolom responsif dengan 6 kartu Obsidian Glass & border hover gradien ungu-magenta (menggunakan tepat 5 crop UI pilihan):
     1. **Dolphin Proton Built-In** (span 7): crop `proton-card.webp` + highlight DXVK 3.1.1, VKD3D-Proton 3.1, auto-update 1 klik.
     2. **Dynamic Island & Rolling Updates** (span 5): crop `island-pill.webp` + badge status `Stable` / `Rolling`, verifikasi SHA-256, & atomic restart.
     3. **High-Speed Multi-Worker Downloads** (span 5): crop `download-panel.webp` + direct CDN, pause/resume, bandwidth limiter.
     4. **Isolated Prefixes & Shader Cache** (span 7): crop `prefix-card.webp` + MangoHud, GameMode, Gamescope, kontrol limit shader cache.
     5. **Console-Grade Gamepad Mode** (span 6): crop `gamepad-carousel.webp` + 60fps GPUI native Rust, full controller D-pad/stick, 0 MiB VRAM di System Tray.
     6. **Works on Every Linux Distro** (span 6): badge distro & DE/WM (`Arch`, `Ubuntu`, `Fedora`, `Debian`, `SteamOS`, `Bazzite`, `GNOME`, `KDE`, `Hyprland`, `Niri`) + 0 Electron.
5. **Supported Games (`supported-games.tsx`):**
   - 4 kartu visual lebar dengan crop latar screenshot game masing-masing (`Genshin Impact`, `Honkai: Star Rail`, `Wuthering Waves`, `Zenless Zone Zero`), badge fitur (*Direct Official CDN*, *Auto Dolphin Proton*, *Controller Ready*), plus catatan dukungan *Import Existing Install* untuk instalasi game yang sudah ada di disk.
6. **Install, Distro Compatibility, & FAQ (`install-faq.tsx`):**
   - Kartu 3 langkah cepat (`Run 1 command` → `Open from App Menu` → `Play`), blok perintah `--uninstall` yang transparan (menjelaskan bahwa game & Wine prefix tetap aman), serta 5 FAQ interaktif dengan animasi accordion halus (`AnimatePresence`).
7. **Final CTA & Footer (`final-cta.tsx`, `footer.tsx`):**
   - Banner gelap dengan glow halus emblem Dolphin `512×512`, ajakan install akhir + `InstallCommandBar`, dan footer rapi menuju `https://github.com/budicuy/dolphin-launcher`, `https://github.com/budicuy/dolphin-proton`, dan GitHub Releases.

---

## 7. Arsitektur Bilingual (`EN | ID`) & Data Rilis Live

### Bilingual (`lib/i18n/`)
- Interface `SiteDictionary` di `lib/i18n/types.ts` menjamin **100% parity compile-time** antara `en.ts` dan `id.ts` (tidak mungkin ada teks yang lupa diterjemahkan di salah satu bahasa!).
- `LocaleProvider` default `"en"` pada render SSR/awal (mencegah hydration mismatch), lalu membaca `localStorage.getItem("dolphin-web-locale")` di `useEffect` (jika user pernah memilih `"id"`, langsung sinkron; juga memperbarui `document.documentElement.lang`).

### Live GitHub Releases (`lib/releases.ts`)
- Fungsi async `getLiveReleaseSummary()` memakai direktif `'use cache'` + `cacheLife('hours')` (Next.js 16 `cacheComponents` native!):
  - Fetch paralel dengan timeout `3500ms`:
    - `https://api.github.com/repos/budicuy/dolphin-launcher/releases?per_page=5` (ambil rilis `rolling` & `stable` terbaru jika sudah ada).
    - `https://api.github.com/repos/budicuy/dolphin-proton/releases/latest` (ambil tag terbaru seperti `v11.0-20261129`).
  - Fallback statis aman jika API gagal/offline/rate-limited (`launcherRolling: "0.1.0-rolling"`, `launcherStable: null`, `protonVersion: "v11.0-20261129"`).
  - Dirender di dalam `<Suspense>` di `app/page.tsx` dengan skeleton/fallback yang identik tingginya (nol CLS / layout shift!).

---

## 8. Strategi Pengujian & Verifikasi

1. **Static & Type Safety:**
   - `npm run lint` (`biome check`) → 0 errors, 0 warnings.
   - `npx tsc --noEmit` → 0 TypeScript errors (termasuk parity `en.ts` ↔ `id.ts`).
2. **Production Build:**
   - `npm run build` (`next build` dengan `cacheComponents: true` & `reactCompiler: true`) → exit 0 tanpa error Suspense/hydration/image.
3. **Verifikasi Visual & Interaktif Langsung di Browser (Desktop & Mobile):**
   - Jalankan dev/prod server lokal dan inspeksi langsung halaman pada viewport Desktop (`1440×900`) dan Mobile (`390×844`) — memverifikasi:
     - Konsistensi warna logo (`#6000C0 → #8F55F5 → #F030D0` di atas obsidian `#0A0B10`).
     - Tidak ada teks lama `HyperX` di halaman maupun screenshot.
     - Switcher `EN | ID` mengganti seluruh copy halaman dengan bersih.
     - Hero 4-game switcher, Screenshot Tour (`Classic ↔ Gamepad`, hotspot pins, Lightbox), Copy `curl | sh` feedback, dan FAQ accordion bekerja mulus tanpa console error atau horizontal overflow.

---

## 9. Hal yang Diserahkan ke Implementer (*Left to the Builder*)

- Pemilihan nama ikon spesifik dari `@phosphor-icons/react` dan prop `weight` (`duotone` vs `regular` vs `bold`) pada tiap komponen.
- Detail fine-tuning kurva radial glow background, spacing responsif minor, dan urutan mikro-animasi stagger antar kartu.
- Konfigurasi script kecil konversi PNG → WebP sekali pakai saat setup aset (mis. via Python Pillow yang sudah terpasang di sistem).
