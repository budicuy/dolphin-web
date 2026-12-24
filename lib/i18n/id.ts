import type { SiteDictionary } from "./types";

export const id: SiteDictionary = {
  nav: {
    overview: "Ringkasan",
    interface: "Antarmuka",
    engine: "Fitur",
    games: "Supported Games",
    proton: "Proton",
    hud: "HUD",
    install: "Pasang",
    github: "GitHub",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
  },
  ruler: {
    chapters: [
      { id: "hero", code: "00", label: "Ringkasan" },
      { id: "games", code: "01", label: "Supported Games" },
      { id: "interface", code: "02", label: "Antarmuka" },
      { id: "engine", code: "03", label: "Fitur" },
      { id: "proton", code: "04", label: "Proton" },
      { id: "hud", code: "05", label: "Dolphin HUD" },
      { id: "install", code: "06", label: "Pasang" },
    ],
  },
  hero: {
    statusRolling: "Dolphin Launcher",
    statusStable: "Dolphin Launcher",
    statusProtonPrefix: "Dolphin Proton",
    statusRuntime: "Rust + GPUI",
    title: "Native Linux Game Launcher",
    subtitle:
      "Unduh dan Mainkan Game Anime Genshin Impact, Honkai: Star Rail, Wuthering Waves, Zenless Zone Zero, serta Game Anime lainnya langsung lewat Dolphin Launcher tanpa launcher resminya. Dolphin Launcher dibangun secara native dengan Rust untuk support semua distro Linux. Cukup 1 perintah terminal dan langsung Play!",
    primaryCta: "Salin Perintah Pasang",
    primaryCtaCopied: "Perintah Tersalin",
    secondaryCta: "Star on GitHub",
    allInstallOptions: "Semua opsi pemasangan",
    frameTechBar: "GPUI 1600×900 · DLVID001 · WAYLAND & X11",
  },
  installBar: {
    rollingLabel: "BETA",
    stableLabel: "STABLE",
    stableComingSoon: "SEGERA HADIR",
    copy: "SALIN",
    copied: "TERSALIN",
    rollingHint:
      "Mengikuti rilis beta terbaru dengan update langsung di aplikasi dan cek SHA-256.",
    stableHint:
      "Mengikuti rilis stabil kalau kamu ingin update yang lebih jarang.",
    disabledHint:
      "Rilis stabil pertama belum tersedia. Pakai Beta untuk memasang sekarang.",
  },
  tour: {
    chapterCode: "02",
    chapterTitle: "ANTARMUKA",
    chapterMeta: "CLASSIC MODE + GAMEPAD MODE",
    titleLead: "Mode desktop",
    titleAccent: "atau gamepad.",
    subtitle:
      "Pakai tampilan desktop untuk mouse dan keyboard, atau pindah ke Gamepad Mode layar penuh untuk kontroler.",
    classicMode: "Classic Mode",
    gamepadMode: "Gamepad / Controller Mode",
    zoomButton: "Perbesar 1920×1080",
    closeLightbox: "Tutup pratinjau",
    prevSlide: "Layar sebelumnya",
    nextSlide: "Layar berikutnya",
    slideLabel: "Layar",
    slides: {
      "classic-home": {
        tabLabel: "Classic",
        titleLead: "Home",
        titleAccent: "· Classic Mode",
        title: "Home · Classic Mode",
        description:
          "Artwork layar penuh dengan sidebar kiri untuk pindah game cepat, bilah HUD global kanan atas, dan kontrol Play langsung.",
      },
      "gamepad-home": {
        tabLabel: "Gamepad",
        titleLead: "Home",
        titleAccent: "· Gamepad Mode",
        title: "Home · Gamepad Mode",
        description:
          "Gamepad Mode layar penuh untuk SteamOS, Bazzite, atau TV, lengkap dengan karosel wide-card dan panduan tombol kontroler.",
      },
      installation: {
        tabLabel: "Install",
        titleLead: "Installation",
        titleAccent: "Menu",
        title: "Installation Menu",
        description:
          "Atur folder instalasi, lokasi prefix & shader, paket audio opsional, atau impor folder game yang sudah ada.",
      },
      "download-progress": {
        tabLabel: "Download",
        titleLead: "Download",
        titleAccent: "Progress",
        title: "Download Progress",
        description:
          "Progres unduhan CDN resmi secara langsung dengan persentase, kecepatan, ukuran terunduh, dan tombol Pause/Resume.",
      },
      library: {
        tabLabel: "Library",
        titleLead: "Library",
        titleAccent: "",
        title: "Library",
        description:
          "Cari game, filter All / Installed / Local / Catalog, ubah tampilan grid/list, dan tambah game lokal lewat + Add Local Game.",
      },
      "add-local-game": {
        tabLabel: "Local",
        titleLead: "Add Local",
        titleAccent: "Game",
        title: "Add Local Game",
        description:
          "Setup terpandu untuk game Windows lokal terisolasi dengan bridge umu-run, SteamRT, pilihan build Proton, dan add-on opsional.",
      },
      "game-details": {
        tabLabel: "Details",
        titleLead: "Game",
        titleAccent: "Details",
        title: "Game Details",
        description:
          "Tab lengkap Overview, Launch, Compatibility, Shader, Manage, Appearance, dan Uninstall beserta info bahasa dan tautan resmi.",
      },
      "downloads-queue": {
        tabLabel: "Queue",
        titleLead: "Downloads",
        titleAccent: "& Queue",
        title: "Downloads & Queue",
        description:
          "Grafik throughput jaringan & disk real-time, hitungan Active/Queued/Paused/Done, ETA, antrean Up Next, dan kontrol Pause/Cancel.",
      },
      "settings-general": {
        tabLabel: "Settings",
        titleLead: "Settings",
        titleAccent: "· General & UI",
        title: "Settings · General & UI",
        description:
          "Pindah Classic/Gamepad Mode, ganti bahasa langsung, atur UI Scale & Font Size, serta aktifkan efek suara atau startup video.",
      },
      "settings-about": {
        tabLabel: "About",
        titleLead: "Settings",
        titleAccent: "· About & Support",
        title: "Settings · About & Support",
        description:
          "Info versi aplikasi, pintasan Bug Report & Game Request ke GitHub, Copy System Info sekali klik, dan akses Game Session Logs.",
      },
    },
  },
  bento: {
    chapterCode: "03",
    chapterTitle: "FEATURES",
    chapterMeta: "NATIVE RUST · GPUI · DOLPHIN PROTON",
    titleLead: "Semua dibangun secara ",
    titleAccent: "native",
    titleTail: ".",
    subtitle:
      "Dibuat dengan Rust untuk Linux, tanpa browser yang berjalan di latar belakang.",
    comingSoonBadge: "COMING SOON",
    roadmapLabel: "MODUL EKOSISTEM",
    items: [
      {
        code: "01",
        tag: "UI",
        title: "Dual Mode",
        description: "Classic Mode dan Gamepad Mode layar penuh.",
      },
      {
        code: "02",
        tag: "KONTROLER",
        title: "Support Controller",
        description: "Navigasi D-pad, stik analog penuh, dan panduan tombol.",
      },
      {
        code: "03",
        tag: "LIBRARY",
        title: "Add Local Game",
        description: "Tambah game lokal apa pun dengan pencarian artwork HD.",
      },
      {
        code: "04",
        tag: "< 70MB",
        title: "Dolphin Proton",
        description: "Dioptimasi khusus Dolphin Launcher di bawah 70MB.",
      },
      {
        code: "05",
        tag: "NATIVE",
        title: "Tanpa WebView",
        description: "Tidak memakai Electron, Chromium, atau WebView.",
      },
      {
        code: "06",
        tag: "ZED GPUI",
        title: "Akselerasi GPU",
        description: "Antarmuka dirender di GPU memakai GPUI dari Zed.",
      },
      {
        code: "07",
        tag: "30MB+",
        title: "Native Rust",
        description: "Satu biner Rust (~30MB+) dengan pemakaian RAM rendah.",
      },
      {
        code: "08",
        tag: "I18N",
        title: "Multi-Language",
        description: "Antarmuka tersedia dalam berbagai bahasa.",
      },
      {
        code: "09",
        tag: "HALUS",
        title: "UI Smooth",
        description:
          "Animasi halus dengan indikator fokus yang jelas di tiap layar.",
      },
      {
        code: "10",
        tag: "CEPAT",
        title: "Instant Startup",
        description: "Terbuka dalam hitungan milidetik tanpa menunggu browser.",
      },
      {
        code: "11",
        tag: "LINUX",
        title: "Support All Distro",
        description: "Jalan di berbagai distro Linux, baik rolling maupun LTS.",
        wide: true,
        pills: [
          "Arch Linux",
          "Ubuntu 22.04+",
          "Fedora",
          "Debian 12+",
          "SteamOS",
          "Bazzite",
          "NixOS",
        ],
      },
    ],
    roadmap: [
      {
        code: "10",
        tag: "OVERLAY",
        title: "Dolphin HUD FPS Overlay",
        description:
          "Overlay FPS, frametime, dan sensor GPU/CPU dengan menu pengaturan langsung di dalam game.",
        comingSoon: false,
      },
      {
        code: "11",
        tag: "COMPOSITOR",
        title: "Dolphin Gamescope",
        description:
          "Integrasi Gamescope per game untuk scaling layar, HDR, dan frame pacing.",
        comingSoon: true,
      },
    ],
  },
  games: {
    chapterCode: "01",
    chapterTitle: "SUPPORTED GAMES",
    chapterMeta: "14 JUDUL RESMI",
    title: "14 game siap dipasang.",
    subtitle:
      "Unduhan langsung dari CDN resmi, shared Proton prefix, dan dukungan kontroler untuk 14 judul PC.",
    importCard: {
      code: "IMPOR",
      title: "Sudah punya file game di disk?",
      description:
        "Arahkan Wizard Unduh ke folder game Windows, Lutris, atau Heroic yang sudah ada. Dolphin Launcher memverifikasi file dan menautkan prefix Proton bersih tanpa mengunduh ulang.",
    },
    items: {
      genshin: {
        genre: "Action RPG Dunia Terbuka",
        description:
          "Menjalankan Teyvat dengan pacing frame DXVK 3.1.1, unduhan paket suara selektif, dan cache shader terisolasi.",
        tags: ["DXVK 3.1.1", "CDN Langsung", "Kontroler"],
      },
      hsr: {
        genre: "RPG Giliran Fantasi Luar Angkasa",
        description:
          "Menangani pemeriksaan patch Astral Express dari CDN resmi, prefix Proton terpisah, dan layar penuh Wayland yang rapi.",
        tags: ["Dolphin Proton", "Paket Suara", "Wayland"],
      },
      wuwa: {
        genre: "Action RPG Dunia Terbuka",
        description:
          "Memadukan pertarungan Solaris-3 dengan prioritas CPU GameMode, telemetri MangoHud, dan batas cache shader terukur.",
        tags: ["Cache Shader", "GameMode", "MangoHud"],
      },
      zzz: {
        genre: "Action RPG Urban",
        description:
          "Menjalankan pertarungan New Eridu di atas VKD3D-Proton 3.2, Gamepad Mode, dan impor folder disk yang sudah ada.",
        tags: ["VKD3D-Proton 3.1", "Impor Disk", "UI Gamepad"],
      },
    },
  },
  protonSpotlight: {
    chapterCode: "04",
    chapterTitle: "DOLPHIN PROTON",
    chapterMeta: "RUNTIME DOLPHIN PROTON",
    eyebrowPrefix: "RUNTIME KUSTOM",
    titleLead: "Lapisan kompatibilitas,",
    titleAccent: "khusus untuk Linux.",
    description:
      "Runner Proton berbasis Rust tanpa steam-runtime, pressure-vessel, atau umu-launcher. Dikompilasi dengan Clang ThinLTO untuk x86-64-v3, berisi Wine-CachyOS, DXVK, dan VKD3D-Proton dalam paket di bawah 70MB.",
    metrics: [
      {
        label: "GRAPHICS STACK",
        value: "DXVK + VKD3D",
        detail: "DirectX 9/10/11/12 di atas Vulkan",
      },
      {
        label: "OPTIMASI",
        value: "Clang ThinLTO",
        detail: "64-bit x86-64-v3 · Paket di bawah 70MB",
      },
      {
        label: "SINKRONISASI KERNEL",
        value: "NTSYNC / FSYNC",
        detail: "Deteksi otomatis 3 tingkat (NTSYNC, FSYNC, ESYNC)",
      },
      {
        label: "WRAPPER RUNNER",
        value: "Rust Runner",
        detail: "Tanpa Python & steam-runtime · Wine-CachyOS · glibc 2.35+",
      },
    ],
    repoCta: "Buka budicuy/dolphin-proton",
  },
  hudSpotlight: {
    chapterCode: "05",
    chapterTitle: "DOLPHIN HUD",
    chapterMeta: "C++26 · VULKAN & OPENGL · 31 SENSOR",
    eyebrowPrefix: "OVERLAY PERFORMA LINUX",
    titleLead: "Overlay in-game,",
    titleAccent: "atur langsung di layar.",
    description:
      "Overlay performa Linux yang dibuat dengan C++26 dan Dear ImGui. Pasang dalam satu klik dari Dolphin Launcher, aktifkan per game, dan ubah tampilannya langsung di layar tanpa edit file config.",
    shortcutMenu: "Buka Menu",
    shortcutToggle: "Tampil / Sembunyi",
    standaloneLabel: "STANDALONE",
    previews: [
      {
        id: "overlay",
        tabLabel: "Performance Overlay",
        title: "Performance Overlay",
        caption:
          "FPS, grafik frametime, beban GPU/CPU, suhu, dan pemakaian VRAM.",
      },
      {
        id: "menu",
        tabLabel: "Menu In-Game",
        title: "Menu Pengaturan In-Game",
        caption:
          "Tekan Insert di dalam game untuk ubah layout, font, warna, posisi, dan sensor.",
      },
    ],
    metrics: [
      {
        label: "ENGINE INTI",
        value: "C++26 · ImGui",
        detail: "Biner native ThinLTO · Vulkan 1.3 & OpenGL",
      },
      {
        label: "TELEMETRI",
        value: "31 Sensor",
        detail: "FPS, frametime, suhu GPU/CPU, VRAM & daya RAPL",
      },
      {
        label: "KONFIGURATOR",
        value: "GUI In-Game",
        detail: "Tekan Insert untuk ubah live · Alt+Insert toggle",
      },
      {
        label: "INTEGRASI",
        value: "Built-in",
        detail: "Install, update & toggle per-game 1-klik di Dolphin Launcher",
      },
      {
        label: "UKURAN PAKET",
        value: "~1 MB",
        detail: "Arsip rilis .tar.gz terkompresi",
      },
    ],
    repoCta: "Buka budicuy/dolphin-hud",
  },
  installFaq: {
    chapterCode: "06",
    chapterTitle: "INSTALASI",
    chapterMeta: "LINUX · GLIBC 2.35+",
    titleLead: "Satu perintah,",
    titleAccent: "distro apa saja.",
    subtitle:
      "Terpasang di folder home tanpa butuh root. Paket sistem tetap aman.",
    requirements: {
      title: "Persyaratan Sistem & Dolphin Proton",
      recommendedLabel: "REKOMENDASI SISTEM",
      recommendedValue: "Arch Linux + KDE Plasma",
      recommendedDetail:
        "Sesi Wayland dengan kernel Linux 6.14+ (NTSYNC) dan driver Vulkan terbaru.",
      specs: [
        {
          label: "CPU",
          value: "64-bit x86-64-v3",
          detail: "AVX2 / FMA / BMI2 (Intel Haswell+ atau AMD Ryzen+)",
        },
        {
          label: "OS & GLIBC",
          value: "Linux glibc 2.35+",
          detail: "Arch, Ubuntu 22.04+, Fedora, Debian 12+, SteamOS, Bazzite",
        },
        {
          label: "GPU & VULKAN",
          value: "Vulkan 1.3+",
          detail: "NVIDIA 550+, AMD Mesa RADV, atau Intel ANV",
        },
        {
          label: "RAM & KERNEL",
          value: "8 GB+ · NTSYNC / FSYNC",
          detail: "Disarankan 16 GB+ · Penyimpanan SSD / NVMe",
        },
      ],
      depsTitle: "Paket Host yang Dibutuhkan Dolphin Proton",
      depsNote:
        "Tidak perlu steam-runtime atau umu-launcher. Cukup pasang Vulkan, GStreamer (video/cutscene), GnuTLS, Fontconfig, dan FreeType di sistem:",
      distros: [
        {
          id: "arch",
          label: "Arch / CachyOS",
          command:
            "sudo pacman -S --needed vulkan-icd-loader gnutls gstreamer gst-plugins-base gst-plugins-good gst-libav fontconfig freetype2",
          gpuNote:
            "Tambahkan driver Vulkan GPU: vulkan-radeon (AMD), vulkan-intel (Intel), atau nvidia-utils (NVIDIA).",
        },
        {
          id: "fedora",
          label: "Fedora / Bazzite",
          command:
            "sudo dnf install vulkan-loader gnutls gstreamer1 gstreamer1-plugins-base gstreamer1-plugins-good gstreamer1-plugin-libav fontconfig freetype",
          gpuNote:
            "Tambahkan driver GPU: mesa-vulkan-drivers (AMD/Intel) atau driver NVIDIA.",
        },
        {
          id: "ubuntu",
          label: "Ubuntu / Debian",
          command:
            "sudo apt install libvulkan1 libgnutls30 libgstreamer1.0-0 gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-libav libfontconfig1 libfreetype6",
          gpuNote:
            "Tambahkan driver GPU: mesa-vulkan-drivers (AMD/Intel) atau driver NVIDIA.",
        },
        {
          id: "opensuse",
          label: "openSUSE",
          command:
            "sudo zypper install libvulkan1 libgnutls30 gstreamer gstreamer-plugins-base gstreamer-plugins-good gstreamer-plugins-libav fontconfig libfreetype6",
          gpuNote:
            "Tambahkan driver GPU: Mesa-vulkan-drivers (AMD/Intel) atau driver NVIDIA.",
        },
      ],
    },
    steps: [
      {
        step: "01",
        title: "Jalankan skrip pemasangan",
        description:
          "Tempel perintah curl di atas ke terminal untuk memasang biner dan entri desktop.",
      },
      {
        step: "02",
        title: "Buka dari menu aplikasi",
        description:
          "Jalankan Dolphin Launcher dari GNOME, KDE, Rofi, atau terminal. Dolphin Proton terpasang otomatis.",
      },
      {
        step: "03",
        title: "Impor atau unduh lalu main",
        description:
          "Pilih game dari katalog, impor folder yang sudah ada atau unduh dari CDN resmi, lalu tekan Play.",
      },
    ],
    uninstall: {
      label: "UNINSTALL AMAN",
      title: "Hapus launcher, game tetap aman",
      description:
        "Uninstall hanya menghapus biner launcher, shortcut desktop, dan ikon. Folder game dan prefix Wine tidak ikut terhapus.",
      command: "dolphin-launcher --uninstall",
      copy: "SALIN",
      copied: "TERSALIN",
      note: "Folder ~/Games dan ~/.local/share/dolphin-launcher/prefixes tetap dibiarkan utuh.",
    },
    matrix: {
      title: "Matriks Distro & Kompositor",
      subtitle:
        "Launcher: glibc 2.35+ · Dolphin Proton: glibc 2.35+ · Wayland & X11",
      distrosLabel: "DISTRIBUSI",
      desktopsLabel: "DESKTOP & WM",
      distros: [
        "Arch Linux",
        "Ubuntu 22.04+",
        "Fedora",
        "Debian 12+",
        "SteamOS",
        "Bazzite",
        "NixOS",
      ],
      desktops: ["GNOME", "KDE Plasma", "Hyprland", "Niri", "Sway", "XFCE"],
    },
    faqTitle: "Pertanyaan Teknis",
    faqs: [
      {
        q: "Apakah Dolphin Launcher memakai Electron atau WebView?",
        a: "Tidak. Dolphin Launcher ditulis dengan Rust dan GPUI dari Zed. Bukanya cepat dan pemakaian RAM jauh lebih hemat dibanding aplikasi Electron atau WebView.",
      },
      {
        q: "Apa bedanya kanal Beta dan Stable?",
        a: "Kanal Beta langsung mendapat fitur dan perbaikan terbaru. Kanal Stable cocok kalau kamu lebih suka update yang jarang. Keduanya mengecek hash SHA-256 sebelum mengganti biner.",
      },
      {
        q: "Bisakah saya mengimpor game yang sudah ada atau menambah game lokal?",
        a: "Bisa. Kamu bisa mengimpor folder game katalog yang sudah ada tanpa mengunduh ulang, atau pakai Add Local Game di Library untuk menambahkan game Windows apa pun lengkap dengan pencarian artwork dari Steam Store dan SteamGridDB.",
      },
      {
        q: "Apakah menghapus Dolphin Launcher ikut menghapus game atau prefix saya?",
        a: "Tidak. Perintah dolphin-launcher --uninstall maupun install.sh --uninstall hanya menghapus biner launcher dan shortcut desktop. Folder games/ dan prefixes/ tidak disentuh.",
      },
      {
        q: "Apakah Dolphin Launcher mendukung kontroler dan Gamepad Mode?",
        a: "Ya. Di Gamepad Mode layar penuh, seluruh launcher bisa dikendalikan dengan kontroler, termasuk daftar game, tab detail, Library Overlay, unduhan, notifikasi, dan pengaturan, lengkap dengan panduan tombol di layar.",
      },
    ],
  },
  changelog: {
    chapterCode: "07",
    chapterTitle: "CHANGELOG",
    chapterMeta: "DOLPHIN LAUNCHER · RILIS GITHUB",
    titleLead: "Release",
    titleAccent: "Changelog",
    subtitle:
      "Catatan pembaruan langsung dari GitHub. Versi terbaru terbuka otomatis, dan rilis lebih lama bisa dimuat kapan saja.",
    githubCta: "Rilis GitHub",
    latestBadge: "Terbaru",
    betaBadge: "Beta",
    loadMore: "Muat 5 rilis lainnya",
    loading: "Memuat…",
    loadedLabel: "rilis dimuat",
    allLoaded: "Semua rilis sudah ditampilkan",
    emptyState:
      "Catatan rilis belum bisa dimuat saat ini. Kamu bisa lihat semua rilis langsung di GitHub.",
    errorState: "Gagal memuat rilis berikutnya. Silakan coba lagi.",
    openReleaseAria: "Buka rilis di GitHub",
    footerNavLabel: "Changelog",
  },
  footer: {
    tagline:
      "Launcher game Rust GPUI native dan runtime Dolphin Proton kustom untuk Linux.",
    navTitle: "BAGIAN",
    reposTitle: "REPOSITORI",
    specsTitle: "SPESIFIKASI",
    launcherRepo: "budicuy/dolphin-launcher",
    protonRepo: "budicuy/dolphin-proton",
    hudRepo: "budicuy/dolphin-hud",
    releasesLink: "Rilis GitHub",
    specs: ["Rust + GPUI", "Dolphin Proton", "Dolphin HUD"],
    copyright: "© 2026 Kontributor Dolphin Launcher.",
    license: "Lisensi MIT",
  },
};
