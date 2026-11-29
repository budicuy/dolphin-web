"use client";

import { DownloadSimple, GithubLogo, List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import type { Locale } from "@/lib/i18n";
import { ISLAND_SPRING } from "@/lib/motion";

export function Navbar() {
  const { locale, setLocale, dict } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#showcase", label: dict.nav.showcase },
    { href: "#features", label: dict.nav.features },
    { href: "#games", label: dict.nav.games },
    { href: "#install", label: dict.nav.install },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary"
          className="glass-panel flex items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5"
        >
          <a
            href="#top"
            className="flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
          >
            <Image
              src="/images/brand/logo-horizontal.png"
              alt="Dolphin Launcher"
              width={128}
              height={48}
              priority
              className="h-9 w-auto"
            />
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-300 transition-colors hover:bg-white/5 hover:text-ink-50"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <fieldset
              aria-label="Language"
              className="m-0 inline-flex items-center rounded-full border border-hairline-subtle bg-obsidian-950/80 p-0.5"
            >
              {(["en", "id"] as const).map((code: Locale) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLocale(code)}
                    aria-pressed={active}
                    className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] font-medium uppercase transition-colors ${
                      active ? "text-ink-50" : "text-ink-500 hover:text-ink-300"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="nav-lang-pill"
                        transition={ISLAND_SPRING}
                        className="dolphin-gradient-bg absolute inset-0 rounded-full"
                      />
                    ) : null}
                    <span className="relative z-10">{code}</span>
                  </button>
                );
              })}
            </fieldset>

            <a
              href="https://github.com/budicuy/dolphin-launcher"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.nav.github}
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-hairline-subtle bg-obsidian-900/80 text-ink-300 transition-colors hover:border-hairline-strong hover:text-ink-50 sm:inline-flex"
            >
              <GithubLogo size={17} weight="fill" aria-hidden="true" />
            </a>

            <a
              href="#install"
              className="dolphin-gradient-bg hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <DownloadSimple size={15} weight="bold" aria-hidden="true" />
              <span>{dict.nav.install}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline-subtle bg-obsidian-900/80 text-ink-50 md:hidden"
            >
              {mobileOpen ? (
                <X size={17} weight="bold" aria-hidden="true" />
              ) : (
                <List size={17} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-2xl border border-white/15 bg-obsidian-950/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClickCapture={closeMobile}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-300 transition-colors hover:bg-white/5 hover:text-ink-50"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-hairline-subtle pt-3">
                <a
                  href="https://github.com/budicuy/dolphin-launcher"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClickCapture={closeMobile}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-hairline-subtle bg-obsidian-900/80 px-3 py-2 text-xs font-medium text-ink-50"
                >
                  <GithubLogo size={16} weight="fill" aria-hidden="true" />
                  <span>{dict.nav.github}</span>
                </a>
                <a
                  href="#install"
                  onClickCapture={closeMobile}
                  className="dolphin-gradient-bg inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white"
                >
                  <DownloadSimple size={16} weight="bold" aria-hidden="true" />
                  <span>{dict.nav.install}</span>
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
