"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { CornerStar } from "@/components/ui/corner-star";
import { blurRevealVariant, viewportOnce } from "@/lib/motion";
import { getStarSprite, stampStarSprite } from "@/lib/star-sprite";

const STAR_PATH =
  "M16 1 C17.1 12.2 19.8 14.9 31 16 C19.8 17.1 17.1 19.8 16 31 C14.9 19.8 12.2 17.1 1 16 C12.2 14.9 14.9 12.2 16 1 Z";

const FRAME_CORNERS = [
  { key: "tl", top: "0%", left: "0%" },
  { key: "tr", top: "0%", left: "100%" },
  { key: "bl", top: "100%", left: "0%" },
  { key: "br", top: "100%", left: "100%" },
] as const;

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  decay: number;
  size: number;
}

interface TwinkleStar {
  rx: number;
  ry: number;
  r: number;
  phase: number;
}

// Deterministic ambient starfield positions
const BG_STARS: readonly TwinkleStar[] = Array.from({ length: 26 }, (_, i) => ({
  rx: ((i * 37 + 11) % 97) / 100,
  ry: ((i * 53 + 7) % 72) / 100,
  r: 1 + ((i * 19) % 14) / 10,
  phase: i * 0.72,
}));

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

export function ProtonSpotlight() {
  const { dict } = useLocale();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const metricsWrapRef = useRef<HTMLDivElement | null>(null);
  const cometRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  // 1) Diagonal Meteor Shower + Twinkling Starfield (zero shadowBlur, pauses offscreen & on hidden tab)
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const starSprite = getStarSprite("#ffffff", "#f33ce9");
    const isTouchMobile = !window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const maxDpr = isTouchMobile ? 1 : 1.5;
    const activeStars = isTouchMobile ? BG_STARS.slice(0, 13) : BG_STARS;
    const maxMeteors = isTouchMobile ? 2 : 4;
    const minFrameMs = isTouchMobile ? 32 : 0;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    let inView = false;
    let rafId: number | null = null;
    let lastTime = 0;
    let lastDraw = 0;
    let tFrame = 0;
    const meteors: Meteor[] = [];

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawnMeteor = (): Meteor => {
      const fromTop = Math.random() > 0.35;
      return {
        x: fromTop ? width * (0.2 + Math.random() * 0.85) : width + 30,
        y: fromTop ? -20 : height * (0.05 + Math.random() * 0.45),
        vx: -(5.5 + Math.random() * 4.5),
        vy: 2.8 + Math.random() * 2.4,
        len: 90 + Math.random() * 90,
        life: 1,
        decay: 0.0085 + Math.random() * 0.006,
        size: 5 + Math.random() * 4,
      };
    };

    const tick = (now: number) => {
      if (!inView || document.hidden) {
        rafId = null;
        return;
      }
      if (minFrameMs > 0 && lastDraw > 0 && now - lastDraw < minFrameMs) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;
      const dt =
        lastTime > 0 ? Math.min((now - lastTime) / 1000, 0.06) : 1 / 60;
      lastTime = now;
      const step = dt * 60;
      tFrame += step;
      ctx.clearRect(0, 0, width, height);

      // Soft twinkling ambient starfield (stamped via cached offscreen sprite — zero shadowBlur!)
      if (starSprite) {
        for (const st of activeStars) {
          const a =
            0.16 + 0.45 * (0.5 + 0.5 * Math.sin(tFrame * 0.03 + st.phase));
          stampStarSprite(
            ctx,
            starSprite,
            st.rx * width,
            st.ry * height,
            st.r * 1.8,
            0,
            a,
          );
        }
      }

      if (meteors.length < maxMeteors && Math.random() < 0.035 * step) {
        meteors.push(spawnMeteor());
      }

      ctx.lineCap = "round";
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx * step;
        m.y += m.vy * step;
        m.life -= m.decay * step;
        if (m.life <= 0 || m.x < -160 || m.y > height + 80) {
          meteors.splice(i, 1);
          continue;
        }
        const mag = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / mag) * m.len;
        const ty = m.y - (m.vy / mag) * m.len;
        const fade = Math.sin(m.life * Math.PI);

        // 2-pass aura + gradient core (zero shadowBlur!)
        ctx.globalAlpha = 1;
        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(
          0,
          `rgba(255, 255, 255, ${(fade * 0.95).toFixed(3)})`,
        );
        grad.addColorStop(
          0.28,
          `rgba(243, 60, 233, ${(fade * 0.8).toFixed(3)})`,
        );
        grad.addColorStop(
          0.7,
          `rgba(156, 29, 240, ${(fade * 0.32).toFixed(3)})`,
        );
        grad.addColorStop(1, "rgba(156, 29, 240, 0)");

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = `rgba(243, 60, 233, ${(fade * 0.22).toFixed(3)})`;
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        if (starSprite) {
          stampStarSprite(
            ctx,
            starSprite,
            m.x,
            m.y,
            m.size,
            tFrame * 0.04,
            fade,
          );
        }
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (inView && !document.hidden && rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 },
    );
    io.observe(stage);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      inView = false;
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // 2) Horizontal Ignition Comet + 4-Metric Stagger Reveal (Exact Opsi 1, GPU-only transform)
  useEffect(() => {
    const wrap = metricsWrapRef.current;
    const comet = cometRef.current;
    if (!wrap) return;

    const cards = Array.from(
      wrap.querySelectorAll<HTMLElement>("[data-proton-card]"),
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

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        if (comet) {
          const cometAnim = comet.animate(
            [
              { transform: "translate3d(0%, 0, 0)", opacity: 0 },
              { opacity: 1, offset: 0.12 },
              { opacity: 1, offset: 0.85 },
              { transform: "translate3d(540%, 0, 0)", opacity: 0 },
            ],
            {
              duration: 760,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            },
          );
          cometAnim.onfinish = () => cometAnim.cancel();
        }

        cards.forEach((card, idx) => {
          const anim = card.animate(
            [
              {
                opacity: 0,
                filter: "brightness(1.8) blur(4px)",
                transform: "translateY(10px)",
                offset: 0,
              },
              {
                opacity: 1,
                filter: "brightness(1.18) blur(0px)",
                transform: "translateY(2px)",
                offset: 0.55,
              },
              {
                opacity: 1,
                filter: "brightness(1) blur(0px)",
                transform: "translateY(0)",
                offset: 1,
              },
            ],
            {
              duration: 640,
              delay: 90 + idx * 115,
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
      { threshold: 0.15 },
    );

    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // 3) Gliding Magnetic Star Frame + One-Way Diagonal Sheen on Hover (desktop hover only)
  useEffect(() => {
    const wrap = metricsWrapRef.current;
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
      const sheen = card.querySelector<HTMLElement>("[data-proton-sheen]");
      if (!sheen) return;
      for (const anim of sheen.getAnimations()) anim.cancel();
      const anim = sheen.animate(
        [
          { transform: "translate3d(0%, 0, 0) skewX(-20deg)" },
          { transform: "translate3d(476%, 0, 0) skewX(-20deg)" },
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
      const card = target?.closest?.(
        "[data-proton-card]",
      ) as HTMLElement | null;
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
      id="proton"
      className="section-star-zone section-fuchsia-wash border-t border-line"
    >
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <CornerStar position="tl" />
        <CornerStar position="tr" />
        <ChapterBar
          code={dict.protonSpotlight.chapterCode}
          title={dict.protonSpotlight.chapterTitle}
          meta={dict.protonSpotlight.chapterMeta}
        />

        <div
          ref={stageRef}
          className="section-fuchsia-wash relative overflow-hidden border-b border-line bg-bg-sunken/85 px-6 py-16 md:px-10 md:py-24"
        >
          {/* Ambient Diagonal Meteor Shower Canvas */}
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
          />

          <motion.div
            variants={blurRevealVariant}
            initial={false}
            whileInView="visible"
            viewport={viewportOnce}
            className="relative z-10"
          >
            <p className="hud-label text-accent-ink">
              {dict.protonSpotlight.eyebrowPrefix}
            </p>

            <h2 className="font-display mt-5 max-w-4xl text-4xl leading-[1.05] text-ink-strong sm:text-5xl md:text-6xl">
              {dict.protonSpotlight.titleLead}{" "}
              <span className="font-serif-editorial font-normal italic text-accent-ink">
                {dict.protonSpotlight.titleAccent}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {dict.protonSpotlight.description}
            </p>
          </motion.div>

          {/* 4 Metric Cards with Horizontal Ignition Comet + Gliding Star Frame */}
          <div ref={metricsWrapRef} className="relative z-10 mt-12">
            {/* Horizontal Ignition Comet (plays on scroll reveal) */}
            <div
              ref={cometRef}
              aria-hidden="true"
              className="pointer-events-none absolute z-25"
              style={{
                top: "-1px",
                left: "-24%",
                width: "24%",
                height: "2px",
                opacity: 0,
                background:
                  "linear-gradient(90deg, transparent, #9c1df0, #f33ce9, #ffffff)",
                boxShadow: "0 0 16px #f33ce9",
              }}
            />

            <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {dict.protonSpotlight.metrics.map((metric) => (
                <div
                  key={metric.label}
                  data-proton-card={metric.label}
                  className="relative overflow-hidden bg-bg/92 p-5 transition-colors hover:bg-bg-raised md:p-6"
                >
                  <span
                    data-proton-sheen
                    aria-hidden="true"
                    className="hover-only-fx pointer-events-none absolute z-[3]"
                    style={{
                      top: "-20%",
                      bottom: "-20%",
                      left: "-65%",
                      width: "42%",
                      transform: "skewX(-20deg)",
                      background:
                        "linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.2), rgba(243, 60, 233, 0.18), transparent)",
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

            {/* Gliding Magnetic Star Frame (desktop hover only) */}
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
                  "inset 0 0 22px rgba(243, 60, 233, 0.22), 0 0 22px rgba(243, 60, 233, 0.45)",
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
                    filter: "drop-shadow(0 0 8px #f33ce9)",
                  }}
                >
                  <path d={STAR_PATH} fill="#ffffff" />
                </svg>
              ))}
            </div>
          </div>

          <a
            href="https://github.com/budicuy/dolphin-proton"
            target="_blank"
            rel="noopener noreferrer"
            className="invert-block relative z-10 hud-label mt-10 inline-flex h-12 items-center gap-2.5 rounded-none border border-line-strong bg-bg px-6 text-ink-strong"
          >
            <span>{dict.protonSpotlight.repoCta}</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
