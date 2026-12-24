"use client";

import { ArrowsOutSimple, ArrowUpRight, X } from "@phosphor-icons/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { CornerStar } from "@/components/ui/corner-star";
import { blurRevealVariant, viewportOnce } from "@/lib/motion";

const STAR_PATH =
  "M16 1 C17.1 12.2 19.8 14.9 31 16 C19.8 17.1 17.1 19.8 16 31 C14.9 19.8 12.2 17.1 1 16 C12.2 14.9 14.9 12.2 16 1 Z";

const FRAME_CORNERS = [
  { key: "tl", top: "0%", left: "0%" },
  { key: "tr", top: "0%", left: "100%" },
  { key: "bl", top: "100%", left: "0%" },
  { key: "br", top: "100%", left: "100%" },
] as const;

const HUD_PREVIEW_IMAGES = [
  "/images/hud/overlay.webp",
  "/images/hud/menu.webp",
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

export function HudSpotlight() {
  const { dict } = useLocale();
  const hud = dict.hudSpotlight;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const metricsWrapRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  useEffect(() => {
    const wrap = metricsWrapRef.current;
    const frame = frameRef.current;
    if (!wrap || !frame) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!canHover) return;

    const cards = Array.from(
      wrap.querySelectorAll<HTMLElement>("[data-hud-card]"),
    );
    let activeCard: HTMLElement | null = null;

    const snapFrame = (card: HTMLElement) => {
      const box = getRelativeBox(card, wrap);
      frame.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
      frame.style.width = `${box.w}px`;
      frame.style.height = `${box.h}px`;
      frame.style.opacity = "1";
    };

    const cleanups: (() => void)[] = [];
    for (const card of cards) {
      const onEnter = () => {
        activeCard = card;
        snapFrame(card);
        const sheen = card.querySelector<HTMLElement>("[data-hud-sheen]");
        if (sheen) {
          sheen.animate(
            [
              { left: "-65%", opacity: 0 },
              { left: "25%", opacity: 1, offset: 0.45 },
              { left: "145%", opacity: 0 },
            ],
            {
              duration: 700,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "none",
            },
          );
        }
      };
      card.addEventListener("mouseenter", onEnter);
      cleanups.push(() => card.removeEventListener("mouseenter", onEnter));
    }

    const onLeave = () => {
      activeCard = null;
      frame.style.opacity = "0";
    };
    const onResize = () => {
      if (activeCard) snapFrame(activeCard);
    };

    wrap.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      for (const fn of cleanups) fn();
      wrap.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const lightboxPreview =
    lightboxIdx !== null ? (hud.previews[lightboxIdx] ?? null) : null;
  const lightboxImage =
    lightboxIdx !== null ? (HUD_PREVIEW_IMAGES[lightboxIdx] ?? null) : null;

  return (
    <section
      id="hud"
      className="section-star-zone relative scroll-mt-[49px] border-t border-line"
    >
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <CornerStar position="tl" />
        <CornerStar position="tr" />
        <ChapterBar
          code={hud.chapterCode}
          title={hud.chapterTitle}
          meta={hud.chapterMeta}
        />

        <div className="relative overflow-hidden border-b border-line bg-bg-sunken/85 px-6 py-16 md:px-10 md:py-24">
          {/* Subtle Emerald-Cyan Telemetry Ambient Wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 48% at 15% 12%, rgba(52, 211, 153, 0.10), transparent 65%), radial-gradient(ellipse 55% 45% at 88% 82%, rgba(34, 211, 238, 0.08), transparent 65%)",
            }}
          />

          <motion.div
            variants={blurRevealVariant}
            initial={false}
            whileInView="visible"
            viewport={viewportOnce}
            className="relative z-10"
          >
            <p className="hud-label text-emerald-300">{hud.eyebrowPrefix}</p>

            <h2 className="font-display mt-5 max-w-4xl text-4xl leading-[1.05] text-ink-strong sm:text-5xl md:text-6xl">
              {hud.titleLead}{" "}
              <span className="font-serif-editorial font-normal italic text-emerald-300">
                {hud.titleAccent}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {hud.description}
            </p>
          </motion.div>

          {/* 2 Side-by-Side Responsive Preview Viewports with Optical HUD Framing */}
          <div className="relative z-10 mt-10">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ filter: "drop-shadow(0 0 8px #34d399)" }}
                >
                  <path d={STAR_PATH} fill="#34d399" />
                </svg>
                <span className="hud-label text-emerald-300">PREVIEW</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-faint">
                <span>
                  <kbd className="border border-emerald-400/30 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-300">
                    Insert
                  </kbd>{" "}
                  {hud.shortcutMenu}
                </span>
                <span className="hidden sm:inline">
                  <kbd className="border border-emerald-400/30 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-300">
                    Alt + Insert
                  </kbd>{" "}
                  {hud.shortcutToggle}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {hud.previews.map((item, idx) => {
                const imgSrc = HUD_PREVIEW_IMAGES[idx] ?? HUD_PREVIEW_IMAGES[0];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={item.title}
                    className="group relative w-full cursor-zoom-in border border-emerald-400/25 bg-bg/90 p-2 text-left transition-all duration-300 hover:border-emerald-400/65 hover:shadow-[0_0_28px_rgba(52,211,153,0.18)]"
                  >
                    {/* 4 Precision HUD Corner L-Brackets */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-emerald-400/80 transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5 group-hover:border-emerald-300"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-emerald-400/80 transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5 group-hover:border-emerald-300"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-emerald-400/80 transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5 group-hover:border-emerald-300"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2 border-emerald-400/80 transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5 group-hover:border-emerald-300"
                    />

                    {/* Signature Starlight Accents on All 4 Corners */}
                    {FRAME_CORNERS.map((corner) => (
                      <svg
                        key={corner.key}
                        viewBox="0 0 32 32"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute z-20 h-3 w-3 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          top: corner.top,
                          left: corner.left,
                          transform: "translate(-50%, -50%)",
                          filter: "drop-shadow(0 0 6px #34d399)",
                        }}
                      >
                        <path d={STAR_PATH} fill="#a7f3d0" />
                      </svg>
                    ))}

                    {/* Inner Viewport */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-bg-sunken">
                      <Image
                        src={imgSrc}
                        alt={item.title}
                        fill
                        quality={85}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />

                      {/* Subtle Telemetry Scanline Texture */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(0deg, rgba(52, 211, 153, 0.08) 0px, rgba(52, 211, 153, 0.08) 1px, transparent 1px, transparent 4px)",
                        }}
                      />

                      {/* Top-Right Expand Badge */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex h-7 w-7 items-center justify-center border border-white/15 bg-black/65 text-white/80 backdrop-blur-xs transition-all duration-300 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/20 group-hover:text-emerald-200"
                      >
                        <ArrowsOutSimple size={14} weight="bold" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Technical Metric Cards with Gliding Emerald Star Frame */}
          <div ref={metricsWrapRef} className="relative z-10 mt-8">
            <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {hud.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  data-hud-card={metric.label}
                  className={`relative overflow-hidden bg-bg/92 p-5 transition-colors hover:bg-bg-raised md:p-6 ${
                    idx === hud.metrics.length - 1
                      ? "sm:col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  <span
                    data-hud-sheen
                    aria-hidden="true"
                    className="hover-only-fx pointer-events-none absolute z-[3]"
                    style={{
                      top: "-20%",
                      bottom: "-20%",
                      left: "-65%",
                      width: "42%",
                      transform: "skewX(-20deg)",
                      background:
                        "linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.18), rgba(52, 211, 153, 0.22), transparent)",
                    }}
                  />
                  <div className="relative z-10 hud-label text-faint">
                    {metric.label}
                  </div>
                  <div className="relative z-10 font-display mt-2 text-2xl text-ink-strong">
                    {metric.value}
                  </div>
                  <div className="relative z-10 mt-1 font-mono text-xs text-muted">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>

            <div
              ref={frameRef}
              aria-hidden="true"
              className="hover-only-fx pointer-events-none absolute top-0 left-0 z-20"
              style={{
                width: 0,
                height: 0,
                opacity: 0,
                border: "1.5px solid #34d399",
                boxShadow:
                  "inset 0 0 22px rgba(52, 211, 153, 0.20), 0 0 22px rgba(52, 211, 153, 0.40)",
                transition:
                  "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), width 0.32s cubic-bezier(0.22, 1, 0.36, 1), height 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease",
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
                    width: "12px",
                    height: "12px",
                    transform: "translate(-50%, -50%)",
                    filter: "drop-shadow(0 0 8px #34d399)",
                  }}
                >
                  <path d={STAR_PATH} fill="#ffffff" />
                </svg>
              ))}
            </div>
          </div>

          <a
            href="https://github.com/budicuy/dolphin-hud"
            target="_blank"
            rel="noopener noreferrer"
            className="invert-block relative z-10 hud-label mt-10 inline-flex h-12 items-center gap-2.5 rounded-none border border-line-strong bg-bg px-6 text-ink-strong"
          >
            <span>{hud.repoCta}</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Lightbox Modal on Card Click */}
      {lightboxPreview && lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPreview.title}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setLightboxIdx(null)}
            className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-5xl border border-emerald-400/40 bg-bg shadow-2xl">
            <div className="flex items-center justify-between border-b border-line bg-bg-sunken px-4 py-3">
              <div>
                <div className="hud-label text-emerald-300">
                  {lightboxPreview.tabLabel}
                </div>
                <div className="font-display text-sm text-ink-strong sm:text-base">
                  {lightboxPreview.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-line bg-bg text-ink-strong transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <X size={16} weight="bold" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-bg-sunken">
              <Image
                src={lightboxImage}
                alt={lightboxPreview.title}
                fill
                quality={90}
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
