"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CATALOG_GAMES } from "@/lib/screenshots";

const STAR_PATH =
  "M16 1 C17.1 12.2 19.8 14.9 31 16 C19.8 17.1 17.1 19.8 16 31 C14.9 19.8 12.2 17.1 1 16 C12.2 14.9 14.9 12.2 16 1 Z";

const FRAME_CORNERS = [
  { key: "tl", top: "0%", left: "0%" },
  { key: "tr", top: "0%", left: "100%" },
  { key: "bl", top: "100%", left: "0%" },
  { key: "br", top: "100%", left: "100%" },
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

export function SupportingGamesGrid() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  // 1) Exact Opsi 3 Starlight Laser Scan Intro (0% -> 60% flash -> 100% + laser top 0% -> 102%)
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const cards = Array.from(
      wrap.querySelectorAll<HTMLElement>("[data-game-card]"),
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const alreadyInView =
      wrap.getBoundingClientRect().top < window.innerHeight * 0.95;

    if (reduced || alreadyInView) {
      for (const card of cards) {
        card.style.opacity = "1";
      }
      return;
    }

    // Start hidden until scrolled into view
    for (const card of cards) {
      card.style.opacity = "0";
    }

    const playScanReveal = () => {
      cards.forEach((card, idx) => {
        const delayMs = idx * 65;

        const cardAnim = card.animate(
          [
            {
              opacity: 0,
              filter: "brightness(2) saturate(0) blur(6px)",
              transform: "scale(0.96)",
              offset: 0,
            },
            {
              opacity: 1,
              filter: "brightness(1.18) saturate(1.1) blur(0px)",
              transform: "scale(0.99)",
              offset: 0.6,
            },
            {
              opacity: 1,
              filter: "brightness(1) saturate(1) blur(0px)",
              transform: "scale(1)",
              offset: 1,
            },
          ],
          {
            duration: 720,
            delay: delayMs,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "both",
          },
        );
        cardAnim.onfinish = () => {
          card.style.opacity = "1";
          cardAnim.cancel();
        };

        const laser = card.querySelector<HTMLElement>("[data-scan-laser]");
        if (laser) {
          const cardH = card.offsetHeight || 200;
          const laserAnim = laser.animate(
            [
              { transform: "translate3d(0, 0px, 0)", opacity: 1 },
              { transform: `translate3d(0, ${cardH + 4}px, 0)`, opacity: 0 },
            ],
            {
              duration: 650,
              delay: delayMs,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            },
          );
          laserAnim.onfinish = () => laserAnim.cancel();
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playScanReveal();
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // 2) Exact Opsi 3 Gliding Magnetic Star Frame + One-Way Diagonal Specular Sheen on Hover (desktop fine-pointer only)
  useEffect(() => {
    const wrap = wrapRef.current;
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
      const sheen = card.querySelector<HTMLElement>("[data-scan-sheen]");
      if (!sheen) return;
      for (const anim of sheen.getAnimations()) anim.cancel();
      const anim = sheen.animate(
        [
          { transform: "translate3d(0%, 0, 0) skewX(-20deg)" },
          { transform: "translate3d(464%, 0, 0) skewX(-20deg)" },
        ],
        {
          duration: 700,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        },
      );
      anim.onfinish = () => anim.cancel();
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const card = target?.closest?.("[data-game-card]") as HTMLElement | null;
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

  const topGames = CATALOG_GAMES.slice(0, 10);
  const bottomGames = CATALOG_GAMES.slice(10);

  const renderCard = (game: (typeof CATALOG_GAMES)[number], sizes: string) => (
    <article
      key={game.id}
      data-game-card={game.id}
      className="group relative aspect-[16/9] overflow-hidden rounded-none bg-bg"
    >
      <Image
        src={game.image}
        alt={game.title}
        fill
        quality={65}
        sizes={sizes}
        className="object-cover object-top transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.07] group-hover:brightness-[1.08]"
      />

      {/* Laser Scan Bar (Exact Opsi 3 Intro) */}
      <span
        data-scan-laser
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 z-15 h-[2px]"
        style={{
          top: 0,
          opacity: 0,
          background:
            "linear-gradient(90deg, transparent, #f33ce9, #ffffff, #f33ce9, transparent)",
          boxShadow: "0 0 14px #f33ce9",
        }}
      />

      {/* Diagonal Specular Sheen (Exact Opsi 3 One-Way Sweep on Hover — desktop only) */}
      <span
        data-scan-sheen
        aria-hidden="true"
        className="hover-only-fx pointer-events-none absolute z-[8]"
        style={{
          top: "-20%",
          bottom: "-20%",
          left: "-60%",
          width: "42%",
          transform: "skewX(-20deg)",
          background:
            "linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.22), rgba(243, 60, 233, 0.18), transparent)",
        }}
      />

      {/* Bottom Readability Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07050c]/95 via-[#07050c]/35 to-transparent"
      />

      {/* Bottom Bar: Official Icon + Title */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-2 p-2 sm:gap-3 sm:p-3.5">
        <Image
          src={game.icon}
          alt=""
          width={40}
          height={40}
          className="h-7 w-7 shrink-0 rounded-md border border-white/15 bg-bg-sunken/80 object-cover shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9"
        />
        <div className="min-w-0">
          <h2 className="font-display truncate text-xs text-ink-strong sm:text-base">
            {game.title}
          </h2>
          <p className="font-mono truncate text-[9px] tracking-[0.12em] text-muted uppercase sm:text-[10px]">
            {game.publisher}
          </p>
        </div>
      </div>
    </article>
  );

  return (
    <div ref={wrapRef} className="relative">
      <div className="flex flex-col gap-px bg-line">
        <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-5">
          {topGames.map((game) =>
            renderCard(
              game,
              "(max-width: 640px) 48vw, (max-width: 1024px) 48vw, 260px",
            ),
          )}
        </div>
        <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {bottomGames.map((game) =>
            renderCard(
              game,
              "(max-width: 640px) 48vw, (max-width: 1024px) 48vw, 320px",
            ),
          )}
        </div>
      </div>

      {/* Gliding Magnetic Highlight Frame — 100% Exact Opsi 3 Colors, Border, Glow & Curve (desktop hover only) */}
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
  );
}
