"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let lenisInstance: Lenis | null = null;

export function scrollToSection(id: string): void {
  if (typeof window === "undefined") return;
  const cleanId = id.replace(/^#/, "");
  const target = document.getElementById(cleanId);
  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -49 });
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
    block: "start",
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

    const stopLenis = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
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
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    };

    const handlePreferenceChange = () => {
      if (mediaQuery.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    startLenis();
    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      stopLenis();
    };
  }, []);

  return <>{children}</>;
}
