"use client";

import {
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  GameController,
  Monitor,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import type { TourMode, TourSlideId } from "@/lib/i18n/types";
import { SMOOTH_EASE } from "@/lib/motion";
import { TOUR_SLIDES } from "@/lib/screenshots";

export function ScreenshotTour() {
  const { dict } = useLocale();
  const [mode, setMode] = useState<TourMode>("classic");
  const [activeSlideId, setActiveSlideId] =
    useState<TourSlideId>("classic-home");
  const [activePinIndex, setActivePinIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const modeSlides = TOUR_SLIDES.filter((slide) => slide.mode === mode);
  const activeSlide =
    TOUR_SLIDES.find((slide) => slide.id === activeSlideId) ?? modeSlides[0];
  const activeSlideIndexInAll = TOUR_SLIDES.findIndex(
    (slide) => slide.id === activeSlide.id,
  );
  const slideCopy = dict.tour.slides[activeSlide.id];

  const handleModeChange = (nextMode: TourMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    const firstOfMode = TOUR_SLIDES.find((slide) => slide.mode === nextMode);
    if (firstOfMode) {
      setActiveSlideId(firstOfMode.id);
      setActivePinIndex(0);
    }
  };

  const handleSlideSelect = (slideId: TourSlideId) => {
    const target = TOUR_SLIDES.find((slide) => slide.id === slideId);
    if (!target) return;
    setMode(target.mode);
    setActiveSlideId(target.id);
    setActivePinIndex(0);
  };

  const handleStepSlide = useCallback(
    (direction: -1 | 1) => {
      const nextIndex =
        (activeSlideIndexInAll + direction + TOUR_SLIDES.length) %
        TOUR_SLIDES.length;
      const nextSlide = TOUR_SLIDES[nextIndex];
      setMode(nextSlide.mode);
      setActiveSlideId(nextSlide.id);
      setActivePinIndex(0);
    },
    [activeSlideIndexInAll],
  );

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handleStepSlide(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleStepSlide(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, handleStepSlide]);

  return (
    <section
      id="interface"
      className="mx-auto max-w-[1280px] border-x border-line"
    >
      <ChapterBar
        code={dict.tour.chapterCode}
        title={dict.tour.chapterTitle}
        meta={dict.tour.chapterMeta}
      />

      {/* Section Header */}
      <div className="px-6 py-12 md:px-10 md:py-16">
        <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
          {dict.tour.titleLead}{" "}
          <span className="font-serif-editorial italic font-normal text-accent-ink">
            {dict.tour.titleAccent}
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {dict.tour.subtitle}
        </p>
      </div>

      {/* Sharp Control Bar: Mode Switcher + Slide Tabs */}
      <div className="border-y border-line bg-bg">
        <div
          role="tablist"
          aria-label="Interface Mode"
          className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0"
        >
          {(
            [
              {
                id: "classic" as const,
                code: "01",
                label: dict.tour.classicMode,
                Icon: Monitor,
              },
              {
                id: "gamepad" as const,
                code: "02",
                label: dict.tour.gamepadMode,
                Icon: GameController,
              },
            ] as const
          ).map(({ id, code, label, Icon }) => {
            const isSelected = mode === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleModeChange(id)}
                className={`flex items-center justify-between gap-3 rounded-none px-6 py-4 text-left hud-label transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
                  isSelected
                    ? "bg-invert-bg text-invert-fg"
                    : "bg-bg text-muted hover:bg-bg-raised hover:text-ink-strong"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={
                      isSelected ? "text-invert-fg" : "text-accent-ink"
                    }
                  >
                    {code}
                  </span>
                  <span>{label}</span>
                </span>
                <Icon size={18} weight="bold" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Slide Tabs */}
        <div
          role="tablist"
          aria-label="Screen Views"
          className="flex divide-x divide-line overflow-x-auto border-t border-line"
        >
          {modeSlides.map((slide, index) => {
            const isActive = slide.id === activeSlide.id;
            const copy = dict.tour.slides[slide.id];
            const slideCode = String(index + 1).padStart(2, "0");
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSlideSelect(slide.id)}
                className={`flex shrink-0 items-center gap-2 rounded-none border-b-2 px-4 py-3 whitespace-nowrap hud-label transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
                  isActive
                    ? "border-b-accent-ink bg-bg-raised text-ink-strong"
                    : "border-b-transparent text-muted hover:bg-bg-raised/60 hover:text-ink-strong"
                }`}
              >
                <span className="text-accent-ink">{slideCode}</span>
                <span>{copy.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width 1280px Sunken Stage */}
      <div className="bg-bg-sunken">
        {/* Technical Chrome Header Bar ABOVE Image */}
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 md:px-6">
          <span className="hud-label truncate text-muted">
            {dict.tour.slideLabel}{" "}
            {String(activeSlideIndexInAll + 1).padStart(2, "0")}/
            {String(TOUR_SLIDES.length).padStart(2, "0")} · 1600×900 ·{" "}
            {slideCopy.title}
          </span>
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={dict.tour.zoomButton}
            className="invert-block inline-flex shrink-0 items-center gap-1.5 rounded-none border border-line-strong px-3 py-1 hud-label text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
          >
            <ArrowsOutSimple size={14} weight="bold" aria-hidden="true" />
            <span>{dict.tour.zoomButton}</span>
          </button>
        </div>

        {/* 16:9 1600x900 Screenshot Stage with 3 Crosshair Pins */}
        <div className="relative aspect-video w-full overflow-hidden bg-bg-sunken">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              className="relative h-full w-full"
            >
              <Image
                src={activeSlide.image}
                alt={slideCopy.title}
                width={1600}
                height={900}
                priority={false}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="h-full w-full select-none object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {activeSlide.pins.map((pin, idx) => {
            const isActive = activePinIndex === idx;
            const pinCopy = slideCopy.pins[idx];
            const safeX = Math.min(95, Math.max(5, pin.xPercent));
            const safeY = Math.min(91, Math.max(8, pin.yPercent));
            return (
              <button
                key={`${activeSlide.id}-${pin.id}`}
                type="button"
                onClick={() => setActivePinIndex(idx)}
                aria-label={`${pin.number}. ${pinCopy.title}`}
                aria-pressed={isActive}
                style={{
                  left: `${safeX}%`,
                  top: `${safeY}%`,
                }}
                className={`absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-none font-mono text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink ${
                  isActive
                    ? "border border-ink-strong bg-accent text-ink-strong"
                    : "border border-line-strong bg-bg-sunken/90 text-ink-strong hover:bg-invert-bg hover:text-invert-fg"
                }`}
              >
                {String(pin.number).padStart(2, "0")}
              </button>
            );
          })}
        </div>

        {/* 3-Column Specification Strip Synced Bidirectionally with Pins */}
        <div className="grid grid-cols-1 gap-px border-t border-line bg-line md:grid-cols-3">
          {slideCopy.pins.map((pinCopy, idx) => {
            const isActive = activePinIndex === idx;
            const pinCode = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={`${activeSlide.id}-spec-${pinCode}`}
                type="button"
                onClick={() => setActivePinIndex(idx)}
                aria-pressed={isActive}
                className={`flex flex-col items-start gap-2 rounded-none border-t-2 p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink md:p-6 ${
                  isActive
                    ? "border-t-accent-ink bg-bg-raised"
                    : "border-t-transparent bg-bg hover:bg-bg-raised/60"
                }`}
              >
                <span className="hud-label text-accent-ink">{pinCode}</span>
                <span className="font-display text-base text-ink-strong">
                  {pinCopy.title}
                </span>
                <p className="text-sm leading-relaxed text-muted">
                  {pinCopy.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sharp Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={slideCopy.title}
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
                    {activeSlide.mode === "classic"
                      ? dict.tour.classicMode
                      : dict.tour.gamepadMode}{" "}
                    · {String(activeSlideIndexInAll + 1).padStart(2, "0")}/
                    {String(TOUR_SLIDES.length).padStart(2, "0")}
                  </span>
                  <h3 className="truncate font-display text-base text-ink-strong sm:text-lg">
                    {slideCopy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label={dict.tour.closeLightbox}
                  className="invert-block inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-line-strong bg-bg text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
                >
                  <X size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>

              {/* 1600x900 Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-bg-sunken">
                <Image
                  src={activeSlide.image}
                  alt={slideCopy.title}
                  width={1600}
                  height={900}
                  priority
                  sizes="95vw"
                  className="h-full w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() => handleStepSlide(-1)}
                  aria-label={dict.tour.prevSlide}
                  className="invert-block absolute top-1/2 left-3 -translate-y-1/2 rounded-none border border-line-strong bg-bg-sunken/90 p-2.5 text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
                >
                  <CaretLeft size={20} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepSlide(1)}
                  aria-label={dict.tour.nextSlide}
                  className="invert-block absolute top-1/2 right-3 -translate-y-1/2 rounded-none border border-line-strong bg-bg-sunken/90 p-2.5 text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
                >
                  <CaretRight size={20} weight="bold" aria-hidden="true" />
                </button>
              </div>

              {/* Bottom Caption */}
              <div className="border-t border-line px-4 py-3">
                <p className="text-xs leading-relaxed text-muted sm:text-sm">
                  {slideCopy.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
