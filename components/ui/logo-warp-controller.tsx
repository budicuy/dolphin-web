"use client";

import { useEffect, useRef } from "react";

export const LOGO_WARP_THRESHOLD = 145;
export const LOGO_WARP_EVENT = "dolphin:logo-warp";
export const LOGO_BURST_EVENT = "dolphin:logo-burst";

export interface LogoWarpDetail {
  docked: boolean;
  animated: boolean;
}

export interface LogoBurstDetail {
  target: "hero" | "nav";
}

const EYE_X_RATIO = 0.122;
const EYE_Y_RATIO = 0.732;
const COMET_DURATION_MS = 285;

function getEyeCoords(el: Element): { x: number; y: number } {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left + rect.width * EYE_X_RATIO,
    y: rect.top + rect.height * EYE_Y_RATIO,
  };
}

export function LogoWarpController() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let isDocked = window.scrollY > LOGO_WARP_THRESHOLD;
    let activeRaf: number | null = null;
    let activeRunId = 0;

    // Broadcast initial state on mount (no comet flight)
    window.dispatchEvent(
      new CustomEvent<LogoWarpDetail>(LOGO_WARP_EVENT, {
        detail: { docked: isDocked, animated: false },
      }),
    );

    const clearCometVisuals = () => {
      if (activeRaf !== null) {
        cancelAnimationFrame(activeRaf);
        activeRaf = null;
      }
      if (svgRef.current) {
        svgRef.current.innerHTML = "";
      }
      if (headRef.current) {
        headRef.current.style.opacity = "0";
      }
    };

    const launchLiveComet = (toDocked: boolean) => {
      clearCometVisuals();

      const svg = svgRef.current;
      const head = headRef.current;
      const heroEl = document.querySelector('[data-logo-anchor="hero"]');
      const navEl = document.querySelector('[data-logo-anchor="nav"]');

      if (!svg || !head || !heroEl || !navEl) {
        return;
      }

      const targetKey: "hero" | "nav" = toDocked ? "nav" : "hero";
      const sourceEl = toDocked ? heroEl : navEl;
      const targetEl = toDocked ? navEl : heroEl;

      // Trigger subtle departure burst at source eye
      window.dispatchEvent(
        new CustomEvent<LogoBurstDetail>(LOGO_BURST_EVENT, {
          detail: { target: toDocked ? "hero" : "nav" },
        }),
      );

      // Snapshot start point; target point is tracked LIVE every animation frame!
      const startPt = getEyeCoords(sourceEl);
      const ns = "http://www.w3.org/2000/svg";
      const runId = ++activeRunId;
      const gradId = `dolphinCometGrad_${runId}`;

      const defs = document.createElementNS(ns, "defs");
      const grad = document.createElementNS(ns, "linearGradient");
      grad.setAttribute("id", gradId);
      grad.setAttribute("gradientUnits", "userSpaceOnUse");

      const stop0 = document.createElementNS(ns, "stop");
      stop0.setAttribute("offset", "0%");
      stop0.setAttribute("stop-color", "#9c1df0");
      stop0.setAttribute("stop-opacity", "0");

      const stop1 = document.createElementNS(ns, "stop");
      stop1.setAttribute("offset", "55%");
      stop1.setAttribute("stop-color", "#f33ce9");
      stop1.setAttribute("stop-opacity", "0.95");

      const stop2 = document.createElementNS(ns, "stop");
      stop2.setAttribute("offset", "100%");
      stop2.setAttribute("stop-color", "#ffffff");
      stop2.setAttribute("stop-opacity", "1");

      grad.appendChild(stop0);
      grad.appendChild(stop1);
      grad.appendChild(stop2);
      defs.appendChild(grad);

      const glowPath = document.createElementNS(ns, "path");
      glowPath.setAttribute("fill", "none");
      glowPath.setAttribute("stroke", `url(#${gradId})`);
      glowPath.setAttribute("stroke-width", "6");
      glowPath.setAttribute("stroke-linecap", "round");
      glowPath.style.filter = "blur(4px)";

      const corePath = document.createElementNS(ns, "path");
      corePath.setAttribute("fill", "none");
      corePath.setAttribute("stroke", `url(#${gradId})`);
      corePath.setAttribute("stroke-width", "2.2");
      corePath.setAttribute("stroke-linecap", "round");

      svg.appendChild(defs);
      svg.appendChild(glowPath);
      svg.appendChild(corePath);

      const t0 = performance.now();

      const step = (now: number) => {
        if (runId !== activeRunId) return;

        const raw = Math.min(1, (now - t0) / COMET_DURATION_MS);
        const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - (-2 * raw + 2) ** 3 / 2;

        // Recompute destination eye coordinates LIVE every frame so fast scroll never misses!
        const endPt = getEyeCoords(targetEl);

        // Clamp off-screen hero start gracefully if triggered deep down
        const sx = startPt.x;
        const sy = Math.max(-80, Math.min(window.innerHeight + 80, startPt.y));
        const ex = endPt.x;
        const ey = endPt.y;

        const cx = (sx + ex) * 0.5 - 105;
        const cy = Math.min(sy, ey) + Math.abs(ey - sy) * 0.35;
        const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;

        grad.setAttribute("x1", sx.toFixed(1));
        grad.setAttribute("y1", sy.toFixed(1));
        grad.setAttribute("x2", ex.toFixed(1));
        grad.setAttribute("y2", ey.toFixed(1));
        glowPath.setAttribute("d", d);
        corePath.setAttribute("d", d);

        const len = corePath.getTotalLength();
        const tailLen = Math.min(210, Math.max(40, len * 0.55));
        const pt = corePath.getPointAtLength(t * len);

        const dashOffset = len - t * (len + tailLen);
        const dashArr = `${tailLen.toFixed(1)} ${(len * 2).toFixed(1)}`;
        corePath.setAttribute("stroke-dasharray", dashArr);
        corePath.setAttribute("stroke-dashoffset", dashOffset.toFixed(1));
        glowPath.setAttribute("stroke-dasharray", dashArr);
        glowPath.setAttribute("stroke-dashoffset", dashOffset.toFixed(1));

        head.style.left = `${pt.x.toFixed(1)}px`;
        head.style.top = `${pt.y.toFixed(1)}px`;
        head.style.transform = `scale(${(0.7 + Math.sin(raw * Math.PI) * 0.7).toFixed(2)}) rotate(${(raw * 145).toFixed(0)}deg)`;
        head.style.opacity =
          raw > 0.88 ? `${((1 - raw) / 0.12).toFixed(2)}` : "1";

        if (raw < 1) {
          activeRaf = requestAnimationFrame(step);
        } else {
          clearCometVisuals();
          // Trigger precision arrival Star-Burst anchored inside the target eye element itself!
          window.dispatchEvent(
            new CustomEvent<LogoBurstDetail>(LOGO_BURST_EVENT, {
              detail: { target: targetKey },
            }),
          );
        }
      };

      activeRaf = requestAnimationFrame(step);
    };

    const handleScroll = () => {
      const nextDocked = window.scrollY > LOGO_WARP_THRESHOLD;
      if (nextDocked === isDocked) return;
      isDocked = nextDocked;

      window.dispatchEvent(
        new CustomEvent<LogoWarpDetail>(LOGO_WARP_EVENT, {
          detail: { docked: isDocked, animated: !prefersReducedMotion },
        }),
      );

      if (!prefersReducedMotion) {
        launchLiveComet(isDocked);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearCometVisuals();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] overflow-hidden"
    >
      <svg
        ref={svgRef}
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      />
      <div
        ref={headRef}
        className="pointer-events-none fixed h-9 w-9 -translate-x-1/2 -translate-y-1/2 opacity-0"
      >
        <svg
          viewBox="0 0 100 100"
          width="100%"
          height="100%"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="cometHeadGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#f33ce9" />
              <stop offset="100%" stopColor="#f33ce9" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="26"
            fill="url(#cometHeadGrad)"
            opacity="0.8"
          />
          <path
            d="M50 4 C52 38 62 48 96 50 C62 52 52 62 50 96 C48 62 38 52 4 50 C38 48 48 38 50 4 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </div>
  );
}
