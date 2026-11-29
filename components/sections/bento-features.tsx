"use client";

import {
  ArrowsClockwise,
  CloudArrowDown,
  Cpu,
  GameController,
  Stack,
  TerminalWindow,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { fadeUpVariant, staggerContainer, viewportOnce } from "@/lib/motion";
import { BENTO_CROPS } from "@/lib/screenshots";

export function BentoFeatures() {
  const { dict } = useLocale();
  const { cards } = dict.bento;

  return (
    <section
      id="features"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <SectionHeader
          eyebrow={dict.bento.eyebrow}
          title={dict.bento.title}
          subtitle={dict.bento.subtitle}
          align="center"
        />
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12"
      >
        {/* 1. Dolphin Proton Built-In (7 cols) */}
        <motion.article
          variants={fadeUpVariant}
          className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 md:col-span-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:border-brand-purple/50 group-hover:opacity-100"
          />
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1 text-xs font-medium text-brand-purple">
                <Cpu size={15} weight="duotone" />
                {cards.proton.badge}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-ink-50">
              {cards.proton.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-300">
              {cards.proton.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cards.proton.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-hairline-subtle bg-obsidian-950/70 px-2.5 py-1 font-mono text-xs text-ink-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-hairline-subtle bg-obsidian-950/80 p-2">
            <Image
              src={BENTO_CROPS.protonCard}
              alt={cards.proton.title}
              width={592}
              height={148}
              sizes="(max-width: 768px) 100vw, 55vw"
              className="h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </div>
        </motion.article>

        {/* 2. Dynamic Island & Rolling Updates (5 cols) */}
        <motion.article
          variants={fadeUpVariant}
          className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 md:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:border-brand-magenta/50 group-hover:opacity-100"
          />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1 text-xs font-medium text-brand-magenta">
              <ArrowsClockwise size={15} weight="duotone" />
              {cards.island.badge}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink-50">
              {cards.island.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-300">
              {cards.island.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cards.island.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-hairline-subtle bg-obsidian-950/70 px-2.5 py-1 font-mono text-xs text-ink-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-hairline-subtle bg-obsidian-950/85 p-6">
            <Image
              src={BENTO_CROPS.islandPill}
              alt={cards.island.title}
              width={316}
              height={42}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="h-auto max-h-20 w-auto rounded-full object-contain shadow-[0_10px_30px_-8px_rgba(143,85,245,0.45)] transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </motion.article>

        {/* 3. High-Speed Multi-Worker CDN (5 cols) */}
        <motion.article
          variants={fadeUpVariant}
          className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 md:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:border-brand-purple/50 group-hover:opacity-100"
          />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1 text-xs font-medium text-semantic-cyan">
              <CloudArrowDown size={15} weight="duotone" />
              {cards.downloads.badge}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink-50">
              {cards.downloads.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-300">
              {cards.downloads.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cards.downloads.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-hairline-subtle bg-obsidian-950/70 px-2.5 py-1 font-mono text-xs text-ink-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center overflow-hidden rounded-xl border border-hairline-subtle bg-obsidian-950/80 p-2">
            <Image
              src={BENTO_CROPS.downloadPanel}
              alt={cards.downloads.title}
              width={716}
              height={712}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="h-auto max-h-60 w-auto rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </div>
        </motion.article>

        {/* 4. Isolated Prefixes & Shader Cache (7 cols) */}
        <motion.article
          variants={fadeUpVariant}
          className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 md:col-span-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:border-brand-magenta/50 group-hover:opacity-100"
          />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1 text-xs font-medium text-brand-purple">
              <Stack size={15} weight="duotone" />
              {cards.prefix.badge}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink-50">
              {cards.prefix.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-300">
              {cards.prefix.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cards.prefix.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-hairline-subtle bg-obsidian-950/70 px-2.5 py-1 font-mono text-xs text-ink-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-hairline-subtle bg-obsidian-950/80 p-2">
            <Image
              src={BENTO_CROPS.prefixCard}
              alt={cards.prefix.title}
              width={728}
              height={278}
              sizes="(max-width: 768px) 100vw, 55vw"
              className="h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </div>
        </motion.article>

        {/* 5. Console-Grade Gamepad Mode (6 cols) */}
        <motion.article
          variants={fadeUpVariant}
          className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 md:col-span-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:border-brand-purple/50 group-hover:opacity-100"
          />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1 text-xs font-medium text-brand-magenta">
              <GameController size={15} weight="duotone" />
              {cards.gamepad.badge}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink-50">
              {cards.gamepad.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-300">
              {cards.gamepad.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cards.gamepad.highlights.map((metric) => (
                <span
                  key={metric}
                  className="rounded-full border border-brand-purple/35 bg-brand-purple/10 px-3 py-1 font-mono text-xs font-medium text-ink-50"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-hairline-subtle bg-obsidian-950/80 p-2">
            <Image
              src={BENTO_CROPS.gamepadCarousel}
              alt={cards.gamepad.title}
              width={1160}
              height={175}
              sizes="(max-width: 768px) 100vw, 48vw"
              className="h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </div>
        </motion.article>

        {/* 6. Works on Every Linux Distro (6 cols) */}
        <motion.article
          variants={fadeUpVariant}
          className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 md:col-span-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:border-brand-magenta/50 group-hover:opacity-100"
          />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1 text-xs font-medium text-semantic-green">
              <TerminalWindow size={15} weight="duotone" />
              {cards.distros.badge}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink-50">
              {cards.distros.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-300">
              {cards.distros.description}
            </p>
          </div>

          {/* Distro & DE/WM Matrix + Zero-Sudo curl | sh Highlight */}
          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-hairline-subtle bg-obsidian-950/80 p-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {cards.distros.highlights.map((distro) => (
                <div
                  key={distro}
                  className="flex items-center justify-center rounded-lg border border-hairline-subtle bg-obsidian-900/90 px-2.5 py-2 text-center font-mono text-xs font-medium text-ink-50 transition-colors group-hover:border-hairline-strong"
                >
                  {distro}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-brand-purple/30 bg-obsidian-900/95 px-3.5 py-2.5 font-mono text-xs">
              <span className="truncate text-ink-300">
                <span className="text-brand-magenta">$</span> curl -fsSL ... |
                sh
              </span>
              <span className="rounded bg-semantic-green/15 px-2 py-0.5 text-[11px] font-semibold text-semantic-green">
                zero-sudo
              </span>
            </div>
          </div>
        </motion.article>
      </motion.div>
    </section>
  );
}
