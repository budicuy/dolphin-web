"use client";

import { ArrowDown, Check, Copy, GithubLogo } from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";
import { AnimatedBrandLogo } from "@/components/ui/animated-brand-logo";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { HeroDriftWall } from "@/components/ui/hero-drift-wall";
import { getDefaultInstallCommand } from "@/lib/install-commands";
import {
  blurRevealVariant,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";
import { CATALOG_GAMES } from "@/lib/screenshots";

export function HeroSection({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const launcherVersion =
    releases.hasStableRelease && releases.launcherStable
      ? releases.launcherStable
      : releases.launcherRolling;

  const handleCopyCommand = async () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : undefined;
    const command = getDefaultInstallCommand(releases.hasStableRelease, origin);
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="hero" className="relative overflow-x-clip">
      {/* Top Full-Bleed Wide Drift Wall Stage */}
      <div className="relative flex min-h-[calc(100dvh-49px)] flex-col">
        <HeroDriftWall />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 pt-8 pb-20 text-center md:px-10 md:pt-10 md:pb-28">
          <motion.div
            variants={blurRevealVariant}
            initial="hidden"
            animate="visible"
            className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center"
          >
            {/* Live Mono Status Strip */}
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border border-line bg-bg/85 px-3 py-1.5 hud-label">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 bg-accent-magenta"
              />
              <a
                href={releases.launcherReleaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-strong transition-colors hover:text-accent-ink"
              >
                {`${
                  releases.hasStableRelease
                    ? dict.hero.statusStable
                    : dict.hero.statusRolling
                } ${launcherVersion}`}
              </a>
              <span aria-hidden="true" className="text-faint">
                ·
              </span>
              <a
                href={releases.protonReleaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent-ink"
              >
                {dict.hero.statusProtonPrefix} {releases.protonVersion}
              </a>
            </div>

            {/* Animated Horizontal Brand Logo (Star-Eye Flare + 3D Unfold) */}
            <div className="mt-5 flex justify-center">
              <AnimatedBrandLogo className="mx-auto w-[250px] sm:w-[330px] md:w-[400px]" />
            </div>

            {/* Concise Declarative H1 */}
            <h1 className="font-display mx-auto mt-4 max-w-4xl text-3xl leading-[1.08] text-ink-strong sm:text-4xl md:text-5xl">
              {dict.hero.title}
            </h1>

            {/* 1 Concrete Sentence */}
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {dict.hero.subtitle}
            </p>

            {/* 2 Sharp Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopyCommand}
                className="inline-flex h-12 items-center gap-2.5 rounded-none bg-invert-bg px-6 hud-label text-invert-fg transition-colors hover:bg-accent hover:text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
              >
                {copied ? (
                  <Check
                    size={16}
                    weight="bold"
                    className="text-semantic-green"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy size={16} weight="bold" aria-hidden="true" />
                )}
                <span>
                  {copied ? dict.hero.primaryCtaCopied : dict.hero.primaryCta}
                </span>
              </button>

              <a
                href="https://github.com/budicuy/dolphin-launcher"
                target="_blank"
                rel="noopener noreferrer"
                className="invert-block inline-flex h-12 items-center gap-2.5 rounded-none border border-line-strong bg-bg/80 px-6 hud-label text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
              >
                <GithubLogo size={16} weight="fill" aria-hidden="true" />
                <span>{dict.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Micro-link to #install */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => scrollToSection("install")}
                className="hud-label mt-4 inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
              >
                <span>{dict.hero.allInstallOptions}</span>
                <ArrowDown size={13} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 01 Supporting Game — Full-Width 1280px Architectural Grid */}
      <div
        id="games"
        className="section-fuchsia-wash scroll-mt-[49px] border-t border-line bg-bg-sunken"
      >
        <div className="relative mx-auto max-w-[1280px] border-x border-line bg-bg-sunken/85">
          <span
            aria-hidden="true"
            className="tick -top-[5px] -left-[5px] z-40"
          />
          <span
            aria-hidden="true"
            className="tick -top-[5px] -right-[5px] z-40"
          />

          <ChapterBar
            code={dict.games.chapterCode}
            title={dict.games.chapterTitle}
            meta={dict.games.chapterMeta}
          />

          {/* 8 Catalog Wide Cards (Sharp Architectural Grid) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {CATALOG_GAMES.map((game) => (
              <motion.article
                key={game.id}
                variants={blurRevealVariant}
                className="group relative aspect-[16/9] overflow-hidden rounded-none bg-bg transition-colors duration-200 hover:z-10 hover:ring-1 hover:ring-inset hover:ring-accent-ink"
              >
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                />

                {/* Bottom Readability Gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07050c]/95 via-[#07050c]/35 to-transparent"
                />

                {/* Bottom Bar: Official Icon + Title */}
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-3.5">
                  <Image
                    src={game.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-9 w-9 shrink-0 rounded-md border border-white/15 bg-bg-sunken/80 object-cover shadow-md"
                  />
                  <div className="min-w-0">
                    <h2 className="font-display truncate text-sm text-ink-strong sm:text-base">
                      {game.title}
                    </h2>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {game.publisher}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
