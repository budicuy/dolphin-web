"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface WallPoster {
  id: string;
  src: string;
  title: string;
}

const POSTERS: Record<string, WallPoster> = {
  genshin: {
    id: "genshin",
    src: "/images/catalog/bg/genshin-v2.webp",
    title: "Genshin Impact",
  },
  hsr: {
    id: "hsr",
    src: "/images/catalog/bg/hsr-v2.webp",
    title: "Honkai: Star Rail",
  },
  zzz: {
    id: "zzz",
    src: "/images/catalog/bg/zzz-v2.webp",
    title: "Zenless Zone Zero",
  },
  wuwa: {
    id: "wuwa",
    src: "/images/catalog/bg/wuwa-v2.webp",
    title: "Wuthering Waves",
  },
  hi3: {
    id: "hi3",
    src: "/images/catalog/bg/hi3-v2.webp",
    title: "Honkai Impact 3rd",
  },
  pgr: {
    id: "pgr",
    src: "/images/catalog/bg/pgr-v2.webp",
    title: "Punishing: Gray Raven",
  },
  endfield: {
    id: "endfield",
    src: "/images/catalog/bg/endfield-v2.webp",
    title: "Arknights: Endfield",
  },
  nte: {
    id: "nte",
    src: "/images/catalog/bg/nte-v2.webp",
    title: "Neverness to Everness",
  },
  silver_palace: {
    id: "silver_palace",
    src: "/images/catalog/bg/silver_palace-v2.webp",
    title: "Silver Palace",
  },
  aniimo: {
    id: "aniimo",
    src: "/images/catalog/bg/aniimo-v2.webp",
    title: "Aniimo",
  },
  petit_planet: {
    id: "petit_planet",
    src: "/images/catalog/bg/petit_planet-v2.webp",
    title: "Petit Planet",
  },
  arknights: {
    id: "arknights",
    src: "/images/catalog/bg/arknights-v2.webp",
    title: "Arknights",
  },
  stella_sora: {
    id: "stella_sora",
    src: "/images/catalog/bg/stella_sora-v2.webp",
    title: "Stella Sora",
  },
  gfl2: {
    id: "gfl2",
    src: "/images/catalog/bg/gfl2-v2.webp",
    title: "Girls' Frontline 2: Exilium",
  },
};

const DRIFT_ROWS: {
  key: string;
  direction: "left" | "right";
  items: WallPoster[];
}[] = [
  {
    key: "row-1",
    direction: "left",
    items: [
      POSTERS.genshin,
      POSTERS.hsr,
      POSTERS.wuwa,
      POSTERS.zzz,
      POSTERS.silver_palace,
      POSTERS.endfield,
      POSTERS.pgr,
      POSTERS.aniimo,
      POSTERS.petit_planet,
      POSTERS.hi3,
      POSTERS.arknights,
      POSTERS.nte,
      POSTERS.stella_sora,
      POSTERS.gfl2,
    ],
  },
  {
    key: "row-2",
    direction: "right",
    items: [
      POSTERS.gfl2,
      POSTERS.aniimo,
      POSTERS.nte,
      POSTERS.stella_sora,
      POSTERS.zzz,
      POSTERS.hi3,
      POSTERS.silver_palace,
      POSTERS.arknights,
      POSTERS.endfield,
      POSTERS.genshin,
      POSTERS.petit_planet,
      POSTERS.wuwa,
      POSTERS.hsr,
      POSTERS.pgr,
    ],
  },
  {
    key: "row-3",
    direction: "left",
    items: [
      POSTERS.wuwa,
      POSTERS.arknights,
      POSTERS.silver_palace,
      POSTERS.pgr,
      POSTERS.stella_sora,
      POSTERS.genshin,
      POSTERS.nte,
      POSTERS.gfl2,
      POSTERS.aniimo,
      POSTERS.hsr,
      POSTERS.petit_planet,
      POSTERS.hi3,
      POSTERS.zzz,
      POSTERS.endfield,
    ],
  },
  {
    key: "row-4",
    direction: "right",
    items: [
      POSTERS.endfield,
      POSTERS.petit_planet,
      POSTERS.hi3,
      POSTERS.aniimo,
      POSTERS.gfl2,
      POSTERS.hsr,
      POSTERS.wuwa,
      POSTERS.arknights,
      POSTERS.pgr,
      POSTERS.silver_palace,
      POSTERS.stella_sora,
      POSTERS.nte,
      POSTERS.genshin,
      POSTERS.zzz,
    ],
  },
  {
    key: "row-5",
    direction: "left",
    items: [
      POSTERS.hsr,
      POSTERS.stella_sora,
      POSTERS.nte,
      POSTERS.silver_palace,
      POSTERS.petit_planet,
      POSTERS.zzz,
      POSTERS.genshin,
      POSTERS.gfl2,
      POSTERS.hi3,
      POSTERS.endfield,
      POSTERS.arknights,
      POSTERS.aniimo,
      POSTERS.pgr,
      POSTERS.wuwa,
    ],
  },
  {
    key: "row-6",
    direction: "right",
    items: [
      POSTERS.pgr,
      POSTERS.arknights,
      POSTERS.genshin,
      POSTERS.endfield,
      POSTERS.gfl2,
      POSTERS.silver_palace,
      POSTERS.hi3,
      POSTERS.petit_planet,
      POSTERS.wuwa,
      POSTERS.zzz,
      POSTERS.stella_sora,
      POSTERS.aniimo,
      POSTERS.nte,
      POSTERS.hsr,
    ],
  },
];

export function HeroDriftWall() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        root.dataset.paused = visible ? "false" : "true";
      },
      { threshold: 0.01 },
    );

    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      data-paused="false"
      aria-hidden="true"
      className="hero-drift-wall pointer-events-none absolute inset-0 overflow-hidden bg-bg-sunken select-none"
      style={{ contain: "layout style paint" }}
    >
      {/* Tilted 3D Perspective Wide Drift Wall */}
      <div
        className="absolute -inset-x-[22%] -inset-y-[26%] flex flex-col justify-center gap-3 sm:gap-3.5"
        style={{
          transform:
            "perspective(1300px) rotateX(10deg) rotateZ(-6deg) scale(1.16)",
          transformOrigin: "center center",
        }}
      >
        {DRIFT_ROWS.map((row, rowIdx) => (
          <div
            key={row.key}
            className={`shrink-0 overflow-hidden ${rowIdx >= 4 ? "hidden md:block" : ""}`}
          >
            <div
              className={`flex w-max gap-3 sm:gap-3.5 ${
                row.direction === "left"
                  ? "hero-drift-left"
                  : "hero-drift-right"
              }`}
            >
              {[0, 1].map((dup) => (
                <div
                  key={`${row.key}-dup-${dup}`}
                  className="flex shrink-0 gap-3 sm:gap-3.5"
                >
                  {row.items.map((poster) => (
                    <div
                      key={`${row.key}-${dup}-${poster.id}`}
                      className="relative aspect-[16/9] w-[250px] shrink-0 overflow-hidden rounded-md border border-white/10 bg-bg-sunken opacity-75 sm:w-[310px] md:w-[360px]"
                    >
                      <Image
                        src={poster.src}
                        alt=""
                        fill
                        quality={55}
                        sizes="(max-width: 640px) 180px, (max-width: 768px) 310px, 360px"
                        loading={rowIdx < 4 ? "eager" : "lazy"}
                        fetchPriority={rowIdx === 0 ? "high" : undefined}
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Smooth Unified Vignette & Logo-Synced Ambient Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 36% at 50% 42%, rgba(156, 29, 240, 0.15) 0%, rgba(243, 59, 234, 0.05) 45%, transparent 74%), radial-gradient(ellipse 75% 70% at 50% 50%, rgba(11, 8, 18, 0.84) 0%, rgba(14, 10, 24, 0.68) 45%, rgba(7, 5, 12, 0.88) 100%), linear-gradient(to bottom, rgba(11, 8, 18, 0.58) 0%, rgba(11, 8, 18, 0) 24%, rgba(7, 5, 12, 0) 76%, rgba(7, 5, 12, 0.94) 100%)",
        }}
      />
    </div>
  );
}
