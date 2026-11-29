"use client";

import { FolderOpen } from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import {
  blurRevealVariant,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import { SUPPORTED_GAMES } from "@/lib/screenshots";

export function SupportedGames() {
  const { dict } = useLocale();

  return (
    <section id="games" className="mx-auto max-w-[1280px] border-x border-line">
      <ChapterBar
        code={dict.games.chapterCode}
        title={dict.games.chapterTitle}
        meta={dict.games.chapterMeta}
      />

      <motion.div
        variants={blurRevealVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="px-6 py-12 md:px-10 md:py-16"
      >
        <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
          {dict.games.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
          {dict.games.subtitle}
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-px border-y border-line bg-line sm:grid-cols-2 xl:grid-cols-4"
      >
        {SUPPORTED_GAMES.map((game, index) => {
          const itemCopy = dict.games.items[game.id];
          const code = String(index + 1).padStart(2, "0");

          return (
            <motion.article
              key={game.id}
              variants={blurRevealVariant}
              className="group flex flex-col justify-between bg-bg"
            >
              <div>
                <div className="hud-label flex items-center justify-between gap-2 border-b border-line px-5 py-3">
                  <span className="text-accent-ink">{code}</span>
                  <span className="truncate text-faint">{itemCopy.genre}</span>
                </div>

                <div className="overflow-hidden border-b border-line bg-bg-sunken">
                  <Image
                    src={game.image}
                    alt={game.title}
                    width={1600}
                    height={900}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 320px"
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <h3 className="font-display text-xl text-ink-strong">
                    {game.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {itemCopy.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {itemCopy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-none border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <div className="flex flex-col gap-4 border-b border-line bg-bg-raised/60 px-6 py-6 md:flex-row md:items-center md:justify-between md:px-10 md:py-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-bg-sunken text-accent-ink">
            <FolderOpen size={20} weight="regular" aria-hidden="true" />
          </div>
          <div>
            <div className="hud-label text-accent-ink">
              {dict.games.importCard.code}
            </div>
            <h3 className="font-display mt-1 text-lg text-ink-strong sm:text-xl">
              {dict.games.importCard.title}
            </h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
              {dict.games.importCard.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
