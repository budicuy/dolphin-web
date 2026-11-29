"use client";

import { ArrowRight, GithubLogo, Sparkle } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { InstallCommandBar } from "@/components/ui/install-command-bar";
import { ReleaseBadges } from "@/components/ui/release-badges";
import { ISLAND_SPRING, SMOOTH_EASE } from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";
import { HERO_GAMES } from "@/lib/screenshots";

export function HeroSection({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_GAMES.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [autoCycle]);

  const activeGame = HERO_GAMES[activeIndex] ?? HERO_GAMES[0];

  const handleSelectGame = (index: number) => {
    setActiveIndex(index);
    setAutoCycle(false);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Ambient radial glow matching logo gradient (#6000C0 -> #8F55F5 -> #F030D0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-[520px] max-w-5xl opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse 68% 55% at 50% 30%, rgba(96, 0, 192, 0.55) 0%, rgba(143, 85, 245, 0.32) 45%, rgba(240, 48, 208, 0.22) 75%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <ReleaseBadges releases={releases} />

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/75 px-3.5 py-1 font-mono text-xs text-ink-300">
            <Sparkle
              size={14}
              weight="duotone"
              className="text-brand-magenta"
              aria-hidden="true"
            />
            <span>{dict.hero.eyebrow}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink-50 sm:text-5xl lg:text-6xl">
            <span className="block">{dict.hero.titleLine1}</span>
            <span className="dolphin-gradient-text mt-1 block">
              {dict.hero.titleLine2}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-300 sm:text-lg">
            {dict.hero.subtitle}
          </p>

          <div className="mt-8 w-full max-w-2xl text-left">
            <InstallCommandBar hasStableRelease={releases.hasStableRelease} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#showcase"
              className="dolphin-gradient-bg inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
            >
              <span>{dict.hero.primaryCta}</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/budicuy/dolphin-launcher"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-obsidian-900/80 px-5 py-2.5 text-sm font-medium text-ink-50 transition-colors hover:bg-obsidian-850"
            >
              <GithubLogo size={17} weight="fill" aria-hidden="true" />
              <span>{dict.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Interactive Hero Window */}
        <div className="mt-14 sm:mt-16">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <span className="text-xs font-medium text-ink-500">
              {dict.hero.switchGameHint}
            </span>

            <div
              role="tablist"
              aria-label={dict.hero.switchGameHint}
              className="flex flex-wrap items-center gap-1.5 rounded-full border border-hairline-subtle bg-obsidian-900/85 p-1"
            >
              {HERO_GAMES.map((game, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={game.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectGame(index)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? "text-ink-50"
                        : "text-ink-300 hover:text-ink-50"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="hero-game-pill"
                        transition={ISLAND_SPRING}
                        className="absolute inset-0 rounded-full border border-hairline-strong bg-obsidian-800"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="relative z-10 h-2 w-2 rounded-full"
                      style={{ backgroundColor: game.accent }}
                    />
                    <span className="relative z-10">{game.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-panel dolphin-glow relative overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-obsidian-950 sm:rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGame.id}
                  initial={{ opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeGame.image}
                    alt={`${activeGame.title} — Dolphin Launcher`}
                    width={1600}
                    height={900}
                    priority={activeIndex === 0}
                    sizes="(max-width: 1152px) 100vw, 1152px"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-obsidian-950/85 via-obsidian-950/35 to-transparent px-4 py-3 sm:px-6 sm:py-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-950/80 px-3 py-1 backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeGame.accent }}
                  />
                  <span className="font-mono text-[11px] text-ink-300">
                    {dict.hero.activeGameLabel}:
                  </span>
                  <span className="text-xs font-semibold text-ink-50">
                    {activeGame.title}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
