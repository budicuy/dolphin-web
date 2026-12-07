"use client";

import { useEffect, useRef } from "react";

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
  color: string;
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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    const starEl = starRef.current;
    if (!canvas || !starEl) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.documentElement.classList.add("has-star-cursor");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let frameCount = 0;
    let rafId = 0;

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
    };

    const trail: TrailPoint[] = [];
    const sparks: StarSpark[] = [];
    const rings: DiamondRing[] = [];
    const slashes: CrossSlash[] = [];

    const draw4Star = (
      x: number,
      y: number,
      r: number,
      rot: number,
      color: string,
      alpha: number,
      glow = 6,
    ) => {
      if (r <= 0.2 || alpha <= 0.01) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = color;
      if (glow > 0) {
        ctx.shadowColor = "#f33ce9";
        ctx.shadowBlur = glow;
      }
      ctx.beginPath();
      const inner = r * 0.2;
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : inner;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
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
          color: Math.random() > 0.45 ? "#ffffff" : "#f33ce9",
        });
      }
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
          color: "#ffffff",
        });
      }
    };

    const onPointerUp = () => {
      ptr.down = false;
    };

    const onMouseLeave = () => {
      ptr.visible = false;
      starEl.style.opacity = "0";
    };

    const drawSilkComet = () => {
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.058;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }
      if (trail.length < 3) return;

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

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(p1.x, p1.y, mx2, my2);
        ctx.lineCap = "round";
        if (ratio > 0.72) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`;
        } else if (ratio > 0.3) {
          ctx.strokeStyle = `rgba(243, 60, 233, ${(alpha * 0.85).toFixed(3)})`;
        } else {
          ctx.strokeStyle = `rgba(156, 29, 240, ${(alpha * 0.72).toFixed(3)})`;
        }
        ctx.lineWidth = Math.max(0.5, ratio * 5.2 * p1.life * dragBoost);
        ctx.shadowColor = "#f33ce9";
        ctx.shadowBlur = 12 * ratio;
        ctx.stroke();
        ctx.restore();
      }
    };

    const tick = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      const targetScale = ptr.down ? 0.76 : ptr.hover ? 1.24 : 1;
      ptr.vScale = (ptr.vScale + (targetScale - ptr.scale) * 0.24) * 0.72;
      ptr.scale += ptr.vScale;

      const hoverAngle = ptr.hover ? 45 : 0;
      ptr.angle += (ptr.targetAngle + hoverAngle - ptr.angle) * 0.2;

      if (ptr.visible) {
        const idleBreath = 1 + Math.sin(frameCount * 0.07) * 0.04;
        starEl.style.transform = `translate3d(${ptr.x.toFixed(1)}px, ${ptr.y.toFixed(1)}px, 0) scale(${(ptr.scale * idleBreath).toFixed(3)}) rotate(${ptr.angle.toFixed(1)}deg)`;
      }

      drawSilkComet();

      // Diamond Rings (Option 3 Click)
      for (let i = rings.length - 1; i >= 0; i--) {
        const rg = rings[i];
        rg.life -= rg.decay;
        if (rg.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        const prog = 1 - rg.life;
        const eased = 1 - (1 - prog) ** 3;
        const rad = rg.r + (rg.maxR - rg.r) * eased;

        ctx.save();
        ctx.translate(rg.x, rg.y);
        ctx.strokeStyle = rg.color;
        ctx.globalAlpha = rg.life * 0.88;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = rg.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(0, -rad);
        ctx.lineTo(rad, 0);
        ctx.lineTo(0, rad);
        ctx.lineTo(-rad, 0);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }

      // Cross-Star (+) Slashes (Option 3 Click)
      for (let i = slashes.length - 1; i >= 0; i--) {
        const s = slashes[i];
        s.life -= s.decay;
        if (s.life <= 0) {
          slashes.splice(i, 1);
          continue;
        }
        const prog = 1 - s.life;
        const w = s.maxW * (0.35 + prog * 1.15);

        for (const angle of [0, Math.PI / 2]) {
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(angle);
          ctx.globalAlpha = s.life;
          const grad = ctx.createLinearGradient(-w, 0, w, 0);
          grad.addColorStop(0, "rgba(243, 60, 233, 0)");
          grad.addColorStop(0.5, "#ffffff");
          grad.addColorStop(1, "rgba(243, 60, 233, 0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.2 * s.life;
          ctx.shadowColor = "#f33ce9";
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.moveTo(-w, 0);
          ctx.lineTo(w, 0);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 4-Point Star Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;
        p.rot += p.vRot;
        p.life -= p.decay;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        draw4Star(
          p.x,
          p.y,
          p.r * (0.35 + p.life * 0.65),
          p.rot,
          p.color,
          p.life,
          7,
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-star-cursor");
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998] h-full w-full"
      />
      <div
        ref={starRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -mt-[15px] -ml-[15px] h-[30px] w-[30px] opacity-0 will-change-transform"
      >
        <svg
          viewBox="0 0 40 40"
          width="30"
          height="30"
          fill="none"
          aria-hidden="true"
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
