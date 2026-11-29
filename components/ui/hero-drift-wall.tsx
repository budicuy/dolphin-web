"use client";

import Image from "next/image";

interface WallPoster {
  id: string;
  src: string;
  title: string;
}

const POSTERS: Record<string, WallPoster> = {
  genshin: {
    id: "genshin",
    src: "/images/hero-wall/genshin.webp",
    title: "Genshin Impact",
  },
  hsr: {
    id: "hsr",
    src: "/images/hero-wall/hsr.webp",
    title: "Honkai: Star Rail",
  },
  zzz: {
    id: "zzz",
    src: "/images/hero-wall/zzz.webp",
    title: "Zenless Zone Zero",
  },
  hi3: {
    id: "hi3",
    src: "/images/hero-wall/hi3.webp",
    title: "Honkai Impact 3rd",
  },
  wuwa: {
    id: "wuwa",
    src: "/images/hero-wall/wuwa.webp",
    title: "Wuthering Waves",
  },
  arknights: {
    id: "arknights",
    src: "/images/hero-wall/arknights.webp",
    title: "Arknights: Endfield",
  },
  gow: {
    id: "gow",
    src: "/images/hero-wall/god-of-war.webp",
    title: "God of War",
  },
  re2: {
    id: "re2",
    src: "/images/hero-wall/re2.webp",
    title: "Resident Evil 2",
  },
  re4: {
    id: "re4",
    src: "/images/hero-wall/re4.webp",
    title: "Resident Evil 4",
  },
  reRequiem: {
    id: "re-requiem",
    src: "/images/hero-wall/re-requiem.webp",
    title: "Resident Evil Requiem",
  },
  rdr2: {
    id: "rdr2",
    src: "/images/hero-wall/rdr2.webp",
    title: "Red Dead Redemption 2",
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
      POSTERS.reRequiem,
      POSTERS.wuwa,
      POSTERS.gow,
      POSTERS.hsr,
      POSTERS.rdr2,
    ],
  },
  {
    key: "row-2",
    direction: "right",
    items: [
      POSTERS.zzz,
      POSTERS.re4,
      POSTERS.arknights,
      POSTERS.hi3,
      POSTERS.re2,
      POSTERS.genshin,
    ],
  },
  {
    key: "row-3",
    direction: "left",
    items: [
      POSTERS.rdr2,
      POSTERS.wuwa,
      POSTERS.re2,
      POSTERS.hsr,
      POSTERS.reRequiem,
      POSTERS.arknights,
    ],
  },
  {
    key: "row-4",
    direction: "right",
    items: [
      POSTERS.gow,
      POSTERS.hi3,
      POSTERS.re4,
      POSTERS.zzz,
      POSTERS.wuwa,
      POSTERS.rdr2,
    ],
  },
];

export function HeroDriftWall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-bg-sunken select-none"
    >
      {/* Tilted 3D Perspective Wide Drift Wall */}
      <div
        className="absolute -inset-x-[18%] -inset-y-[20%] flex flex-col justify-center gap-3.5 sm:gap-4"
        style={{
          transform:
            "perspective(1300px) rotateX(10deg) rotateZ(-6deg) scale(1.12)",
          transformOrigin: "center center",
        }}
      >
        {DRIFT_ROWS.map((row) => (
          <div key={row.key} className="overflow-hidden">
            <div
              className={`flex w-max gap-3.5 sm:gap-4 ${
                row.direction === "left"
                  ? "hero-drift-left"
                  : "hero-drift-right"
              }`}
            >
              {[0, 1].map((dup) => (
                <div
                  key={`${row.key}-dup-${dup}`}
                  className="flex shrink-0 gap-3.5 sm:gap-4"
                >
                  {row.items.map((poster) => (
                    <div
                      key={`${row.key}-${dup}-${poster.id}`}
                      className="relative aspect-[16/9] w-[250px] shrink-0 overflow-hidden rounded-md border border-white/12 bg-bg-sunken opacity-75 sm:w-[310px] md:w-[360px]"
                    >
                      <Image
                        src={poster.src}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 250px, (max-width: 768px) 310px, 360px"
                        loading="eager"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Radial Dark Spotlight Halo + Top/Bottom Edge Vignettes for Text Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 38% 48%, rgba(7, 8, 11, 0.90) 0%, rgba(13, 14, 18, 0.68) 48%, rgba(7, 8, 11, 0.88) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-24"
        style={{
          background:
            "linear-gradient(to bottom, rgba(13, 14, 18, 0.92), transparent)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(to top, rgba(7, 8, 11, 0.96), transparent)",
        }}
      />
    </div>
  );
}
