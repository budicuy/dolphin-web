"use client";

import { GithubLogo, List, X } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";
import {
  LOGO_BURST_EVENT,
  LOGO_WARP_EVENT,
  LOGO_WARP_THRESHOLD,
  type LogoBurstDetail,
  type LogoWarpDetail,
} from "@/components/ui/logo-warp-controller";
import type { Locale } from "@/lib/i18n";

export function Navbar() {
  const { locale, setLocale, dict } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoDocked, setLogoDocked] = useState(false);
  const [navBurstKey, setNavBurstKey] = useState(0);

  useEffect(() => {
    setLogoDocked(window.scrollY > LOGO_WARP_THRESHOLD);

    const onWarp = (e: Event) => {
      const detail = (e as CustomEvent<LogoWarpDetail>).detail;
      setLogoDocked(detail.docked);
    };

    const onBurst = (e: Event) => {
      const detail = (e as CustomEvent<LogoBurstDetail>).detail;
      if (detail.target === "nav") {
        setNavBurstKey((prev) => prev + 1);
      }
    };

    window.addEventListener(LOGO_WARP_EVENT, onWarp);
    window.addEventListener(LOGO_BURST_EVENT, onBurst);
    return () => {
      window.removeEventListener(LOGO_WARP_EVENT, onWarp);
      window.removeEventListener(LOGO_BURST_EVENT, onBurst);
    };
  }, []);

  const navItems = [
    { id: "hero", label: dict.nav.overview },
    { id: "games", label: dict.nav.games },
    { id: "interface", label: dict.nav.interface },
    { id: "engine", label: dict.nav.engine },
    { id: "proton", label: dict.nav.proton },
    { id: "hud", label: dict.nav.hud },
  ] as const;

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[49px] w-full border-b border-line bg-bg/95 backdrop-blur-sm xl:pr-[42px]">
      <div className="mx-auto flex h-full max-w-[1280px] items-stretch justify-between border-x border-line">
        <button
          type="button"
          onClick={() => handleNavigate("hero")}
          aria-label="Dolphin Launcher"
          tabIndex={logoDocked ? 0 : -1}
          className={`flex shrink-0 items-center px-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-ink ${
            logoDocked
              ? "cursor-pointer hover:bg-bg-raised"
              : "pointer-events-none"
          }`}
        >
          <span
            data-logo-anchor="nav"
            className="relative block aspect-[704/264] w-[86px]"
          >
            <span
              className={`relative block h-full w-full ${
                logoDocked ? "logo-nav-arrive" : "logo-nav-hidden"
              }`}
            >
              <Image
                src="/images/brand/logo-horizontal.png"
                alt="Dolphin Launcher"
                width={128}
                height={48}
                priority
                className="h-full w-full object-contain"
              />
              {logoDocked ? (
                <span
                  aria-hidden="true"
                  className="logo-nav-eye-twinkle pointer-events-none absolute"
                  style={{ left: "12.2%", top: "73.2%" }}
                >
                  <svg
                    viewBox="0 0 100 100"
                    width="100%"
                    height="100%"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="24"
                      fill="#f33ce9"
                      opacity="0.45"
                    />
                    <path
                      d="M50 4 C52 38 62 48 96 50 C62 52 52 62 50 96 C48 62 38 52 4 50 C38 48 48 38 50 4 Z"
                      fill="#ffffff"
                    />
                  </svg>
                </span>
              ) : null}
            </span>

            {/* Live-Anchored Star-Warp Arrival Burst locked 100% to Navbar Eye */}
            {navBurstKey > 0 ? (
              <span
                key={navBurstKey}
                aria-hidden="true"
                className="pointer-events-none absolute z-20 h-0 w-0"
                style={{ left: "12.2%", top: "73.2%" }}
              >
                <span className="logo-warp-ring logo-warp-ring-sm" />
                <span className="logo-warp-ring logo-warp-ring-2 logo-warp-ring-sm" />
                <span className="logo-warp-slash logo-warp-slash-sm" />
                <span className="logo-warp-star logo-warp-star-sm">
                  <svg
                    viewBox="0 0 100 100"
                    width="100%"
                    height="100%"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="24"
                      fill="#f33ce9"
                      opacity="0.45"
                    />
                    <path
                      d="M50 4 C52 38 62 48 96 50 C62 52 52 62 50 96 C48 62 38 52 4 50 C38 48 48 38 50 4 Z"
                      fill="#ffffff"
                    />
                  </svg>
                </span>
              </span>
            ) : null}
          </span>
        </button>

        <nav
          aria-label="Primary"
          className="hidden items-stretch divide-x divide-line border-x border-line lg:flex"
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
