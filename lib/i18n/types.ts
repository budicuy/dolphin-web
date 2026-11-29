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

export type ChapterId =
  | "hero"
  | "interface"
  | "engine"
  | "games"
  | "proton"
  | "install";

export interface RulerChapterCopy {
  id: ChapterId;
  code: string;
  label: string;
}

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
  code: string;
  badge: string;
  title: string;
  description: string;
  highlights: [string, string, string];
}

export interface GameItemCopy {
  genre: string;
  description: string;
  tags: string[];
}

export interface ProtonMetricCopy {
  label: string;
  value: string;
  detail: string;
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
    overview: string;
    interface: string;
    engine: string;
    games: string;
    proton: string;
    install: string;
    github: string;
    openMenu: string;
    closeMenu: string;
  };
  ruler: {
    chapters: [
      RulerChapterCopy,
      RulerChapterCopy,
      RulerChapterCopy,
      RulerChapterCopy,
      RulerChapterCopy,
      RulerChapterCopy,
    ];
  };
  hero: {
    statusRolling: string;
    statusStable: string;
    statusProtonPrefix: string;
    statusRuntime: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    primaryCtaCopied: string;
    secondaryCta: string;
    allInstallOptions: string;
    frameTechBar: string;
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
  tour: {
    chapterCode: string;
    chapterTitle: string;
    chapterMeta: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    classicMode: string;
    gamepadMode: string;
    zoomButton: string;
    closeLightbox: string;
    prevSlide: string;
    nextSlide: string;
    slideLabel: string;
    slides: Record<TourSlideId, TourSlideCopy>;
  };
  bento: {
    chapterCode: string;
    chapterTitle: string;
    chapterMeta: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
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
    chapterCode: string;
    chapterTitle: string;
    chapterMeta: string;
    title: string;
    subtitle: string;
    importCard: {
      code: string;
      title: string;
      description: string;
    };
    items: Record<GameId, GameItemCopy>;
  };
  protonSpotlight: {
    chapterCode: string;
    chapterTitle: string;
    chapterMeta: string;
    eyebrowPrefix: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    metrics: [
      ProtonMetricCopy,
      ProtonMetricCopy,
      ProtonMetricCopy,
      ProtonMetricCopy,
    ];
    repoCta: string;
  };
  installFaq: {
    chapterCode: string;
    chapterTitle: string;
    chapterMeta: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    steps: [InstallStepCopy, InstallStepCopy, InstallStepCopy];
    uninstall: {
      label: string;
      title: string;
      description: string;
      command: string;
      copy: string;
      copied: string;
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
  footer: {
    tagline: string;
    navTitle: string;
    reposTitle: string;
    specsTitle: string;
    launcherRepo: string;
    protonRepo: string;
    releasesLink: string;
    specs: [string, string, string, string];
    copyright: string;
    license: string;
  };
}
