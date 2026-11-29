"use client";

import {
  Cpu,
  DownloadSimple,
  FolderLock,
  GameController,
  Sparkle,
  TerminalWindow,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import {
  blurRevealVariant,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import { BENTO_CROPS } from "@/lib/screenshots";

type BentoCardKey =
  | "proton"
  | "island"
  | "downloads"
  | "prefix"
  | "gamepad"
  | "distros";

interface BentoCropSpec {
  src: string;
  width: number;
  height: number;
  className: string;
}

const BENTO_ITEMS: ReadonlyArray<{
  key: BentoCardKey;
  icon: typeof Cpu;
  crop?: BentoCropSpec;
}> = [
  {
    key: "proton",
    icon: Cpu,
    crop: {
      src: BENTO_CROPS.protonCard,
      width: 592,
      height: 148,
      className: "h-auto w-full object-contain",
    },
  },
  {
    key: "island",
    icon: Sparkle,
    crop: {
      src: BENTO_CROPS.islandPill,
      width: 316,
      height: 42,
      className: "h-auto w-full object-contain",
    },
  },
  {
    key: "downloads",
    icon: DownloadSimple,
    crop: {
      src: BENTO_CROPS.downloadPanel,
      width: 716,
      height: 712,
      className: "mx-auto max-h-[200px] w-auto object-contain",
    },
  },
  {
    key: "prefix",
    icon: FolderLock,
    crop: {
      src: BENTO_CROPS.prefixCard,
      width: 728,
      height: 278,
      className: "h-auto w-full object-contain",
    },
  },
  {
    key: "gamepad",
    icon: GameController,
    crop: {
      src: BENTO_CROPS.gamepadCarousel,
      width: 1160,
      height: 175,
      className: "h-auto w-full object-contain",
    },
  },
  {
    key: "distros",
    icon: TerminalWindow,
  },
];

export function BentoFeatures() {
  const { dict } = useLocale();
  const { cards } = dict.bento;

  return (
    <section
      id="engine"
      className="mx-auto max-w-[1280px] border-x border-line"
    >
      <ChapterBar
        code={dict.bento.chapterCode}
        title={dict.bento.chapterTitle}
        meta={dict.bento.chapterMeta}
      />

      <motion.div
        variants={blurRevealVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="px-6 py-12 md:px-10 md:py-16"
      >
        <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
          {dict.bento.titleLead}
          <span className="text-accent-ink">{dict.bento.titleAccent}</span>
          {dict.bento.titleTail}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
          {dict.bento.subtitle}
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-px border-y border-line bg-line md:grid-cols-2 xl:grid-cols-3"
      >
        {BENTO_ITEMS.map(({ key, icon: Icon, crop }) => {
          const card = cards[key];
          return (
            <motion.article
              key={key}
              variants={blurRevealVariant}
              className="flex flex-col justify-between gap-6 bg-bg p-6 transition-colors hover:bg-bg-raised md:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="hud-label text-accent-ink">
                      {card.code}
                    </span>
                    <span className="hud-label text-faint">/</span>
                    <span className="hud-label text-muted">{card.badge}</span>
                  </div>
                  <Icon
                    size={18}
                    weight="regular"
                    className="text-muted"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display mt-4 text-xl text-ink-strong">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
              </div>

              <div className="border border-line bg-bg-sunken p-3">
                {crop ? (
                  <Image
                    src={crop.src}
                    alt={card.title}
                    width={crop.width}
                    height={crop.height}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
                    className={crop.className}
                  />
                ) : (
                  <div className="overflow-x-auto font-mono text-xs leading-relaxed text-muted">
                    <div className="whitespace-nowrap text-faint">
                      $ ls -1 ~/.local/share/dolphin-launcher
                    </div>
                    <div className="mt-1.5 whitespace-nowrap text-ink">
                      bin/ <span className="text-faint">(glibc 2.35+)</span>
                    </div>
                    <div className="whitespace-nowrap text-ink">games/</div>
                    <div className="whitespace-nowrap text-ink">prefixes/</div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 border-t border-line pt-4">
                {card.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-none border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
