"use client";

import {
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  Desktop,
  GameController,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import type { TourMode, TourSlideId } from "@/lib/i18n/types";
import {
  fadeUpVariant,
  ISLAND_SPRING,
  SMOOTH_EASE,
  viewportOnce,
} from "@/lib/motion";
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
  const activeSlideIndexInMode = modeSlides.findIndex(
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
      id="showcase"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <SectionHeader
          eyebrow={dict.tour.eyebrow}
          title={dict.tour.title}
          subtitle={dict.tour.subtitle}
          align="center"
        />
      </motion.div>

      {/* Mode Switcher + Screen Tabs */}
      <div className="mt-10 flex flex-col items-center gap-4">
        <div
          role="tablist"
          aria-label="Interface Mode"
          className="inline-flex items-center gap-1 rounded-full border border-hairline-subtle bg-obsidian-900/90 p-1.5 shadow-lg"
        >
          {(
            [
              {
                id: "classic" as const,
                label: dict.tour.classicMode,
                Icon: Desktop,
              },
              {
                id: "gamepad" as const,
                label: dict.tour.gamepadMode,
                Icon: GameController,
              },
            ] as const
          ).map(({ id, label, Icon }) => {
            const isSelected = mode === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleModeChange(id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                  isSelected ? "text-ink-50" : "text-ink-300 hover:text-ink-50"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="tour-mode"
                    transition={ISLAND_SPRING}
                    className="dolphin-gradient-bg absolute inset-0 rounded-full shadow-md"
                  />
                )}
                <Icon
                  size={18}
                  weight="duotone"
                  className="relative z-10 shrink-0"
                />
                <span className="relative z-10 whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Screen Tabs for Active Mode */}
        <div
          role="tablist"
          aria-label="Screen Views"
          className="flex max-w-full flex-wrap items-center justify-center gap-2"
        >
          {modeSlides.map((slide, index) => {
            const isActive = slide.id === activeSlide.id;
            const copy = dict.tour.slides[slide.id];
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSlideSelect(slide.id)}
                className={`relative rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                  isActive
                    ? "border-brand-purple/70 bg-obsidian-800 text-ink-50 shadow-[0_0_20px_-6px_rgba(143,85,245,0.5)]"
                    : "border-hairline-subtle bg-obsidian-900/60 text-ink-300 hover:border-hairline-strong hover:text-ink-50"
                }`}
              >
                <span className="mr-1.5 font-mono text-[11px] text-ink-500">
                  0{index + 1}
                </span>
                {copy.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Screenshot + Synchronized Inspector */}
      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* 8-col Screenshot Frame */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-hairline-strong bg-obsidian-900 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            {/* Slim Frame Header Bar (keeps Zoom button clear of all 24 pins) */}
            <div className="flex items-center justify-between gap-3 border-b border-hairline-subtle bg-obsidian-950/90 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="shrink-0 rounded-full border border-brand-purple/40 bg-brand-purple/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-purple">
                  {activeSlide.mode === "classic"
                    ? dict.tour.classicMode
                    : dict.tour.gamepadMode}
                </span>
                <span className="truncate text-xs font-medium text-ink-300 sm:text-sm">
                  {slideCopy.tabLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label={dict.tour.zoomHint}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-hairline-strong bg-obsidian-900 px-2.5 py-1 text-xs font-medium text-ink-50 transition-colors hover:border-brand-purple hover:bg-obsidian-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple"
              >
                <ArrowsOutSimple size={14} weight="bold" />
                <span>{dict.tour.zoomHint}</span>
              </button>
            </div>

            <div className="group relative aspect-video w-full overflow-hidden bg-obsidian-900">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeSlide.image}
                    alt={slideCopy.title}
                    width={1600}
                    height={900}
                    priority={false}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="h-full w-full select-none object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle vignette for pin readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20" />

              {/* 3 Numbered Hotspot Pins */}
              {activeSlide.pins.map((pin, idx) => {
                const isActive = activePinIndex === idx;
                const pinCopy = slideCopy.pins[idx];
                const safeX = Math.min(95.5, Math.max(4.5, pin.xPercent));
                const safeY = Math.min(92, Math.max(7.5, pin.yPercent));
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
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
                  >
                    {/* Soft Pulse Ring */}
                    <motion.span
                      aria-hidden="true"
                      animate={
                        isActive
                          ? { scale: [1, 1.75, 1], opacity: [0.75, 0, 0.75] }
                          : { scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }
                      }
                      transition={{
                        duration: isActive ? 1.8 : 2.6,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                      className={`pointer-events-none absolute inset-0 rounded-full ${
                        isActive ? "bg-brand-magenta/60" : "bg-brand-purple/45"
                      }`}
                    />

                    <span
                      className={`relative flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-transform duration-200 sm:h-8 sm:w-8 sm:text-sm ${
                        isActive
                          ? "dolphin-gradient-bg dolphin-glow scale-110 text-white ring-2 ring-white/80"
                          : "border border-white/40 bg-obsidian-950/90 text-ink-50 hover:scale-105 hover:border-brand-purple"
                      }`}
                    >
                      {pin.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4-col Inspector Panel */}
        <aside className="glass-panel rounded-2xl p-5 sm:p-6 lg:col-span-4">
          <div className="flex items-center justify-between gap-2 border-b border-hairline-subtle pb-3">
            <span className="font-mono text-xs uppercase tracking-wider text-brand-purple">
              {dict.tour.inspectorTitle}
            </span>
            <span className="rounded-md bg-obsidian-800 px-2 py-0.5 font-mono text-xs text-ink-300">
              {activeSlideIndexInMode + 1} / {modeSlides.length}
            </span>
          </div>

          <h3 className="mt-4 text-lg font-semibold leading-snug text-ink-50">
            {slideCopy.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-300">
            {slideCopy.description}
          </p>

          {/* 3 Synchronized Callout Cards */}
          <div className="mt-5 flex flex-col gap-3">
            {slideCopy.pins.map((pinCopy, idx) => {
              const isActive = activePinIndex === idx;
              const pinNumber = idx + 1;
              return (
                <button
                  key={`${activeSlide.id}-callout-${pinNumber}`}
                  type="button"
                  onClick={() => setActivePinIndex(idx)}
                  className={`relative w-full overflow-hidden rounded-xl border p-3.5 text-left transition-all ${
                    isActive
                      ? "border-brand-purple/65 bg-obsidian-800/85 shadow-[0_8px_24px_-10px_rgba(143,85,245,0.4)]"
                      : "border-hairline-subtle bg-obsidian-900/55 hover:border-hairline-strong hover:bg-obsidian-850/75"
                  }`}
                >
                  {/* Purple-Magenta Accent Bar on Active */}
                  <span
                    aria-hidden="true"
                    className={`dolphin-gradient-bg absolute top-0 bottom-0 left-0 w-1 transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isActive
                          ? "dolphin-gradient-bg text-white"
                          : "border border-hairline-strong bg-obsidian-950 text-ink-300"
                      }`}
                    >
                      {pinNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-ink-50">
                        {pinCopy.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-300">
                        {pinCopy.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Fullscreen 1600x900 Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={slideCopy.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex w-full max-w-6xl flex-col gap-3 rounded-2xl border border-hairline-strong bg-obsidian-950/95 p-3 shadow-2xl sm:p-4"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-3 px-1">
                <div className="min-w-0">
                  <span className="font-mono text-xs text-brand-purple">
                    {activeSlide.mode === "classic"
                      ? dict.tour.classicMode
                      : dict.tour.gamepadMode}{" "}
                    · {activeSlideIndexInAll + 1} / {TOUR_SLIDES.length}
                  </span>
                  <h4 className="truncate text-sm font-semibold text-ink-50 sm:text-base">
                    {slideCopy.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label={dict.tour.closeLightbox}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hairline-subtle bg-obsidian-900 text-ink-300 transition-colors hover:border-hairline-strong hover:text-ink-50"
                >
                  <X size={18} weight="bold" />
                </button>
              </div>

              {/* 1600x900 Image */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-hairline-subtle bg-obsidian-900">
                <Image
                  src={activeSlide.image}
                  alt={slideCopy.title}
                  width={1600}
                  height={900}
                  priority
                  sizes="95vw"
                  className="h-full w-full object-contain"
                />

                {/* Prev / Next Overlay Controls */}
                <button
                  type="button"
                  onClick={() => handleStepSlide(-1)}
                  aria-label={dict.tour.prevSlide}
                  className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-hairline-strong bg-obsidian-950/80 p-2.5 text-ink-50 backdrop-blur-md transition-colors hover:border-brand-purple hover:bg-obsidian-900"
                >
                  <CaretLeft size={20} weight="bold" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepSlide(1)}
                  aria-label={dict.tour.nextSlide}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-hairline-strong bg-obsidian-950/80 p-2.5 text-ink-50 backdrop-blur-md transition-colors hover:border-brand-purple hover:bg-obsidian-900"
                >
                  <CaretRight size={20} weight="bold" />
                </button>
              </div>

              {/* Bottom Caption */}
              <p className="px-1 text-xs leading-relaxed text-ink-300 sm:text-sm">
                {slideCopy.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
