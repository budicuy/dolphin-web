"use client";

import {
  CloudArrowDown,
  Cpu,
  FolderOpen,
  GameController,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { fadeUpVariant, staggerContainer, viewportOnce } from "@/lib/motion";
import { SUPPORTED_GAMES } from "@/lib/screenshots";

export function SupportedGames() {
  const { dict } = useLocale();

  const featurePills = [
    {
      key: "cdn",
      label: dict.games.badges.cdn,
      icon: CloudArrowDown,
    },
    {
      key: "proton",
      label: dict.games.badges.proton,
      icon: Cpu,
    },
    {
      key: "controller",
      label: dict.games.badges.controller,
      icon: GameController,
    },
  ] as const;

  return (
    <section
      id="games"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeader
        eyebrow={dict.games.eyebrow}
        title={dict.games.title}
        subtitle={dict.games.subtitle}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {SUPPORTED_GAMES.map((game) => {
          const itemCopy = dict.games.items[game.id];
          return (
            <motion.article
              key={game.id}
              variants={fadeUpVariant}
              className="glass-card group relative flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-obsidian-900">
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/60 to-obsidian-950/15"
                />

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 sm:p-6">
                  <span className="w-fit rounded-full border border-hairline-strong bg-obsidian-950/80 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-brand-purple uppercase backdrop-blur-md">
                    {itemCopy.genre}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-ink-50 sm:text-2xl">
                    {game.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-5 pt-3 sm:p-6 sm:pt-4">
                <p className="text-sm leading-relaxed text-ink-300 sm:text-[15px]">
                  {itemCopy.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {featurePills.map((pill) => {
                    const Icon = pill.icon;
                    return (
                      <span
                        key={pill.key}
                        className="inline-flex items-center gap-1.5 rounded-full border border-hairline-subtle bg-obsidian-850/90 px-3 py-1 text-xs font-medium text-ink-50"
                      >
                        <Icon
                          size={14}
                          weight="duotone"
                          className="shrink-0 text-brand-purple"
                        />
                        <span>{pill.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="glass-panel mt-6 flex flex-col items-start gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-purple/30 bg-brand-violet/20 text-brand-purple">
          <FolderOpen size={26} weight="duotone" />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <span className="inline-block rounded-full border border-semantic-cyan/30 bg-semantic-cyan/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-semantic-cyan uppercase">
            {dict.games.importCard.badge}
          </span>
          <h3 className="text-lg font-semibold tracking-tight text-ink-50 sm:text-xl">
            {dict.games.importCard.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-300">
            {dict.games.importCard.description}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
