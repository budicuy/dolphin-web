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
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { CornerStar } from "@/components/ui/corner-star";
import { SMOOTH_EASE } from "@/lib/motion";
import { TOUR_SLIDES } from "@/lib/screenshots";

const STAR_PATH =
  "M16 1 C17.1 12.2 19.8 14.9 31 16 C19.8 17.1 17.1 19.8 16 31 C14.9 19.8 12.2 17.1 1 16 C12.2 14.9 14.9 12.2 16 1 Z";

const FRAME_CORNERS = [
  { key: "tl", top: "0%", left: "0%" },
  { key: "tr", top: "0%", left: "100%" },
  { key: "bl", top: "100%", left: "0%" },
  { key: "br", top: "100%", left: "100%" },
] as const;

function getRelativeBox(
  card: HTMLElement,
  wrap: HTMLElement,
): { x: number; y: number; w: number; h: number } {
  let x = 0;
  let y = 0;
  let cur: HTMLElement | null = card;
  while (cur && cur !== wrap) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  if (cur === wrap) {
    return { x, y, w: card.offsetWidth, h: card.offsetHeight };
  }
  const wr = wrap.getBoundingClientRect();
  const cr = card.getBoundingClientRect();
  return {
    x: cr.left - wr.left,
    y: cr.top - wr.top,
    w: cr.width,
    h: cr.height,
  };
}

export function ScreenshotTour() {
  const { dict } = useLocale();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const centerBeamRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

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

  // 1) Center Star-Split Curtain Intro (Exact Opsi 1)
  useEffect(() => {
    const wrap = stageWrapRef.current;
    const beam = centerBeamRef.current;
    if (!wrap) return;

    const cards = Array.from(
      wrap.querySelectorAll<HTMLElement>("[data-tour-card]"),
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const alreadyInView =
      wrap.getBoundingClientRect().top < window.innerHeight * 0.95;

    if (reduced || alreadyInView) {
      for (const card of cards) card.style.opacity = "1";
      return;
    }

    for (const card of cards) card.style.opacity = "0";

    const playSplitReveal = () => {
      if (beam) {
        const beamAnim = beam.animate(
          [
            { opacity: 0, transform: "translateX(-50%) scaleY(0.05)" },
            {
              opacity: 1,
              transform: "translateX(-50%) scaleY(1)",
              offset: 0.35,
            },
            { opacity: 0, transform: "translateX(-50%) scaleY(1)" },
          ],
          {
            duration: 780,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          },
        );
        beamAnim.onfinish = () => beamAnim.cancel();
      }

      cards.forEach((card, idx) => {
        const clipStart = idx === 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
        const anim = card.animate(
          [
            { clipPath: clipStart, opacity: 0.25, filter: "brightness(1.7)" },
            { clipPath: "inset(0 0 0 0)", opacity: 1, filter: "brightness(1)" },
          ],
          {
            duration: 740,
            delay: 140,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both",
          },
        );
        anim.onfinish = () => {
          card.style.opacity = "1";
          anim.cancel();
        };
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playSplitReveal();
          io.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // 2) Gliding Dual-Mode Magnetic Star Frame + One-Way Diagonal Sheen (Exact Opsi 1 — desktop hover only)
  useEffect(() => {
    const wrap = stageWrapRef.current;
    const frame = frameRef.current;
    if (!wrap || !frame) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!finePointer) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let activeCard: HTMLElement | null = null;

    const positionFrame = (card: HTMLElement) => {
      const box = getRelativeBox(card, wrap);
      frame.style.opacity = "1";
      frame.style.width = `${box.w}px`;
      frame.style.height = `${box.h}px`;
      frame.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
    };

    const triggerSheen = (card: HTMLElement) => {
      if (reduced) return;
      const sheen = card.querySelector<HTMLElement>("[data-tour-sheen]");
      if (!sheen) return;
      for (const anim of sheen.getAnimations()) anim.cancel();
      const anim = sheen.animate(
        [
          { transform: "translate3d(0%, 0, 0) skewX(-20deg)" },
          { transform: "translate3d(513%, 0, 0) skewX(-20deg)" },
        ],
        {
          duration: 720,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        },
      );
      anim.onfinish = () => anim.cancel();
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const card = target?.closest?.("[data-tour-card]") as HTMLElement | null;
      if (!card || card === activeCard) return;
      activeCard = card;
      positionFrame(card);
      triggerSheen(card);
    };

    const handlePointerLeave = () => {
      activeCard = null;
      frame.style.opacity = "0";
    };

    const handleResize = () => {
      if (activeCard) positionFrame(activeCard);
    };

    wrap.addEventListener("pointerover", handlePointerOver);
    wrap.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      wrap.removeEventListener("pointerover", handlePointerOver);
      wrap.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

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
            <span className="font-serif-editorial italic font-normal text-accent-ink">
              {dict.tour.titleAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {dict.tour.subtitle}
          </p>
        </div>

        {/* Sharp 2-Column Side-by-Side Showcase (Center Star-Split Curtain + Gliding Star Frame) */}
        <div ref={stageWrapRef} className="relative border-y border-line">
          {/* Center Vertical Laser Beam for Intro Split */}
          <div
            ref={centerBeamRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-25 hidden w-[2px] lg:block"
            style={{
              opacity: 0,
              transform: "translateX(-50%)",
              background:
                "linear-gradient(180deg, transparent, #f33ce9, #ffffff, #f33ce9, transparent)",
              boxShadow: "0 0 18px #f33ce9",
            }}
          />

          <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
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
                <article
                  key={slide.id}
                  data-tour-card={slide.id}
                  className="group/card relative flex flex-col rounded-none bg-bg-sunken"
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
                      className="h-full w-full select-none rounded-none object-cover transition-[transform,filter] duration-700 ease-out group-hover/card:scale-[1.035] group-hover/card:brightness-[1.06]"
                    />
                    <span
                      data-tour-sheen
                      aria-hidden="true"
                      className="hover-only-fx pointer-events-none absolute z-[8]"
                      style={{
                        top: "-20%",
                        bottom: "-20%",
                        left: "-60%",
                        width: "38%",
                        transform: "skewX(-20deg)",
                        background:
                          "linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.22), rgba(243, 60, 233, 0.18), transparent)",
                      }}
                    />
                  </button>

                  {/* Concise Title Footer */}
                  <div className="border-t border-line bg-bg px-5 py-4">
                    <h3 className="font-display text-lg text-ink-strong">
                      {modeLabel}
                    </h3>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Gliding Dual-Mode Magnetic Star Frame (Exact Opsi 1 — desktop hover only) */}
          <div
            ref={frameRef}
            aria-hidden="true"
            className="hover-only-fx pointer-events-none absolute top-0 left-0 z-20"
            style={{
              width: 0,
              height: 0,
              opacity: 0,
              border: "1.5px solid #f33ce9",
              boxShadow:
                "inset 0 0 26px rgba(243, 60, 233, 0.2), 0 0 24px rgba(243, 60, 233, 0.45)",
              transition:
                "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), width 0.34s cubic-bezier(0.22, 1, 0.36, 1), height 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease",
            }}
          >
            {FRAME_CORNERS.map((corner) => (
              <svg
                key={corner.key}
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  top: corner.top,
                  left: corner.left,
                  width: "13px",
                  height: "13px",
                  transform: "translate(-50%, -50%)",
                  filter: "drop-shadow(0 0 8px #f33ce9)",
                }}
              >
                <path d={STAR_PATH} fill="#ffffff" />
              </svg>
            ))}
          </div>
        </div>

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
