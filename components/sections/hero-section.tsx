"use client";

import { ArrowDown, Check, Copy, GithubLogo } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";
import { HeroDriftWall } from "@/components/ui/hero-drift-wall";
import { getDefaultInstallCommand } from "@/lib/install-commands";
import { blurRevealVariant, SMOOTH_EASE } from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";
import { HERO_GAMES } from "@/lib/screenshots";

export function HeroSection({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!autoCycle) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_GAMES.length);
    }, 6000);

    const handleMotionChange = () => {
      if (mediaQuery.matches) {
        clearInterval(timer);
      }
    };

    mediaQuery.addEventListener("change", handleMotionChange);
    return () => {
      clearInterval(timer);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, [autoCycle]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const activeGame = HERO_GAMES[activeIndex] ?? HERO_GAMES[0];
  const launcherVersion =
    releases.hasStableRelease && releases.launcherStable
      ? releases.launcherStable
      : releases.launcherRolling;

  const handleCopyCommand = async () => {
    const command = getDefaultInstallCommand(releases.hasStableRelease);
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

  const handleSelectGame = (index: number) => {
    setActiveIndex(index);
    setAutoCycle(false);
  };

  return (
    <section
      id="hero"
      className="relative overflow-x-clip border-b border-line"
    >
      {/* Top Full-Bleed Wide Drift Wall Stage */}
      <div className="relative flex min-h-[72svh] flex-col">
        <HeroDriftWall />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center border-x border-line px-6 py-16 md:px-10 md:py-24">
          <motion.div
            variants={blurRevealVariant}
            initial="hidden"
            animate="visible"
            className="relative max-w-3xl"
          >
            <div
              aria-hidden="true"
              className="hero-halo pointer-events-none absolute -inset-6 -z-10 bg-bg/55"
            />

            {/* Live Mono Status Strip */}
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 border border-line bg-bg/85 px-3 py-1.5 hud-label">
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
                {!releases.hasStableRelease &&
                launcherVersion.toLowerCase() === "rolling"
                  ? dict.hero.statusRolling
                  : `${
                      releases.hasStableRelease
                        ? dict.hero.statusStable
                        : dict.hero.statusRolling
                    } · ${launcherVersion}`}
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
              <span aria-hidden="true" className="text-faint">
                ·
              </span>
              <span className="text-faint">{dict.hero.statusRuntime}</span>
            </div>

            {/* Horizontal Brand Logo */}
            <div className="mt-7">
              <Image
                src="/images/brand/logo-horizontal.png"
                alt="Dolphin Launcher"
                width={704}
                height={264}
                priority
                className="h-auto w-[280px] object-contain object-left sm:w-[390px] md:w-[480px]"
              />
            </div>

            {/* Concise Declarative H1 */}
            <h1 className="font-display mt-3 max-w-2xl text-2xl text-ink sm:text-3xl md:text-4xl">
              {dict.hero.title}
            </h1>

            {/* 1 Concrete Sentence */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {dict.hero.subtitle}
            </p>

            {/* 2 Sharp Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
            <div>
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

      {/* Bottom Full-Width 1280px Architectural App Frame */}
      <div className="border-t border-line bg-bg-sunken">
        <div className="relative mx-auto max-w-[1280px] border-x border-line bg-bg-sunken">
          <span aria-hidden="true" className="tick -top-[5px] -left-[5px]" />
          <span aria-hidden="true" className="tick -top-[5px] -right-[5px]" />
          <span aria-hidden="true" className="tick -bottom-[5px] -left-[5px]" />
          <span
            aria-hidden="true"
            className="tick -bottom-[5px] -right-[5px]"
          />

          {/* 4-Cell Game Switcher */}
          <div
            role="tablist"
            aria-label="Featured games"
            className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-4"
          >
            {HERO_GAMES.map((game, index) => {
              const isActive = index === activeIndex;
              const code = String(index + 1).padStart(2, "0");
              return (
                <button
                  key={game.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectGame(index)}
                  className={`flex items-center gap-2.5 border-t-2 px-4 py-3 text-left hud-label transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
                    isActive
                      ? "border-t-accent-ink bg-bg-raised text-ink-strong"
                      : "border-t-transparent bg-bg-sunken text-muted hover:bg-bg hover:text-ink-strong"
                  }`}
                >
                  <span className="text-accent-ink">{code}</span>
                  <span className="truncate">{game.title}</span>
                </button>
              );
            })}
          </div>

          {/* 16:9 1600x900 WebP Stage */}
          <div className="relative aspect-video w-full overflow-hidden bg-bg-sunken">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeGame.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={activeGame.image}
                  alt={`${activeGame.title} | Dolphin Launcher`}
                  width={1600}
                  height={900}
                  priority={activeIndex === 0}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Technical Footer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5 md:px-6">
            <span className="hud-label text-faint">
              {dict.hero.frameTechBar}
            </span>
            <span className="hud-label flex items-center gap-2 text-ink-strong">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0"
                style={{ backgroundColor: activeGame.accent }}
              />
              <span>{activeGame.title}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
