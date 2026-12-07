"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { blurRevealVariant, viewportOnce } from "@/lib/motion";

export function ProtonSpotlight() {
  const { dict } = useLocale();

  return (
    <section id="proton" className="section-fuchsia-wash border-t border-line">
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <span aria-hidden="true" className="tick -top-[5px] -left-[5px] z-40" />
        <span
          aria-hidden="true"
          className="tick -top-[5px] -right-[5px] z-40"
        />
        <ChapterBar
          code={dict.protonSpotlight.chapterCode}
          title={dict.protonSpotlight.chapterTitle}
          meta={dict.protonSpotlight.chapterMeta}
        />

        <div className="section-fuchsia-wash relative border-b border-line bg-bg-sunken/85 px-6 py-16 md:px-10 md:py-24">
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
              {dict.protonSpotlight.eyebrowPrefix}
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
            variants={blurRevealVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="mt-12 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {dict.protonSpotlight.metrics.map((metric) => (
              <div key={metric.label} className="bg-bg p-5 md:p-6">
                <div className="hud-label text-faint">{metric.label}</div>
                <div className="font-display mt-2 text-2xl text-ink-strong">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-xs text-muted">
                  {metric.detail}
                </div>
              </div>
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
      </div>
    </section>
  );
}
