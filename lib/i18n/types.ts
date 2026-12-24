export type Locale = "en" | "id";

export type TourMode = "classic" | "gamepad";

export type TourSlideId =
  | "classic-home"
  | "gamepad-home"
  | "installation"
  | "download-progress"
  | "library"
  | "add-local-game"
  | "game-details"
  | "downloads-queue"
  | "settings-general"
  | "settings-about";

export type GameId = "genshin" | "hsr" | "wuwa" | "zzz";

export type ChapterId =
  | "hero"
  | "games"
  | "interface"
  | "engine"
  | "proton"
  | "hud"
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
  titleLead: string;
  titleAccent: string;
  title: string;
  description: string;
  pins?: [TourPinCopy, TourPinCopy, TourPinCopy];
}

export interface FeatureItemCopy {
  code: string;
  tag: string;
  title: string;
  description: string;
  pills?: string[];
  wide?: boolean;
  comingSoon?: boolean;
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

export interface HudPreviewCopy {
  id: string;
  tabLabel: string;
  title: string;
  caption: string;
}

export interface InstallStepCopy {
  step: string;
  title: string;
  description: string;
}

export interface RequirementItemCopy {
  label: string;
  value: string;
  detail: string;
}

export interface DistroDepCommand {
  id: string;
  label: string;
  command: string;
  gpuNote: string;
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
    hud: string;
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
    comingSoonBadge: string;
    roadmapLabel: string;
    items: FeatureItemCopy[];
    roadmap: FeatureItemCopy[];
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
  hudSpotlight: {
    chapterCode: string;
    chapterTitle: string;
    chapterMeta: string;
    eyebrowPrefix: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    shortcutMenu: string;
    shortcutToggle: string;
    standaloneLabel: string;
    previews: [HudPreviewCopy, HudPreviewCopy];
    metrics: [
      ProtonMetricCopy,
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
    requirements: {
      title: string;
      recommendedLabel: string;
      recommendedValue: string;
      recommendedDetail: string;
      specs: RequirementItemCopy[];
      depsTitle: string;
      depsNote: string;
      distros: DistroDepCommand[];
    };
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
  changelog: {
    chapterCode: string;
    chapterTitle: string;
    chapterMeta: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    githubCta: string;
    latestBadge: string;
    betaBadge: string;
    loadMore: string;
    loading: string;
    loadedLabel: string;
    allLoaded: string;
    emptyState: string;
    errorState: string;
    openReleaseAria: string;
    footerNavLabel: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    reposTitle: string;
    specsTitle: string;
    launcherRepo: string;
    protonRepo: string;
    hudRepo: string;
    releasesLink: string;
    specs: string[];
    copyright: string;
    license: string;
  };
}
