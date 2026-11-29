"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";

export function Footer() {
  const { dict } = useLocale();

  const sectionLinks = [
    { id: "hero", label: dict.nav.overview },
    { id: "interface", label: dict.nav.interface },
    { id: "engine", label: dict.nav.engine },
    { id: "games", label: dict.nav.games },
    { id: "proton", label: dict.nav.proton },
    { id: "install", label: dict.nav.install },
  ] as const;

  return (
    <footer className="mx-auto max-w-[1280px] border-x border-t border-line bg-bg">
      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0 xl:grid-cols-4 xl:divide-x">
        <div className="p-6 md:border-r md:border-b md:border-line md:p-8 xl:border-r-0 xl:border-b-0">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand/dolphin-icon-512.png"
              alt="Dolphin Launcher"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <span className="font-display text-sm tracking-[0.08em] text-ink-strong uppercase">
              DOLPHIN
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {dict.footer.tagline}
          </p>
        </div>

        <div className="p-6 md:border-b md:border-line md:p-8 xl:border-b-0">
          <h3 className="hud-label text-faint">{dict.footer.navTitle}</h3>
          <ul className="mt-4 space-y-2">
            {sectionLinks.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm text-muted transition-colors hover:text-ink-strong"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 md:border-r md:border-line md:p-8 xl:border-r-0">
          <h3 className="hud-label text-faint">{dict.footer.reposTitle}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href="https://github.com/budicuy/dolphin-launcher"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink-strong"
              >
                <GithubLogo size={15} weight="fill" aria-hidden="true" />
                <span>{dict.footer.launcherRepo}</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/budicuy/dolphin-proton"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink-strong"
              >
                <GithubLogo size={15} weight="fill" aria-hidden="true" />
                <span>{dict.footer.protonRepo}</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/budicuy/dolphin-launcher/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink-strong"
              >
                <span>{dict.footer.releasesLink}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="p-6 md:p-8">
          <h3 className="hud-label text-faint">{dict.footer.specsTitle}</h3>
          <ul className="mt-4 space-y-2 font-mono text-xs text-muted">
            {dict.footer.specs.map((spec) => (
              <li key={spec} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 shrink-0 bg-accent-ink"
                />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-6 py-4 md:px-10">
        <span className="hud-label text-faint">{dict.footer.copyright}</span>
        <span className="hud-label text-faint">
          {dict.footer.license} · RUST + GPUI
        </span>
      </div>
    </footer>
  );
}
