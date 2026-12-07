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
import {
  blurRevealVariant,
  SMOOTH_EASE,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import { TOUR_SLIDES } from "@/lib/screenshots";

export function ScreenshotTour() {
  const { dict } = useLocale();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeLightboxSlide =
    lightboxIndex !== null ? (TOUR_SLIDES[lightboxIndex] ?? null) : null;
  const activeLightboxCopy = activeLightboxSlide
    ? dict.tour.slides[activeLightboxSlide.id]
    : null;

  const handleStepSlide = useCallback((direction: -1 | 1) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + direction + TOUR_SLIDES.length) % TOUR_SLIDES.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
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
  }, [lightboxIndex, handleStepSlide]);

  return (
    <section
      id="interface"
      className="section-fuchsia-wash border-t border-line"
    >
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <span aria-hidden="true" className="tick -top-[5px] -left-[5px] z-40" />
        <span
          aria-hidden="true"
          className="tick -top-[5px] -right-[5px] z-40"
        />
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

        {/* Sharp 2-Column Side-by-Side Showcase (No Tabs, No Pins, No Rounded Corners) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-px border-y border-line bg-line lg:grid-cols-2"
        >
          {TOUR_SLIDES.map((slide, index) => {
            const copy = dict.tour.slides[slide.id];
            const code = String(index + 1).padStart(2, "0");
            const modeLabel =
              slide.mode === "classic"
                ? dict.tour.classicMode
                : dict.tour.gamepadMode;
            const ModeIcon =
              slide.mode === "classic" ? Monitor : GameController;

            return (
              <motion.article
                key={slide.id}
                variants={blurRevealVariant}
                className="flex flex-col rounded-none bg-bg-sunken"
              >
                {/* Mode Header Bar */}
                <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-5 py-3.5">
                  <div className="flex items-center gap-2.5 hud-label text-ink-strong">
                    <span className="text-accent-ink">{code}</span>
                    <ModeIcon
                      size={16}
                      weight="bold"
                      className="text-muted"
                      aria-hidden="true"
                    />
                    <span>{modeLabel}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`${dict.tour.zoomButton} — ${modeLabel}`}
                    className="invert-block inline-flex shrink-0 items-center gap-1.5 rounded-none border border-line-strong px-2.5 py-1 hud-label text-ink-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
                  >
                    <ArrowsOutSimple
                      size={13}
                      weight="bold"
                      aria-hidden="true"
                    />
                    <span>{dict.tour.zoomButton}</span>
                  </button>
                </div>

                {/* Sharp 16:9 Screenshot */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`${dict.tour.zoomButton}: ${copy.title}`}
                  className="group relative aspect-video w-full overflow-hidden rounded-none bg-bg-sunken text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-ink"
                >
                  <Image
                    src={slide.image}
                    alt={copy.title}
                    width={1600}
                    height={900}
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="h-full w-full select-none rounded-none object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>

                {/* Concise Title Footer */}
                <div className="border-t border-line bg-bg px-5 py-4">
                  <h3 className="font-display text-lg text-ink-strong">
                    {modeLabel}
                  </h3>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Sharp Lightbox Modal */}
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
                        {activeLightboxSlide.mode === "classic"
                          ? dict.tour.classicMode
                          : dict.tour.gamepadMode}{" "}
                        · {String(lightboxIndex + 1).padStart(2, "0")}/
                        {String(TOUR_SLIDES.length).padStart(2, "0")}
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

                  {/* 1600x900 Image */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-none bg-bg-sunken">
                    <Image
                      src={activeLightboxSlide.image}
                      alt={activeLightboxCopy.title}
                      width={1600}
                      height={900}
                      priority
                      sizes="95vw"
                      className="h-full w-full rounded-none object-contain"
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
