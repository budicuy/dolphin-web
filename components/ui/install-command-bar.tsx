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

function draw4Star(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  color: string,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.shadowColor = "#f33ce9";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.2;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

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

  // Blinking terminal caret via Web Animations API
  useEffect(() => {
    const caret = caretRef.current;
    if (!caret || isStableDisabled) return;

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
    return () => anim.cancel();
  }, [isStableDisabled]);

  // 2 Perimeter Comets orbiting the terminal box border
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

    let rafId = 0;
    let isVisible = false;
    let lastTime = 0;
    let progress = 0;
    let rotPhase = 0;

    const renderFrame = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const dt =
        lastTime > 0 ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;
      const step = dt * 60;
      progress += 3.4 * step;
      rotPhase += 0.06 * step;

      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.floor(rect.width * dpr);
        const targetH = Math.floor(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);

        const pad = 14;
        const bw = rect.width - pad * 2;
        const bh = rect.height - pad * 2;
        if (bw > 0 && bh > 0) {
          const perim = 2 * (bw + bh);
          const tailLen = Math.min(170, perim * 0.28);

          for (const off of [0, perim * 0.5]) {
            const hs = (progress + off) % perim;
            const isMain = off === 0;

            for (let k = 0; k < 40; k++) {
              const t0 = k / 40;
              const t1 = (k + 1) / 40;
              const p0 = perimPt(hs - t0 * tailLen, pad, bw, bh);
              const p1 = perimPt(hs - t1 * tailLen, pad, bw, bh);
              const a = (1 - t0) ** 1.6;
              ctx.save();
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.strokeStyle =
                t0 < 0.2
                  ? `rgba(255,255,255,${a})`
                  : isMain
                    ? `rgba(243,60,233,${a * 0.9})`
                    : `rgba(156,29,240,${a * 0.85})`;
              ctx.lineWidth = Math.max(0.6, (1 - t0) * 3);
              ctx.shadowColor = isMain ? "#f33ce9" : "#9c1df0";
              ctx.shadowBlur = 10;
              ctx.stroke();
              ctx.restore();
            }

            const hp = perimPt(hs, pad, bw, bh);
            draw4Star(
              ctx,
              hp.x,
              hp.y,
              isMain ? 8 : 6.5,
              rotPhase,
              "#ffffff",
              0.98,
            );
          }
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === 0) {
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

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 },
    );

    observer.observe(box);

    return () => {
      stopLoop();
      observer.disconnect();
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
        sweep.animate([{ left: "-45%" }, { left: "110%" }], {
          duration: 580,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        });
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
