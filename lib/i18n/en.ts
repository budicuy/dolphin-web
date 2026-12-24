import type { SiteDictionary } from "./types";

export const en: SiteDictionary = {
  nav: {
    overview: "Overview",
    interface: "Interface",
    engine: "Features",
    games: "Supported Games",
    proton: "Proton",
    hud: "HUD",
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
      { id: "hud", code: "05", label: "Dolphin HUD" },
      { id: "install", code: "06", label: "Install" },
    ],
  },
  hero: {
    statusRolling: "Dolphin Launcher",
    statusStable: "Dolphin Launcher",
    statusProtonPrefix: "Dolphin Proton",
    statusRuntime: "Rust + GPUI",
    title: "Native Linux Game Launcher",
    subtitle:
      "Download and play anime games like Genshin Impact, Honkai: Star Rail, Wuthering Waves, Zenless Zone Zero, and more directly through Dolphin Launcher without their official launchers. Built natively in Rust to support all Linux distributions. Just 1 terminal command and hit Play!",
    primaryCta: "Copy Install Command",
    primaryCtaCopied: "Command Copied",
    secondaryCta: "Star on GitHub",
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
      "Follows the latest beta releases with in-app updates and SHA-256 verification.",
    stableHint: "Follows tagged stable releases if you prefer fewer updates.",
    disabledHint:
      "The first stable release isn't out yet. Use Beta to install now.",
  },
  tour: {
    chapterCode: "02",
    chapterTitle: "INTERFACE",
    chapterMeta: "CLASSIC MODE + GAMEPAD MODE",
    titleLead: "Classic desktop",
    titleAccent: "or gamepad.",
    subtitle:
      "Use the desktop layout with a mouse and keyboard, or switch to full-screen Gamepad Mode on a controller.",
    classicMode: "Classic Mode",
    gamepadMode: "Gamepad / Controller Mode",
    zoomButton: "Expand 1920×1080",
    closeLightbox: "Close preview",
    prevSlide: "Previous screen",
    nextSlide: "Next screen",
    slideLabel: "Screen",
    slides: {
      "classic-home": {
        tabLabel: "Classic",
        titleLead: "Home",
        titleAccent: "· Classic Mode",
        title: "Home · Classic Mode",
        description:
          "Full-window artwork with quick left-sidebar game switching, top-right shared global HUD, and inline Play controls.",
      },
      "gamepad-home": {
        tabLabel: "Gamepad",
        titleLead: "Home",
        titleAccent: "· Gamepad Mode",
        title: "Home · Gamepad Mode",
        description:
          "Full-screen Gamepad Mode for SteamOS, Bazzite, or a TV, featuring a wide-card carousel and live controller button prompts.",
      },
      installation: {
        tabLabel: "Install",
        titleLead: "Installation",
        titleAccent: "Menu",
        title: "Installation Menu",
        description:
          "Pick the target install folder, prefix & shader location, optional audio packs, or import an existing game folder.",
      },
      "download-progress": {
        tabLabel: "Download",
        titleLead: "Download",
        titleAccent: "Progress",
        title: "Download Progress",
        description:
          "Live CDN download progress showing percentage, speed, transferred size, and inline Pause/Resume controls.",
      },
      library: {
        tabLabel: "Library",
        titleLead: "Library",
        titleAccent: "",
        title: "Library",
        description:
          "Search games, filter by All, Installed, Local, or Catalog, toggle grid/list view, and launch local setup with + Add Local Game.",
      },
      "add-local-game": {
        tabLabel: "Local",
        titleLead: "Add Local",
        titleAccent: "Game",
        title: "Add Local Game",
        description:
          "Guided setup for isolated local Windows games with umu-run bridge, SteamRT, Proton build selection, and optional add-ons.",
      },
      "game-details": {
        tabLabel: "Details",
        titleLead: "Game",
        titleAccent: "Details",
        title: "Game Details",
        description:
          "Dedicated Overview, Launch, Compatibility, Shader, Manage, Appearance, and Uninstall tabs alongside official links and audio packs.",
      },
      "downloads-queue": {
        tabLabel: "Queue",
        titleLead: "Downloads",
        titleAccent: "& Queue",
        title: "Downloads & Queue",
        description:
          "Real-time network and disk throughput graph, Active/Queued/Paused/Done counters, ETA, Up Next reordering, and Pause/Cancel controls.",
      },
      "settings-general": {
        tabLabel: "Settings",
        titleLead: "Settings",
        titleAccent: "· General & UI",
        title: "Settings · General & UI",
        description:
          "Switch Classic/Gamepad Mode, change language live, adjust UI Scale and Font Size, and toggle sound effects or startup video.",
      },
      "settings-about": {
        tabLabel: "About",
        titleLead: "Settings",
        titleAccent: "· About & Support",
        title: "Settings · About & Support",
        description:
          "Project version, GitHub bug report & game request shortcuts, one-click Copy System Info, and Game Session Logs access.",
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
      "Written in Rust for Linux, with no bundled browser running in the background.",
    comingSoonBadge: "COMING SOON",
    roadmapLabel: "ECOSYSTEM MODULES",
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
        description: "No Electron, Chromium, or embedded web engine.",
      },
      {
        code: "06",
        tag: "ZED GPUI",
        title: "GPU Accelerated",
        description: "GPU-rendered interface built with Zed's GPUI.",
      },
      {
        code: "07",
        tag: "30MB+",
        title: "Native Rust",
        description: "Single compiled Rust binary (~30MB+) with low RAM usage.",
      },
      {
        code: "08",
        tag: "I18N",
        title: "Multi-Language",
        description: "Interface translated into multiple languages.",
      },
      {
        code: "09",
        tag: "SMOOTH",
        title: "Smooth UI",
        description:
          "Smooth animations and clear focus indicators on every screen.",
      },
      {
        code: "10",
        tag: "SPEED",
        title: "Instant Startup",
        description: "Starts in milliseconds with no browser warm-up.",
      },
      {
        code: "11",
        tag: "LINUX",
        title: "Support All Distro",
        description: "Works across rolling and LTS Linux distributions.",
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
        tag: "TELEMETRY",
        title: "Dolphin HUD FPS Overlay",
        description:
          "In-game FPS, frametime, and GPU/CPU overlay with a live on-screen configuration menu.",
        comingSoon: false,
      },
      {
        code: "11",
        tag: "COMPOSITOR",
        title: "Dolphin Gamescope",
        description:
          "Per-game Gamescope integration for scaling, HDR, and frame pacing.",
        comingSoon: true,
      },
    ],
  },
  games: {
    chapterCode: "01",
    chapterTitle: "SUPPORTED GAMES",
    chapterMeta: "14 OFFICIAL TITLES",
    title: "14 games ready to install.",
    subtitle:
      "Official CDN downloads, shared Proton prefixes, and controller defaults for 14 PC titles.",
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
      "A Rust Proton runner that works without steam-runtime, pressure-vessel, or umu-launcher. Compiled with Clang ThinLTO for x86-64-v3, it packs Wine-CachyOS, DXVK, and VKD3D-Proton into a package under 70MB.",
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
        detail: "No Python or steam-runtime · Wine-CachyOS · glibc 2.35+",
      },
    ],
    repoCta: "View budicuy/dolphin-proton",
  },
  hudSpotlight: {
    chapterCode: "05",
    chapterTitle: "DOLPHIN HUD",
    chapterMeta: "C++26 · VULKAN & OPENGL · 31 SENSORS",
    eyebrowPrefix: "LINUX PERFORMANCE OVERLAY",
    titleLead: "In-game overlay,",
    titleAccent: "configured on screen.",
    description:
      "A Linux performance overlay written in C++26 and Dear ImGui. Install it with one click in Dolphin Launcher, toggle it per game, and adjust settings on screen without editing config files.",
    shortcutMenu: "Open Menu",
    shortcutToggle: "Show / Hide",
    standaloneLabel: "STANDALONE",
    previews: [
      {
        id: "overlay",
        tabLabel: "Performance Overlay",
        title: "Performance Overlay",
        caption:
          "Live FPS, frametime graph, GPU/CPU load, temperatures, and VRAM usage.",
      },
      {
        id: "menu",
        tabLabel: "In-Game Menu",
        title: "In-Game Configurator",
        caption:
          "Press Insert in-game to change layout, fonts, colors, position, and active sensors.",
      },
    ],
    metrics: [
      {
        label: "CORE ENGINE",
        value: "C++26 · ImGui",
        detail: "ThinLTO native binary · Vulkan 1.3 & OpenGL",
      },
      {
        label: "TELEMETRY",
        value: "31 Sensors",
        detail: "FPS, frametime, GPU/CPU temp, VRAM & RAPL power",
      },
      {
        label: "CONFIGURATOR",
        value: "In-Game GUI",
        detail: "Press Insert to customize live · Alt+Insert to toggle",
      },
      {
        label: "INTEGRATION",
        value: "Built-in",
        detail: "1-click install, update & per-game toggle in Dolphin Launcher",
      },
      {
        label: "PACKAGE SIZE",
        value: "~1 MB",
        detail: "Compressed .tar.gz release archive",
      },
    ],
    repoCta: "View budicuy/dolphin-hud",
  },
  installFaq: {
    chapterCode: "06",
    chapterTitle: "INSTALL",
    chapterMeta: "LINUX · GLIBC 2.35+",
    titleLead: "One command,",
    titleAccent: "any distro.",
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
          "Pick a game from the catalog, import an existing folder or download from official CDNs, and press Play.",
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
        a: "No. Dolphin Launcher is written in Rust using Zed's GPUI framework. It starts fast and uses much less RAM than an Electron or WebView app.",
      },
      {
        q: "What is the difference between Beta and Stable channels?",
        a: "Beta gets new features and fixes as soon as they ship. Stable updates less often once a release is locked in. Both check SHA-256 hashes before replacing the binary.",
      },
      {
        q: "Can I import existing games or add local Windows games?",
        a: "Yes. You can import an existing catalog game folder without re-downloading, or use Add Local Game in Library to add any Windows executable with artwork search from Steam Store and SteamGridDB.",
      },
      {
        q: "Will uninstalling Dolphin Launcher delete my games or prefixes?",
        a: "No. Both dolphin-launcher --uninstall and install.sh --uninstall only remove the launcher binary and desktop entry. Your games/ and prefixes/ folders are not touched.",
      },
      {
        q: "Does Dolphin Launcher support controllers and Gamepad Mode?",
        a: "Yes. Full-screen Gamepad Mode lets you run the entire launcher with a controller: game carousel, detail tabs, Library Overlay, downloads, notifications, and settings, with on-screen button prompts.",
      },
    ],
  },
  changelog: {
    chapterCode: "07",
    chapterTitle: "CHANGELOG",
    chapterMeta: "DOLPHIN LAUNCHER · GITHUB RELEASES",
    titleLead: "Release",
    titleAccent: "Changelog",
    subtitle:
      "Live release notes directly from GitHub. The latest version opens automatically, and older releases load on demand.",
    githubCta: "GitHub Releases",
    latestBadge: "Latest",
    betaBadge: "Beta",
    loadMore: "Load 5 more releases",
    loading: "Loading…",
    loadedLabel: "releases loaded",
    allLoaded: "All published releases loaded",
    emptyState:
      "Unable to load release notes right now. You can view every release directly on GitHub.",
    errorState: "Failed to load more releases. Please try again.",
    openReleaseAria: "Open release on GitHub",
    footerNavLabel: "Changelog",
  },
  footer: {
    tagline:
      "Native Rust GPUI game launcher and custom Dolphin Proton runtime for Linux.",
    navTitle: "SECTIONS",
    reposTitle: "REPOSITORIES",
    specsTitle: "SPECIFICATIONS",
    launcherRepo: "budicuy/dolphin-launcher",
    protonRepo: "budicuy/dolphin-proton",
    hudRepo: "budicuy/dolphin-hud",
    releasesLink: "GitHub Releases",
    specs: ["Rust + GPUI", "Dolphin Proton", "Dolphin HUD"],
    copyright: "© 2026 Dolphin Launcher Contributors.",
    license: "MIT License",
  },
};
