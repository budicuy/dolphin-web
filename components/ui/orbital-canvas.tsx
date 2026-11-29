"use client";

import { useEffect, useRef } from "react";

interface CometSpec {
  ringIndex: number;
  color: string;
  speed: number;
  offset: number;
  arcLength: number;
}

const COMETS: CometSpec[] = [
  {
    ringIndex: 1,
    color: "#8F55F5",
    speed: 0.18,
    offset: 0.4,
    arcLength: 0.52,
  },
  {
    ringIndex: 2,
    color: "#F030D0",
    speed: -0.13,
    offset: 2.3,
    arcLength: 0.44,
  },
  {
    ringIndex: 3,
    color: "#38BDF8",
    speed: 0.095,
    offset: 4.1,
    arcLength: 0.38,
  },
];

const RING_SCALES = [0.24, 0.38, 0.54, 0.72] as const;
const RING_TILT_RAD = -0.18;
const ELLIPSE_ASPECT = 0.62;
const TICK_COUNT = 36;

export function OrbitalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId: number | null = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement ?? canvas;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    const drawFrame = (elapsedSeconds: number) => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const baseRadius = Math.max(width, height) * 0.58;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(RING_TILT_RAD);

      // 4 concentric elliptical orbital rings
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(242, 241, 238, 0.08)";
      for (const scale of RING_SCALES) {
        const rx = baseRadius * scale;
        const ry = rx * ELLIPSE_ASPECT;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 36 radial gauge ticks along outer ring
      const outerRx = baseRadius * RING_SCALES[3];
      const outerRy = outerRx * ELLIPSE_ASPECT;
      ctx.strokeStyle = "rgba(242, 241, 238, 0.14)";
      ctx.lineWidth = 1;
      for (let i = 0; i < TICK_COUNT; i++) {
        const angle = (i / TICK_COUNT) * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const isMajor = i % 3 === 0;
        const tickLen = isMajor ? 10 : 5;
        const x1 = outerRx * cos;
        const y1 = outerRy * sin;
        const x2 = (outerRx + tickLen) * cos;
        const y2 = (outerRy + tickLen * ELLIPSE_ASPECT) * sin;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // 3 slow comet arcs
      for (const comet of COMETS) {
        const rx = baseRadius * RING_SCALES[comet.ringIndex];
        const ry = rx * ELLIPSE_ASPECT;
        const headAngle = comet.offset + elapsedSeconds * comet.speed;
        const tailAngle =
          comet.speed >= 0
            ? headAngle - comet.arcLength
            : headAngle + comet.arcLength;

        const startAngle = Math.min(headAngle, tailAngle);
        const endAngle = Math.max(headAngle, tailAngle);

        ctx.save();
        ctx.strokeStyle = comet.color;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, startAngle, endAngle);
        ctx.stroke();

        // Comet head marker
        const hx = rx * Math.cos(headAngle);
        const hy = ry * Math.sin(headAngle);
        ctx.fillStyle = comet.color;
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
      ctx.restore();
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      if (!isVisible || mediaQuery.matches) {
        stopLoop();
        return;
      }
      const elapsedSeconds = (now - startTime) * 0.001;
      drawFrame(elapsedSeconds);
      rafId = window.requestAnimationFrame(tick);
    };

    const startOrStatic = () => {
      stopLoop();
      if (mediaQuery.matches) {
        drawFrame(0);
        return;
      }
      if (isVisible) {
        startTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    startOrStatic();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (mediaQuery.matches || !isVisible) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(canvas.parentElement ?? canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startOrStatic();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    const handleMotionChange = () => {
      startOrStatic();
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      tabIndex={-1}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
