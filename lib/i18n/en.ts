import type { SiteDictionary } from "./types";

export const en: SiteDictionary = {
  nav: {
    showcase: "Showcase",
    features: "Features",
    games: "Games",
    install: "Install",
    github: "GitHub",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    eyebrow: "Native Rust GPUI · Zero Electron",
    titleLine1: "Anime Action RPGs on Linux,",
    titleLine2: "Built Like a Native Console.",
    subtitle:
      "Dolphin Launcher brings Genshin Impact, Honkai: Star Rail, Wuthering Waves, and Zenless Zone Zero to any Linux distro—powered by custom Dolphin Proton, multi-worker CDN downloads, and a 60fps Gamepad Mode.",
    primaryCta: "Explore the UI",
    secondaryCta: "View on GitHub",
    switchGameHint: "Preview live launcher stage:",
    activeGameLabel: "Active preview",
  },
  installBar: {
    rollingLabel: "Rolling",
    stableLabel: "Stable",
    stableComingSoon: "Coming soon — use Rolling",
    copy: "Copy",
    copied: "Copied!",
    rollingHint:
      "Latest rolling build with automatic Dynamic Island updates & SHA-256 verification.",
    stableHint:
      "Tagged stable release for set-and-forget setups across any Linux distribution.",
    disabledHint:
      "The first v* stable tag is being finalized. Switch to Rolling to install right now.",
  },
  releaseBadges: {
    launcherLabel: "Dolphin Launcher",
    protonLabel: "Dolphin Proton",
    rollingTag: "Rolling",
    stableTag: "Stable",
    viewReleases: "Releases",
  },
  tour: {
    eyebrow: "Interactive UI Tour",
    title: "Every Pixel Built for Speed & Clarity",
    subtitle:
      "Switch between Classic Desktop and full-screen Gamepad Console mode. Click any numbered hotspot pin to inspect how each interface element works.",
    classicMode: "Classic Desktop",
    gamepadMode: "Gamepad Console",
    zoomHint: "Zoom full 1600×900",
    closeLightbox: "Close preview",
    prevSlide: "Previous screen",
    nextSlide: "Next screen",
    inspectorTitle: "UI Breakdown",
    slides: {
      "classic-home": {
        tabLabel: "Home Stage",
        title: "Full-Bleed Key Art with Instant Game Switching",
        description:
          "A distraction-free desktop stage powered by GPU-accelerated GPUI. Switch titles from the 56px left rail while background art, version metadata, and disk usage update instantaneously.",
        pins: [
          {
            title: "56px Quick-Switch Game Rail",
            description:
              "Jump between Genshin Impact, Wuthering Waves, Honkai: Star Rail, and Zenless Zone Zero in one click without reloading the window.",
          },
          {
            title: "Dynamic Island Pill",
            description:
              "Live clock, active download progress, update notifications, and quick menu tucked cleanly at the top center.",
          },
          {
            title: "One-Click Action Bar",
            description:
              "Launch straight into the game, check for official CDN patches, or open per-game compatibility & shader settings.",
          },
        ],
      },
      "classic-island": {
        tabLabel: "Dynamic Island",
        title: "Expanded Dynamic Island Control Center",
        description:
          "Clicking the top pill smoothly morphs it into a live telemetry drawer—no modal popups blocking your game art.",
        pins: [
          {
            title: "Downloads & Settings Switcher",
            description:
              "Flip between the live download queue and global launcher configuration inside the same floating capsule.",
          },
          {
            title: "Real-Time Queue Counters",
            description:
              "Track Active, Queued, Paused, and Done jobs at a glance with instant pause/resume control.",
          },
          {
            title: "Live Network & Disk Throughput",
            description:
              "Monitor real-time CDN download speed alongside disk write throughput so you always know if your SSD or connection is the bottleneck.",
          },
        ],
      },
      "classic-download": {
        tabLabel: "Download Wizard",
        title: "Smart Installer & Existing Disk Import",
        description:
          "Install fresh from official game CDNs or point Dolphin Launcher to an existing folder without re-downloading 100+ GB.",
        pins: [
          {
            title: "Import Existing Installation",
            description:
              "Already have game files on another drive or Wine prefix? Toggle this on to verify and register your folder immediately.",
          },
          {
            title: "Clean Path & Prefix Binding",
            description:
              "Choose your target game directory and inspect the managed Wine/Proton prefix location with one-click folder access.",
          },
          {
            title: "Selective Voice-Over Packs",
            description:
              "Download only the audio languages you actually use (English, Japanese, Korean, Chinese) to save gigabytes of SSD space.",
          },
        ],
      },
      "classic-settings": {
        tabLabel: "Global Settings",
        title: "Built-In Dolphin Proton & Prefix Manager",
        description:
          "Manage runners, shared or isolated Wine prefixes, and one-click Proton updates without touching external tools.",
        pins: [
          {
            title: "XDG-Compliant Prefix Root",
            description:
              "Keeps all Wine prefixes neatly organized under ~/.local/share/dolphin-launcher/prefixes or any custom mount point.",
          },
          {
            title: "Managed Dolphin Proton Runner",
            description:
              "Displays the active Proton build, checks GitHub Releases for newer builds, and repairs broken runner files in one click.",
          },
          {
            title: "Per-Game Prefix Cleanup",
            description:
              "Inspect exact prefix disk usage and wipe individual game data or shared prefixes safely without touching your game binaries.",
          },
        ],
      },
      "classic-game-settings": {
        tabLabel: "Game Settings",
        title: "Per-Game Compatibility & Shader Cache Caps",
        description:
          "Fine-tune launch options, Proton overrides, and GPU shader caches independently for every title.",
        pins: [
          {
            title: "5-Tab Per-Game Configuration",
            description:
              "Dedicated tabs for Launch, Compatibility, Shader, Manage, and Uninstall keep advanced tweaks organized and reversible.",
          },
          {
            title: "Isolated Shader Cache",
            description:
              "Each game stores compiled shaders in its own directory across NVIDIA, AMD (Mesa), and Intel GPUs—zero cross-game corruption.",
          },
          {
            title: "Size Cap & Instant Clear",
            description:
              "Set a strict shader cache cap (e.g. 2 GB default), inspect live usage, or wipe stale shaders in one click after driver updates.",
          },
        ],
      },
      "gamepad-home": {
        tabLabel: "Console Home",
        title: "60fps Couch-Ready Gamepad Carousel",
        description:
          "Designed for SteamOS, Bazzite, living-room HTPCs, and handhelds. Navigate your entire library with D-pad, analog stick, or keyboard.",
        pins: [
          {
            title: "Console Status HUD",
            description:
              "Minimalist top-right indicators for active downloads, notifications, and system clock that stay out of your artwork's way.",
          },
          {
            title: "Controller-First Game Carousel",
            description:
              "Smooth horizontal card focus with instant key-art transitions and zero mouse pointer required.",
          },
          {
            title: "Always-Visible Glyph Hints",
            description:
              "Clear bottom-bar button prompts for Settings, Browse, Open Game, Downloads, and Notifications.",
          },
        ],
      },
      "gamepad-detail": {
        tabLabel: "Game Detail",
        title: "Full-Screen Game Hub with Metadata",
        description:
          "Everything about your selected title—version, install size, launch readiness, and voice packs—laid out for big screens.",
        pins: [
          {
            title: "Play & Live Status Strip",
            description:
              "Giant focusable Play button paired with Check Update, installed version, exact disk footprint, and Ready to Play status.",
          },
          {
            title: "Controller-Navigable Tabs",
            description:
              "Switch across Overview, Launch, Compatibility, Shader, Manage, and Uninstall using shoulder buttons or arrow keys.",
          },
          {
            title: "Language & Voice-Over Matrix",
            description:
              "See supported UI text languages and installed audio voice-over packs at a glance before jumping in.",
          },
        ],
      },
      "gamepad-settings": {
        tabLabel: "Console Settings",
        title: "Zero-VRAM System Tray & Theme Controls",
        description:
          "Configure controller audio cues, accent palettes, and after-launch behavior tailored for maximum in-game FPS.",
        pins: [
          {
            title: "Categorized Console Sidebar",
            description:
              "Clean 5-section navigation for General & UI, Downloads, Paths & Storage, Proton, and Prefix Management.",
          },
          {
            title: "Gamepad UI & Audio Cues",
            description:
              "Toggle console mode, navigation sound effects, startup animations, and live accent themes.",
          },
          {
            title: "After-Launch Resource Saver",
            description:
              "Hide Dolphin Launcher to the system tray while playing to free 100% of VRAM and CPU, then reopen automatically on exit.",
          },
        ],
      },
    },
  },
  bento: {
    eyebrow: "Engineered for Linux",
    title: "Everything You Need, Zero Bloat",
    subtitle:
      "Written from scratch in Rust + GPUI so your launcher never steals frames or RAM from your games.",
    cards: {
      proton: {
        badge: "Compatibility",
        title: "Dolphin Proton Built-In",
        description:
          "Ships with our custom-tuned Proton runner featuring DXVK 3.1.1 and VKD3D-Proton 3.1—auto-updated and repaired in a single click.",
        highlights: ["DXVK 3.1.1", "VKD3D-Proton 3.1", "1-Click Repair"],
      },
      island: {
        badge: "Updates",
        title: "Dynamic Island & Rolling Updates",
        description:
          "Track live downloads and launcher updates from a morphing top pill with SHA-256 checksum verification and atomic restarts.",
        highlights: ["Stable / Rolling", "SHA-256 Verified", "Atomic Restart"],
      },
      downloads: {
        badge: "Downloader",
        title: "High-Speed Multi-Worker CDN",
        description:
          "Pulls directly from official game CDNs with parallel workers, pause/resume queues, selective voice packs, and bandwidth limits.",
        highlights: ["Direct Official CDN", "Pause & Resume", "Bandwidth Cap"],
      },
      prefix: {
        badge: "Performance",
        title: "Isolated Prefixes & Shader Cache",
        description:
          "Per-game shader cache caps across NVIDIA, AMD Mesa, and Intel, plus native toggles for MangoHud, GameMode, and Gamescope.",
        highlights: ["MangoHud", "GameMode", "Gamescope"],
      },
      gamepad: {
        badge: "Console Mode",
        title: "60fps Gamepad Mode & 0 MiB VRAM",
        description:
          "Full D-pad and analog stick navigation built on native GPUI. Automatically hides to the system tray on launch to free all VRAM.",
        highlights: [
          "Native GPUI 60fps",
          "Full Controller",
          "0 MiB VRAM in Tray",
        ],
      },
      distros: {
        badge: "Universal",
        title: "Works on Every Linux Distro",
        description:
          "Single static-friendly binary with zero Electron overhead. Tested across Wayland and X11 compositors out of the box.",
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
    eyebrow: "Supported Library",
    title: "Four Flagship Titles, Ready Out of the Box",
    subtitle:
      "Pre-configured official CDN pipelines, tuned Dolphin Proton profiles, and controller-ready defaults.",
    badges: {
      cdn: "Direct Official CDN",
      proton: "Auto Dolphin Proton",
      controller: "Controller Ready",
    },
    importCard: {
      badge: "Zero Re-Download",
      title: "Already Have the Game on Disk? Import Existing Install.",
      description:
        "Point the Download Wizard to an existing Windows, Lutris, or Heroic game directory. Dolphin Launcher verifies your files and links a clean Proton prefix in seconds.",
    },
    items: {
      genshin: {
        genre: "Open-World Action RPG",
        description:
          "Explore the seven nations of Teyvat with smooth DXVK frame pacing, selective voice-over downloads, and isolated shader caches.",
        tags: ["DXVK 3.1.1", "Direct CDN", "Controller"],
      },
      hsr: {
        genre: "Space Fantasy Turn-Based RPG",
        description:
          "Board the Astral Express with automatic patch verification, zero-stutter Proton defaults, and seamless Wayland fullscreen.",
        tags: ["Dolphin Proton", "Voice Packs", "Wayland"],
      },
      wuwa: {
        genre: "Open-World Resonance Action",
        description:
          "Experience fast-paced Resonance combat across Solaris-3 with GameMode priority, MangoHud telemetry, and tuned shader limits.",
        tags: ["Shader Cache", "GameMode", "60fps+"],
      },
      zzz: {
        genre: "Urban Fantasy Squad Action",
        description:
          "Dive into New Eridu's Hollows with crisp VKD3D-Proton rendering, couch-ready Gamepad Mode, and instant disk import.",
        tags: ["VKD3D-Proton", "Import Disk", "Gamepad UI"],
      },
    },
  },
  installFaq: {
    eyebrow: "Quick Start & Compatibility",
    title: "Up and Running in 30 Seconds",
    subtitle:
      "One clean installer script places the binary in your user path, registers your desktop entry, and leaves system packages untouched.",
    stepsTitle: "3-Step Setup",
    steps: [
      {
        step: "01",
        title: "Run the 1-Line Installer",
        description:
          "Paste the curl command above into any terminal. No sudo required for user-local installation.",
      },
      {
        step: "02",
        title: "Open from App Menu",
        description:
          "Launch Dolphin Launcher from GNOME, KDE, Rofi, or your terminal—Dolphin Proton sets up automatically.",
      },
      {
        step: "03",
        title: "Download or Import & Play",
        description:
          "Pick your game, import an existing folder or pull from official CDNs, and hit Play.",
      },
    ],
    uninstall: {
      badge: "Transparent & Reversible",
      title: "Clean Uninstall Anytime",
      description:
        "Removing the launcher only deletes the app binary and desktop entry—your downloaded games and Wine prefixes remain completely safe on disk.",
      command:
        "curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh -s -- --uninstall",
      note: "Preserves ~/Games and ~/.local/share/dolphin-launcher/prefixes by default.",
    },
    matrix: {
      title: "Distro & Compositor Matrix",
      subtitle: "Verified on both Wayland and X11 sessions.",
      distrosLabel: "Distributions",
      desktopsLabel: "Desktops & WMs",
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
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "Does Dolphin Launcher use Electron or WebView?",
        a: "No. Dolphin Launcher is built in pure Rust using GPUI—the same GPU-accelerated UI framework powering Zed. It launches in milliseconds and uses a fraction of the RAM.",
      },
      {
        q: "What is the difference between Rolling and Stable channels?",
        a: "Rolling delivers the newest features, Proton tweaks, and UI improvements as soon as they land. Stable tracks tagged v* releases for users who prefer fewer updates. Both include SHA-256 verification.",
      },
      {
        q: "Can I import games I already downloaded on Windows or another launcher?",
        a: "Yes. Enable 'Import Existing Installation' in the Download Wizard and select your existing game folder. Dolphin Launcher skips downloading archives and sets up the prefix right away.",
      },
      {
        q: "Will uninstalling Dolphin Launcher delete my games?",
        a: "Never. Running the installer with --uninstall only removes the launcher binary and desktop entry. Your game directories and Wine/Proton prefixes stay untouched.",
      },
      {
        q: "Does it work on Steam Deck (SteamOS) and Wayland tiling WMs like Hyprland or Niri?",
        a: "Yes. You can switch to Gamepad Console mode for full D-pad/stick navigation on SteamOS or Bazzite, and Classic Desktop mode scales cleanly on Hyprland, Niri, KDE Plasma, and GNOME.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Ready to Launch",
    title: "Ditch Heavy Wrappers. Play Native.",
    subtitle:
      "Install Dolphin Launcher in seconds and experience all four flagship titles with zero Electron bloat.",
    githubButton: "Star on GitHub",
    releasesButton: "Browse Releases",
  },
  footer: {
    tagline:
      "Native Rust GPUI launcher & custom Dolphin Proton ecosystem for anime action RPGs on Linux.",
    linksTitle: "Repositories",
    projectTitle: "Releases & Docs",
    launcherRepo: "budicuy/dolphin-launcher",
    protonRepo: "budicuy/dolphin-proton",
    releasesLink: "GitHub Releases",
    license: "Open Source · MIT License",
    copyright:
      "© 2026 Dolphin Launcher Contributors. Not affiliated with HoYoverse or Kuro Games.",
  },
};
