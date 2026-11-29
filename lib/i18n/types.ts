export type Locale = "en" | "id";

export type TourMode = "classic" | "gamepad";

export type TourSlideId =
  | "classic-home"
  | "classic-island"
  | "classic-download"
  | "classic-settings"
  | "classic-game-settings"
  | "gamepad-home"
  | "gamepad-detail"
  | "gamepad-settings";

export type GameId = "genshin" | "hsr" | "wuwa" | "zzz";

export interface TourPinCopy {
  title: string;
  description: string;
}

export interface TourSlideCopy {
  tabLabel: string;
  title: string;
  description: string;
  pins: [TourPinCopy, TourPinCopy, TourPinCopy];
}

export interface BentoCardCopy {
  badge: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface GameItemCopy {
  genre: string;
  description: string;
  tags: string[];
}

export interface InstallStepCopy {
  step: string;
  title: string;
  description: string;
}

export interface FaqItemCopy {
  q: string;
  a: string;
}

export interface SiteDictionary {
  nav: {
    showcase: string;
    features: string;
    games: string;
    install: string;
    github: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    switchGameHint: string;
    activeGameLabel: string;
  };
  installBar: {
    rollingLabel: string;
    stableLabel: string;
    stableComingSoon: string;
    copy: string;
    copied: string;
    rollingHint: string;
    stableHint: string;
    disabledHint: string;
  };
  releaseBadges: {
    launcherLabel: string;
    protonLabel: string;
    rollingTag: string;
    stableTag: string;
    viewReleases: string;
  };
  tour: {
    eyebrow: string;
    title: string;
    subtitle: string;
    classicMode: string;
    gamepadMode: string;
    zoomHint: string;
    closeLightbox: string;
    prevSlide: string;
    nextSlide: string;
    inspectorTitle: string;
    slides: Record<TourSlideId, TourSlideCopy>;
  };
  bento: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      proton: BentoCardCopy;
      island: BentoCardCopy;
      downloads: BentoCardCopy;
      prefix: BentoCardCopy;
      gamepad: BentoCardCopy;
      distros: BentoCardCopy;
    };
  };
  games: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badges: {
      cdn: string;
      proton: string;
      controller: string;
    };
    importCard: {
      badge: string;
      title: string;
      description: string;
    };
    items: Record<GameId, GameItemCopy>;
  };
  installFaq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepsTitle: string;
    steps: [InstallStepCopy, InstallStepCopy, InstallStepCopy];
    uninstall: {
      badge: string;
      title: string;
      description: string;
      command: string;
      note: string;
    };
    matrix: {
      title: string;
      subtitle: string;
      distrosLabel: string;
      desktopsLabel: string;
      distros: string[];
      desktops: string[];
    };
    faqTitle: string;
    faqs: [FaqItemCopy, FaqItemCopy, FaqItemCopy, FaqItemCopy, FaqItemCopy];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    githubButton: string;
    releasesButton: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    projectTitle: string;
    launcherRepo: string;
    protonRepo: string;
    releasesLink: string;
    license: string;
    copyright: string;
  };
}
