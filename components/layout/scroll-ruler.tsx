"use client";

import { ArrowUp } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";
import type { ChapterId } from "@/lib/i18n";

const SCALE_TICKS = Array.from({ length: 21 }, (_, idx) => idx * 5);

export function ScrollRuler() {
  const { dict } = useLocale();
  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState<ChapterId>("hero");

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollY / docHeight) * 100)))
          : 0;
      setProgress(pct);

      const offsetTrigger = scrollY + window.innerHeight * 0.32;
      let current: ChapterId = "hero";
      for (const chapter of dict.ruler.chapters) {
        const el = document.getElementById(chapter.id);
        if (el && el.offsetTop <= offsetTrigger) {
          current = chapter.id;
        }
      }
      setActiveChapter(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [dict.ruler.chapters]);

  const formattedProgress = `${String(progress).padStart(3, "0")}%`;

  return (
    <aside
      aria-label="Page scroll ruler"
      className="fixed top-[49px] right-0 bottom-0 z-40 hidden w-[60px] flex-col justify-between border-l border-line bg-bg/90 py-4 backdrop-blur-sm xl:flex"
    >
      <div className="flex flex-col items-center gap-1 border-b border-line pb-3">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-accent-ink">
          {formattedProgress}
        </span>
        <span className="font-mono text-[9px] tracking-widest text-faint">
          DEPTH
        </span>
      </div>

      <div className="relative my-3 flex flex-1 flex-col items-center justify-between px-1.5">
        <div
          aria-hidden="true"
          className="pointer-events-none relative flex h-full w-full flex-col justify-between py-1"
        >
          {SCALE_TICKS.map((step) => {
            const isMajor = step % 10 === 0;
            return (
              <div
                key={step}
                className="flex w-full items-center justify-end gap-1"
              >
                {isMajor ? (
                  <span className="font-mono text-[8px] leading-none text-faint">
                    {String(step).padStart(3, "0")}
                  </span>
                ) : null}
                <span
                  className={`h-px bg-line-strong ${isMajor ? "w-2.5" : "w-1.5 opacity-55"}`}
                />
              </div>
            );
          })}

          <div
            className="absolute right-0 left-0 h-[2px] bg-accent-ink transition-[top] duration-75"
            style={{ top: `${progress}%` }}
          />
        </div>

        <nav
          aria-label="Chapter quick jump"
          className="mt-3 flex w-full flex-col gap-1 border-t border-line pt-3"
        >
          {dict.ruler.chapters.map((chapter) => {
            const isActive = activeChapter === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                title={chapter.label}
                aria-label={`${chapter.code} ${chapter.label}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => scrollToSection(chapter.id)}
                className={`flex h-6 w-full items-center justify-center rounded-none border font-mono text-[10px] font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-accent text-ink-strong"
                    : "border-transparent text-muted hover:border-line-strong hover:text-ink-strong"
                }`}
              >
                {chapter.code}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col items-center gap-1.5 border-t border-line pt-3">
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          aria-label="Back to top"
          title="Back to top"
          className="invert-block flex h-7 w-7 items-center justify-center rounded-none border border-line-strong text-muted"
        >
          <ArrowUp size={13} weight="bold" aria-hidden="true" />
        </button>
        <span className="font-mono text-[9px] tracking-widest text-faint">
          1280
        </span>
      </div>
    </aside>
  );
}
