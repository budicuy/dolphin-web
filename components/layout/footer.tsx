"use client";

import { ArrowUpRight, GithubLogo, Scales } from "@phosphor-icons/react";
import Image from "next/image";
import { useLocale } from "@/components/providers/app-providers";

export function Footer() {
  const { dict } = useLocale();

  return (
    <footer className="border-t border-hairline-subtle bg-obsidian-950/90">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3.5">
              <div className="dolphin-glow relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-purple/40 bg-obsidian-900/90 p-1.5">
                <Image
                  src="/images/brand/dolphin-icon-512.png"
                  alt="Dolphin Launcher emblem"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-base font-semibold tracking-tight text-ink-50">
                  Dolphin Launcher
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-500">
                  <Scales size={13} aria-hidden="true" />
                  {dict.footer.license}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-300">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                {dict.footer.linksTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://github.com/budicuy/dolphin-launcher"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink-300 transition-colors hover:text-ink-50"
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
                    className="inline-flex items-center gap-1.5 text-ink-300 transition-colors hover:text-ink-50"
                  >
                    <GithubLogo size={15} weight="fill" aria-hidden="true" />
                    <span>{dict.footer.protonRepo}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-500">
                {dict.footer.projectTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://github.com/budicuy/dolphin-launcher/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-300 transition-colors hover:text-ink-50"
                  >
                    <span>{dict.footer.releasesLink}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/budicuy/dolphin-launcher/blob/main/LICENSE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-300 transition-colors hover:text-ink-50"
                  >
                    <span>MIT License</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-hairline-subtle pt-6 text-xs text-ink-500">
          {dict.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
