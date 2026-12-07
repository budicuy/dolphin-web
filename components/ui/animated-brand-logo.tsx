"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import {
  LOGO_BURST_EVENT,
  LOGO_WARP_EVENT,
  LOGO_WARP_THRESHOLD,
  type LogoBurstDetail,
  type LogoWarpDetail,
} from "@/components/ui/logo-warp-controller";

interface LogoPart {
  id: string;
  kind: "icon" | "pillar" | "letter" | "heart";
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const CANVAS_W = 704;
const CANVAS_H = 264;
const EYE_X = 86;
const EYE_Y = 192;

const LOGO_PARTS: readonly LogoPart[] = [
  {
    id: "D",
    kind: "letter",
    src: "/images/brand/logo-parts/D.webp",
    x: 4,
    y: 39,
    w: 87,
    h: 89,
  },
  {
    id: "o",
    kind: "letter",
    src: "/images/brand/logo-parts/o.webp",
    x: 95,
    y: 58,
    w: 76,
    h: 71,
  },
  {
    id: "p",
    kind: "letter",
    src: "/images/brand/logo-parts/p.webp",
    x: 215,
    y: 58,
    w: 74,
    h: 98,
  },
  {
    id: "h",
    kind: "letter",
    src: "/images/brand/logo-parts/h.webp",
    x: 293,
    y: 35,
    w: 71,
    h: 92,
  },
  {
    id: "i",
    kind: "letter",
    src: "/images/brand/logo-parts/i.webp",
    x: 369,
    y: 35,
    w: 33,
    h: 92,
  },
  {
    id: "n",
    kind: "letter",
    src: "/images/brand/logo-parts/n.webp",
    x: 408,
    y: 58,
    w: 71,
    h: 69,
  },
  {
    id: "heart",
    kind: "heart",
    src: "/images/brand/logo-parts/heart.webp",
    x: 369,
    y: 5,
    w: 32,
    h: 28,
  },
  {
    id: "icon",
    kind: "icon",
    src: "/images/brand/logo-parts/icon.webp",
    x: 14,
    y: 126,
    w: 144,
    h: 134,
  },
  {
    id: "L_pillar",
    kind: "pillar",
    src: "/images/brand/logo-parts/L_pillar.webp",
    x: 174,
    y: 35,
    w: 123,
    h: 225,
  },
  {
    id: "a",
    kind: "letter",
    src: "/images/brand/logo-parts/a.webp",
    x: 214,
    y: 159,
    w: 69,
    h: 68,
  },
  {
    id: "u",
    kind: "letter",
    src: "/images/brand/logo-parts/u.webp",
    x: 288,
    y: 160,
    w: 69,
    h: 67,
  },
  {
    id: "n2",
    kind: "letter",
    src: "/images/brand/logo-parts/n2.webp",
    x: 363,
    y: 159,
    w: 69,
    h: 67,
  },
  {
    id: "c",
    kind: "letter",
    src: "/images/brand/logo-parts/c.webp",
    x: 434,
    y: 159,
    w: 64,
    h: 68,
  },
  {
    id: "h2",
    kind: "letter",
    src: "/images/brand/logo-parts/h2.webp",
    x: 500,
    y: 137,
    w: 69,
    h: 89,
  },
  {
    id: "e",
    kind: "letter",
    src: "/images/brand/logo-parts/e.webp",
    x: 572,
    y: 159,
    w: 69,
    h: 68,
  },
  {
    id: "r",
    kind: "letter",
    src: "/images/brand/logo-parts/r.webp",
    x: 644,
    y: 159,
    w: 55,
    h: 67,
  },
];

function getPartDistanceNorm(part: LogoPart): number {
  const cx = part.x + part.w / 2;
  const cy = part.y + part.h / 2;
  return Math.min(1, Math.hypot(cx - EYE_X, cy - EYE_Y) / 640);
}

function getPartDelay(part: LogoPart): string {
  return `${(0.22 + getPartDistanceNorm(part) * 0.56).toFixed(3)}s`;
}

function getExitDelay(part: LogoPart): string {
  // Farthest letters fold in first, sucking back toward the eye icon last
  const inv = 1 - getPartDistanceNorm(part);
  return `${(inv * 0.15).toFixed(3)}s`;
}

function getReturnDelay(part: LogoPart): string {
  // Waits briefly for incoming comet from navbar, then unfolds outward from eye
  return `${(0.18 + getPartDistanceNorm(part) * 0.19).toFixed(3)}s`;
}

function getKindClass(kind: LogoPart["kind"]): string {
  switch (kind) {
    case "icon":
      return "logo-reveal-icon";
    case "pillar":
      return "logo-reveal-pillar";
    case "heart":
      return "logo-reveal-heart";
    default:
      return "logo-reveal-letter";
  }
}

export function AnimatedBrandLogo({ className = "" }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isDocked, setIsDocked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    setIsDocked(window.scrollY > LOGO_WARP_THRESHOLD);

    const onWarp = (e: Event) => {
      const detail = (e as CustomEvent<LogoWarpDetail>).detail;
      if (stageRef.current) {
        stageRef.current.style.transition = "";
        stageRef.current.style.transform = "";
      }
      setIsDocked(detail.docked);
    };

    const onBurst = (e: Event) => {
      const detail = (e as CustomEvent<LogoBurstDetail>).detail;
      if (detail.target === "hero") {
        setBurstKey((prev) => prev + 1);
      }
    };

    window.addEventListener(LOGO_WARP_EVENT, onWarp);
    window.addEventListener(LOGO_BURST_EVENT, onBurst);
    return () => {
      window.removeEventListener(LOGO_WARP_EVENT, onWarp);
      window.removeEventListener(LOGO_BURST_EVENT, onBurst);
    };
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (mq.matches || !finePointer) return;

    const handleMove = (e: PointerEvent) => {
      if (wrapper.dataset.docked === "true") return;
      const rect = wrapper.getBoundingClientRect();
      const rx = -((e.clientY - rect.top) / rect.height - 0.5) * 14;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
      stage.style.transition = "transform 0.12s ease-out";
      stage.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    const handleLeave = () => {
      stage.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
      stage.style.transform = "rotateX(0deg) rotateY(0deg)";
    };

    wrapper.addEventListener("pointermove", handleMove);
    wrapper.addEventListener("pointerleave", handleLeave);
    return () => {
      wrapper.removeEventListener("pointermove", handleMove);
      wrapper.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      data-logo-anchor="hero"
      data-docked={isDocked ? "true" : "false"}
      className={`logo-reveal-perspective relative ${className}`.trim()}
    >
      <div
        ref={stageRef}
        role="img"
        aria-label="Dolphin Launcher"
        className={`logo-reveal-stage relative aspect-[704/264] w-full select-none ${
          isDocked ? "logo-hero-is-docked" : "logo-hero-is-active"
        }`}
      >
        {LOGO_PARTS.map((part) => {
          const style: CSSProperties = {
            left: `${(part.x / CANVAS_W) * 100}%`,
            top: `${(part.y / CANVAS_H) * 100}%`,
            width: `${(part.w / CANVAS_W) * 100}%`,
            height: `${(part.h / CANVAS_H) * 100}%`,
            ["--logo-delay" as string]: getPartDelay(part),
            ["--logo-exit-delay" as string]: getExitDelay(part),
            ["--logo-return-delay" as string]: getReturnDelay(part),
          };
          return (
            <span
              key={part.id}
              aria-hidden="true"
              className={`logo-part-warp pointer-events-none absolute block ${
                part.kind === "icon" ? "logo-part-warp-icon" : ""
              }`}
              style={style}
            >
              {/* biome-ignore lint/performance/noImgElement: 16 micro lossless WebP slices (0.1–20 KB) positioned at exact coordinates without 16x Next image optimizer overhead */}
              <img
                src={part.src}
                alt=""
                width={part.w}
                height={part.h}
                decoding="async"
                fetchPriority="high"
                className={`block h-full w-full ${getKindClass(part.kind)}`}
              />
            </span>
          );
        })}

        {/* Star-Eye Flare & Dual Shockwave Origin */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute z-10 h-0 w-0"
          style={{ left: "12.2%", top: "73.2%" }}
        >
          <span className="logo-reveal-shockwave" />
          <span className="logo-reveal-shockwave logo-reveal-shockwave-2" />
          <span className="logo-reveal-beam" />
          <span className="logo-reveal-flare">
            <svg
              viewBox="0 0 100 100"
              width="100%"
              height="100%"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient
                  id="dolphinEyeStarGrad"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="45%" stopColor="#f33ce9" />
                  <stop offset="100%" stopColor="#f33ce9" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="24"
                fill="url(#dolphinEyeStarGrad)"
                opacity="0.7"
              />
              <path
                d="M50 4 C52 38 62 48 96 50 C62 52 52 62 50 96 C48 62 38 52 4 50 C38 48 48 38 50 4 Z"
                fill="#ffffff"
              />
            </svg>
          </span>
        </span>
      </div>

      {/* Live-Anchored Star-Warp Arrival/Departure Burst locked 100% to Hero Eye */}
      {burstKey > 0 ? (
        <span
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none absolute z-20 h-0 w-0"
          style={{ left: "12.2%", top: "73.2%" }}
        >
          <span className="logo-warp-ring" />
          <span className="logo-warp-ring logo-warp-ring-2" />
          <span className="logo-warp-slash" />
          <span className="logo-warp-star">
            <svg
              viewBox="0 0 100 100"
              width="100%"
              height="100%"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="24" fill="#f33ce9" opacity="0.45" />
              <path
                d="M50 4 C52 38 62 48 96 50 C62 52 52 62 50 96 C48 62 38 52 4 50 C38 48 48 38 50 4 Z"
                fill="#ffffff"
              />
            </svg>
          </span>
        </span>
      ) : null}
    </div>
  );
}
