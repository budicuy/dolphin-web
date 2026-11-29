import type { GameId, TourMode, TourSlideId } from "./i18n/types";

export interface HeroGameItem {
  id: GameId;
  title: string;
  shortTitle: string;
  image: string;
  accent: string;
}

export interface TourPin {
  id: string;
  number: 1 | 2 | 3;
  xPercent: number;
  yPercent: number;
}

export interface TourSlide {
  id: TourSlideId;
  mode: TourMode;
  image: string;
  pins: [TourPin, TourPin, TourPin];
}

export interface SupportedGameItem {
  id: GameId;
  title: string;
  image: string;
  tags: string[];
}

export const HERO_GAMES: HeroGameItem[] = [
  {
    id: "genshin",
    title: "Genshin Impact",
    shortTitle: "Genshin",
    image: "/images/screenshots/classic-home-genshin.webp",
    accent: "#8F55F5",
  },
  {
    id: "hsr",
    title: "Honkai: Star Rail",
    shortTitle: "Star Rail",
    image: "/images/screenshots/classic-home-hsr.webp",
    accent: "#A020F0",
  },
  {
    id: "wuwa",
    title: "Wuthering Waves",
    shortTitle: "Wuthering Waves",
    image: "/images/screenshots/classic-home-wuwa.webp",
    accent: "#38BDF8",
  },
  {
    id: "zzz",
    title: "Zenless Zone Zero",
    shortTitle: "ZZZ",
    image: "/images/screenshots/classic-home-zzz.webp",
    accent: "#F030D0",
  },
];

export const TOUR_SLIDES: TourSlide[] = [
  {
    id: "classic-home",
    mode: "classic",
    image: "/images/screenshots/classic-home-wuwa.webp",
    pins: [
      { id: "sidebar", number: 1, xPercent: 2.2, yPercent: 28 },
      { id: "island", number: 2, xPercent: 60.5, yPercent: 4 },
      { id: "play-bar", number: 3, xPercent: 88, yPercent: 89.5 },
    ],
  },
  {
    id: "classic-island",
    mode: "classic",
    image: "/images/screenshots/classic-island-menu.webp",
    pins: [
      { id: "island-tabs", number: 1, xPercent: 69.5, yPercent: 10.5 },
      { id: "queue-pills", number: 2, xPercent: 50, yPercent: 15.5 },
      { id: "throughput", number: 3, xPercent: 50, yPercent: 25 },
    ],
  },
  {
    id: "classic-download",
    mode: "classic",
    image: "/images/screenshots/classic-download-wizard.webp",
    pins: [
      { id: "import-toggle", number: 1, xPercent: 67.5, yPercent: 32.5 },
      { id: "prefix-path", number: 2, xPercent: 68, yPercent: 51.5 },
      { id: "voice-packs", number: 3, xPercent: 67.5, yPercent: 67 },
    ],
  },
  {
    id: "classic-settings",
    mode: "classic",
    image: "/images/screenshots/classic-global-settings.webp",
    pins: [
      { id: "prefix-dir", number: 1, xPercent: 68.5, yPercent: 20.5 },
      { id: "proton-runner", number: 2, xPercent: 68.5, yPercent: 31 },
      { id: "prefix-mgmt", number: 3, xPercent: 68.5, yPercent: 48 },
    ],
  },
  {
    id: "classic-game-settings",
    mode: "classic",
    image: "/images/screenshots/classic-game-settings.webp",
    pins: [
      { id: "tabs-nav", number: 1, xPercent: 52, yPercent: 35.5 },
      { id: "shader-isolation", number: 2, xPercent: 72.5, yPercent: 45 },
      { id: "shader-cap", number: 3, xPercent: 72.5, yPercent: 58.8 },
    ],
  },
  {
    id: "gamepad-home",
    mode: "gamepad",
    image: "/images/screenshots/gamepad-home.webp",
    pins: [
      { id: "top-hud", number: 1, xPercent: 88.5, yPercent: 3.8 },
      { id: "carousel", number: 2, xPercent: 76, yPercent: 83.5 },
      { id: "key-hints", number: 3, xPercent: 67.5, yPercent: 97.5 },
    ],
  },
  {
    id: "gamepad-detail",
    mode: "gamepad",
    image: "/images/screenshots/gamepad-detail.webp",
    pins: [
      { id: "play-status", number: 1, xPercent: 45.5, yPercent: 51 },
      { id: "detail-tabs", number: 2, xPercent: 70.5, yPercent: 57 },
      { id: "metadata-langs", number: 3, xPercent: 70.5, yPercent: 86 },
    ],
  },
  {
    id: "gamepad-settings",
    mode: "gamepad",
    image: "/images/screenshots/gamepad-settings.webp",
    pins: [
      { id: "settings-nav", number: 1, xPercent: 6.5, yPercent: 34 },
      { id: "gamepad-toggles", number: 2, xPercent: 48, yPercent: 18 },
      { id: "after-launch", number: 3, xPercent: 48, yPercent: 58 },
    ],
  },
];

export const SUPPORTED_GAMES: SupportedGameItem[] = [
  {
    id: "genshin",
    title: "Genshin Impact",
    image: "/images/screenshots/classic-home-genshin.webp",
    tags: ["DXVK 3.1.1", "Direct CDN", "Controller"],
  },
  {
    id: "hsr",
    title: "Honkai: Star Rail",
    image: "/images/screenshots/classic-home-hsr.webp",
    tags: ["Dolphin Proton", "Voice Packs", "Wayland"],
  },
  {
    id: "wuwa",
    title: "Wuthering Waves",
    image: "/images/screenshots/classic-home-wuwa.webp",
    tags: ["Shader Cache", "GameMode", "60fps+"],
  },
  {
    id: "zzz",
    title: "Zenless Zone Zero",
    image: "/images/screenshots/classic-home-zzz.webp",
    tags: ["VKD3D-Proton", "Import Disk", "Gamepad UI"],
  },
];

export const BENTO_CROPS = {
  protonCard: "/images/crops/proton-card.webp",
  islandPill: "/images/crops/island-pill.webp",
  downloadPanel: "/images/crops/download-panel.webp",
  prefixCard: "/images/crops/prefix-card.webp",
  gamepadCarousel: "/images/crops/gamepad-carousel.webp",
} as const;
