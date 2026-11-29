import type { SiteDictionary } from "./types";

export const id: SiteDictionary = {
  nav: {
    overview: "Ringkasan",
    interface: "Antarmuka",
    engine: "Mesin",
    games: "Game",
    proton: "Proton",
    install: "Pasang",
    github: "GitHub",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
  },
  ruler: {
    chapters: [
      { id: "hero", code: "00", label: "Ringkasan" },
      { id: "interface", code: "01", label: "Antarmuka" },
      { id: "engine", code: "02", label: "Mesin" },
      { id: "games", code: "03", label: "Game" },
      { id: "proton", code: "04", label: "Proton" },
      { id: "install", code: "05", label: "Pasang" },
    ],
  },
  hero: {
    statusRolling: "KANAL ROLLING AKTIF",
    statusStable: "RILIS STABLE AKTIF",
    statusProtonPrefix: "PROTON",
    statusRuntime: "RUST + GPUI · 0 MIB VRAM SAAT IDLE",
    title: "Launcher game native Linux.",
    subtitle:
      "Dibangun dengan Rust di atas 31 crate GPUI untuk Genshin Impact, Honkai: Star Rail, Wuthering Waves, dan Zenless Zone Zero. Dipasang ke ruang pengguna XDG tanpa sudo dan mengelola Dolphin Proton secara otomatis.",
    primaryCta: "Salin Perintah Pasang",
    primaryCtaCopied: "Perintah Tersalin",
    secondaryCta: "Jelajahi Antarmuka",
    allInstallOptions: "Semua opsi pemasangan",
    frameTechBar: "GPUI 1600×900 · DLVID001 · WAYLAND & X11",
  },
  installBar: {
    rollingLabel: "ROLLING",
    stableLabel: "STABLE",
    stableComingSoon: "SEGERA HADIR",
    copy: "SALIN",
    copied: "TERSALIN",
    rollingHint:
      "Mengikuti build rolling terbaru dengan pembaruan lewat Dynamic Island dan pertukaran biner atomik SHA-256.",
    stableHint:
      "Mengikuti rilis bertag v* untuk pemasangan tetap di berbagai distro Linux.",
    disabledHint:
      "Tag stabil v* pertama masih disiapkan. Pilih Rolling untuk memasang sekarang.",
  },
  tour: {
    chapterCode: "01",
    chapterTitle: "ANTARMUKA",
    chapterMeta: "CLASSIC DESKTOP + GAMEPAD 60FPS",
    titleLead: "Dua mode.",
    titleAccent: "Satu mesin.",
    subtitle:
      "Periksa delapan layar di mode Classic Desktop dan Gamepad Console 60fps. Klik pin bernomor untuk membaca fungsi tiap kontrol.",
    classicMode: "Classic Desktop",
    gamepadMode: "Gamepad Console",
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
          "GPUI merender game aktif dalam skala penuh. Klik ikon di rail kiri 56px untuk mengganti artwork, status versi, dan pemakaian disk tanpa memuat ulang jendela.",
        pins: [
          {
            title: "Rail Game Kiri 56px",
            description:
              "Berpindah antara Genshin Impact, Honkai: Star Rail, Wuthering Waves, dan Zenless Zone Zero dalam satu klik.",
          },
          {
            title: "Kapsul Dynamic Island",
            description:
              "Menampilkan jam, progres unduhan aktif, dan status pembaruan launcher di bagian tengah atas.",
          },
          {
            title: "Bar Luncur dan Patch",
            description:
              "Jalankan game, periksa patch CDN resmi, atau buka pengaturan prefix Wine dan shader tiap game.",
          },
        ],
      },
      "classic-island": {
        tabLabel: "Dynamic Island",
        title: "Laci telemetri dan pembaruan yang mengembang",
        description:
          "Klik kapsul atas untuk membuka panel kontrol antrean unduhan, verifikasi pembaruan, dan pengaturan global.",
        pins: [
          {
            title: "Tab Antrean dan Pengaturan",
            description:
              "Berpindah antara daftar unduhan CDN aktif dan konfigurasi global di dalam kapsul yang sama.",
          },
          {
            title: "Penghitung Status Antrean",
            description:
              "Menampilkan jumlah tugas Active, Queued, Paused, dan Done beserta tombol jeda dan lanjut.",
          },
          {
            title: "Kecepatan Jaringan dan Disk",
            description:
              "Melaporkan kecepatan unduh CDN bersama kecepatan tulis SSD agar hambatan penyimpanan langsung terlihat.",
          },
        ],
      },
      "classic-download": {
        tabLabel: "Wizard Unduh",
        title: "Unduh CDN baru atau impor folder yang sudah ada",
        description:
          "Unduh langsung dari CDN resmi game atau daftarkan folder yang sudah ada di disk tanpa mengunduh ulang lebih dari 100 GB.",
        pins: [
          {
            title: "Impor Instalasi Eksisting",
            description:
              "Arahkan wizard ke folder Windows, Lutris, atau Heroic yang sudah ada untuk memverifikasi file dan mengikat prefix.",
          },
          {
            title: "Path Target dan Pengikatan Prefix",
            description:
              "Pilih direktori instalasi dan buka folder prefix Dolphin Proton terkelola secara langsung.",
          },
          {
            title: "Paket Suara Selektif",
            description:
              "Pilih hanya bahasa audio yang dipakai agar paket suara lain tidak memenuhi SSD.",
          },
        ],
      },
      "classic-settings": {
        tabLabel: "Pengaturan Global",
        title: "Direktori prefix, runner Proton, dan manajemen prefix",
        description:
          "Atur direktori prefix Wine bawaan, kelola runner Dolphin Proton, dan reset atau buka folder prefix terkelola dari satu layar.",
        pins: [
          {
            title: "Path Direktori Prefix",
            description:
              "Tentukan direktori dasar di bawah ~/.local/share/dolphin-launcher/prefixes tempat prefix terkelola disimpan.",
          },
          {
            title: "Runner Dolphin Proton",
            description:
              "Pilih build Dolphin Proton yang aktif, periksa pembaruan runtime, atau jalankan perbaikan otomatis.",
          },
          {
            title: "Manajemen Prefix Wine",
            description:
              "Periksa status prefix, buka folder prefix di file manager, atau reset prefix secara bersih.",
          },
        ],
      },
      "classic-game-settings": {
        tabLabel: "Konfigurasi Game",
        title: "Tab kategori, isolasi shader, dan batas cache",
        description:
          "Berpindah antar tab konfigurasi tiap game untuk mengisolasi cache shader dan membatasi penyimpanan shader GPU secara terpisah.",
        pins: [
          {
            title: "Tab Kategori per Game",
            description:
              "Berpindah antara tab Compatibility, Shaders, Wrappers, dan Environment untuk game yang dipilih.",
          },
          {
            title: "Isolasi Shader per Game",
            description:
              "Pisahkan shader terkompilasi per game agar pembaruan atau ganti driver di satu game tidak menghapus cache game lain.",
          },
          {
            title: "Batas Ukuran Cache Shader",
            description:
              "Tetapkan batas ruang disk maksimum untuk cache shader NVIDIA, AMD Mesa, dan Intel lewat slider batas.",
          },
        ],
      },
      "gamepad-home": {
        tabLabel: "Beranda Konsol",
        title: "Karosel D-pad 60fps dan HUD kontroler",
        description:
          "Beralih ke mode Gamepad layar penuh untuk SteamOS, Bazzite, atau TV ruang keluarga dengan navigasi kontroler penuh.",
        pins: [
          {
            title: "HUD Status Kanan Atas",
            description:
              "Menampilkan status kontroler terhubung, indikator sistem, dan jam langsung di pojok kanan atas.",
          },
          {
            title: "Karosel Game Horizontal",
            description:
              "Geser daftar game di baris kartu bawah memakai D-pad atau stik analog kiri.",
          },
          {
            title: "Legenda Tombol Bawah",
            description:
              "Menampilkan ikon tombol kontroler kontekstual untuk aksi main, detail, dan pengaturan.",
          },
        ],
      },
      "gamepad-detail": {
        tabLabel: "Detail Konsol",
        title: "Tampilan luncur dan metadata ramah kontroler",
        description:
          "Periksa status versi, ganti tab detail, dan lihat daftar bahasa yang didukung tanpa menyentuh mouse atau keyboard.",
        pins: [
          {
            title: "Luncur Satu Tombol",
            description:
              "Jalankan game terpilih atau periksa patch CDN resmi dengan satu tekanan tombol.",
          },
          {
            title: "Tab Detail Kontroler",
            description:
              "Berpindah antara tab Overview, Settings, dan Media memakai tombol bahu atau D-pad.",
          },
          {
            title: "Metadata dan Bahasa",
            description:
              "Menampilkan metadata penerbit, ukuran penyimpanan, serta bahasa teks dan suara yang didukung.",
          },
        ],
      },
      "gamepad-settings": {
        tabLabel: "Pengaturan Konsol",
        title: "Seluruh pengaturan tersedia lewat kontroler",
        description:
          "Semua opsi global, sakelar kontroler, dan perilaku tray setelah main dapat diakses dari gamepad.",
        pins: [
          {
            title: "Rail Kategori Pengaturan Kiri",
            description:
              "Berpindah antar kategori Global, Proton, Input, dan Update lewat rail navigasi di sisi kiri.",
          },
          {
            title: "Sakelar Opsi Kontroler",
            description:
              "Aktifkan atau nonaktifkan navigasi gamepad, getaran, dan pemetaan input langsung dengan tombol A.",
          },
          {
            title: "Perilaku Tray Setelah Main",
            description:
              "Pilih apakah launcher tetap terbuka, diminimalkan, atau bersembunyi ke system tray agar VRAM bebas saat game berjalan.",
          },
        ],
      },
    },
  },
  bento: {
    chapterCode: "02",
    chapterTitle: "MESIN",
    chapterMeta: "31 CRATE RUST · TANPA ELECTRON",
    titleLead: "Dibangun secara ",
    titleAccent: "native",
    titleTail: ".",
    subtitle:
      "Setiap subsistem berjalan dalam Rust terkompilasi di atas GPUI. Tanpa proses Chromium, tanpa runtime Node, dan tanpa hak akses root.",
    cards: {
      proton: {
        code: "01",
        badge: "KOMPATIBILITAS",
        title: "Dolphin Proton Bawaan",
        description:
          "Hadir dengan Wine 11.0-3, DXVK 3.1.1, dan VKD3D-Proton 3.1. Mengunduh, memverifikasi, dan memperbaiki dirinya dari dalam launcher.",
        highlights: ["DXVK 3.1.1", "VKD3D-Proton 3.1", "Perbaikan 1 Klik"],
      },
      island: {
        code: "02",
        badge: "PEMBARUAN MANDIRI",
        title: "Dynamic Island & Swap Atomik",
        description:
          "Mengunduh pembaruan di latar belakang, memverifikasi hash SHA-256, dan menukar biner secara atomik lewat EXIT_RESTART_FOR_UPDATE = 43.",
        highlights: [
          "Verifikasi SHA-256",
          "Tukar Biner Atomik",
          "Kode Keluar 43",
        ],
      },
      downloads: {
        code: "03",
        badge: "PIPELINE CDN",
        title: "CDN Resmi Multi-Worker",
        description:
          "Mengambil arsip game langsung dari CDN penerbit resmi dengan worker paralel, antrean jeda dan lanjut, serta batas bandwidth.",
        highlights: ["CDN Resmi", "Jeda & Lanjut", "Batas MB/s"],
      },
      prefix: {
        code: "04",
        badge: "ISOLASI",
        title: "Prefix & Shader per Game",
        description:
          "Menempatkan tiap game di prefix Wine terpisah dengan batas cache shader per vendor serta sakelar MangoHud, GameMode, dan Gamescope.",
        highlights: ["Prefix Terisolasi", "MangoHud & GameMode", "Gamescope"],
      },
      gamepad: {
        code: "05",
        badge: "UI KONSOL",
        title: "Gamepad 60fps & 0 MiB VRAM",
        description:
          "Merender antarmuka kontroler 60fps dengan latar video DLVID001, lalu bersembunyi ke system tray saat game berjalan agar VRAM bebas total.",
        highlights: ["Video DLVID001", "Kontroler Penuh", "Tray 0 MiB VRAM"],
      },
      distros: {
        code: "06",
        badge: "RUANG PENGGUNA",
        title: "Pasang XDG Tanpa Sudo",
        description:
          "Dipasang ke ~/.local/bin dan ~/.local/share di Wayland maupun X11 tanpa menyentuh paket sistem atau meminta akses root.",
        highlights: ["Tanpa Sudo", "Wayland & X11", "glibc 2.35+"],
      },
    },
  },
  games: {
    chapterCode: "03",
    chapterTitle: "GAME",
    chapterMeta: "4 JUDUL + IMPOR DISK",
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
        tags: ["Cache Shader", "GameMode", "60fps+"],
      },
      zzz: {
        genre: "Action RPG Urban",
        description:
          "Menjalankan pertarungan New Eridu di atas VKD3D-Proton 3.1, mode Gamepad 60fps, dan impor folder disk yang sudah ada.",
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
      "Dolphin Proton memadukan Wine 11.0-3 dengan DXVK 3.1.1, VKD3D-Proton 3.1, dan sinkronisasi kernel NTSYNC/FSYNC. Launcher mengunduh, memverifikasi, dan memperbaiki runtime secara otomatis.",
    metrics: [
      {
        label: "DXVK",
        value: "3.1.1",
        detail: "Direct3D 9/10/11 di atas Vulkan",
      },
      {
        label: "VKD3D-PROTON",
        value: "3.1",
        detail: "Direct3D 12 di atas Vulkan",
      },
      {
        label: "SINKRONISASI KERNEL",
        value: "NTSYNC / FSYNC",
        detail: "Sinkronisasi thread berlatensi rendah",
      },
      {
        label: "BASIS RUNTIME",
        value: "Wine 11.0-3 · glibc 2.38+",
        detail: "Dikelola otomatis di ruang pengguna",
      },
    ],
    repoCta: "Periksa budicuy/dolphin-proton",
  },
  installFaq: {
    chapterCode: "05",
    chapterTitle: "INSTALASI",
    chapterMeta: "RUANG PENGGUNA XDG · GLIBC 2.35+",
    titleLead: "Satu baris.",
    titleAccent: "Semua distro.",
    subtitle:
      "Dipasang ke direktori pengguna tanpa akses root. Paket sistem Anda tetap utuh.",
    steps: [
      {
        step: "01",
        title: "Jalankan skrip pemasangan",
        description:
          "Tempel perintah curl di atas ke terminal. Skrip menaruh biner dan entri desktop ke ruang pengguna XDG tanpa sudo.",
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
        "Launcher: glibc 2.35+ · Dolphin Proton: glibc 2.38+ · Wayland & X11",
      distrosLabel: "DISTRIBUSI",
      desktopsLabel: "DESKTOP & WM",
      distros: [
        "Arch Linux",
        "Ubuntu 24.04+",
        "Fedora",
        "Debian Testing/13",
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
        a: "Tidak. Launcher ini dikompilasi dari Rust di atas 31 crate memakai GPUI, toolkit UI akselerasi GPU yang dipakai Zed. Waktu buka hanya hitungan milidetik dan pemakaian VRAM saat idle di tray turun ke 0 MiB.",
      },
      {
        q: "Apa bedanya kanal Rolling dan Stable?",
        a: "Rolling mengikuti build terbaru begitu perbaikan masuk. Stable mengikuti rilis bertag v* bagi pengguna yang menginginkan pembaruan lebih jarang. Keduanya memverifikasi unduhan dengan SHA-256 sebelum menukar biner.",
      },
      {
        q: "Bisakah saya mengimpor game yang sudah diunduh di Windows atau Lutris?",
        a: "Bisa. Aktifkan Impor Instalasi Eksisting di Wizard Unduh lalu pilih folder game yang ada. Dolphin Launcher melewati unduhan arsip dan langsung mengikat prefix Proton yang bersih.",
      },
      {
        q: "Apakah menghapus Dolphin Launcher ikut menghapus game atau prefix saya?",
        a: "Tidak. Baik dolphin-launcher --uninstall maupun install.sh --uninstall hanya menghapus biner launcher dan entri desktop, sehingga direktori games/ dan prefixes/ tetap utuh.",
      },
      {
        q: "Apakah berjalan di SteamOS, Bazzite, dan tiling WM seperti Hyprland atau Niri?",
        a: "Ya. Mode Gamepad menyediakan navigasi D-pad dan stik analog 60fps untuk SteamOS dan Bazzite, sedangkan Classic Desktop berjalan native di Hyprland, Niri, Sway, KDE Plasma, GNOME, dan XFCE.",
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
    specs: [
      "Rust + GPUI (31 crate)",
      "Dolphin Proton (Wine 11.0-3)",
      "Pembaruan Atomik SHA-256",
      "Ruang Pengguna XDG (Tanpa Sudo)",
    ],
    copyright:
      "© 2026 Kontributor Dolphin Launcher. Tidak berafiliasi dengan HoYoverse atau Kuro Games.",
    license: "Lisensi MIT",
  },
};
