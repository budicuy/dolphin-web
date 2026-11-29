"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import {
  blurRevealVariant,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";

export function ProtonSpotlight({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();

  return (
    <section
      id="proton"
      className="mx-auto max-w-[1280px] border-x border-line"
    >
      <ChapterBar
        code={dict.protonSpotlight.chapterCode}
        title={dict.protonSpotlight.chapterTitle}
        meta={dict.protonSpotlight.chapterMeta}
      />

      <div className="relative border-b border-line bg-bg-sunken px-6 py-16 md:px-10 md:py-24">
        <span aria-hidden="true" className="tick top-3 left-3" />
        <span aria-hidden="true" className="tick top-3 right-3" />
        <span aria-hidden="true" className="tick bottom-3 left-3" />
        <span aria-hidden="true" className="tick bottom-3 right-3" />

        <motion.div
          variants={blurRevealVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="hud-label text-accent-ink">
            {dict.protonSpotlight.eyebrowPrefix} · {releases.protonVersion}
          </p>

          <h2 className="font-display mt-5 max-w-4xl text-4xl leading-[1.05] text-ink-strong sm:text-5xl md:text-6xl">
            {dict.protonSpotlight.titleLead}{" "}
            <span className="font-serif-editorial font-normal italic text-accent-ink">
              {dict.protonSpotlight.titleAccent}
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {dict.protonSpotlight.description}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {dict.protonSpotlight.metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={blurRevealVariant}
              className="bg-bg p-5 md:p-6"
            >
              <div className="hud-label text-faint">{metric.label}</div>
              <div className="font-display mt-2 text-2xl text-ink-strong">
                {metric.value}
              </div>
              <div className="mt-1 font-mono text-xs text-muted">
                {metric.detail}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <a
          href="https://github.com/budicuy/dolphin-proton"
          target="_blank"
          rel="noopener noreferrer"
          className="invert-block hud-label mt-10 inline-flex h-12 items-center gap-2.5 rounded-none border border-line-strong bg-bg px-6 text-ink-strong"
        >
          <span>{dict.protonSpotlight.repoCta}</span>
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
