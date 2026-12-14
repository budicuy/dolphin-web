import type { SiteDictionary } from "./types";

export const id: SiteDictionary = {
  nav: {
    overview: "Ringkasan",
    interface: "Antarmuka",
    engine: "Fitur",
    games: "Supported Games",
    proton: "Proton",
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
      { id: "install", code: "05", label: "Pasang" },
    ],
  },
  hero: {
    statusRolling: "Dolphin Launcher",
    statusStable: "Dolphin Launcher",
    statusProtonPrefix: "Dolphin Proton",
    statusRuntime: "Rust + GPUI",
    title: "Launcher Game Native Linux.",
    subtitle:
      "Dibangun native untuk Linux menggunakan Rust dan GPUI tanpa beban runtime browser. Satu tempat untuk mengunduh game, mengisolasi prefix Proton, dan memperbarui launcher langsung dari dalam aplikasi.",
    primaryCta: "Salin Perintah Pasang",
    primaryCtaCopied: "Perintah Tersalin",
    secondaryCta: "Repositori GitHub",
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
      "Mengikuti rilis beta terbaru dengan pembaruan di dalam aplikasi dan pertukaran biner atomik SHA-256.",
    stableHint:
      "Mengikuti rilis stabil bertag untuk pemasangan tetap di berbagai distro Linux.",
    disabledHint:
      "Rilis stabil pertama masih disiapkan. Pilih Beta untuk memasang sekarang.",
  },
  tour: {
    chapterCode: "02",
    chapterTitle: "ANTARMUKA",
    chapterMeta: "CLASSIC MODE + GAMEPAD MODE",
    titleLead: "Dua mode.",
    titleAccent: "Satu launcher.",
    subtitle:
      "Beralih dengan mudah antara tampilan desktop untuk mouse dan keyboard, atau tampilan layar penuh yang dirancang untuk kontroler.",
    classicMode: "Classic Mode",
    gamepadMode: "Gamepad / Controller Mode",
    zoomButton: "Perbesar 1600×900",
    closeLightbox: "Tutup pratinjau",
    prevSlide: "Layar sebelumnya",
    nextSlide: "Layar berikutnya",
    slideLabel: "Layar",
    slides: {
      "classic-home": {
        tabLabel: "Layar Utama",
        title: "Artwork penuh dengan perpindahan game instan",
        description:
          "GPUI merender game aktif dalam skala penuh. Berpindah antar game katalog atau lokal lewat rail kiri, buka halaman Library penuh, atau kelola unduhan dan pengaturan dari HUD kanan atas.",
        pins: [
          {
            title: "Rail Game & Library Kiri",
            description:
              "Buka grid Library penuh atau berpindah antar game katalog terpasang, game lokal PC, dan katalog belum terpasang dalam satu klik.",
          },
          {
            title: "Shared Global HUD",
            description:
              "Akses Downloads, Pengaturan Global, Notifikasi, GitHub, dan jam langsung dari bilah kanan atas yang seragam.",
          },
          {
            title: "Kontrol Luncur & Pengaturan Game",
            description:
              "Jalankan game, periksa pembaruan CDN resmi, atau buka pengaturan Proton, shader, dan tampilan tiap game.",
          },
        ],
      },
      "gamepad-home": {
        tabLabel: "Beranda Konsol",
        title: "Karosel wide-card dan HUD kontroler penuh",
        description:
          "Beralih ke mode Gamepad layar penuh untuk SteamOS, Bazzite, atau TV ruang keluarga dengan navigasi kontroler 2D, focus ring Neon Dolphin, dan akses Library Overlay instan.",
        pins: [
          {
            title: "Shared Global HUD Kanan Atas",
            description:
              "Menampilkan progres unduhan, lencana pembaruan pengaturan, notifikasi, tautan GitHub, dan jam di kedua mode.",
          },
          {
            title: "Karosel Game Wide-Card",
            description:
              "Geser daftar game terpasang dan katalog di baris kartu bawah memakai D-pad, stik analog, atau tombol panah.",
          },
          {
            title: "Guide Bar Kontekstual & Library",
            description:
              "Menampilkan panduan tombol gamepad atau keyboard termasuk akses cepat Library Overlay lewat Select/Back atau L.",
          },
        ],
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
      "Cepat, ringan, dan dirancang khusus untuk gaming Linux tanpa beban engine browser.",
    comingSoonBadge: "COMING SOON",
    roadmapLabel: "FITUR MENDATANG",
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
        description: "Tanpa Electron, Chromium, atau engine browser.",
      },
      {
        code: "06",
        tag: "ZED GPUI",
        title: "Akselerasi GPU",
        description: "Dibangun native dengan framework GPUI dari Zed.",
      },
      {
        code: "07",
        tag: "30MB+",
        title: "Native Rust",
        description: "Biner Rust ringan berukuran 30MB+ dengan RAM hemat.",
      },
      {
        code: "08",
        tag: "STORAGE",
        title: "Shared Prefix",
        description: "Prefix bersama hemat penyimpanan dengan symlink overlay.",
      },
      {
        code: "09",
        tag: "HALUS",
        title: "UI Smooth",
        description: "Animasi halus dan transisi responsif.",
      },
      {
        code: "10",
        tag: "CEPAT",
        title: "Instant Startup",
        description:
          "Terbuka dalam hitungan milidetik tanpa cold-boot browser.",
      },
      {
        code: "11",
        tag: "LINUX",
        title: "Support All Distro",
        description: "Berjalan native di berbagai distro Linux populer.",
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
        tag: "COMPOSITOR",
        title: "Dolphin Gamescope",
        description:
          "Integrasi micro-compositor bawaan untuk scaling layar, HDR, dan kontrol frame-pacing per game.",
        comingSoon: true,
      },
      {
        code: "11",
        tag: "OVERLAY",
        title: "Dolphin HUD FPS Overlay",
        description:
          "Overlay FPS, frametime, dan telemetri GPU/CPU ringan native khusus untuk Dolphin Launcher.",
        comingSoon: true,
      },
    ],
  },
  games: {
    chapterCode: "01",
    chapterTitle: "SUPPORTED GAMES",
    chapterMeta: "10 JUDUL RESMI",
    title: "Empat dunia. Satu klik.",
    subtitle:
      "Pipeline CDN resmi siap pakai, prefix Proton terisolasi, dan konfigurasi kontroler bawaan untuk empat judul utama.",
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
    titleAccent: "diracik untuk Linux.",
    description:
      "Runner Proton native berbasis Rust tanpa steam-runtime, pressure-vessel, atau umu-launcher. Dikompilasi dengan Clang ThinLTO untuk x86-64-v3, memadukan Wine-CachyOS, DXVK, dan VKD3D-Proton dalam paket ringkas di bawah 70MB.",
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
    repoCta: "Periksa budicuy/dolphin-proton",
  },
  installFaq: {
    chapterCode: "05",
    chapterTitle: "INSTALASI",
    chapterMeta: "LINUX · GLIBC 2.35+",
    titleLead: "Satu baris.",
    titleAccent: "Semua distro.",
    subtitle:
      "Dipasang ke direktori pengguna tanpa akses root. Paket sistem Anda tetap utuh.",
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
          "Pilih salah satu dari empat judul, impor folder eksisting atau unduh dari CDN resmi, lalu tekan Main.",
      },
    ],
    uninstall: {
      label: "HAPUS INSTALASI BERSIH",
      title: "Hapus biner, simpan semua game Anda",
      description:
        "Menghapus instalasi hanya membuang biner launcher, entri desktop, dan ikon. Direktori game dan prefix Wine tetap aman di disk.",
      command: "dolphin-launcher --uninstall",
      copy: "SALIN",
      copied: "TERSALIN",
      note: "Menjaga ~/Games dan ~/.local/share/dolphin-launcher/prefixes secara bawaan.",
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
        a: "Tidak. Dolphin Launcher dibangun native menggunakan Rust dan GPUI, framework antarmuka berakselerasi GPU dari Zed. Aplikasinya terbuka sangat cepat, ringan di RAM, dan bebas dari beban engine browser.",
      },
      {
        q: "Apa bedanya kanal Beta dan Stable?",
        a: "Beta mengikuti rilis terbaru begitu fitur dan perbaikan masuk. Stable mengikuti rilis stabil bagi pengguna yang menginginkan pembaruan lebih jarang. Keduanya memverifikasi unduhan dengan SHA-256 sebelum menukar biner.",
      },
      {
        q: "Bisakah saya mengimpor game yang sudah ada atau menambah game lokal?",
        a: "Bisa. Anda dapat mengimpor folder game katalog yang sudah ada tanpa mengunduh ulang, atau memakai fitur Add Local Game di Library untuk menambahkan game Windows apa pun dari disk lengkap dengan pencarian artwork dari Steam Store dan SteamGridDB.",
      },
      {
        q: "Apakah menghapus Dolphin Launcher ikut menghapus game atau prefix saya?",
        a: "Tidak. Baik dolphin-launcher --uninstall maupun install.sh --uninstall hanya menghapus biner launcher dan entri desktop, sehingga direktori games/ dan prefixes/ tetap utuh.",
      },
      {
        q: "Apakah Dolphin Launcher mendukung kontroler dan Gamepad Mode?",
        a: "Ya. Anda bisa beralih ke Gamepad Mode layar penuh dan mengendalikan seluruh launcher memakai kontroler, mulai dari karosel game, detail game, Library Overlay, unduhan, notifikasi, hingga pengaturan, lengkap dengan panduan tombol di layar.",
      },
    ],
  },
  footer: {
    tagline:
      "Launcher game Rust GPUI native dan runtime Dolphin Proton kustom untuk Linux.",
    navTitle: "BAGIAN",
    reposTitle: "REPOSITORI",
    specsTitle: "SPESIFIKASI",
    launcherRepo: "budicuy/dolphin-launcher",
    protonRepo: "budicuy/dolphin-proton",
    releasesLink: "Rilis GitHub",
    specs: ["Rust + GPUI", "Dolphin Proton"],
    copyright: "© 2026 Kontributor Dolphin Launcher.",
    license: "Lisensi MIT",
  },
};
