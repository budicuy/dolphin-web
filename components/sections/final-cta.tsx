"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";
import { InstallCommandBar } from "@/components/ui/install-command-bar";
import { fadeUpVariant, viewportOnce } from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";

export function FinalCta({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-4 sm:px-6 sm:pb-28">
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative overflow-hidden rounded-3xl border border-hairline-strong bg-obsidian-900/90 px-5 py-14 text-center shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] sm:px-10 sm:py-20"
      >
        {/* Radial Dolphin Logo Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(143,85,245,0.28),rgba(240,48,208,0.12)_42%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-3/4 -translate-x-1/2 rounded-full bg-brand-violet/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
          <div className="mb-6 rounded-2xl border border-hairline-strong bg-obsidian-950/80 p-2.5 dolphin-glow">
            <Image
              src="/images/brand/dolphin-icon-512.png"
              alt="Dolphin Launcher"
              width={64}
              height={64}
              className="h-14 w-14 rounded-xl sm:h-16 sm:w-16"
            />
          </div>

          <span className="mb-3 inline-block rounded-full border border-brand-purple/35 bg-brand-violet/20 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-purple uppercase">
            {dict.finalCta.eyebrow}
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-ink-50 sm:text-4xl lg:text-5xl">
            {dict.finalCta.title}
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">
            {dict.finalCta.subtitle}
          </p>

          <div className="mt-8 w-full">
            <InstallCommandBar hasStableRelease={releases.hasStableRelease} />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://github.com/budicuy/dolphin-launcher"
              target="_blank"
              rel="noreferrer"
              className="dolphin-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(160,32,240,0.7)] transition-opacity hover:opacity-95"
            >
              <GithubLogo size={18} weight="bold" />
              <span>{dict.finalCta.githubButton}</span>
            </a>

            <a
              href={releases.launcherReleaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-hairline-strong bg-obsidian-850/90 px-5 py-2.5 text-sm font-semibold text-ink-50 transition-colors hover:border-brand-purple/60 hover:bg-obsidian-800"
            >
              <span>{dict.finalCta.releasesButton}</span>
              <ArrowUpRight size={16} weight="bold" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
