"use client";

import { useEffect, useRef, useState } from "react";
import { getStarSprite, stampStarSprite } from "@/lib/star-sprite";

interface TrailPoint {
  x: number;
  y: number;
  life: number;
  drag: boolean;
}

interface StarSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vRot: number;
  life: number;
  decay: number;
  isWhite: boolean;
}

interface DiamondRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  decay: number;
  color: string;
}

interface CrossSlash {
  x: number;
  y: number;
  life: number;
  decay: number;
  maxW: number;
}

export function StarCursor() {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (finePointer && !reducedMotion) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const starEl = starRef.current;
    if (!canvas || !starEl) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const whiteStarSprite = getStarSprite("#ffffff", "#f33ce9");
    const fuchsiaStarSprite = getStarSprite("#f33ce9", "#f33ce9");

    document.documentElement.classList.add("has-star-cursor");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let rafId = 0;
    let canvasDirty = false;
    let lastTime = 0;

    const ptr = {
      x: width / 2,
      y: height / 2,
      visible: false,
      down: false,
      hover: false,
      scale: 1,
      vScale: 0,
      angle: 0,
      targetAngle: 0,
      lastRenderedX: -9999,
      lastRenderedY: -9999,
      lastRenderedScale: 1,
      lastRenderedAngle: 0,
    };

    const trail: TrailPoint[] = [];
    const sparks: StarSpark[] = [];
    const rings: DiamondRing[] = [];
    const slashes: CrossSlash[] = [];

    const ensureRunning = () => {
      if (rafId === 0 && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopAndClear = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      trail.length = 0;
      sparks.length = 0;
      rings.length = 0;
      slashes.length = 0;
      if (canvasDirty) {
        ctx.clearRect(0, 0, width, height);
        canvasDirty = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - ptr.x;
      const dy = e.clientY - ptr.y;
      const spd = Math.hypot(dx, dy);
      ptr.x = e.clientX;
      ptr.y = e.clientY;

      if (!ptr.visible) {
        ptr.visible = true;
        starEl.style.opacity = "1";
      }

      const target = e.target as Element | null;
      ptr.hover = Boolean(
        target?.closest?.(
          'a, button, summary, [role="button"], input, select, textarea',
        ),
      );

      // Interpolate fast movements so Silk Comet spline stays completely smooth
      const steps = Math.min(4, Math.max(1, Math.floor(spd / 14)));
      const last = trail[trail.length - 1];
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const ix = last ? last.x + (ptr.x - last.x) * t : ptr.x;
        const iy = last ? last.y + (ptr.y - last.y) * t : ptr.y;
        trail.push({ x: ix, y: iy, life: 1, drag: ptr.down });
      }
      while (trail.length > 28) trail.shift();

      // Subtle Silk Stardust on fast move or drag (Option 1)
      if ((spd > 10 && Math.random() < 0.55) || (ptr.down && spd > 3)) {
        sparks.push({
          x: ptr.x + (Math.random() - 0.5) * 8,
          y: ptr.y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 + 0.25,
          r: 2.5 + Math.random() * 2.4,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.08,
          life: 1,
          decay: 0.038,
          isWhite: Math.random() > 0.45,
        });
      }

      ensureRunning();
    };

    const onPointerDown = (e: PointerEvent) => {
      ptr.down = true;
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.vScale -= 0.28;
      ptr.targetAngle += 90;

      // Option 3 Click Effect: Cross-Star Flash (+) + Diamond Ring + 4 Diagonal Stars
      rings.push({
        x: ptr.x,
        y: ptr.y,
        r: 6,
        maxR: 48,
        life: 1,
        decay: 0.042,
        color: "#f33ce9",
      });
      slashes.push({
        x: ptr.x,
        y: ptr.y,
        life: 1,
        decay: 0.06,
        maxW: 66,
      });
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        sparks.push({
          x: ptr.x,
          y: ptr.y,
          vx: Math.cos(a) * 3.6,
          vy: Math.sin(a) * 3.6,
          r: 5.8,
          rot: 0,
          vRot: 0.1,
          life: 1,
          decay: 0.038,
          isWhite: true,
        });
      }

      ensureRunning();
    };

    const onPointerUp = () => {
      ptr.down = false;
      ensureRunning();
    };

    const onMouseLeave = () => {
      ptr.visible = false;
      starEl.style.opacity = "0";
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopAndClear();
      }
    };

    const drawSilkComet = (step: number) => {
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.058 * step;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }
      if (trail.length < 3) return;

      ctx.lineCap = "round";
      ctx.globalAlpha = 1;

      // Two-pass soft glow + crisp silk core (zero ctx.shadowBlur & zero ctx.save/restore!)
      for (let i = 1; i < trail.length - 1; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const p2 = trail[i + 1];
        const mx1 = (p0.x + p1.x) * 0.5;
        const my1 = (p0.y + p1.y) * 0.5;
        const mx2 = (p1.x + p2.x) * 0.5;
        const my2 = (p1.y + p2.y) * 0.5;

        const ratio = i / (trail.length - 1);
        const alpha = ratio * p1.life;
        const dragBoost = p1.drag ? 1.45 : 1;
        const coreW = Math.max(0.5, ratio * 5.2 * p1.life * dragBoost);

        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(p1.x, p1.y, mx2, my2);

        // Soft fuchsia aura pass (replaces expensive Gaussian shadowBlur)
        ctx.strokeStyle = `rgba(243, 60, 233, ${(alpha * 0.24).toFixed(3)})`;
        ctx.lineWidth = coreW + 8 * ratio;
        ctx.stroke();

        // Crisp silk core pass
        if (ratio > 0.72) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`;
        } else if (ratio > 0.3) {
          ctx.strokeStyle = `rgba(243, 60, 233, ${(alpha * 0.85).toFixed(3)})`;
        } else {
          ctx.strokeStyle = `rgba(156, 29, 240, ${(alpha * 0.72).toFixed(3)})`;
        }
        ctx.lineWidth = coreW;
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt =
        lastTime > 0 ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;
      const step = dt * 60;

      const targetScale = ptr.down ? 0.76 : ptr.hover ? 1.24 : 1;
      ptr.vScale = (ptr.vScale + (targetScale - ptr.scale) * 0.24) * 0.72;
      ptr.scale += ptr.vScale;

      const hoverAngle = ptr.hover ? 45 : 0;
      ptr.angle += (ptr.targetAngle + hoverAngle - ptr.angle) * 0.2;

      const posChanged =
        Math.abs(ptr.x - ptr.lastRenderedX) > 0.05 ||
        Math.abs(ptr.y - ptr.lastRenderedY) > 0.05 ||
        Math.abs(ptr.scale - ptr.lastRenderedScale) > 0.002 ||
        Math.abs(ptr.angle - ptr.lastRenderedAngle) > 0.05;

      if (ptr.visible && posChanged) {
        starEl.style.transform = `translate3d(${ptr.x.toFixed(1)}px, ${ptr.y.toFixed(1)}px, 0) scale(${ptr.scale.toFixed(3)}) rotate(${ptr.angle.toFixed(1)}deg)`;
        ptr.lastRenderedX = ptr.x;
        ptr.lastRenderedY = ptr.y;
        ptr.lastRenderedScale = ptr.scale;
        ptr.lastRenderedAngle = ptr.angle;
      }

      const hasCanvasWork =
        trail.length > 0 ||
        rings.length > 0 ||
        slashes.length > 0 ||
        sparks.length > 0;

      if (hasCanvasWork || canvasDirty) {
        ctx.clearRect(0, 0, width, height);
        canvasDirty = false;
      }

      if (hasCanvasWork) {
        drawSilkComet(step);

        // Diamond Rings (Option 3 Click — 2-pass aura + crisp stroke, zero shadowBlur)
        for (let i = rings.length - 1; i >= 0; i--) {
          const rg = rings[i];
          rg.life -= rg.decay * step;
          if (rg.life <= 0) {
            rings.splice(i, 1);
            continue;
          }
          const prog = 1 - rg.life;
          const eased = 1 - (1 - prog) ** 3;
          const rad = rg.r + (rg.maxR - rg.r) * eased;

          ctx.beginPath();
          ctx.moveTo(rg.x, rg.y - rad);
          ctx.lineTo(rg.x + rad, rg.y);
          ctx.lineTo(rg.x, rg.y + rad);
          ctx.lineTo(rg.x - rad, rg.y);
          ctx.closePath();

          ctx.strokeStyle = rg.color;
          ctx.globalAlpha = rg.life * 0.24;
          ctx.lineWidth = 7;
          ctx.stroke();

          ctx.globalAlpha = rg.life * 0.88;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Cross-Star (+) Slashes (Option 3 Click — zero shadowBlur)
        for (let i = slashes.length - 1; i >= 0; i--) {
          const s = slashes[i];
          s.life -= s.decay * step;
          if (s.life <= 0) {
            slashes.splice(i, 1);
            continue;
          }
          const prog = 1 - s.life;
          const w = s.maxW * (0.35 + prog * 1.15);

          for (const horizontal of [true, false]) {
            const x0 = horizontal ? s.x - w : s.x;
            const y0 = horizontal ? s.y : s.y - w;
            const x1 = horizontal ? s.x + w : s.x;
            const y1 = horizontal ? s.y : s.y + w;

            const grad = ctx.createLinearGradient(x0, y0, x1, y1);
            grad.addColorStop(0, "rgba(243, 60, 233, 0)");
            grad.addColorStop(0.5, "#ffffff");
            grad.addColorStop(1, "rgba(243, 60, 233, 0)");

            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);

            ctx.globalAlpha = s.life * 0.3;
            ctx.strokeStyle = "#f33ce9";
            ctx.lineWidth = 7 * s.life;
            ctx.stroke();

            ctx.globalAlpha = s.life;
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.2 * s.life;
            ctx.stroke();
          }
        }

        // 4-Point Star Sparks (pre-rendered offscreen sprite, zero shadowBlur!)
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.x += p.vx * step;
          p.y += p.vy * step;
          const damp = 0.95 ** step;
          p.vx *= damp;
          p.vy *= damp;
          p.rot += p.vRot * step;
          p.life -= p.decay * step;
          if (p.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          const sprite = p.isWhite ? whiteStarSprite : fuchsiaStarSprite;
          if (sprite) {
            stampStarSprite(
              ctx,
              sprite,
              p.x,
              p.y,
              p.r * (0.35 + p.life * 0.65),
              p.rot,
              p.life,
            );
          }
        }

        ctx.globalAlpha = 1;
        canvasDirty =
          trail.length > 0 ||
          rings.length > 0 ||
          slashes.length > 0 ||
          sparks.length > 0;
      }

      const springSettled =
        Math.abs(targetScale - ptr.scale) < 0.002 &&
        Math.abs(ptr.vScale) < 0.002 &&
        Math.abs(ptr.targetAngle + hoverAngle - ptr.angle) < 0.08;

      if (canvasDirty || !springSettled) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      document.documentElement.classList.remove("has-star-cursor");
      stopAndClear();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998] h-full w-full"
      />
      <div
        ref={starRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -mt-[15px] -ml-[15px] h-[30px] w-[30px] opacity-0"
      >
        <svg
          viewBox="0 0 40 40"
          width="30"
          height="30"
          fill="none"
          aria-hidden="true"
          className="star-cursor-breathe"
          style={{ filter: "drop-shadow(0 0 8px rgba(243, 60, 233, 0.92))" }}
        >
          <circle cx="20" cy="20" r="6" fill="#f33ce9" opacity="0.34" />
          <path
            d="M20 2 C21 15.2 24.8 19 38 20 C24.8 21 21 24.8 20 38 C19 24.8 15.2 21 2 20 C15.2 19 19 15.2 20 2 Z"
            fill="#ffffff"
            stroke="rgba(11, 8, 18, 0.45)"
            strokeWidth="0.9"
          />
        </svg>
      </div>
    </>
  );
}
