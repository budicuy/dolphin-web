"use client";

import {
  Cpu,
  FolderPlus,
  GameController,
  Gauge,
  HardDrives,
  Lightning,
  LinuxLogo,
  Monitor,
  Package,
  Prohibit,
  RocketLaunch,
  Sparkle,
  TelevisionSimple,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import {
  blurRevealVariant,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

interface FeatureAccent {
  tag: string;
  iconBox: string;
  topBar: string;
  glow: string;
}

const FEATURE_STYLES: ReadonlyArray<{
  icon: typeof Monitor;
  accent: FeatureAccent;
}> = [
  {
    icon: Monitor,
    accent: {
      tag: "text-sky-400",
      iconBox: "border-sky-400/35 bg-sky-500/15 text-sky-300",
      topBar: "bg-sky-400",
      glow: "from-sky-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: GameController,
    accent: {
      tag: "text-fuchsia-400",
      iconBox: "border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-300",
      topBar: "bg-fuchsia-400",
      glow: "from-fuchsia-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: FolderPlus,
    accent: {
      tag: "text-amber-400",
      iconBox: "border-amber-400/35 bg-amber-500/15 text-amber-300",
      topBar: "bg-amber-400",
      glow: "from-amber-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: Cpu,
    accent: {
      tag: "text-violet-400",
      iconBox: "border-violet-400/35 bg-violet-500/15 text-violet-300",
      topBar: "bg-violet-400",
      glow: "from-violet-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: Prohibit,
    accent: {
      tag: "text-rose-400",
      iconBox: "border-rose-400/35 bg-rose-500/15 text-rose-300",
      topBar: "bg-rose-400",
      glow: "from-rose-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: Lightning,
    accent: {
      tag: "text-yellow-300",
      iconBox: "border-yellow-400/35 bg-yellow-500/15 text-yellow-300",
      topBar: "bg-yellow-300",
      glow: "from-yellow-400/12 via-transparent to-transparent",
    },
  },
  {
    icon: Package,
    accent: {
      tag: "text-orange-400",
      iconBox: "border-orange-400/35 bg-orange-500/15 text-orange-300",
      topBar: "bg-orange-400",
      glow: "from-orange-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: HardDrives,
    accent: {
      tag: "text-emerald-400",
      iconBox: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
      topBar: "bg-emerald-400",
      glow: "from-emerald-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: Sparkle,
    accent: {
      tag: "text-pink-400",
      iconBox: "border-pink-400/35 bg-pink-500/15 text-pink-300",
      topBar: "bg-pink-400",
      glow: "from-pink-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: RocketLaunch,
    accent: {
      tag: "text-cyan-400",
      iconBox: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
      topBar: "bg-cyan-400",
      glow: "from-cyan-500/12 via-transparent to-transparent",
    },
  },
  {
    icon: LinuxLogo,
    accent: {
      tag: "text-indigo-400",
      iconBox: "border-indigo-400/35 bg-indigo-500/15 text-indigo-300",
      topBar: "bg-indigo-400",
      glow: "from-indigo-500/12 via-transparent to-transparent",
    },
  },
];

const DISTRO_PILL_COLORS = [
  "border-sky-400/30 bg-sky-500/10 text-sky-200",
  "border-orange-400/30 bg-orange-500/10 text-orange-200",
  "border-blue-400/30 bg-blue-500/10 text-blue-200",
  "border-rose-400/30 bg-rose-500/10 text-rose-200",
  "border-indigo-400/30 bg-indigo-500/10 text-indigo-200",
  "border-violet-400/30 bg-violet-500/10 text-violet-200",
  "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
] as const;

const ROADMAP_STYLES = [
  {
    icon: TelevisionSimple,
    iconBox: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
    tag: "text-cyan-300",
    glow: "from-cyan-500/10 via-transparent to-transparent",
  },
  {
    icon: Gauge,
    iconBox: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
    tag: "text-emerald-300",
    glow: "from-emerald-500/10 via-transparent to-transparent",
  },
] as const;

export function BentoFeatures() {
  const { dict } = useLocale();
  const { bento } = dict;

  return (
    <section id="engine" className="section-fuchsia-wash border-t border-line">
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <span aria-hidden="true" className="tick -top-[5px] -left-[5px] z-40" />
        <span
          aria-hidden="true"
          className="tick -top-[5px] -right-[5px] z-40"
        />
        <ChapterBar
          code={bento.chapterCode}
          title={bento.chapterTitle}
          meta={bento.chapterMeta}
        />

        {/* Section Header */}
        <motion.div
          variants={blurRevealVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="px-6 py-12 md:px-10 md:py-16"
        >
          <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
            {bento.titleLead}
            <span className="font-serif-editorial font-normal italic text-accent-ink">
              {bento.titleAccent}
            </span>
            {bento.titleTail}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
            {bento.subtitle}
          </p>
        </motion.div>

        {/* 11 Active Features — Exact 2-Row Colorful Architectural Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
        >
          {bento.items.map((item, idx) => {
            const style = FEATURE_STYLES[idx] ?? FEATURE_STYLES[0];
            const Icon = style.icon;
            const { accent } = style;

            return (
              <motion.article
                key={item.code}
                variants={blurRevealVariant}
                className={`group relative flex flex-col justify-between gap-3 overflow-hidden rounded-none bg-bg p-4 transition-colors hover:bg-bg-raised md:p-5 ${
                  item.wide ? "sm:col-span-2 md:col-span-3 lg:col-span-2" : ""
                }`}
              >
                {/* Subtle Corner Color Wash */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70 transition-opacity duration-300 group-hover:opacity-100 ${accent.glow}`}
                />
                {/* Thin Top Color Accent Line */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-65 transition-opacity duration-300 group-hover:opacity-100 ${accent.topBar}`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`hud-label ${accent.tag}`}>
                      {item.tag}
                    </span>
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${accent.iconBox}`}
                    >
                      <Icon size={15} weight="duotone" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display mt-3.5 text-base text-ink-strong">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>

                  {item.pills && item.pills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.pills.map((pill, pillIdx) => (
                        <span
                          key={pill}
                          className={`rounded-none border px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] ${
                            DISTRO_PILL_COLORS[
                              pillIdx % DISTRO_PILL_COLORS.length
                            ]
                          }`}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Upcoming Modules Strip — 2 Full-Width Coming Soon Cards */}
        <div className="border-y border-line bg-bg-sunken">
          <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
            <span className="hud-label text-faint">{bento.roadmapLabel}</span>
            <span className="hud-label text-accent-magenta">
              {bento.comingSoonBadge}
            </span>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-px bg-line md:grid-cols-2"
          >
            {bento.roadmap.map((item, idx) => {
              const style = ROADMAP_STYLES[idx] ?? ROADMAP_STYLES[0];
              const Icon = style.icon;
              return (
                <motion.article
                  key={item.code}
                  variants={blurRevealVariant}
                  className="group relative flex items-start gap-4 overflow-hidden rounded-none bg-bg-sunken p-5 transition-colors hover:bg-bg"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${style.glow}`}
                  />
                  <div
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center border ${style.iconBox}`}
                  >
                    <Icon size={18} weight="duotone" aria-hidden="true" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`hud-label ${style.tag}`}>
                        {item.tag}
                      </span>
                      <span className="border border-accent-magenta/40 bg-accent-magenta/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-accent-magenta uppercase">
                        {bento.comingSoonBadge}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-base text-ink-strong sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
