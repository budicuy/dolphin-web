"use client";

import {
  Check,
  Copy,
  TerminalWindow,
  WarningCircle,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import {
  buildInstallCommand,
  DEFAULT_SITE_ORIGIN,
  type InstallChannel,
} from "@/lib/install-commands";
import { getStarSprite, stampStarSprite } from "@/lib/star-sprite";

function perimPt(s: number, pad: number, bw: number, bh: number) {
  const p = 2 * (bw + bh);
  let d = ((s % p) + p) % p;
  if (d < bw) return { x: pad + d, y: pad };
  d -= bw;
  if (d < bh) return { x: pad + bw, y: pad + d };
  d -= bh;
  if (d < bw) return { x: pad + bw - d, y: pad + bh };
  d -= bw;
  return { x: pad, y: pad + bh - d };
}

export function InstallCommandBar({
  hasStableRelease,
}: {
  hasStableRelease: boolean;
}) {
  const { dict } = useLocale();
  const [channel, setChannel] = useState<InstallChannel>("rolling");
  const [origin, setOrigin] = useState<string>(DEFAULT_SITE_ORIGIN);
  const [copied, setCopied] = useState(false);
  const [typedCount, setTypedCount] = useState<number | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const copySweepRef = useRef<HTMLSpanElement>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const isStableDisabled = channel === "stable" && !hasStableRelease;
  const command = buildInstallCommand(channel, origin);

  // Viewport detection for typewriter intro
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setHasEntered(true);
      setTypedCount(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Fast typewriter reveal on viewport entry & channel change
  useEffect(() => {
    if (!hasEntered) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setTypedCount(null);
      return;
    }

    setTypedCount(0);
    let pos = 0;
    const timer = window.setInterval(() => {
      pos += 3;
      if (pos >= command.length) {
        setTypedCount(null);
        window.clearInterval(timer);
      } else {
        setTypedCount(pos);
      }
    }, 16);

    return () => window.clearInterval(timer);
  }, [command, hasEntered]);

  // Blinking terminal caret via Web Animations API (paused automatically when offscreen/hidden)
  useEffect(() => {
    const caret = caretRef.current;
    const box = boxRef.current;
    if (!caret || !box || isStableDisabled) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const anim = caret.animate(
      [
        { opacity: 1 },
        { opacity: 1, offset: 0.5 },
        { opacity: 0, offset: 0.51 },
        { opacity: 0 },
      ],
      { duration: 900, iterations: Number.POSITIVE_INFINITY },
    );

    let visible = false;
    const syncPlayState = () => {
      if (visible && !document.hidden) anim.play();
      else anim.pause();
    };
    anim.pause();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        syncPlayState();
      },
      { threshold: 0.02 },
    );
    io.observe(box);
    document.addEventListener("visibilitychange", syncPlayState);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", syncPlayState);
      anim.cancel();
    };
  }, [isStableDisabled]);

  // 2 Perimeter Comets orbiting the terminal box border (zero per-frame shadowBlur & zero layout reads)
  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const starSprite = getStarSprite("#ffffff", "#f33ce9");
    const isTouchMobile = !window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const maxDpr = isTouchMobile ? 1 : 1.5;
    const minFrameMs = isTouchMobile ? 32 : 0;

    let rafId = 0;
    let isVisible = false;
    let lastTime = 0;
    let lastDraw = 0;
    let progress = 0;
    let rotPhase = 0;
    let cssW = 0;
    let cssH = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      cssW = rect.width;
      cssH = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const targetW = Math.floor(cssW * dpr);
      const targetH = Math.floor(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncCanvasSize();

    const SEGMENTS = 10;

    const renderFrame = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      if (minFrameMs > 0 && lastDraw > 0 && now - lastDraw < minFrameMs) {
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }
      lastDraw = now;

      const dt =
        lastTime > 0 ? Math.min((now - lastTime) / 1000, 0.06) : 1 / 60;
      lastTime = now;
      const step = dt * 60;
      progress += 3.4 * step;
      rotPhase += 0.06 * step;

      if (cssW > 0 && cssH > 0) {
        ctx.clearRect(0, 0, cssW, cssH);

        const pad = 14;
        const bw = cssW - pad * 2;
        const bh = cssH - pad * 2;
        if (bw > 0 && bh > 0) {
          const perim = 2 * (bw + bh);
          const tailLen = Math.min(170, perim * 0.28);
          ctx.lineCap = "round";

          for (const off of [0, perim * 0.5]) {
            const hs = (progress + off) % perim;
            const isMain = off === 0;
            const glowRgb = isMain ? "243,60,233" : "156,29,240";

            // Single batched soft outer aura pass across leading 70% of tail
            ctx.globalAlpha = 1;
            ctx.beginPath();
            for (let k = 0; k <= 7; k++) {
              const p = perimPt(hs - (k / SEGMENTS) * tailLen, pad, bw, bh);
              if (k === 0) ctx.moveTo(p.x, p.y);
              else ctx.lineTo(p.x, p.y);
            }
            ctx.strokeStyle = `rgba(${glowRgb},0.22)`;
            ctx.lineWidth = 7.5;
            ctx.stroke();

            // Tapered crisp core segments (zero ctx.save & zero shadowBlur!)
            for (let k = 0; k < SEGMENTS; k++) {
              const t0 = k / SEGMENTS;
              const t1 = (k + 1) / SEGMENTS;
              const p0 = perimPt(hs - t0 * tailLen, pad, bw, bh);
              const p1 = perimPt(hs - t1 * tailLen, pad, bw, bh);
              const a = (1 - t0) ** 1.6;

              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.strokeStyle =
                t0 < 0.2
                  ? `rgba(255,255,255,${a.toFixed(3)})`
                  : isMain
                    ? `rgba(243,60,233,${(a * 0.92).toFixed(3)})`
                    : `rgba(156,29,240,${(a * 0.88).toFixed(3)})`;
              ctx.lineWidth = Math.max(0.6, (1 - t0) * 3);
              ctx.stroke();
            }

            const hp = perimPt(hs, pad, bw, bh);
            if (starSprite) {
              stampStarSprite(
                ctx,
                starSprite,
                hp.x,
                hp.y,
                isMain ? 8 : 6.5,
                rotPhase,
                0.98,
              );
            }
          }
          ctx.globalAlpha = 1;
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === 0 && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const ro = new ResizeObserver(syncCanvasSize);
    ro.observe(box);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          syncCanvasSize();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(box);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      ro.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const handleChannelChange = (nextChannel: InstallChannel) => {
    setChannel(nextChannel);
    setCopied(false);
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  const handleCopy = async () => {
    if (isStableDisabled) return;

    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);

      const sweep = copySweepRef.current;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (sweep && !reducedMotion) {
        for (const anim of sweep.getAnimations()) {
          anim.cancel();
        }
        const anim = sweep.animate(
          [
            { transform: "translate3d(0%, 0, 0)" },
            { transform: "translate3d(345%, 0, 0)" },
          ],
          {
            duration: 580,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          },
        );
        anim.onfinish = () => anim.cancel();
      }

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  const hintText = isStableDisabled
    ? dict.installBar.disabledHint
    : channel === "rolling"
      ? dict.installBar.rollingHint
      : dict.installBar.stableHint;

  const visibleCommand =
    typedCount === null ? command : command.slice(0, typedCount);

  return (
    <div className="w-full">
      <div
        ref={boxRef}
        className="relative rounded-none border border-line-strong bg-bg-sunken"
      >
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute z-[18]"
          style={{
            inset: -14,
            width: "calc(100% + 28px)",
            height: "calc(100% + 28px)",
          }}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2 sm:px-4">
          <div
            role="tablist"
            aria-label="Release channel"
            className="inline-flex items-center border border-line bg-bg"
          >
            {(["rolling", "stable"] as const).map((item) => {
              const active = channel === item;
              const label =
                item === "rolling"
                  ? dict.installBar.rollingLabel
                  : dict.installBar.stableLabel;

              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleChannelChange(item)}
                  className={`hud-label rounded-none px-3.5 py-1.5 transition-colors ${
                    active
                      ? "bg-invert-bg text-invert-fg"
                      : "text-muted hover:text-ink-strong"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {isStableDisabled ? (
            <span className="hud-label inline-flex items-center gap-1.5 rounded-none border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-amber-300">
              <WarningCircle size={13} weight="bold" aria-hidden="true" />
              {dict.installBar.stableComingSoon}
            </span>
          ) : (
            <span className="hud-label hidden items-center gap-1.5 text-faint sm:inline-flex">
              <TerminalWindow size={14} aria-hidden="true" />
              SH · X86_64
            </span>
          )}
        </div>

        <div className="relative flex flex-col gap-3 overflow-hidden px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <span
            ref={copySweepRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0"
            style={{
              left: "-45%",
              width: "45%",
              background:
                "linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.35), rgba(243, 60, 233, 0.32), transparent)",
            }}
          />

          <code
            className={`relative z-10 min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-[13px] ${
              isStableDisabled ? "text-faint line-through" : "text-ink-strong"
            }`}
          >
            <span className="mr-2 select-none text-accent-ink">$</span>
            <span>{visibleCommand}</span>
            {!isStableDisabled ? (
              <span
                ref={caretRef}
                aria-hidden="true"
                className="ml-1 inline-block align-[-2px]"
                style={{
                  width: 7,
                  height: 14,
                  background: "#f33ce9",
                }}
              />
            ) : null}
          </code>

          <button
            type="button"
            disabled={isStableDisabled}
            onClick={handleCopy}
            className={`hud-label relative z-10 inline-flex shrink-0 items-center justify-center gap-1.5 rounded-none border px-4 py-2 transition-colors ${
              isStableDisabled
                ? "cursor-not-allowed border-line bg-bg text-faint opacity-50"
                : copied
                  ? "border-semantic-green/50 bg-semantic-green/15 text-semantic-green"
                  : "invert-block border-line-strong bg-bg text-ink-strong"
            }`}
          >
            {copied ? (
              <>
                <Check size={14} weight="bold" aria-hidden="true" />
                <span>{dict.installBar.copied}</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>{dict.installBar.copy}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <p className="mt-2.5 font-mono text-xs leading-relaxed text-muted">
        {hintText}
      </p>
    </div>
  );
}
