"use client";

import {
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { CornerStar } from "@/components/ui/corner-star";
import { SMOOTH_EASE } from "@/lib/motion";
import { TOUR_SLIDES } from "@/lib/screenshots";

const GLASS_SHEEN_STYLE = {
  top: "-25%",
  bottom: "-25%",
  left: "0%",
  width: "36%",
  transform: "translate3d(-150%, 0, 0) skewX(-22deg)",
  background:
    "linear-gradient(105deg, transparent 0%, rgba(243, 60, 233, 0.16) 24%, rgba(255, 255, 255, 0.34) 46%, rgba(255, 255, 255, 0.5) 52%, rgba(243, 60, 233, 0.24) 72%, transparent 100%)",
  filter: "blur(1px)",
} as const;

const SILKY_EASE = [0.16, 1, 0.3, 1] as const;

const STAR_PATH =
  "M16 1 C17.1 12.2 19.8 14.9 31 16 C19.8 17.1 17.1 19.8 16 31 C14.9 19.8 12.2 17.1 1 16 C12.2 14.9 14.9 12.2 16 1 Z";

const TOTAL_SLIDES = TOUR_SLIDES.length;
const TOTAL_LABEL = String(TOTAL_SLIDES).padStart(2, "0");

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

function StaticAccentStar() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="h-[11px] w-[11px] shrink-0 opacity-100"
      style={{ filter: "drop-shadow(0 0 8px #f33ce9)" }}
    >
      <path d={STAR_PATH} fill="#ffffff" />
    </svg>
  );
}

export function ScreenshotTour() {
  const { dict } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const thumbsRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLSpanElement | null>(null);
  const lightboxSheenRef = useRef<HTMLSpanElement | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const hasMountedRef = useRef(false);

  const activeSlide = TOUR_SLIDES[activeIndex] ?? TOUR_SLIDES[0];
  const activeCopy = dict.tour.slides[activeSlide.id];
  const activeLightboxSlide =
    lightboxIndex !== null ? (TOUR_SLIDES[lightboxIndex] ?? null) : null;
  const activeLightboxCopy = activeLightboxSlide
    ? dict.tour.slides[activeLightboxSlide.id]
    : null;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const runSheenElement = useCallback(
    (sheen: HTMLSpanElement | null) => {
      if (reducedMotion || !sheen) return;
      for (const anim of sheen.getAnimations()) anim.cancel();
      const anim = sheen.animate(
        [
          { opacity: 0, transform: "translate3d(-150%, 0, 0) skewX(-22deg)" },
          {
            opacity: 0.95,
            offset: 0.22,
            transform: "translate3d(-15%, 0, 0) skewX(-22deg)",
          },
          {
            opacity: 0.85,
            offset: 0.72,
            transform: "translate3d(265%, 0, 0) skewX(-22deg)",
          },
          { opacity: 0, transform: "translate3d(420%, 0, 0) skewX(-22deg)" },
        ],
        {
          duration: 950,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        },
      );
      anim.onfinish = () => anim.cancel();
    },
    [reducedMotion],
  );

  const triggerSheen = useCallback(() => {
    runSheenElement(sheenRef.current);
  }, [runSheenElement]);

  const triggerLightboxSheen = useCallback(() => {
    runSheenElement(lightboxSheenRef.current);
  }, [runSheenElement]);

  const scrollActiveThumbIntoCenter = useCallback(
    (index: number) => {
      const rail = thumbsRef.current;
      if (!rail || rail.scrollWidth <= rail.clientWidth) return;
      const btn = rail.children[index] as HTMLElement | undefined;
      if (!btn) return;
      const railRect = rail.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const delta =
        btnRect.left - railRect.left - railRect.width / 2 + btnRect.width / 2;
      const maxLeft = rail.scrollWidth - rail.clientWidth;
      rail.scrollTo({
        left: Math.max(0, Math.min(rail.scrollLeft + delta, maxLeft)),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion],
  );

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized =
        ((nextIndex % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
      setActiveIndex(normalized);
      if (hasMountedRef.current) {
        triggerSheen();
      }
    },
    [triggerSheen],
  );

  const stepSlide = useCallback(
    (direction: -1 | 1) => {
      setActiveIndex(
        (prev) => (prev + direction + TOTAL_SLIDES) % TOTAL_SLIDES,
      );
      triggerSheen();
    },
    [triggerSheen],
  );

  const stepLightbox = useCallback(
    (direction: -1 | 1) => {
      if (lightboxIndex === null) return;
      const next = (lightboxIndex + direction + TOTAL_SLIDES) % TOTAL_SLIDES;
      setLightboxIndex(next);
      setActiveIndex(next);
      triggerLightboxSheen();
    },
    [lightboxIndex, triggerLightboxSheen],
  );

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      scrollActiveThumbIntoCenter(activeIndex);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeIndex, scrollActiveThumbIntoCenter]);

  useEffect(() => {
    const onResize = () => {
      scrollActiveThumbIntoCenter(activeIndex);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex, scrollActiveThumbIntoCenter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, stepLightbox]);

  const handleStageKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepSlide(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepSlide(1);
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as Element | null)?.closest("button")) return;
    swipeStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const dx = event.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(dx) > 40) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="interface"
      className="section-star-zone section-fuchsia-wash border-t border-line"
    >
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <CornerStar position="tl" />
        <CornerStar position="tr" />
        <ChapterBar
          code={dict.tour.chapterCode}
          title={dict.tour.chapterTitle}
          meta={dict.tour.chapterMeta}
        />

        {/* Section Header */}
        <div className="px-6 py-12 md:px-10 md:py-16">
          <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
            {dict.tour.titleLead}{" "}
            <span className="font-serif-editorial font-normal italic text-accent-ink">
              {dict.tour.titleAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {dict.tour.subtitle}
          </p>
        </div>

        {/* Filmstrip Stage + 10-Slide Thumbnail Rail */}
        <section
          aria-roledescription="carousel"
          aria-label={dict.tour.chapterTitle}
          onKeyDown={handleStageKeyDown}
          className="relative border-y border-line bg-bg-sunken"
        >
          {/* Top HUD Bar */}
          <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5 hud-label">
              <span className="shrink-0 text-accent-ink">
                {formatIndex(activeIndex)} / {TOTAL_LABEL}
              </span>
              <span className="truncate text-muted">{activeCopy.tabLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              aria-label={`${dict.tour.zoomButton} — ${activeCopy.title}`}
              className="invert-block inline-flex shrink-0 items-center gap-1.5 rounded-none border border-line-strong px-2.5 py-1 hud-label text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
            >
              <ArrowsOutSimple size={13} weight="bold" aria-hidden="true" />
              <span>{dict.tour.zoomButton}</span>
            </button>
          </div>

          {/* Sliding 16:9 Stage (Full 1920x1080 uncropped, subtle breathing room & ambient backdrop on desktop) */}
          <div
            className="relative overflow-hidden md:px-10 md:py-4 lg:px-14 lg:py-5"
            style={{
              backgroundColor: "#110b1c",
              backgroundImage:
                "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(243, 60, 233, 0.22), rgba(156, 29, 240, 0.08) 52%, transparent 80%), linear-gradient(rgba(243, 60, 233, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(243, 60, 233, 0.06) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 32px 32px, 32px 32px",
            }}
          >
            <div className="relative mx-auto max-w-[1140px]">
              <button
                type="button"
                onClick={() => stepSlide(-1)}
                aria-label={dict.tour.prevSlide}
                className="invert-block absolute top-1/2 left-1.5 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-none border border-line-strong bg-bg/85 text-ink-strong backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:left-3 sm:h-10 sm:w-10 md:-left-9 lg:-left-12"
              >
                <CaretLeft size={18} weight="bold" aria-hidden="true" />
              </button>

              <div
                className="relative aspect-video w-full overflow-hidden bg-bg-sunken touch-pan-y md:border md:border-line-strong md:shadow-[0_12px_40px_rgba(0,0,0,0.45),0_0_28px_rgba(243,60,233,0.16)]"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                  swipeStartXRef.current = null;
                }}
              >
                <motion.div
                  className="flex h-full will-change-transform"
                  animate={{ x: `-${activeIndex * 100}%` }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.68, ease: SILKY_EASE }
                  }
                >
                  {TOUR_SLIDES.map((slide, index) => {
                    const copy = dict.tour.slides[slide.id];
                    return (
                      <div
                        key={slide.id}
                        className="relative h-full w-full shrink-0"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(index)}
                          aria-label={`${dict.tour.zoomButton}: ${copy.title}`}
                          className="block h-full w-full cursor-zoom-in rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-ink"
                        >
                          <Image
                            src={slide.image}
                            alt={copy.title}
                            width={1920}
                            height={1080}
                            priority={index === 0}
                            sizes="(max-width: 768px) 100vw, 1140px"
                            draggable={false}
                            className="h-full w-full select-none object-cover"
                          />
                        </button>
                      </div>
                    );
                  })}
                </motion.div>

                <span
                  ref={sheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute z-[8] opacity-0"
                  style={GLASS_SHEEN_STYLE}
                />
              </div>

              <button
                type="button"
                onClick={() => stepSlide(1)}
                aria-label={dict.tour.nextSlide}
                className="invert-block absolute top-1/2 right-1.5 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-none border border-line-strong bg-bg/85 text-ink-strong backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:right-3 sm:h-10 sm:w-10 md:-right-9 lg:-right-12"
              >
                <CaretRight size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Fuchsia Progress Hairline */}
          <div className="h-[2px] w-full overflow-hidden bg-accent-ink/15">
            <motion.div
              className="h-full bg-accent-ink"
              style={{ boxShadow: "0 0 10px #f33ce9" }}
              animate={{
                width: `${((activeIndex + 1) / TOTAL_SLIDES) * 100}%`,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: SMOOTH_EASE }
              }
            />
          </div>

          {/* Centered Title Bar: single gradient rule + static bright stars + bold/italic serif accent */}
          <div className="flex min-h-[54px] items-center justify-center gap-3 overflow-hidden border-t border-line bg-bg px-4 py-3.5 sm:gap-3.5 sm:px-6">
            <span
              aria-hidden="true"
              className="h-px max-w-[240px] flex-1"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(243, 60, 233, 0.68))",
              }}
            />
            <StaticAccentStar />
            <div className="flex min-w-0 items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.h3
                  key={activeSlide.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                  className="whitespace-nowrap font-display text-[14.5px] font-bold tracking-[-0.01em] text-ink-strong sm:text-base"
                >
                  {activeCopy.titleAccent ? (
                    <>
                      {activeCopy.titleLead}{" "}
                      <span
                        className="font-serif-editorial font-normal italic text-accent-ink"
                        style={{
                          textShadow: "0 0 14px rgba(243, 60, 233, 0.35)",
                        }}
                      >
                        {activeCopy.titleAccent}
                      </span>
                    </>
                  ) : (
                    <span
                      className="font-serif-editorial font-normal italic text-accent-ink"
                      style={{
                        textShadow: "0 0 14px rgba(243, 60, 233, 0.35)",
                      }}
                    >
                      {activeCopy.titleLead}
                    </span>
                  )}
                </motion.h3>
              </AnimatePresence>
            </div>
            <StaticAccentStar />
            <span
              aria-hidden="true"
              className="h-px max-w-[240px] flex-1"
              style={{
                background:
                  "linear-gradient(90deg, rgba(243, 60, 233, 0.68), transparent)",
              }}
            />
          </div>

          {/* 10-Thumbnail Rail (horizontal auto-center on mobile, 5x2 on tablet, 10x1 on desktop) */}
          <div
            ref={thumbsRef}
            className="relative flex gap-px overflow-x-auto border-t border-line bg-line md:grid md:grid-cols-5 lg:grid-cols-10"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(243, 60, 233, 0.5) #07050c",
            }}
          >
            {TOUR_SLIDES.map((slide, index) => {
              const copy = dict.tour.slides[slide.id];
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`${formatIndex(index)} ${copy.title}`}
                  className="group relative flex w-[106px] shrink-0 flex-col overflow-hidden bg-bg-sunken text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-ink md:w-auto"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={slide.image}
                      alt={copy.tabLabel}
                      width={320}
                      height={180}
                      sizes="(max-width: 768px) 106px, (max-width: 1024px) 20vw, 128px"
                      className={`h-full w-full object-cover transition-[opacity,transform,filter] duration-300 ease-out ${
                        isActive
                          ? "scale-[1.03] opacity-100 saturate-[1.08]"
                          : "opacity-45 saturate-[0.65] group-hover:opacity-85 group-hover:saturate-95"
                      }`}
                    />
                  </div>
                  <div
                    className={`truncate border-t border-line px-1.5 py-1.5 font-mono text-[9px] tracking-[0.04em] uppercase transition-colors ${
                      isActive
                        ? "bg-[#1a1026] text-ink-strong"
                        : "bg-bg text-muted group-hover:text-ink"
                    }`}
                  >
                    {formatIndex(index)} {copy.tabLabel}
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-[border-color,box-shadow] duration-300"
                    style={{
                      border: isActive
                        ? "1.5px solid #f33ce9"
                        : "1.5px solid transparent",
                      boxShadow: isActive
                        ? "inset 0 0 14px rgba(243, 60, 233, 0.28)"
                        : "none",
                    }}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Sharp Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {activeLightboxSlide &&
            activeLightboxCopy &&
            lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setLightboxIndex(null)}
                role="dialog"
                aria-modal="true"
                aria-label={activeLightboxCopy.title}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  onClick={(event) => event.stopPropagation()}
                  className="relative flex w-full max-w-6xl flex-col rounded-none border border-line-strong bg-bg-sunken"
                >
                  {/* Lightbox Header */}
                  <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
                    <div className="min-w-0">
                      <span className="hud-label text-accent-ink">
                        {formatIndex(lightboxIndex)} / {TOTAL_LABEL} ·{" "}
                        {activeLightboxCopy.tabLabel}
                      </span>
                      <h3 className="truncate font-display text-base text-ink-strong sm:text-lg">
                        {activeLightboxCopy.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label={dict.tour.closeLightbox}
                      className="invert-block inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-line-strong bg-bg text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
                    >
                      <X size={18} weight="bold" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Full 1920x1080 Sliding Lightbox Track */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-none bg-bg-sunken touch-pan-y">
                    <motion.div
                      className="flex h-full will-change-transform"
                      initial={false}
                      animate={{ x: `-${lightboxIndex * 100}%` }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { duration: 0.68, ease: SILKY_EASE }
                      }
                    >
                      {TOUR_SLIDES.map((slide) => {
                        const copy = dict.tour.slides[slide.id];
                        return (
                          <div
                            key={slide.id}
                            className="relative h-full w-full shrink-0"
                          >
                            <Image
                              src={slide.image}
                              alt={copy.title}
                              width={1920}
                              height={1080}
                              sizes="95vw"
                              draggable={false}
                              className="h-full w-full select-none rounded-none object-contain"
                            />
                          </div>
                        );
                      })}
                    </motion.div>

                    <span
                      ref={lightboxSheenRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute z-[8] opacity-0"
                      style={GLASS_SHEEN_STYLE}
                    />

                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label={dict.tour.prevSlide}
                      className="invert-block absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-none border border-line-strong bg-bg-sunken/90 p-2 text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:left-3 sm:p-2.5"
                    >
                      <CaretLeft size={20} weight="bold" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label={dict.tour.nextSlide}
                      className="invert-block absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-none border border-line-strong bg-bg-sunken/90 p-2 text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink sm:right-3 sm:p-2.5"
                    >
                      <CaretRight size={20} weight="bold" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Bottom Caption */}
                  <div className="border-t border-line px-4 py-3">
                    <p className="text-xs leading-relaxed text-muted sm:text-sm">
                      {activeLightboxCopy.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
        </AnimatePresence>
      </div>
    </section>
  );
}
