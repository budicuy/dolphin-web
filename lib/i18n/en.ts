import type { SiteDictionary } from "./types";

export const en: SiteDictionary = {
  nav: {
    overview: "Overview",
    interface: "Interface",
    engine: "Features",
    games: "Supported Games",
    proton: "Proton",
    install: "Install",
    github: "GitHub",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  ruler: {
    chapters: [
      { id: "hero", code: "00", label: "Overview" },
      { id: "games", code: "01", label: "Supported Games" },
      { id: "interface", code: "02", label: "Interface" },
      { id: "engine", code: "03", label: "Features" },
      { id: "proton", code: "04", label: "Proton" },
      { id: "install", code: "05", label: "Install" },
    ],
  },
  hero: {
    statusRolling: "Dolphin Launcher",
    statusStable: "Dolphin Launcher",
    statusProtonPrefix: "Dolphin Proton",
    statusRuntime: "Rust + GPUI",
    title: "Linux Anime Game Launcher.",
    subtitle:
      "Play Genshin Impact, Honkai: Star Rail, Wuthering Waves, Zenless Zone Zero, and more on Linux. Built natively in Rust + GPUI with Dolphin Proton—zero Electron overhead.",
    primaryCta: "Copy Install Command",
    primaryCtaCopied: "Command Copied",
    secondaryCta: "GitHub Repository",
    allInstallOptions: "All install options",
    frameTechBar: "GPUI 1600×900 · DLVID001 · WAYLAND & X11",
  },
  installBar: {
    rollingLabel: "BETA",
    stableLabel: "STABLE",
    stableComingSoon: "COMING SOON",
    copy: "COPY",
    copied: "COPIED",
    rollingHint:
      "Tracks the latest beta release with in-app updates and SHA-256 atomic binary swaps.",
    stableHint:
      "Tracks tagged stable releases for fixed setups across supported Linux distributions.",
    disabledHint:
      "The first stable release is still being prepared. Switch to Beta to install today.",
  },
  tour: {
    chapterCode: "02",
    chapterTitle: "INTERFACE",
    chapterMeta: "CLASSIC MODE + GAMEPAD MODE",
    titleLead: "Two modes.",
    titleAccent: "One launcher.",
    subtitle:
      "Switch freely between a desktop interface for mouse and keyboard, or a full-screen layout built for controllers.",
    classicMode: "Classic Mode",
    gamepadMode: "Gamepad / Controller Mode",
    zoomButton: "Expand 1600×900",
    closeLightbox: "Close preview",
    prevSlide: "Previous screen",
    nextSlide: "Next screen",
    slideLabel: "Screen",
    slides: {
      "classic-home": {
        tabLabel: "Home Stage",
        title: "Full-bleed key art and instant game switching",
        description:
          "GPUI renders the active title at full window scale. Switch installed or catalog titles from the left rail, open the full Library, or manage downloads and settings from the top-right HUD.",
        pins: [
          {
            title: "Left Game & Library Rail",
            description:
              "Open the full Library grid or switch between installed catalog titles, local PC games, and uninstalled catalog entries in one click.",
          },
          {
            title: "Shared Global HUD",
            description:
              "Access Downloads, Global Settings, Notifications, GitHub, and the live clock from one consistent top-right overlay bar.",
          },
          {
            title: "Launch & Per-Game Controls",
            description:
              "Launch the game, check official CDN updates, or open per-game Proton, shader, and appearance settings.",
          },
        ],
      },
      "gamepad-home": {
        tabLabel: "Console Home",
        title: "Wide-card carousel and full controller HUD",
        description:
          "Switch to full-screen Gamepad Mode for SteamOS, Bazzite, or living-room TVs with 2D controller navigation, Neon Dolphin focus rings, and instant Library Overlay access.",
        pins: [
          {
            title: "Top-Right Shared Global HUD",
            description:
              "Shows download progress, settings update badges, notifications, GitHub link, and the live clock across both modes.",
          },
          {
            title: "Wide-Card Game Carousel",
            description:
              "Browse installed and catalog titles along the bottom wide-card strip with D-pad, analog stick, or arrow keys.",
          },
          {
            title: "Contextual Guide Bar & Library",
            description:
              "Displays live gamepad or keyboard prompts including instant Library Overlay access via Select/Back or L.",
          },
        ],
      },
    },
  },
  bento: {
    chapterCode: "03",
    chapterTitle: "FEATURES",
    chapterMeta: "NATIVE RUST · GPUI · DOLPHIN PROTON",
    titleLead: "Everything built ",
    titleAccent: "native",
    titleTail: ".",
    subtitle:
      "Fast, lightweight, and engineered specifically for Linux gaming without browser bloat.",
    comingSoonBadge: "COMING SOON",
    roadmapLabel: "UPCOMING MODULES",
    items: [
      {
        code: "01",
        tag: "UI",
        title: "Dual Mode",
        description: "Classic Desktop and full-screen Gamepad Mode.",
      },
      {
        code: "02",
        tag: "INPUT",
        title: "Support Controller",
        description: "Full 2D D-pad, stick navigation, and button guide bar.",
      },
      {
        code: "03",
        tag: "LIBRARY",
        title: "Add Local Game",
        description: "Import any local Windows game with HD artwork search.",
      },
      {
        code: "04",
        tag: "< 70MB",
        title: "Dolphin Proton",
        description: "Custom Proton optimized for Dolphin Launcher under 70MB.",
      },
      {
        code: "05",
        tag: "NATIVE",
        title: "No WebView",
        description: "Zero Electron, zero Chromium, zero browser engine.",
      },
      {
        code: "06",
        tag: "ZED GPUI",
        title: "GPU Accelerated",
        description: "Native GPU interface powered by GPUI from Zed.",
      },
      {
        code: "07",
        tag: "30MB+",
        title: "Native Rust",
        description: "Lean compiled Rust binary at 30MB+ with low RAM.",
      },
      {
        code: "08",
        tag: "STORAGE",
        title: "Shared Prefix",
        description: "Shared Wine prefix overlays to save SSD space.",
      },
      {
        code: "09",
        tag: "SMOOTH",
        title: "Smooth UI",
        description: "Fluid animations and crisp focus across every screen.",
      },
      {
        code: "10",
        tag: "SPEED",
        title: "Instant Startup",
        description: "Opens in milliseconds with zero browser cold boot.",
      },
      {
        code: "11",
        tag: "LINUX",
        title: "Support All Distro",
        description: "Runs natively across major Linux distributions.",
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
          "Integrated micro-compositor pipeline for clean scaling, HDR, and frame-pacing control per game.",
        comingSoon: true,
      },
      {
        code: "11",
        tag: "TELEMETRY",
        title: "Dolphin HUD FPS Overlay",
        description:
          "Native lightweight in-game FPS, frametime, and GPU/CPU telemetry overlay built for Dolphin Launcher.",
        comingSoon: true,
      },
    ],
  },
  games: {
    chapterCode: "01",
    chapterTitle: "SUPPORTED GAMES",
    chapterMeta: "10 OFFICIAL TITLES",
    title: "Four worlds. One click.",
    subtitle:
      "Pre-configured official CDN pipelines, isolated Proton prefixes, and controller defaults for four flagship titles.",
    importCard: {
      code: "IMPORT",
      title: "Already have game files on disk?",
      description:
        "Point the Download Wizard to an existing Windows, Lutris, or Heroic game directory. Dolphin Launcher verifies your files and links a clean Proton prefix without re-downloading.",
    },
    items: {
      genshin: {
        genre: "Open-World Action RPG",
        description:
          "Runs Teyvat with DXVK 3.1.1 frame pacing, selective voice-over downloads, and an isolated per-game shader cache.",
        tags: ["DXVK 3.1.1", "Direct CDN", "Controller"],
      },
      hsr: {
        genre: "Space Fantasy Turn-Based RPG",
        description:
          "Handles Astral Express patch checks from official CDNs, isolated Proton prefixes, and clean Wayland fullscreen.",
        tags: ["Dolphin Proton", "Voice Packs", "Wayland"],
      },
      wuwa: {
        genre: "Open-World Action RPG",
        description:
          "Pairs Solaris-3 combat with GameMode CPU priority, MangoHud telemetry, and vendor shader cache limits.",
        tags: ["Shader Cache", "GameMode", "MangoHud"],
      },
      zzz: {
        genre: "Urban Action RPG",
        description:
          "Runs New Eridu combat on VKD3D-Proton 3.2, Gamepad Mode, and existing disk folder import.",
        tags: ["VKD3D-Proton 3.1", "Disk Import", "Gamepad UI"],
      },
    },
  },
  protonSpotlight: {
    chapterCode: "04",
    chapterTitle: "DOLPHIN PROTON",
    chapterMeta: "DOLPHIN PROTON RUNTIME",
    eyebrowPrefix: "CUSTOM RUNTIME",
    titleLead: "Compatibility layer,",
    titleAccent: "tuned for Linux.",
    description:
      "A pure native Rust Proton runner built without steam-runtime, pressure-vessel, or umu-launcher. Compiled with Clang ThinLTO for x86-64-v3, bundling Wine-CachyOS, DXVK, and VKD3D-Proton in a compact sub-70MB package.",
    metrics: [
      {
        label: "GRAPHICS STACK",
        value: "DXVK + VKD3D",
        detail: "DirectX 9/10/11/12 over Vulkan",
      },
      {
        label: "OPTIMIZATION",
        value: "Clang ThinLTO",
        detail: "64-bit x86-64-v3 · Under 70MB package",
      },
      {
        label: "KERNEL SYNC",
        value: "NTSYNC / FSYNC",
        detail: "Auto 3-tier sync (NTSYNC, FSYNC, ESYNC)",
      },
      {
        label: "RUNNER WRAPPER",
        value: "Rust Runner",
        detail: "Zero Python & steam-runtime · Wine-CachyOS · glibc 2.35+",
      },
    ],
    repoCta: "Inspect budicuy/dolphin-proton",
  },
  installFaq: {
    chapterCode: "05",
    chapterTitle: "INSTALL",
    chapterMeta: "LINUX · GLIBC 2.35+",
    titleLead: "One line.",
    titleAccent: "Every distro.",
    subtitle:
      "Install into your user directory without root access. Your system packages stay untouched.",
    requirements: {
      title: "System & Dolphin Proton Requirements",
      recommendedLabel: "RECOMMENDED SYSTEM",
      recommendedValue: "Arch Linux + KDE Plasma",
      recommendedDetail:
        "Wayland session with Linux 6.14+ (NTSYNC) and up-to-date Vulkan drivers.",
      specs: [
        {
          label: "CPU",
          value: "64-bit x86-64-v3",
          detail: "AVX2 / FMA / BMI2 (Intel Haswell+ or AMD Ryzen+)",
        },
        {
          label: "OS & GLIBC",
          value: "Linux glibc 2.35+",
          detail: "Arch, Ubuntu 22.04+, Fedora, Debian 12+, SteamOS, Bazzite",
        },
        {
          label: "GPU & VULKAN",
          value: "Vulkan 1.3+",
          detail: "NVIDIA 550+, AMD Mesa RADV, or Intel ANV",
        },
        {
          label: "RAM & KERNEL",
          value: "8 GB+ · NTSYNC / FSYNC",
          detail: "16 GB+ recommended · SSD / NVMe storage",
        },
      ],
      depsTitle: "Host Packages Required for Dolphin Proton",
      depsNote:
        "No steam-runtime or umu-launcher required. Install Vulkan, GStreamer (media playback), GnuTLS, Fontconfig, and FreeType on your host:",
      distros: [
        {
          id: "arch",
          label: "Arch / CachyOS",
          command:
            "sudo pacman -S --needed vulkan-icd-loader gnutls gstreamer gst-plugins-base gst-plugins-good gst-libav fontconfig freetype2",
          gpuNote:
            "Plus GPU Vulkan ICD: vulkan-radeon (AMD), vulkan-intel (Intel), or nvidia-utils (NVIDIA).",
        },
        {
          id: "fedora",
          label: "Fedora / Bazzite",
          command:
            "sudo dnf install vulkan-loader gnutls gstreamer1 gstreamer1-plugins-base gstreamer1-plugins-good gstreamer1-plugin-libav fontconfig freetype",
          gpuNote:
            "Plus GPU driver: mesa-vulkan-drivers (AMD/Intel) or NVIDIA driver.",
        },
        {
          id: "ubuntu",
          label: "Ubuntu / Debian",
          command:
            "sudo apt install libvulkan1 libgnutls30 libgstreamer1.0-0 gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-libav libfontconfig1 libfreetype6",
          gpuNote:
            "Plus GPU driver: mesa-vulkan-drivers (AMD/Intel) or NVIDIA driver.",
        },
        {
          id: "opensuse",
          label: "openSUSE",
          command:
            "sudo zypper install libvulkan1 libgnutls30 gstreamer gstreamer-plugins-base gstreamer-plugins-good gstreamer-plugins-libav fontconfig libfreetype6",
          gpuNote:
            "Plus GPU driver: Mesa-vulkan-drivers (AMD/Intel) or NVIDIA driver.",
        },
      ],
    },
    steps: [
      {
        step: "01",
        title: "Run the install script",
        description:
          "Paste the curl command above into your terminal to install the binary and desktop entry.",
      },
      {
        step: "02",
        title: "Launch from your app menu",
        description:
          "Open Dolphin Launcher from GNOME, KDE, Rofi, or your terminal. Dolphin Proton downloads and sets up automatically.",
      },
      {
        step: "03",
        title: "Import or download and play",
        description:
          "Select one of the four titles, import an existing folder or pull from official CDNs, and press Play.",
      },
    ],
    uninstall: {
      label: "REVERSIBLE UNINSTALL",
      title: "Remove the binary, keep your games",
      description:
        "Uninstalling removes only the launcher binary, desktop entry, and icons. Your game directories and Wine prefixes stay on disk.",
      command: "dolphin-launcher --uninstall",
      copy: "COPY",
      copied: "COPIED",
      note: "Preserves ~/Games and ~/.local/share/dolphin-launcher/prefixes by default.",
    },
    matrix: {
      title: "Distribution & Compositor Matrix",
      subtitle:
        "Launcher: glibc 2.35+ · Dolphin Proton: glibc 2.35+ · Wayland & X11",
      distrosLabel: "DISTRIBUTIONS",
      desktopsLabel: "DESKTOPS & WMS",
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
    faqTitle: "Technical FAQ",
    faqs: [
      {
        q: "Does Dolphin Launcher use Electron or WebView?",
        a: "No. Dolphin Launcher is built natively in Rust using GPUI, the GPU-accelerated UI framework from Zed. It starts almost instantly, stays lightweight in RAM, and avoids browser engine overhead.",
      },
      {
        q: "What is the difference between Beta and Stable channels?",
        a: "Beta tracks the latest releases as new features and fixes land. Stable tracks locked releases for users who prefer fewer updates. Both channels verify downloads with SHA-256 before swapping the binary.",
      },
      {
        q: "Can I import existing games or add local Windows games?",
        a: "Yes. You can import an existing catalog game folder without re-downloading, or use Add Local Game in Library to register any Windows executable on disk with artwork search from Steam Store and SteamGridDB.",
      },
      {
        q: "Will uninstalling Dolphin Launcher delete my games or prefixes?",
        a: "No. Both dolphin-launcher --uninstall and install.sh --uninstall only remove the launcher binary and desktop entry, leaving your games/ and prefixes/ directories untouched.",
      },
      {
        q: "Does Dolphin Launcher support controllers and Gamepad Mode?",
        a: "Yes. You can switch to full-screen Gamepad Mode and control the entire launcher with a controller, including the game carousel, game detail tabs, Library Overlay, downloads, notifications, and settings, complete with live on-screen button prompts.",
      },
    ],
  },
  footer: {
    tagline:
      "Native Rust GPUI game launcher and custom Dolphin Proton runtime for Linux.",
    navTitle: "SECTIONS",
    reposTitle: "REPOSITORIES",
    specsTitle: "SPECIFICATIONS",
    launcherRepo: "budicuy/dolphin-launcher",
    protonRepo: "budicuy/dolphin-proton",
    releasesLink: "GitHub Releases",
    specs: ["Rust + GPUI", "Dolphin Proton"],
    copyright: "© 2026 Dolphin Launcher Contributors.",
    license: "MIT License",
  },
};
