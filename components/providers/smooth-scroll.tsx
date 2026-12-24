"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let lenisInstance: Lenis | null = null;
let wakeLenisRaf: (() => void) | null = null;

export function scrollToSection(id: string): void {
  if (typeof window === "undefined") return;
  const cleanId = id.replace(/^#/, "");
  const target = document.getElementById(cleanId);
  if (!target) return;

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const targetY =
    cleanId === "hero"
      ? 0
      : Math.max(
          0,
          Math.min(
            maxScroll,
            target.getBoundingClientRect().top + window.scrollY - 49,
          ),
        );

  if (lenisInstance) {
    wakeLenisRaf?.();
    lenisInstance.scrollTo(targetY);
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: targetY,
    behavior: reduced ? "auto" : "smooth",
  });
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId: number | null = null;
    let lastActiveTime = 0;

    const pauseRaf = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const stopLenis = () => {
      pauseRaf();
      wakeLenisRaf = null;
      if (lenisInstance) {
        lenisInstance.destroy();
        lenisInstance = null;
      }
    };

    const startLenis = () => {
      if (mediaQuery.matches) {
        stopLenis();
        return;
      }
      if (lenisInstance) return;

      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });
      lenisInstance = lenis;

      const raf = (time: number) => {
        if (document.hidden) {
          rafId = null;
          return;
        }
        lenis.raf(time);
        const stillMoving =
          Boolean(lenis.isScrolling) || Math.abs(lenis.velocity) > 0.01;
        if (stillMoving) {
          lastActiveTime = time;
          rafId = window.requestAnimationFrame(raf);
        } else if (time - lastActiveTime < 220) {
          rafId = window.requestAnimationFrame(raf);
        } else {
          rafId = null;
        }
      };

      let waking = false;

      const wake = () => {
        if (document.hidden || !lenisInstance || waking) return;
        const now = performance.now();
        lastActiveTime = now;
        if (rafId === null) {
          waking = true;
          rafId = window.requestAnimationFrame(raf);
          // Sync Lenis internal clock safely after rafId is set so scroll events cannot re-enter
          lenis.raf(now);
          waking = false;
        }
      };

      wakeLenisRaf = wake;
    };

    const handleWakeInput = () => {
      wakeLenisRaf?.();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.documentElement.classList.add("dolphin-tab-hidden");
        pauseRaf();
      } else {
        document.documentElement.classList.remove("dolphin-tab-hidden");
        // Resync Lenis clock cleanly on return without spinning idle RAF
        if (lenisInstance) {
          lenisInstance.raf(performance.now());
        }
      }
    };

    const handlePreferenceChange = () => {
      if (mediaQuery.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    const handleResize = () => {
      lenisInstance?.resize();
    };

    const bodyObserver = new ResizeObserver(handleResize);
    bodyObserver.observe(document.body);

    startLenis();
    handleVisibilityChange();

    window.addEventListener("wheel", handleWakeInput, { passive: true });
    window.addEventListener("touchstart", handleWakeInput, { passive: true });
    window.addEventListener("touchmove", handleWakeInput, { passive: true });
    window.addEventListener("keydown", handleWakeInput, { passive: true });
    window.addEventListener("scroll", handleWakeInput, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      bodyObserver.disconnect();
      document.documentElement.classList.remove("dolphin-tab-hidden");
      window.removeEventListener("wheel", handleWakeInput);
      window.removeEventListener("touchstart", handleWakeInput);
      window.removeEventListener("touchmove", handleWakeInput);
      window.removeEventListener("keydown", handleWakeInput);
      window.removeEventListener("scroll", handleWakeInput);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      stopLenis();
    };
  }, []);

  return <>{children}</>;
}
