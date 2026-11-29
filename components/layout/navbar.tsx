"use client";

import { GithubLogo, List, X } from "@phosphor-icons/react";
import Image from "next/image";
import { useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";
import type { Locale } from "@/lib/i18n";

export function Navbar() {
  const { locale, setLocale, dict } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: "hero", label: dict.nav.overview },
    { id: "interface", label: dict.nav.interface },
    { id: "engine", label: dict.nav.engine },
    { id: "games", label: dict.nav.games },
    { id: "proton", label: dict.nav.proton },
  ] as const;

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-50 h-[49px] w-full border-b border-line bg-bg/95 backdrop-blur-sm xl:pr-[60px]">
      <div className="mx-auto flex h-full max-w-[1280px] items-stretch justify-between border-x border-line">
        <button
          type="button"
          onClick={() => handleNavigate("hero")}
          className="flex shrink-0 items-center gap-2.5 border-r border-line px-4 text-left transition-colors hover:bg-bg-raised focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-ink"
        >
          <Image
            src="/images/brand/dolphin-icon-512.png"
            alt="Dolphin Launcher"
            width={24}
            height={24}
            priority
            className="h-6 w-6 object-contain"
          />
          <span className="font-display text-[13px] tracking-[0.08em] text-ink-strong uppercase">
            DOLPHIN
          </span>
        </button>

        <nav
          aria-label="Primary"
          className="hidden items-stretch divide-x divide-line border-r border-line lg:flex"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className="hud-label invert-block flex items-center px-4 text-muted"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-stretch">
          <fieldset
            aria-label="Language"
            className="m-0 flex items-stretch divide-x divide-line border-0 border-l border-line p-0"
          >
            {(["en", "id"] as const).map((code: Locale) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  className={`hud-label rounded-none px-3 transition-colors ${
                    active
                      ? "bg-invert-bg text-invert-fg"
                      : "text-muted hover:text-ink-strong"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </fieldset>

          <a
            href="https://github.com/budicuy/dolphin-launcher"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.nav.github}
            className="invert-block hidden items-center justify-center border-l border-line px-3.5 text-muted sm:inline-flex"
          >
            <GithubLogo size={17} weight="fill" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => handleNavigate("install")}
            className="hud-label hidden h-full items-center border-l border-line bg-invert-bg px-5 text-invert-fg transition-colors hover:bg-accent hover:text-ink-strong sm:inline-flex"
          >
            {dict.nav.install}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="invert-block inline-flex items-center justify-center border-l border-line px-3.5 text-ink-strong lg:hidden"
          >
            {mobileOpen ? (
              <X size={18} weight="bold" aria-hidden="true" />
            ) : (
              <List size={18} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-b border-line bg-bg-sunken lg:hidden">
          <div className="mx-auto max-w-[1280px] border-x border-line">
            <div className="flex flex-col divide-y divide-line">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className="hud-label invert-block flex items-center justify-between px-6 py-3.5 text-left text-ink"
                >
                  <span>{item.label}</span>
                  <span className="text-faint">→</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 divide-x divide-line border-t border-line">
              <a
                href="https://github.com/budicuy/dolphin-launcher"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="hud-label invert-block flex items-center justify-center gap-2 py-3.5 text-ink"
              >
                <GithubLogo size={15} weight="fill" aria-hidden="true" />
                <span>{dict.nav.github}</span>
              </a>
              <button
                type="button"
                onClick={() => handleNavigate("install")}
                className="hud-label flex items-center justify-center bg-invert-bg py-3.5 text-invert-fg transition-colors hover:bg-accent hover:text-ink-strong"
              >
                {dict.nav.install}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
