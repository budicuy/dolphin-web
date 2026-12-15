"use client";

import {
  Cpu,
  FolderPlus,
  GameController,
  Gauge,
  HardDrives,
  Lightning,
  LinuxLogo,
  Monitor,
  Package,
  Prohibit,
  RocketLaunch,
  Sparkle,
  TelevisionSimple,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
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

interface FeatureAccent {
  tag: string;
  iconBox: string;
  topBar: string;
  glow: string;
  hex: string;
}

const FEATURE_STYLES: ReadonlyArray<{
  icon: typeof Monitor;
  accent: FeatureAccent;
}> = [
  {
    icon: Monitor,
    accent: {
      tag: "text-sky-400",
      iconBox: "border-sky-400/35 bg-sky-500/15 text-sky-300",
      topBar: "bg-sky-400",
      glow: "from-sky-500/12 via-transparent to-transparent",
      hex: "#38bdf8",
    },
  },
  {
    icon: GameController,
    accent: {
      tag: "text-fuchsia-400",
      iconBox: "border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-300",
      topBar: "bg-fuchsia-400",
      glow: "from-fuchsia-500/12 via-transparent to-transparent",
      hex: "#f33ce9",
    },
  },
  {
    icon: FolderPlus,
    accent: {
      tag: "text-amber-400",
      iconBox: "border-amber-400/35 bg-amber-500/15 text-amber-300",
      topBar: "bg-amber-400",
      glow: "from-amber-500/12 via-transparent to-transparent",
      hex: "#fbbf24",
    },
  },
  {
    icon: Cpu,
    accent: {
      tag: "text-violet-400",
      iconBox: "border-violet-400/35 bg-violet-500/15 text-violet-300",
      topBar: "bg-violet-400",
      glow: "from-violet-500/12 via-transparent to-transparent",
      hex: "#a78bfa",
    },
  },
  {
    icon: Prohibit,
    accent: {
      tag: "text-rose-400",
      iconBox: "border-rose-400/35 bg-rose-500/15 text-rose-300",
      topBar: "bg-rose-400",
      glow: "from-rose-500/12 via-transparent to-transparent",
      hex: "#fb7185",
    },
  },
  {
    icon: Lightning,
    accent: {
      tag: "text-yellow-300",
      iconBox: "border-yellow-400/35 bg-yellow-500/15 text-yellow-300",
      topBar: "bg-yellow-300",
      glow: "from-yellow-400/12 via-transparent to-transparent",
      hex: "#fde047",
    },
  },
  {
    icon: Package,
    accent: {
      tag: "text-orange-400",
      iconBox: "border-orange-400/35 bg-orange-500/15 text-orange-300",
      topBar: "bg-orange-400",
      glow: "from-orange-500/12 via-transparent to-transparent",
      hex: "#fb923c",
    },
  },
  {
    icon: HardDrives,
    accent: {
      tag: "text-emerald-400",
      iconBox: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
      topBar: "bg-emerald-400",
      glow: "from-emerald-500/12 via-transparent to-transparent",
      hex: "#34d399",
    },
  },
  {
    icon: Sparkle,
    accent: {
      tag: "text-pink-400",
      iconBox: "border-pink-400/35 bg-pink-500/15 text-pink-300",
      topBar: "bg-pink-400",
      glow: "from-pink-500/12 via-transparent to-transparent",
      hex: "#f472b6",
    },
  },
  {
    icon: RocketLaunch,
    accent: {
      tag: "text-cyan-400",
      iconBox: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
      topBar: "bg-cyan-400",
      glow: "from-cyan-500/12 via-transparent to-transparent",
      hex: "#22d3ee",
    },
  },
  {
    icon: LinuxLogo,
    accent: {
      tag: "text-indigo-400",
      iconBox: "border-indigo-400/35 bg-indigo-500/15 text-indigo-300",
      topBar: "bg-indigo-400",
      glow: "from-indigo-500/12 via-transparent to-transparent",
      hex: "#818cf8",
    },
  },
];

const DISTRO_PILL_COLORS = [
  "border-sky-400/30 bg-sky-500/10 text-sky-200",
  "border-orange-400/30 bg-orange-500/10 text-orange-200",
  "border-blue-400/30 bg-blue-500/10 text-blue-200",
  "border-rose-400/30 bg-rose-500/10 text-rose-200",
  "border-indigo-400/30 bg-indigo-500/10 text-indigo-200",
  "border-violet-400/30 bg-violet-500/10 text-violet-200",
  "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
] as const;

const ROADMAP_STYLES = [
  {
    icon: TelevisionSimple,
    iconBox: "border-cyan-400/35 bg-cyan-500/15 text-cyan-300",
    tag: "text-cyan-300",
    glow: "from-cyan-500/10 via-transparent to-transparent",
    hex: "#22d3ee",
  },
  {
    icon: Gauge,
    iconBox: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
    tag: "text-emerald-300",
    glow: "from-emerald-500/10 via-transparent to-transparent",
    hex: "#34d399",
  },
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

function attachChromaticFrame(
  wrap: HTMLElement,
  frame: HTMLElement,
  cardSelector: string,
  reduced: boolean,
): () => void {
  let activeCard: HTMLElement | null = null;

  const positionFrame = (card: HTMLElement) => {
    const box = getRelativeBox(card, wrap);
    const hex = card.dataset.accentHex ?? "#f33ce9";
    frame.style.opacity = "1";
    frame.style.width = `${box.w}px`;
    frame.style.height = `${box.h}px`;
    frame.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
    frame.style.borderColor = hex;
    frame.style.boxShadow = `inset 0 0 20px ${hex}3d, 0 0 22px ${hex}7a`;
    const stars = frame.querySelectorAll<SVGElement>("[data-frame-star]");
    for (const star of stars) {
      star.style.filter = `drop-shadow(0 0 7px ${hex})`;
    }
  };

  const triggerSheen = (card: HTMLElement) => {
    if (reduced) return;
    const sheen = card.querySelector<HTMLElement>("[data-feat-sheen]");
    if (!sheen) return;
    for (const anim of sheen.getAnimations()) anim.cancel();
    const anim = sheen.animate(
      [
        { transform: "translate3d(0%, 0, 0) skewX(-20deg)" },
        { transform: "translate3d(520%, 0, 0) skewX(-20deg)" },
      ],
      {
        duration: 680,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    );
    anim.onfinish = () => anim.cancel();
  };

  const handlePointerOver = (e: PointerEvent) => {
    const target = e.target as Element | null;
    const card = target?.closest?.(cardSelector) as HTMLElement | null;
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
}

export function BentoFeatures() {
  const { dict } = useLocale();
  const { bento } = dict;

  const featWrapRef = useRef<HTMLDivElement | null>(null);
  const featFrameRef = useRef<HTMLDivElement | null>(null);
  const roadWrapRef = useRef<HTMLDivElement | null>(null);
  const roadFrameRef = useRef<HTMLDivElement | null>(null);

  // 1) Diagonal Cascade Intro for 11 Feature Cards + Roadmap (Exact Opsi 1)
  useEffect(() => {
    const featWrap = featWrapRef.current;
    if (!featWrap) return;

    const cards = Array.from(
      featWrap.querySelectorAll<HTMLElement>("[data-feat-card]"),
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const alreadyInView =
      featWrap.getBoundingClientRect().top < window.innerHeight * 0.95;

    if (reduced || alreadyInView) {
      for (const card of cards) card.style.opacity = "1";
      return;
    }

    for (const card of cards) card.style.opacity = "0";

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        cards.forEach((card, idx) => {
          const col = idx < 6 ? idx : idx - 6;
          const row = idx < 6 ? 0 : 1;
          const anim = card.animate(
            [
              {
                opacity: 0,
                transform: "translateY(14px) scale(0.96)",
                filter: "blur(4px)",
              },
              {
                opacity: 1,
                transform: "translateY(0) scale(1)",
                filter: "blur(0px)",
              },
            ],
            {
              duration: 560,
              delay: (col + row * 1.4) * 55,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "both",
            },
          );
          anim.onfinish = () => {
            card.style.opacity = "1";
            anim.cancel();
          };
        });
        io.disconnect();
      },
      { threshold: 0.1 },
    );

    io.observe(featWrap);
    return () => io.disconnect();
  }, []);

  // 2) Chromatic Magnetic Star Frame for Features Grid + Roadmap Strip (desktop hover only)
  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!finePointer) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const cleanups: Array<() => void> = [];

    if (featWrapRef.current && featFrameRef.current) {
      cleanups.push(
        attachChromaticFrame(
          featWrapRef.current,
          featFrameRef.current,
          "[data-feat-card]",
          reduced,
        ),
      );
    }

    if (roadWrapRef.current && roadFrameRef.current) {
      cleanups.push(
        attachChromaticFrame(
          roadWrapRef.current,
          roadFrameRef.current,
          "[data-road-card]",
          reduced,
        ),
      );
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }, []);

  return (
    <section
      id="engine"
      className="section-star-zone section-fuchsia-wash border-t border-line"
    >
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <CornerStar position="tl" />
        <CornerStar position="tr" />
        <ChapterBar
          code={bento.chapterCode}
          title={bento.chapterTitle}
          meta={bento.chapterMeta}
        />

        {/* Section Header */}
        <motion.div
          variants={blurRevealVariant}
          initial={false}
          whileInView="visible"
          viewport={viewportOnce}
          className="px-6 py-12 md:px-10 md:py-16"
        >
          <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
            {bento.titleLead}
            <span className="font-serif-editorial font-normal italic text-accent-ink">
              {bento.titleAccent}
            </span>
            {bento.titleTail}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
            {bento.subtitle}
          </p>
        </motion.div>

        {/* 11 Active Features — Chromatic Magnetic Star Frame + Diagonal Cascade */}
        <div ref={featWrapRef} className="relative border-t border-line">
          <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {bento.items.map((item, idx) => {
              const style = FEATURE_STYLES[idx] ?? FEATURE_STYLES[0];
              const Icon = style.icon;
              const { accent } = style;

              return (
                <article
                  key={item.code}
                  data-feat-card={item.code}
                  data-accent-hex={accent.hex}
                  className={`group relative flex flex-col justify-between gap-3 overflow-hidden rounded-none bg-bg p-4 transition-colors hover:bg-bg-raised md:p-5 ${
                    item.wide ? "sm:col-span-2 md:col-span-3 lg:col-span-2" : ""
                  }`}
                >
                  {/* Subtle Corner Color Wash */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70 transition-opacity duration-300 group-hover:opacity-100 ${accent.glow}`}
                  />
                  {/* Thin Top Color Accent Line */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-65 transition-opacity duration-300 group-hover:opacity-100 ${accent.topBar}`}
                  />
                  {/* One-Way Diagonal Specular Sheen (desktop hover only) */}
                  <span
                    data-feat-sheen
                    aria-hidden="true"
                    className="hover-only-fx pointer-events-none absolute z-[3]"
                    style={{
                      top: "-20%",
                      bottom: "-20%",
                      left: "-65%",
                      width: "42%",
                      transform: "skewX(-20deg)",
                      background: `linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.16), ${accent.hex}38, transparent)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`hud-label ${accent.tag}`}>
                        {item.tag}
                      </span>
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${accent.iconBox}`}
                      >
                        <Icon size={15} weight="duotone" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-display mt-3.5 text-base text-ink-strong">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>

                    {item.pills && item.pills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.pills.map((pill, pillIdx) => (
                          <span
                            key={pill}
                            className={`rounded-none border px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] ${
                              DISTRO_PILL_COLORS[
                                pillIdx % DISTRO_PILL_COLORS.length
                              ]
                            }`}
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Chromatic Adaptive Gliding Star Frame (Features — desktop hover only) */}
          <div
            ref={featFrameRef}
            aria-hidden="true"
            className="hover-only-fx pointer-events-none absolute top-0 left-0 z-20"
            style={{
              width: 0,
              height: 0,
              opacity: 0,
              border: "1.5px solid #f33ce9",
              transition:
                "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), width 0.32s cubic-bezier(0.22, 1, 0.36, 1), height 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease, opacity 0.2s ease",
            }}
          >
            {FRAME_CORNERS.map((corner) => (
              <svg
                key={corner.key}
                data-frame-star
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  top: corner.top,
                  left: corner.left,
                  width: "11px",
                  height: "11px",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <path d={STAR_PATH} fill="#ffffff" />
              </svg>
            ))}
          </div>
        </div>

        {/* Upcoming Modules Strip — 2 Full-Width Coming Soon Cards */}
        <div className="border-y border-line bg-bg-sunken">
          <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
            <span className="hud-label text-faint">{bento.roadmapLabel}</span>
            <span className="hud-label text-accent-magenta">
              {bento.comingSoonBadge}
            </span>
          </div>

          <div ref={roadWrapRef} className="relative">
            <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
              {bento.roadmap.map((item, idx) => {
                const style = ROADMAP_STYLES[idx] ?? ROADMAP_STYLES[0];
                const Icon = style.icon;
                return (
                  <article
                    key={item.code}
                    data-road-card={item.code}
                    data-accent-hex={style.hex}
                    className="group relative flex items-start gap-4 overflow-hidden rounded-none bg-bg-sunken p-5 transition-colors hover:bg-bg"
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${style.glow}`}
                    />
                    <span
                      data-feat-sheen
                      aria-hidden="true"
                      className="hover-only-fx pointer-events-none absolute z-[3]"
                      style={{
                        top: "-20%",
                        bottom: "-20%",
                        left: "-65%",
                        width: "36%",
                        transform: "skewX(-20deg)",
                        background: `linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.14), ${style.hex}35, transparent)`,
                      }}
                    />
                    <div
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${style.iconBox}`}
                    >
                      <Icon size={18} weight="duotone" aria-hidden="true" />
                    </div>
                    <div className="relative z-10 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`hud-label ${style.tag}`}>
                          {item.tag}
                        </span>
                        <span className="border border-accent-magenta/40 bg-accent-magenta/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-accent-magenta uppercase">
                          {bento.comingSoonBadge}
                        </span>
                      </div>
                      <h3 className="font-display mt-1.5 text-base text-ink-strong sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Chromatic Adaptive Gliding Star Frame (Roadmap — desktop hover only) */}
            <div
              ref={roadFrameRef}
              aria-hidden="true"
              className="hover-only-fx pointer-events-none absolute top-0 left-0 z-20"
              style={{
                width: 0,
                height: 0,
                opacity: 0,
                border: "1.5px solid #22d3ee",
                transition:
                  "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), width 0.32s cubic-bezier(0.22, 1, 0.36, 1), height 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease, opacity 0.2s ease",
              }}
            >
              {FRAME_CORNERS.map((corner) => (
                <svg
                  key={corner.key}
                  data-frame-star
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute"
                  style={{
                    top: corner.top,
                    left: corner.left,
                    width: "11px",
                    height: "11px",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <path d={STAR_PATH} fill="#ffffff" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
