"use client";

import { ArrowUp } from "@phosphor-icons/react";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { scrollToSection } from "@/components/providers/smooth-scroll";
import type { ChapterId } from "@/lib/i18n";

const NAV_OFFSET = 49;

const STAR_PATH =
  "M16 1 C17.1 12.1 19.9 14.9 31 16 C19.9 17.1 17.1 19.9 16 31 C14.9 19.9 12.1 17.1 1 16 C12.1 14.9 14.9 12.1 16 1 Z";

// Normalized [0..1] Delphinus coordinates for 7 chapters (00..06)
const DELPHINUS_NORM = [
  { rx: 0.5, ry: 0.025 },
  { rx: 0.72, ry: 0.183 },
  { rx: 0.3, ry: 0.341 },
  { rx: 0.72, ry: 0.5 },
  { rx: 0.3, ry: 0.658 },
  { rx: 0.72, ry: 0.816 },
  { rx: 0.54, ry: 0.975 },
] as const;

// Subtle twinkling background starfield dots
const AMBIENT_STARS = [
  { rx: 0.22, ry: 0.11, dur: "2.9s", delay: "0.2s" },
  { rx: 0.82, ry: 0.14, dur: "3.7s", delay: "1.1s" },
  { rx: 0.22, ry: 0.31, dur: "2.6s", delay: "0.7s" },
  { rx: 0.84, ry: 0.37, dur: "3.3s", delay: "1.5s" },
  { rx: 0.19, ry: 0.51, dur: "3.9s", delay: "0.4s" },
  { rx: 0.82, ry: 0.69, dur: "2.8s", delay: "1.2s" },
  { rx: 0.21, ry: 0.88, dur: "3.5s", delay: "0.9s" },
  { rx: 0.8, ry: 0.93, dur: "3.0s", delay: "1.8s" },
] as const;

function buildSmoothConstellationPath(
  pts: readonly { x: number; y: number }[],
): string {
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

function computeStarArcLengths(
  pathEl: SVGPathElement,
  points: readonly { x: number; y: number }[],
): number[] {
  const total = pathEl.getTotalLength();
  const samples = 800;
  const lengths: number[] = new Array(points.length).fill(0);
  lengths[0] = 0;
  lengths[points.length - 1] = total;

  let searchStart = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const target = points[i];
    let bestS = (searchStart / samples) * total;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let k = searchStart; k <= samples; k++) {
      const s = (k / samples) * total;
      const pt = pathEl.getPointAtLength(s);
      const d = (pt.x - target.x) ** 2 + (pt.y - target.y) ** 2;
      if (d < bestDist) {
        bestDist = d;
        bestS = s;
      } else if (d > bestDist + 36 && pt.y > target.y) {
        break;
      }
    }
    lengths[i] = bestS;
    searchStart = Math.max(searchStart, Math.floor((bestS / total) * samples));
  }
  return lengths;
}

export function ScrollRuler() {
  const { dict } = useLocale();
  const [isDesktopXl, setIsDesktopXl] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [boxSize, setBoxSize] = useState({ w: 41, h: 600 });

  const navRef = useRef<HTMLElement | null>(null);
  const glowPathRef = useRef<SVGPathElement | null>(null);
  const corePathRef = useRef<SVGPathElement | null>(null);
  const headWrapRef = useRef<HTMLSpanElement | null>(null);
  const headSvgRef = useRef<SVGSVGElement | null>(null);

  // Only mount Constellation nav & observers on xl (>=1280px) desktop viewports
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const sync = () => setIsDesktopXl(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Track exact pixel dimensions of <nav> so 1 SVG unit === 1 CSS pixel (zero stretch distortion!)
  useEffect(() => {
    if (!isDesktopXl) return;
    const navEl = navRef.current;
    if (!navEl) return;

    const measure = () => {
      const rect = navEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBoxSize((prev) =>
          Math.abs(prev.w - rect.width) < 0.5 &&
          Math.abs(prev.h - rect.height) < 0.5
            ? prev
            : { w: rect.width, h: rect.height },
        );
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(navEl);
    return () => ro.disconnect();
  }, [isDesktopXl]);

  const pixelPoints = DELPHINUS_NORM.map((p) => ({
    x: p.rx * boxSize.w,
    y: p.ry * boxSize.h,
  }));
  const constellationPath = buildSmoothConstellationPath(pixelPoints);

  useEffect(() => {
    if (!isDesktopXl) return;
    const glowEl = glowPathRef.current;
    const coreEl = corePathRef.current;
    const headWrap = headWrapRef.current;
    const headSvg = headSvgRef.current;
    if (!glowEl || !coreEl || !headWrap || !headSvg) return;

    const pts = DELPHINUS_NORM.map((p) => ({
      x: p.rx * boxSize.w,
      y: p.ry * boxSize.h,
    }));
    const totalLen = coreEl.getTotalLength();
    if (totalLen <= 0) return;

    const starArcLengths = computeStarArcLengths(coreEl, pts);

    // Oversized dash gap (+40px) completely eliminates Chromium stroke-dashoffset wrap-around at 0%
    const dashSpan = totalLen + 40;
    glowEl.style.strokeDasharray = `${dashSpan} ${dashSpan}`;
    coreEl.style.strokeDasharray = `${dashSpan} ${dashSpan}`;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let targetLen = 0;
    let smoothLen = 0;
    let initialized = false;
    let rafId: number | null = null;
    let cachedMaxScroll = 1;
    let cachedStops: number[] = [];

    const recomputeSectionStops = () => {
      const scrollY = window.scrollY;
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const count = dict.ruler.chapters.length;
      const stops: number[] = dict.ruler.chapters.map((chapter, idx) => {
        if (idx === 0) return 0;
        const el = document.getElementById(chapter.id);
        if (!el) return (idx / Math.max(1, count - 1)) * cachedMaxScroll;
        const docTop = el.getBoundingClientRect().top + scrollY;
        return Math.max(0, Math.min(cachedMaxScroll, docTop - NAV_OFFSET));
      });
      for (let i = 1; i < stops.length; i++) {
        if (stops[i] < stops[i - 1]) stops[i] = stops[i - 1];
      }
      cachedStops = stops;
    };

    recomputeSectionStops();

    const computeScrollMetrics = () => {
      const scrollY = window.scrollY;
      const stops = cachedStops;
      if (stops.length === 0) return;

      if (scrollY <= stops[0] + 1) {
        targetLen = 0;
        setActiveIndex(0);
        return;
      }

      const lastIdx = stops.length - 1;
      if (scrollY >= stops[lastIdx] - 2) {
        targetLen = totalLen;
        setActiveIndex(lastIdx);
        return;
      }

      let segIdx = 0;
      for (let i = 0; i < lastIdx; i++) {
        if (scrollY >= stops[i] - 2) {
          segIdx = i;
        }
      }

      const s0 = stops[segIdx];
      const s1 = stops[segIdx + 1];
      const localT =
        s1 > s0 ? Math.min(1, Math.max(0, (scrollY - s0) / (s1 - s0))) : 0;

      const arc0 = starArcLengths[segIdx] ?? 0;
      const arc1 = starArcLengths[segIdx + 1] ?? totalLen;
      targetLen = arc0 + (arc1 - arc0) * localT;

      const nextActive = localT >= 0.85 ? segIdx + 1 : segIdx;
      setActiveIndex(nextActive);
    };

    const renderFrame = () => {
      if (reducedMotion || !initialized) {
        smoothLen = targetLen;
        initialized = true;
      } else {
        smoothLen += (targetLen - smoothLen) * 0.24;
      }

      if (Math.abs(targetLen - smoothLen) < 0.3) {
        smoothLen = targetLen;
      }

      const clampedLen = Math.max(0, Math.min(totalLen, smoothLen));

      // Hide lit stroke completely at scrollY = 0 so zero line/cap bleed appears anywhere
      if (clampedLen < 1.5) {
        glowEl.style.opacity = "0";
        coreEl.style.opacity = "0";
        glowEl.style.strokeDashoffset = `${dashSpan}`;
        coreEl.style.strokeDashoffset = `${dashSpan}`;
      } else {
        const offset = dashSpan - clampedLen;
        glowEl.style.opacity = "0.72";
        coreEl.style.opacity = "1";
        glowEl.style.strokeDashoffset = offset.toFixed(2);
        coreEl.style.strokeDashoffset = offset.toFixed(2);
      }

      const pt = coreEl.getPointAtLength(clampedLen);
      headWrap.style.transform = `translate3d(${pt.x.toFixed(2)}px, ${pt.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      const rot = (clampedLen / Math.max(1, totalLen)) * 270;
      headSvg.style.transform = `rotate(${rot.toFixed(1)}deg)`;

      if (!reducedMotion && Math.abs(targetLen - smoothLen) > 0.25) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      computeScrollMetrics();
      if (rafId === null) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleResize = () => {
      recomputeSectionStops();
      schedule();
    };

    const docResizeObserver = new ResizeObserver(handleResize);
    docResizeObserver.observe(document.body);

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      docResizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
    };
  }, [isDesktopXl, dict.ruler.chapters, boxSize.w, boxSize.h]);

  if (!isDesktopXl) return null;

  const handleJump = (id: ChapterId) => {
    scrollToSection(id);
  };

  return (
    <aside
      aria-label="Constellation navigation"
      className="pointer-events-none fixed top-[49px] right-0 bottom-0 z-40 hidden w-[42px] flex-col items-center justify-between border-l border-line pt-4 pb-3.5 select-none xl:flex"
      style={{
        background:
          "radial-gradient(ellipse 95% 65% at 100% 50%, rgba(156, 29, 240, 0.09) 0%, rgba(243, 60, 233, 0.025) 45%, transparent 78%)",
      }}
    >
      {/* Full-Height Pixel-Exact Slim Delphinus Constellation */}
      <nav
        ref={navRef}
        aria-label="Chapter quick jump"
        className="pointer-events-auto relative mb-5 w-full flex-1"
      >
        {/* Ambient Twinkling Background Starfield */}
        {AMBIENT_STARS.map((s) => {
          const style: CSSProperties = {
            left: `${(s.rx * boxSize.w).toFixed(1)}px`,
            top: `${(s.ry * boxSize.h).toFixed(1)}px`,
            ["--tw-dur" as string]: s.dur,
            ["--tw-del" as string]: s.delay,
          };
          return (
            <span
              key={`${s.rx}-${s.ry}`}
              aria-hidden="true"
              className="constellation-ambient-dot"
              style={style}
            />
          );
        })}

        {/* 1:1 Pixel-Coordinate SVG Constellation Lines */}
        <svg
          width={boxSize.w}
          height={boxSize.h}
          viewBox={`0 0 ${boxSize.w} ${boxSize.h}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient
              id="delphinusGrad"
              x1="0"
              y1="0"
              x2="0"
              y2={boxSize.h}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#9c1df0" />
              <stop offset="65%" stopColor="#f33ce9" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <path
            d={constellationPath}
            fill="none"
            stroke="rgba(243, 60, 233, 0.24)"
            strokeWidth="1"
            strokeDasharray="2.5 4.5"
          />
          <path
            ref={glowPathRef}
            d={constellationPath}
            fill="none"
            stroke="url(#delphinusGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ filter: "blur(3px)", opacity: 0 }}
          />
          <path
            ref={corePathRef}
            d={constellationPath}
            fill="none"
            stroke="url(#delphinusGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />
        </svg>

        {/* Traveling Comet Star Head locked 1:1 to SVG curve pixels (GPU translate3d) */}
        <span
          ref={headWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-[6] flex h-4 w-4 items-center justify-center"
          style={{
            transform: `translate3d(${pixelPoints[0].x.toFixed(2)}px, ${pixelPoints[0].y.toFixed(2)}px, 0) translate(-50%, -50%)`,
          }}
        >
          <svg
            ref={headSvgRef}
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="h-4 w-4"
            style={{
              filter: "drop-shadow(0 0 9px rgba(243, 60, 233, 0.95))",
            }}
          >
            <path d={STAR_PATH} fill="#ffffff" />
          </svg>
        </span>

        {/* 6 Interactive Constellation Stars locked 1:1 to pixelPoints & Section Stops */}
        {dict.ruler.chapters.map((chapter, idx) => {
          const pt = pixelPoints[idx] ?? pixelPoints[0];
          const isActive = idx === activeIndex;
          const isLit = idx <= activeIndex;

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleJump(chapter.id)}
              aria-label={`${chapter.code} ${chapter.label}`}
              aria-current={isActive ? "true" : undefined}
              className={`constellation-star-btn group absolute z-[5] flex h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-transparent focus-visible:outline-none ${
                isActive ? "is-active" : ""
              } ${isLit ? "is-lit" : ""}`}
              style={{
                left: `${pt.x.toFixed(2)}px`,
                top: `${pt.y.toFixed(2)}px`,
              }}
            >
              <span aria-hidden="true" className="constellation-ignite-ring" />
              <svg
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="constellation-star-svg"
              >
                <path d={STAR_PATH} />
              </svg>

              {/* Astronomy Callout Line + Label on Hover/Focus */}
              <span aria-hidden="true" className="constellation-callout">
                <span className="constellation-callout-box">
                  <span className="mr-1.5 text-accent-ink">{chapter.code}</span>
                  {chapter.label}
                </span>
                <span className="constellation-callout-line" />
              </span>
            </button>
          );
        })}
      </nav>

      {/* Light Slim Diamond Back-to-Top Button */}
      <div className="constellation-top-wrap pointer-events-auto relative flex h-8 w-8 items-center justify-center">
        <button
          type="button"
          onClick={() => handleJump("hero")}
          aria-label="Back to top"
          className="flex h-6 w-6 rotate-45 items-center justify-center border border-line bg-bg/70 text-muted backdrop-blur-sm transition-all duration-200 hover:border-accent-magenta hover:bg-accent-magenta hover:text-invert-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink"
        >
          <ArrowUp
            size={12}
            weight="bold"
            aria-hidden="true"
            className="-rotate-45"
          />
        </button>
        <span aria-hidden="true" className="constellation-callout">
          <span className="constellation-callout-box">
            <span className="mr-1.5 text-accent-ink">✦</span>TOP
          </span>
          <span className="constellation-callout-line" />
        </span>
      </div>
    </aside>
  );
}
