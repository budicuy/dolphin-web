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

export interface CatalogGameCard {
  id: string;
  title: string;
  publisher: string;
  icon: string;
  image: string;
}

export const CATALOG_GAMES: CatalogGameCard[] = [
  {
    id: "genshin",
    title: "Genshin Impact",
    publisher: "HoYoverse",
    icon: "/images/catalog/icons/genshin.webp",
    image: "/images/catalog/bg/genshin.webp",
  },
  {
    id: "hsr",
    title: "Honkai: Star Rail",
    publisher: "HoYoverse",
    icon: "/images/catalog/icons/hsr.webp",
    image: "/images/catalog/bg/hsr.webp",
  },
  {
    id: "zzz",
    title: "Zenless Zone Zero",
    publisher: "HoYoverse",
    icon: "/images/catalog/icons/zzz.webp",
    image: "/images/catalog/bg/zzz.webp",
  },
  {
    id: "wuwa",
    title: "Wuthering Waves",
    publisher: "Kuro Games",
    icon: "/images/catalog/icons/wuwa.webp",
    image: "/images/catalog/bg/wuwa.webp",
  },
  {
    id: "hi3",
    title: "Honkai Impact 3rd",
    publisher: "HoYoverse",
    icon: "/images/catalog/icons/hi3.webp",
    image: "/images/catalog/bg/hi3.webp",
  },
  {
    id: "pgr",
    title: "Punishing: Gray Raven",
    publisher: "Kuro Games",
    icon: "/images/catalog/icons/pgr.webp",
    image: "/images/catalog/bg/pgr.webp",
  },
  {
    id: "endfield",
    title: "Arknights: Endfield",
    publisher: "Gryphline",
    icon: "/images/catalog/icons/endfield.webp",
    image: "/images/catalog/bg/endfield.webp",
  },
  {
    id: "nte",
    title: "Neverness to Everness",
    publisher: "Hotta Studio",
    icon: "/images/catalog/icons/nte.webp",
    image: "/images/catalog/bg/nte.webp",
  },
  {
    id: "silver_palace",
    title: "Silver Palace",
    publisher: "Elementa Games",
    icon: "/images/catalog/icons/silver_palace.webp",
    image: "/images/catalog/bg/silver_palace.webp",
  },
  {
    id: "aniimo",
    title: "Aniimo",
    publisher: "Pawprint Studio",
    icon: "/images/catalog/icons/aniimo.webp",
    image: "/images/catalog/bg/aniimo.webp",
  },
  {
    id: "petit_planet",
    title: "Petit Planet",
    publisher: "HoYoverse",
    icon: "/images/catalog/icons/petit_planet.webp",
    image: "/images/catalog/bg/petit_planet.webp",
  },
  {
    id: "arknights",
    title: "Arknights",
    publisher: "Yostar",
    icon: "/images/catalog/icons/arknights.webp",
    image: "/images/catalog/bg/arknights.webp",
  },
  {
    id: "stella_sora",
    title: "Stella Sora",
    publisher: "Yostar",
    icon: "/images/catalog/icons/stella_sora.webp",
    image: "/images/catalog/bg/stella_sora.webp",
  },
  {
    id: "gfl2",
    title: "Girls' Frontline 2: Exilium",
    publisher: "Sunborn",
    icon: "/images/catalog/icons/gfl2.webp",
    image: "/images/catalog/bg/gfl2.webp",
  },
];

export const TOUR_SLIDES: TourSlide[] = [
  {
    id: "classic-home",
    mode: "classic",
    image: "/images/screenshots/classic-desktop-v08.webp",
    pins: [
      { id: "sidebar", number: 1, xPercent: 5, yPercent: 32 },
      { id: "global-hud", number: 2, xPercent: 89, yPercent: 8 },
      { id: "play-bar", number: 3, xPercent: 88, yPercent: 91 },
    ],
  },
  {
    id: "gamepad-home",
    mode: "gamepad",
    image: "/images/screenshots/gamepad-console-v08.webp",
    pins: [
      { id: "top-hud", number: 1, xPercent: 89, yPercent: 8 },
      { id: "carousel", number: 2, xPercent: 45, yPercent: 78 },
      { id: "guide-bar", number: 3, xPercent: 76, yPercent: 91 },
    ],
  },
];

export const SUPPORTED_GAMES: SupportedGameItem[] = [
  {
    id: "genshin",
    title: "Genshin Impact",
    image: "/images/catalog/bg/genshin.webp",
    tags: ["DXVK 3.2", "Direct CDN", "Controller"],
  },
  {
    id: "hsr",
    title: "Honkai: Star Rail",
    image: "/images/catalog/bg/hsr.webp",
    tags: ["Dolphin Proton", "Voice Packs", "Wayland"],
  },
  {
    id: "wuwa",
    title: "Wuthering Waves",
    image: "/images/catalog/bg/wuwa.webp",
    tags: ["Shader Cache", "GameMode", "MangoHud"],
  },
  {
    id: "zzz",
    title: "Zenless Zone Zero",
    image: "/images/catalog/bg/zzz.webp",
    tags: ["VKD3D-Proton 3.2", "Import Disk", "Gamepad UI"],
  },
];

export const BENTO_CROPS = {
  protonCard: "/images/crops/proton-card.webp",
  islandPill: "/images/crops/island-pill.webp",
  downloadPanel: "/images/crops/download-panel.webp",
  prefixCard: "/images/crops/prefix-card.webp",
  gamepadCarousel: "/images/crops/gamepad-carousel.webp",
} as const;
