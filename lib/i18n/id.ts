import type { SiteDictionary } from "./types";

export const id: SiteDictionary = {
  nav: {
    showcase: "Tampilan",
    features: "Fitur",
    games: "Game",
    install: "Pasang",
    github: "GitHub",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
  },
  hero: {
    eyebrow: "Rust GPUI Native · Tanpa Electron",
    titleLine1: "Action RPG Anime di Linux,",
    titleLine2: "Serasa Konsol Native.",
    subtitle:
      "Dolphin Launcher menghadirkan Genshin Impact, Honkai: Star Rail, Wuthering Waves, dan Zenless Zone Zero di distro Linux mana pun—lengkap dengan Dolphin Proton kustom, unduhan CDN multi-worker, dan Gamepad Mode 60fps.",
    primaryCta: "Jelajahi UI",
    secondaryCta: "Lihat di GitHub",
    switchGameHint: "Pratinjau panggung launcher:",
    activeGameLabel: "Pratinjau aktif",
  },
  installBar: {
    rollingLabel: "Rolling",
    stableLabel: "Stable",
    stableComingSoon: "Segera hadir — pakai Rolling",
    copy: "Salin",
    copied: "Tersalin!",
    rollingHint:
      "Build rolling terbaru dengan pembaruan otomatis lewat Dynamic Island & verifikasi SHA-256.",
    stableHint:
      "Rilis stabil bertag untuk instalasi tenang di berbagai distro Linux.",
    disabledHint:
      "Tag stabil v* pertama sedang disiapkan. Pilih Rolling untuk memasang sekarang.",
  },
  releaseBadges: {
    launcherLabel: "Dolphin Launcher",
    protonLabel: "Dolphin Proton",
    rollingTag: "Rolling",
    stableTag: "Stable",
    viewReleases: "Rilis",
  },
  tour: {
    eyebrow: "Tur UI Interaktif",
    title: "Setiap Piksel Dirancang Cepat & Jelas",
    subtitle:
      "Beralih antara mode Classic Desktop dan Gamepad Console layar penuh. Klik pin bernomor pada gambar untuk melihat fungsi tiap elemen UI.",
    classicMode: "Classic Desktop",
    gamepadMode: "Gamepad Console",
    zoomHint: "Perbesar 1600×900",
    closeLightbox: "Tutup pratinjau",
    prevSlide: "Layar sebelumnya",
    nextSlide: "Layar berikutnya",
    inspectorTitle: "Bedah Elemen UI",
    slides: {
      "classic-home": {
        tabLabel: "Layar Utama",
        title: "Artwork Penuh dengan Perpindahan Game Instan",
        description:
          "Panggung desktop bersih bertenaga GPUI akselerasi GPU. Pindah judul game lewat rail kiri 56px sementara key art, versi, dan ukuran disk langsung berganti tanpa jeda.",
        pins: [
          {
            title: "Rail Game Cepat 56px",
            description:
              "Pindah antara Genshin Impact, Wuthering Waves, Honkai: Star Rail, dan Zenless Zone Zero dalam satu klik tanpa reload jendela.",
          },
          {
            title: "Kapsul Dynamic Island",
            description:
              "Jam live, progres unduhan, notifikasi update, dan menu cepat tersusun rapi di bagian tengah atas.",
          },
          {
            title: "Bar Aksi Satu Klik",
            description:
              "Langsung main, cek patch CDN resmi, atau buka pengaturan kompatibilitas & shader khusus game tersebut.",
          },
        ],
      },
      "classic-island": {
        tabLabel: "Dynamic Island",
        title: "Pusat Kontrol Dynamic Island yang Mengembang",
        description:
          "Klik kapsul atas untuk membukanya secara mulus menjadi laci telemetri live—tanpa popup modal yang menutupi artwork game.",
        pins: [
          {
            title: "Tab Downloads & Settings",
            description:
              "Berpindah antara antrean unduhan live dan konfigurasi global launcher di dalam kapsul mengambang yang sama.",
          },
          {
            title: "Penghitung Antrean Real-Time",
            description:
              "Pantau status Active, Queued, Paused, dan Done sekilas dengan kontrol jeda/lanjut instan.",
          },
          {
            title: "Throughput Jaringan & Disk Live",
            description:
              "Lihat kecepatan unduh CDN dan kecepatan tulis SSD secara bersamaan agar langsung tahu jika ada bottleneck.",
          },
        ],
      },
      "classic-download": {
        tabLabel: "Wizard Unduh",
        title: "Installer Cerdas & Impor Folder Eksisting",
        description:
          "Unduh langsung dari CDN resmi game atau arahkan Dolphin Launcher ke folder yang sudah ada tanpa mengunduh ulang 100+ GB.",
        pins: [
          {
            title: "Impor Instalasi Eksisting",
            description:
              "Sudah punya file game di partisi lain atau prefix Wine lama? Aktifkan toggle ini untuk verifikasi dan daftarkan folder langsung.",
          },
          {
            title: "Pengikatan Path & Prefix Rapi",
            description:
              "Tentukan folder target game dan akses direktori prefix Wine/Proton dengan satu tombol Open Folder.",
          },
          {
            title: "Pilih Paket Suara Secara Selektif",
            description:
              "Unduh hanya bahasa audio yang kamu pakai (Inggris, Jepang, Korea, Mandarin) untuk menghemat puluhan gigabyte SSD.",
          },
        ],
      },
      "classic-settings": {
        tabLabel: "Pengaturan Global",
        title: "Manajer Dolphin Proton & Prefix Bawaan",
        description:
          "Kelola runner, prefix Wine terpisah atau bersama, serta pembaruan Proton satu klik tanpa alat eksternal.",
        pins: [
          {
            title: "Direktori Prefix Sesuai Standar XDG",
            description:
              "Menyimpan seluruh prefix Wine secara rapi di ~/.local/share/dolphin-launcher/prefixes atau lokasi drive pilihanmu.",
          },
          {
            title: "Runner Dolphin Proton Terkelola",
            description:
              "Menampilkan versi Proton aktif, mengecek rilis GitHub terbaru, serta memperbaiki file runner rusak dengan satu klik.",
          },
          {
            title: "Pembersihan Prefix Per-Game",
            description:
              "Lihat ukuran disk tiap prefix dan hapus data prefix game tertentu secara aman tanpa menyentuh file instalasi game.",
          },
        ],
      },
      "classic-game-settings": {
        tabLabel: "Pengaturan Game",
        title: "Kompatibilitas Per-Game & Batas Shader Cache",
        description:
          "Atur opsi peluncuran, override Proton, dan batas ukuran shader cache GPU secara independen untuk setiap game.",
        pins: [
          {
            title: "Konfigurasi Per-Game 5 Tab",
            description:
              "Tab Launch, Compatibility, Shader, Manage, dan Uninstall memisahkan pengaturan lanjutan agar tetap rapi dan aman diubah.",
          },
          {
            title: "Shader Cache Terisolasi",
            description:
              "Setiap game menyimpan shader terkompilasi di folder terpisah untuk GPU NVIDIA, AMD (Mesa), maupun Intel—bebas konflik antar game.",
          },
          {
            title: "Batas Ukuran & Hapus Instan",
            description:
              "Tetapkan batas shader cache (default 2 GB), pantau pemakaian saat ini, atau bersihkan cache lama setelah update driver.",
          },
        ],
      },
      "gamepad-home": {
        tabLabel: "Beranda Konsol",
        title: "Karusel Gamepad 60fps Siap Ruang Tamu",
        description:
          "Dirancang untuk SteamOS, Bazzite, HTPC ruang tamu, dan handheld. Jelajahi seluruh koleksi game dengan D-pad, analog, atau keyboard.",
        pins: [
          {
            title: "HUD Status Konsol Minimalis",
            description:
              "Indikator unduhan, notifikasi, dan jam di pojok kanan atas tetap bersih tanpa mengganggu artwork.",
          },
          {
            title: "Karusel Fokus Controller",
            description:
              "Perpindahan kartu horizontal yang halus dengan transisi key art instan tanpa perlu menyentuh mouse.",
          },
          {
            title: "Panduan Tombol Selalu Terlihat",
            description:
              "Petunjuk tombol di bar bawah untuk Settings, Browse, Open Game, Downloads, dan Notifications.",
          },
        ],
      },
      "gamepad-detail": {
        tabLabel: "Detail Game",
        title: "Hub Game Layar Penuh dengan Metadata Lengkap",
        description:
          "Semua info penting game—versi, ukuran instalasi, status siap main, dan paket suara—tertata jelas untuk layar besar.",
        pins: [
          {
            title: "Bar Play & Status Live",
            description:
              "Tombol Play besar yang mudah difokus, lengkap dengan Check Update, versi terpasang, ukuran disk, dan status Ready to Play.",
          },
          {
            title: "Tab Navigasi Controller",
            description:
              "Berpindah antar tab Overview, Launch, Compatibility, Shader, Manage, dan Uninstall cukup dengan tombol arah atau bumper.",
          },
          {
            title: "Daftar Bahasa & Paket Suara",
            description:
              "Cek dukungan bahasa antarmuka dan paket audio voice-over yang terpasang sebelum langsung masuk ke game.",
          },
        ],
      },
      "gamepad-settings": {
        tabLabel: "Setelan Konsol",
        title: "Mode System Tray 0 MiB VRAM & Tema",
        description:
          "Atur efek suara navigasi, palet warna aksen, dan perilaku setelah game berjalan demi FPS maksimal.",
        pins: [
          {
            title: "Sidebar Kategori Konsol",
            description:
              "Navigasi 5 kategori rapi: General & UI, Downloads, Paths & Storage, Proton, dan Prefix Management.",
          },
          {
            title: "Toggle Gamepad UI & Audio",
            description:
              "Aktifkan mode konsol, efek suara navigasi, animasi pembuka, dan pilih tema warna aksen favoritmu.",
          },
          {
            title: "Penghemat Resource Saat Bermain",
            description:
              "Sembunyikan Dolphin Launcher ke system tray saat game berjalan agar 100% VRAM dan CPU bebas, lalu muncul lagi saat keluar.",
          },
        ],
      },
    },
  },
  bento: {
    eyebrow: "Dirancang untuk Linux",
    title: "Semua yang Dibutuhkan, Nol Bloat",
    subtitle:
      "Dibangun dari nol dengan Rust + GPUI agar launcher tidak pernah mencuri FPS atau RAM dari game kamu.",
    cards: {
      proton: {
        badge: "Kompatibilitas",
        title: "Dolphin Proton Bawaan",
        description:
          "Hadir dengan runner Proton racikan khusus berisi DXVK 3.1.1 dan VKD3D-Proton 3.1—bisa diperbarui dan diperbaiki dalam satu klik.",
        highlights: ["DXVK 3.1.1", "VKD3D-Proton 3.1", "Repair 1 Klik"],
      },
      island: {
        badge: "Pembaruan",
        title: "Dynamic Island & Rolling Updates",
        description:
          "Pantau unduhan dan update launcher dari kapsul atas yang bisa mengembang, lengkap dengan verifikasi SHA-256 dan restart atomik.",
        highlights: [
          "Stable / Rolling",
          "Verifikasi SHA-256",
          "Restart Atomik",
        ],
      },
      downloads: {
        badge: "Pengunduh",
        title: "CDN Multi-Worker Berkecepatan Tinggi",
        description:
          "Mengunduh langsung dari CDN resmi game dengan worker paralel, antrean jeda/lanjut, pilih paket suara, dan pembatas bandwidth.",
        highlights: ["CDN Resmi Langsung", "Jeda & Lanjut", "Limit Bandwidth"],
      },
      prefix: {
        badge: "Performa",
        title: "Prefix Terisolasi & Shader Cache",
        description:
          "Batas shader cache per-game untuk GPU NVIDIA, AMD Mesa, dan Intel, plus integrasi bawaan MangoHud, GameMode, dan Gamescope.",
        highlights: ["MangoHud", "GameMode", "Gamescope"],
      },
      gamepad: {
        badge: "Mode Konsol",
        title: "Gamepad Mode 60fps & 0 MiB VRAM",
        description:
          "Navigasi penuh D-pad dan analog di atas GPUI native. Otomatis bersembunyi ke system tray saat main agar VRAM lega 100%.",
        highlights: [
          "GPUI Native 60fps",
          "Full Controller",
          "0 MiB VRAM di Tray",
        ],
      },
      distros: {
        badge: "Universal",
        title: "Jalan di Semua Distro Linux",
        description:
          "Binary ringkas tanpa ketergantungan Electron. Teruji mulus di kompositor Wayland maupun X11 langsung setelah dipasang.",
        highlights: [
          "Arch",
          "Ubuntu",
          "Fedora",
          "Debian",
          "SteamOS",
          "Bazzite",
          "GNOME",
          "KDE",
          "Hyprland",
          "Niri",
        ],
      },
    },
  },
  games: {
    eyebrow: "Koleksi Didukung",
    title: "Empat Judul Unggulan, Langsung Siap Main",
    subtitle:
      "Pipeline CDN resmi, profil Dolphin Proton yang sudah disetel, dan dukungan controller siap pakai.",
    badges: {
      cdn: "CDN Resmi Langsung",
      proton: "Dolphin Proton Otomatis",
      controller: "Siap Controller",
    },
    importCard: {
      badge: "Tanpa Unduh Ulang",
      title: "File Game Sudah Ada di Disk? Impor Instalasi Eksisting.",
      description:
        "Arahkan Download Wizard ke folder game dari Windows, Lutris, atau Heroic. Dolphin Launcher memverifikasi file dan menautkan prefix Proton bersih dalam hitungan detik.",
    },
    items: {
      genshin: {
        genre: "Action RPG Dunia Terbuka",
        description:
          "Jelajahi tujuh bangsa Teyvat dengan frame pacing DXVK yang halus, unduhan paket suara selektif, dan shader cache terisolasi.",
        tags: ["DXVK 3.1.1", "CDN Resmi", "Controller"],
      },
      hsr: {
        genre: "RPG Giliran Fantasi Luar Angkasa",
        description:
          "Naiki Astral Express dengan verifikasi patch otomatis, setelan Proton bebas stutter, dan dukungan penuh Wayland fullscreen.",
        tags: ["Dolphin Proton", "Paket Suara", "Wayland"],
      },
      wuwa: {
        genre: "Aksi Resonance Dunia Terbuka",
        description:
          "Nikmati pertarungan Resonance cepat di Solaris-3 dengan prioritas GameMode, telemetri MangoHud, dan kontrol batas shader.",
        tags: ["Shader Cache", "GameMode", "60fps+"],
      },
      zzz: {
        genre: "Aksi Skuad Fantasi Urban",
        description:
          "Masuki Hollow di New Eridu dengan rendering VKD3D-Proton tajam, Gamepad Mode serasa konsol, dan impor folder instan.",
        tags: ["VKD3D-Proton", "Impor Disk", "Gamepad UI"],
      },
    },
  },
  installFaq: {
    eyebrow: "Mulai Cepat & Kompatibilitas",
    title: "Siap Berjalan dalam 30 Detik",
    subtitle:
      "Satu skrip bersih memasang binary ke direktori user, mendaftarkan ikon aplikasi, dan tidak menyentuh paket sistem.",
    stepsTitle: "Pasang dalam 3 Langkah",
    steps: [
      {
        step: "01",
        title: "Jalankan Perintah 1 Baris",
        description:
          "Tempel perintah curl di atas ke terminal mana saja. Tidak butuh akses sudo untuk instalasi lokal user.",
      },
      {
        step: "02",
        title: "Buka dari Menu Aplikasi",
        description:
          "Jalankan Dolphin Launcher dari GNOME, KDE, Rofi, atau terminal—Dolphin Proton akan otomatis disiapkan.",
      },
      {
        step: "03",
        title: "Unduh atau Impor & Main",
        description:
          "Pilih game favoritmu, impor folder yang sudah ada atau unduh dari CDN resmi, lalu tekan Play.",
      },
    ],
    uninstall: {
      badge: "Transparan & Aman",
      title: "Hapus Kapan Saja Tanpa Drama",
      description:
        "Menghapus launcher hanya membuang binary aplikasi dan entri desktop—seluruh folder game dan prefix Wine kamu tetap aman di disk.",
      command:
        "curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh -s -- --uninstall",
      note: "Secara default mempertahankan ~/Games dan ~/.local/share/dolphin-launcher/prefixes.",
    },
    matrix: {
      title: "Matriks Distro & Kompositor",
      subtitle: "Teruji pada sesi Wayland maupun X11.",
      distrosLabel: "Distribusi",
      desktopsLabel: "Desktop & WM",
      distros: [
        "Arch Linux",
        "Ubuntu",
        "Fedora",
        "Debian",
        "SteamOS",
        "Bazzite",
      ],
      desktops: ["GNOME", "KDE Plasma", "Hyprland", "Niri", "Sway", "X11"],
    },
    faqTitle: "Pertanyaan yang Sering Diajukan",
    faqs: [
      {
        q: "Apakah Dolphin Launcher memakai Electron atau WebView?",
        a: "Tidak. Dolphin Launcher ditulis murni dengan Rust dan GPUI—framework UI akselerasi GPU yang sama dengan editor Zed. Waktu bukanya instan dan pemakaian RAM sangat minim.",
      },
      {
        q: "Apa bedanya channel Rolling dan Stable?",
        a: "Rolling menghadirkan fitur terbaru, penyempurnaan Proton, dan pembaruan UI lebih cepat. Stable mengikuti rilis bertag v* bagi yang ingin stabilitas jangka panjang. Keduanya memakai verifikasi SHA-256.",
      },
      {
        q: "Bisakah mengimpor game yang sudah diunduh di Windows atau launcher lain?",
        a: "Bisa. Aktifkan 'Import Existing Installation' di Download Wizard lalu pilih folder game kamu. Dolphin Launcher langsung melewati unduhan arsip dan menyiapkan prefix bersih.",
      },
      {
        q: "Apakah uninstall Dolphin Launcher akan menghapus file game saya?",
        a: "Tidak akan. Menjalankan installer dengan flag --uninstall hanya menghapus binary launcher dan shortcut desktop. Folder game serta prefix Wine/Proton tetap utuh.",
      },
      {
        q: "Apakah lancar di Steam Deck (SteamOS) dan Wayland tiling WM seperti Hyprland atau Niri?",
        a: "Ya. Gunakan Gamepad Console mode untuk navigasi D-pad/analog penuh di SteamOS atau Bazzite, dan Classic Desktop mode tampil tajam di Hyprland, Niri, KDE Plasma, maupun GNOME.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Siap Meluncur",
    title: "Tinggalkan Wrapper Berat. Main Native.",
    subtitle:
      "Pasang Dolphin Launcher dalam hitungan detik dan nikmati keempat judul unggulan tanpa beban Electron.",
    githubButton: "Beri Bintang di GitHub",
    releasesButton: "Lihat Semua Rilis",
  },
  footer: {
    tagline:
      "Launcher Rust GPUI native & ekosistem Dolphin Proton kustom untuk action RPG anime di Linux.",
    linksTitle: "Repositori",
    projectTitle: "Rilis & Informasi",
    launcherRepo: "budicuy/dolphin-launcher",
    protonRepo: "budicuy/dolphin-proton",
    releasesLink: "GitHub Releases",
    license: "Open Source · Lisensi MIT",
    copyright:
      "© 2026 Kontributor Dolphin Launcher. Tidak berafiliasi dengan HoYoverse maupun Kuro Games.",
  },
};
