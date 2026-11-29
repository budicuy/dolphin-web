import type { SiteDictionary } from "./types";

export const en: SiteDictionary = {
  nav: {
    overview: "Overview",
    interface: "Interface",
    engine: "Engine",
    games: "Games",
    proton: "Proton",
    install: "Install",
    github: "GitHub",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  ruler: {
    chapters: [
      { id: "hero", code: "00", label: "Overview" },
      { id: "interface", code: "01", label: "Interface" },
      { id: "engine", code: "02", label: "Engine" },
      { id: "games", code: "03", label: "Games" },
      { id: "proton", code: "04", label: "Proton" },
      { id: "install", code: "05", label: "Install" },
    ],
  },
  hero: {
    statusRolling: "ROLLING CHANNEL ACTIVE",
    statusStable: "STABLE RELEASE ACTIVE",
    statusProtonPrefix: "PROTON",
    statusRuntime: "RUST + GPUI · 0 MIB VRAM IDLE",
    title: "Native Linux game launcher.",
    subtitle:
      "Built in Rust across 31 GPUI crates for Genshin Impact, Honkai: Star Rail, Wuthering Waves, and Zenless Zone Zero. Installs into XDG user-space with zero sudo and manages Dolphin Proton automatically.",
    primaryCta: "Copy Install Command",
    primaryCtaCopied: "Command Copied",
    secondaryCta: "Explore Interface",
    allInstallOptions: "All install options",
    frameTechBar: "GPUI 1600×900 · DLVID001 · WAYLAND & X11",
  },
  installBar: {
    rollingLabel: "ROLLING",
    stableLabel: "STABLE",
    stableComingSoon: "COMING SOON",
    copy: "COPY",
    copied: "COPIED",
    rollingHint:
      "Tracks the latest rolling build with Dynamic Island updates and SHA-256 atomic binary swaps.",
    stableHint:
      "Tracks tagged v* releases for fixed setups across supported Linux distributions.",
    disabledHint:
      "The first v* stable tag is still being prepared. Switch to Rolling to install today.",
  },
  tour: {
    chapterCode: "01",
    chapterTitle: "INTERFACE",
    chapterMeta: "CLASSIC DESKTOP + 60FPS GAMEPAD",
    titleLead: "Two modes.",
    titleAccent: "One engine.",
    subtitle:
      "Inspect all eight screens across Classic Desktop and 60fps Gamepad Console mode. Click any numbered pin to read what each control does.",
    classicMode: "Classic Desktop",
    gamepadMode: "Gamepad Console",
    zoomButton: "Expand 1600×900",
    closeLightbox: "Close preview",
    prevSlide: "Previous screen",
    nextSlide: "Next screen",
    slideLabel: "Screen",
    slides: {
      "classic-home": {
        tabLabel: "Home Stage",
        title: "Full-bleed key art and instant switching",
        description:
          "GPUI renders the active title at full window scale. Clicking an icon on the 56px left rail swaps key art, version state, and disk usage without reloading the window.",
        pins: [
          {
            title: "56px Left Game Rail",
            description:
              "Switch between Genshin Impact, Honkai: Star Rail, Wuthering Waves, and Zenless Zone Zero in one click.",
          },
          {
            title: "Dynamic Island Pill",
            description:
              "Shows the live clock, active download progress, and self-update status at the top center.",
          },
          {
            title: "Launch and Patch Bar",
            description:
              "Start the game, check official CDN patches, or open per-game Wine prefix and shader settings.",
          },
        ],
      },
      "classic-island": {
        tabLabel: "Dynamic Island",
        title: "Expandable telemetry and update drawer",
        description:
          "Clicking the top pill expands an inline control panel for live download queues, update verification, and global preferences.",
        pins: [
          {
            title: "Queue and Settings Tabs",
            description:
              "Switch between active CDN jobs and global launcher settings inside the expanded pill.",
          },
          {
            title: "Per-State Job Counters",
            description:
              "Displays Active, Queued, Paused, and Done counts with direct pause and resume buttons.",
          },
          {
            title: "Network and Disk Throughput",
            description:
              "Reports live CDN download speed alongside SSD write speed so storage bottlenecks show up immediately.",
          },
        ],
      },
      "classic-download": {
        tabLabel: "Download Wizard",
        title: "Fresh CDN install or existing folder import",
        description:
          "Download directly from official game CDNs or register an existing installation on disk without re-downloading 100+ GB.",
        pins: [
          {
            title: "Import Existing Installation",
            description:
              "Point the wizard at an existing Windows, Lutris, or Heroic folder to verify files and bind a prefix.",
          },
          {
            title: "Target Path and Prefix Binding",
            description:
              "Pick the install directory and open the managed Dolphin Proton prefix folder directly.",
          },
          {
            title: "Selective Voice-Over Packs",
            description:
              "Select only the audio languages you want so unused voice packs stay off your SSD.",
          },
        ],
      },
      "classic-settings": {
        tabLabel: "Global Settings",
        title: "Prefix directory, Proton runner, and prefix management",
        description:
          "Set the default Wine prefix directory, manage the Dolphin Proton runner, and reset or open managed prefixes from one screen.",
        pins: [
          {
            title: "Prefix Directory Path",
            description:
              "Choose the base directory under ~/.local/share/dolphin-launcher/prefixes where managed prefixes are stored.",
          },
          {
            title: "Dolphin Proton Runner",
            description:
              "Select the active Dolphin Proton build, check for runtime updates, or trigger an automatic repair.",
          },
          {
            title: "Wine Prefix Management",
            description:
              "Inspect prefix status, open the prefix folder in your file manager, or reset a prefix cleanly.",
          },
        ],
      },
      "classic-game-settings": {
        tabLabel: "Per-Game Config",
        title: "Category tabs, shader isolation, and cache caps",
        description:
          "Switch per-game configuration tabs to isolate shader caches and cap GPU shader storage independently for each title.",
        pins: [
          {
            title: "Per-Game Category Tabs",
            description:
              "Switch between Compatibility, Shaders, Wrappers, and Environment tabs for the selected title.",
          },
          {
            title: "Per-Game Shader Isolation",
            description:
              "Isolate compiled shaders per game so updates or driver changes in one title do not invalidate another.",
          },
          {
            title: "Shader Cache Size Cap",
            description:
              "Set the maximum disk budget for NVIDIA, AMD Mesa, and Intel shader caches using the cap slider.",
          },
        ],
      },
      "gamepad-home": {
        tabLabel: "Console Home",
        title: "60fps D-pad carousel and controller HUD",
        description:
          "Switch to full-screen Gamepad Mode for SteamOS, Bazzite, or living-room TVs with full controller navigation.",
        pins: [
          {
            title: "Top-Right Status HUD",
            description:
              "Shows connected controller status, system indicators, and the live clock in the top-right corner.",
          },
          {
            title: "Horizontal Game Carousel",
            description:
              "Browse supported titles across the bottom card strip with D-pad or left analog stick.",
          },
          {
            title: "Bottom Button Legend",
            description:
              "Displays contextual controller button glyphs for launch, details, and settings actions.",
          },
        ],
      },
      "gamepad-detail": {
        tabLabel: "Console Detail",
        title: "Controller-friendly launch and metadata view",
        description:
          "Inspect version status, switch detail tabs, and review supported languages without touching a mouse or keyboard.",
        pins: [
          {
            title: "Single-Button Launch",
            description:
              "Start the selected title or trigger an official CDN patch check with one button press.",
          },
          {
            title: "Controller Detail Tabs",
            description:
              "Switch between Overview, Settings, and Media tabs using shoulder buttons or D-pad.",
          },
          {
            title: "Metadata and Languages",
            description:
              "Displays publisher metadata, disk footprint, and supported text and voice-over languages.",
          },
        ],
      },
      "gamepad-settings": {
        tabLabel: "Console Settings",
        title: "Full settings parity over controller",
        description:
          "Every global option, controller toggle, and after-launch tray behavior stays reachable from a gamepad.",
        pins: [
          {
            title: "Left Settings Category Rail",
            description:
              "Move through Global, Proton, Input, and Update categories along the left navigation rail.",
          },
          {
            title: "Controller Toggle Switches",
            description:
              "Toggle gamepad navigation, vibration feedback, and input bindings directly with the A button.",
          },
          {
            title: "After-Launch Tray Behavior",
            description:
              "Choose whether the launcher stays open, minimizes, or hides to the system tray to free all VRAM on launch.",
          },
        ],
      },
    },
  },
  bento: {
    chapterCode: "02",
    chapterTitle: "ENGINE",
    chapterMeta: "31 RUST CRATES · ZERO ELECTRON",
    titleLead: "Built the ",
    titleAccent: "native",
    titleTail: " way.",
    subtitle:
      "Every subsystem runs in compiled Rust on GPUI. No Chromium process, no Node runtime, and no root privileges required.",
    cards: {
      proton: {
        code: "01",
        badge: "COMPATIBILITY",
        title: "Dolphin Proton Built-In",
        description:
          "Ships with Wine 11.0-3, DXVK 3.1.1, and VKD3D-Proton 3.1. Downloads, verifies, and repairs itself from inside the launcher.",
        highlights: ["DXVK 3.1.1", "VKD3D-Proton 3.1", "1-Click Repair"],
      },
      island: {
        code: "02",
        badge: "SELF-UPDATE",
        title: "Dynamic Island & Atomic Swap",
        description:
          "Downloads updates in the background, verifies SHA-256 digests, and swaps the binary atomically with EXIT_RESTART_FOR_UPDATE = 43.",
        highlights: ["SHA-256 Verified", "Atomic Binary Swap", "Exit Code 43"],
      },
      downloads: {
        code: "03",
        badge: "CDN PIPELINE",
        title: "Multi-Worker Official CDN",
        description:
          "Pulls game archives straight from official publisher CDNs with parallel workers, pause and resume queues, and bandwidth caps.",
        highlights: ["Official CDN", "Pause & Resume", "MB/s Cap"],
      },
      prefix: {
        code: "04",
        badge: "ISOLATION",
        title: "Per-Game Prefixes & Shaders",
        description:
          "Keeps each title in its own Wine prefix with vendor-specific shader cache caps and toggles for MangoHud, GameMode, and Gamescope.",
        highlights: ["Isolated Prefix", "MangoHud & GameMode", "Gamescope"],
      },
      gamepad: {
        code: "05",
        badge: "CONSOLE UI",
        title: "60fps Gamepad & 0 MiB VRAM",
        description:
          "Renders a 60fps controller interface with DLVID001 backgrounds, then hides to the system tray on launch to free all GPU VRAM.",
        highlights: ["DLVID001 Video", "Full Controller", "0 MiB VRAM Tray"],
      },
      distros: {
        code: "06",
        badge: "USER-SPACE",
        title: "XDG Install Without Sudo",
        description:
          "Installs into ~/.local/bin and ~/.local/share on Wayland and X11 without touching system packages or requiring root access.",
        highlights: ["Zero Sudo", "Wayland & X11", "glibc 2.35+"],
      },
    },
  },
  games: {
    chapterCode: "03",
    chapterTitle: "GAMES",
    chapterMeta: "4 TITLES + DISK IMPORT",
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
        tags: ["Shader Cache", "GameMode", "60fps+"],
      },
      zzz: {
        genre: "Urban Action RPG",
        description:
          "Runs New Eridu combat on VKD3D-Proton 3.1, 60fps Gamepad Mode, and existing disk folder import.",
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
      "Dolphin Proton pairs Wine 11.0-3 with DXVK 3.1.1, VKD3D-Proton 3.1, and NTSYNC/FSYNC kernel synchronization. The launcher fetches, verifies, and repairs the runtime automatically.",
    metrics: [
      {
        label: "DXVK",
        value: "3.1.1",
        detail: "Direct3D 9/10/11 over Vulkan",
      },
      {
        label: "VKD3D-PROTON",
        value: "3.1",
        detail: "Direct3D 12 over Vulkan",
      },
      {
        label: "KERNEL SYNC",
        value: "NTSYNC / FSYNC",
        detail: "Low-overhead thread sync",
      },
      {
        label: "RUNTIME BASE",
        value: "Wine 11.0-3 · glibc 2.38+",
        detail: "Auto-managed in user-space",
      },
    ],
    repoCta: "Inspect budicuy/dolphin-proton",
  },
  installFaq: {
    chapterCode: "05",
    chapterTitle: "INSTALL",
    chapterMeta: "XDG USER-SPACE · GLIBC 2.35+",
    titleLead: "One line.",
    titleAccent: "Every distro.",
    subtitle:
      "Install into your user directory without root access. Your system packages stay untouched.",
    steps: [
      {
        step: "01",
        title: "Run the install script",
        description:
          "Paste the curl command above into your terminal. It installs the binary and desktop entry into XDG user-space with zero sudo.",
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
        "Launcher: glibc 2.35+ · Dolphin Proton: glibc 2.38+ · Wayland & X11",
      distrosLabel: "DISTRIBUTIONS",
      desktopsLabel: "DESKTOPS & WMS",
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
    faqTitle: "Technical FAQ",
    faqs: [
      {
        q: "Does Dolphin Launcher use Electron or WebView?",
        a: "No. It is compiled in Rust across 31 crates using GPUI, the GPU-accelerated UI toolkit behind Zed. Startup takes milliseconds and idle tray VRAM usage drops to 0 MiB.",
      },
      {
        q: "What is the difference between Rolling and Stable channels?",
        a: "Rolling tracks the latest build as soon as new fixes land. Stable tracks tagged v* releases for users who prefer fewer updates. Both channels verify downloads with SHA-256 before swapping the binary.",
      },
      {
        q: "Can I import games I already downloaded on Windows or Lutris?",
        a: "Yes. Enable Import Existing Installation in the Download Wizard and pick your existing folder. Dolphin Launcher skips downloading game archives and binds a clean Proton prefix immediately.",
      },
      {
        q: "Will uninstalling Dolphin Launcher delete my games or prefixes?",
        a: "No. Both dolphin-launcher --uninstall and install.sh --uninstall only remove the launcher binary and desktop entry, leaving your games/ and prefixes/ directories untouched.",
      },
      {
        q: "Does it work on SteamOS, Bazzite, and tiling compositors like Hyprland or Niri?",
        a: "Yes. Gamepad Mode provides 60fps D-pad and stick navigation for SteamOS and Bazzite, while Classic Desktop runs natively on Hyprland, Niri, Sway, KDE Plasma, GNOME, and XFCE.",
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
    specs: [
      "Rust + GPUI (31 crates)",
      "Dolphin Proton (Wine 11.0-3)",
      "SHA-256 Atomic Updates",
      "XDG User-Space (Zero Sudo)",
    ],
    copyright:
      "© 2026 Dolphin Launcher Contributors. Not affiliated with HoYoverse or Kuro Games.",
    license: "MIT License",
  },
};
