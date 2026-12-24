"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";
import { CornerStar } from "@/components/ui/corner-star";

export function Footer() {
  const { dict } = useLocale();

  const sectionLinks = [
    { id: "hero", label: dict.nav.overview },
    { id: "games", label: dict.nav.games },
    { id: "interface", label: dict.nav.interface },
    { id: "engine", label: dict.nav.engine },
    { id: "proton", label: dict.nav.proton },
    { id: "install", label: dict.nav.install },
    { id: "changelog", label: dict.changelog.footerNavLabel },
  ] as const;

  return (
    <footer className="section-star-zone section-fuchsia-wash border-t border-line bg-bg">
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <CornerStar position="tl" />
        <CornerStar position="tr" />
        <CornerStar position="bl" />
        <CornerStar position="br" />
        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
          <div className="bg-bg/85 p-6 md:p-8">
            <div className="flex items-center">
              <Image
                src="/images/brand/logo-horizontal.png"
                alt="Dolphin Launcher"
                width={160}
                height={60}
                className="h-10 w-auto object-contain object-left"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="bg-bg/85 p-6 md:p-8">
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

          <div className="bg-bg/85 p-6 md:p-8">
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
                  href="https://github.com/budicuy/dolphin-hud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink-strong"
                >
                  <GithubLogo size={15} weight="fill" aria-hidden="true" />
                  <span>{dict.footer.hudRepo}</span>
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

          <div className="bg-bg/85 p-6 md:p-8">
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
      </div>
    </footer>
  );
}
