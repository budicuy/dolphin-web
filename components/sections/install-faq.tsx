"use client";

import { Check, Copy, Plus } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { CornerStar } from "@/components/ui/corner-star";
import { InstallCommandBar } from "@/components/ui/install-command-bar";
import { blurRevealVariant, SMOOTH_EASE, viewportOnce } from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";

const STAR_PATH =
  "M16 1 C17.1 12.2 19.8 14.9 31 16 C19.8 17.1 17.1 19.8 16 31 C14.9 19.8 12.2 17.1 1 16 C12.2 14.9 14.9 12.2 16 1 Z";

const FRAME_CORNERS = [
  { id: "tl", top: "0%", left: "0%" },
  { id: "tr", top: "0%", left: "100%" },
  { id: "bl", top: "100%", left: "0%" },
  { id: "br", top: "100%", left: "100%" },
] as const;

function getRelativeBox(el: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return {
    left,
    top,
    width: el.offsetWidth,
    height: el.offsetHeight,
  };
}

export function InstallFaq({
  releases,
  changelogSlot,
}: {
  releases: ReleaseSummary;
  changelogSlot?: ReactNode;
}) {
  const { dict } = useLocale();
  const faqIdPrefix = useId();
  const [copiedUninstall, setCopiedUninstall] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const copyTimerRef = useRef<number | null>(null);
  const uninstallSweepRef = useRef<HTMLSpanElement>(null);
  const specWrapRef = useRef<HTMLDivElement>(null);
  const specFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Option 1: Staggered blur-up reveal + Gliding Magnetic Star Frame + One-way Sheen on 4 Spec cards
  useEffect(() => {
    const wrap = specWrapRef.current;
    const frame = specFrameRef.current;
    if (!wrap || !frame) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let hasRevealed = false;
    const cards = Array.from(
      wrap.querySelectorAll<HTMLElement>("[data-spec-card]"),
    );

    const alreadyInView =
      wrap.getBoundingClientRect().top < window.innerHeight * 0.95;

    let observer: IntersectionObserver | null = null;
    if (!reducedMotion && !alreadyInView && cards.length > 0) {
      for (const card of cards) {
        card.style.opacity = "0";
      }

      observer = new IntersectionObserver(
        (entries) => {
          if (hasRevealed || !entries.some((entry) => entry.isIntersecting)) {
            return;
          }
          hasRevealed = true;
          cards.forEach((card, idx) => {
            card.style.opacity = "";
            const anim = card.animate(
              [
                {
                  opacity: 0,
                  transform: "translateY(12px)",
                  filter: "blur(4px)",
                },
                {
                  opacity: 1,
                  transform: "translateY(0)",
                  filter: "blur(0)",
                },
              ],
              {
                duration: 540,
                delay: idx * 70,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                fill: "both",
              },
            );
            anim.onfinish = () => {
              card.style.opacity = "1";
              anim.cancel();
            };
          });
          observer?.disconnect();
        },
        { threshold: 0.15 },
      );
      observer.observe(wrap);
    }

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!finePointer) {
      return () => {
        observer?.disconnect();
      };
    }

    let activeCard: HTMLElement | null = null;

    const positionFrame = (card: HTMLElement) => {
      const box = getRelativeBox(card, wrap);
      frame.style.opacity = "1";
      frame.style.width = `${box.width}px`;
      frame.style.height = `${box.height}px`;
      frame.style.transform = `translate3d(${box.left}px, ${box.top}px, 0)`;
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>("[data-spec-card]");
      if (!card || !wrap.contains(card) || card === activeCard) return;

      activeCard = card;
      positionFrame(card);

      if (!reducedMotion) {
        const sheen = card.querySelector<HTMLElement>("[data-spec-sheen]");
        if (sheen) {
          for (const anim of sheen.getAnimations()) {
            anim.cancel();
          }
          const anim = sheen.animate(
            [
              { transform: "translate3d(0%, 0, 0) skewX(-20deg)" },
              { transform: "translate3d(476%, 0, 0) skewX(-20deg)" },
            ],
            {
              duration: 660,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            },
          );
          anim.onfinish = () => anim.cancel();
        }
      }
    };

    const handlePointerLeave = () => {
      activeCard = null;
      frame.style.opacity = "0";
    };

    const handleResize = () => {
      if (activeCard) {
        positionFrame(activeCard);
      }
    };

    wrap.addEventListener("pointerover", handlePointerOver);
    wrap.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);

    return () => {
      observer?.disconnect();
      wrap.removeEventListener("pointerover", handlePointerOver);
      wrap.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  async function handleCopyUninstall() {
    try {
      await navigator.clipboard.writeText(dict.installFaq.uninstall.command);
      setCopiedUninstall(true);

      const sweep = uninstallSweepRef.current;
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

      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedUninstall(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopiedUninstall(false);
    }
  }

  return (
    <section
      id="install"
      className="section-star-zone section-fuchsia-wash border-t border-line"
    >
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <CornerStar position="tl" />
        <CornerStar position="tr" />
        <ChapterBar
          code={dict.installFaq.chapterCode}
          title={dict.installFaq.chapterTitle}
          meta={dict.installFaq.chapterMeta}
        />

        <motion.div
          variants={blurRevealVariant}
          initial={false}
          whileInView="visible"
          viewport={viewportOnce}
          className="px-6 py-12 md:px-10 md:py-16"
        >
          <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
            {dict.installFaq.titleLead}{" "}
            <span className="text-accent-ink">
              {dict.installFaq.titleAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
            {dict.installFaq.subtitle}
          </p>
        </motion.div>

        {/* System & Dolphin Proton Requirements (Above Install Script) */}
        <div className="border-t border-line bg-bg-sunken">
          {/* Recommended System Highlight Bar */}
          <div className="flex flex-col gap-2 border-b border-line bg-bg px-6 py-4 sm:flex-row sm:items-center sm:justify-between md:px-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="border border-accent-magenta/40 bg-accent-magenta/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-accent-magenta uppercase">
                {dict.installFaq.requirements.recommendedLabel}
              </span>
              <span className="font-display text-base text-ink-strong sm:text-lg">
                {dict.installFaq.requirements.recommendedValue}
              </span>
            </div>
            <span className="font-mono text-xs text-muted">
              {dict.installFaq.requirements.recommendedDetail}
            </span>
          </div>

          {/* 4-Column Hardware & OS Specs with Option 1 Gliding Magnetic Star Frame */}
          <div ref={specWrapRef} className="relative">
            <div className="grid grid-cols-1 gap-px border-b border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {dict.installFaq.requirements.specs.map((spec) => (
                <div
                  key={spec.label}
                  data-spec-card
                  className="relative overflow-hidden bg-bg p-5 md:p-6"
                >
                  <span
                    data-spec-sheen
                    aria-hidden="true"
                    className="hover-only-fx pointer-events-none absolute z-[3]"
                    style={{
                      top: "-20%",
                      bottom: "-20%",
                      left: "-65%",
                      width: "42%",
                      transform: "skewX(-20deg)",
                      background:
                        "linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.2), rgba(243, 60, 233, 0.18), transparent)",
                    }}
                  />
                  <div className="hud-label text-faint">{spec.label}</div>
                  <div className="font-display mt-2 text-lg text-ink-strong">
                    {spec.value}
                  </div>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-muted">
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>

            <div
              ref={specFrameRef}
              aria-hidden="true"
              className="hover-only-fx pointer-events-none absolute top-0 left-0 z-20"
              style={{
                width: 0,
                height: 0,
                opacity: 0,
                border: "1.5px solid #f33ce9",
                boxShadow:
                  "inset 0 0 20px rgba(243, 60, 233, 0.22), 0 0 20px rgba(243, 60, 233, 0.45)",
                transition:
                  "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), width 0.32s cubic-bezier(0.22, 1, 0.36, 1), height 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease",
              }}
            >
              {FRAME_CORNERS.map((corner) => (
                <svg
                  key={corner.id}
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                  className="absolute"
                  style={{
                    top: corner.top,
                    left: corner.left,
                    width: 11,
                    height: 11,
                    transform: "translate(-50%, -50%)",
                    filter: "drop-shadow(0 0 8px #f33ce9)",
                  }}
                >
                  <path d={STAR_PATH} fill="#ffffff" />
                </svg>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-10 md:px-10">
          <InstallCommandBar hasStableRelease={releases.hasStableRelease} />
        </div>

        {/* Reversible Uninstall Block */}
        <div className="border-y border-line bg-bg-sunken px-6 py-8 md:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="hud-label text-accent-ink">
                {dict.installFaq.uninstall.label}
              </div>
              <h3 className="font-display mt-1.5 text-xl text-ink-strong">
                {dict.installFaq.uninstall.title}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                {dict.installFaq.uninstall.description}
              </p>
            </div>

            <div className="relative flex w-full max-w-md flex-col gap-2 overflow-hidden border border-line-strong bg-bg px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <span
                ref={uninstallSweepRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0"
                style={{
                  left: "-45%",
                  width: "45%",
                  background:
                    "linear-gradient(90deg, transparent, rgba(34, 197, 94, 0.35), rgba(243, 60, 233, 0.32), transparent)",
                }}
              />
              <code className="relative z-10 min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-ink-strong sm:text-[13px]">
                <span
                  className="mr-2 select-none text-accent-ink"
                  aria-hidden="true"
                >
                  $
                </span>
                {dict.installFaq.uninstall.command}
              </code>

              <button
                type="button"
                onClick={handleCopyUninstall}
                className={`invert-block hud-label relative z-10 inline-flex shrink-0 items-center justify-center gap-1.5 rounded-none border px-3 py-1.5 ${
                  copiedUninstall
                    ? "border-semantic-green/60 bg-bg-raised text-semantic-green"
                    : "border-line-strong bg-bg text-ink-strong"
                }`}
              >
                {copiedUninstall ? (
                  <>
                    <Check size={14} weight="bold" aria-hidden="true" />
                    <span>{dict.installFaq.uninstall.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>{dict.installFaq.uninstall.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {changelogSlot}

        {/* 5 Hairline Accessible FAQs with Option 1 Active Left Light Bar */}
        <div className="border-b border-line px-6 py-8 md:px-10">
          <h3 className="font-display text-2xl text-ink-strong">
            {dict.installFaq.faqTitle}
          </h3>
        </div>

        <div className="divide-y divide-line border-b border-line">
          {dict.installFaq.faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            const panelId = `${faqIdPrefix}-panel-${index}`;

            return (
              <div key={faq.q} className="group relative">
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                  }`}
                  style={{
                    background: "#f33ce9",
                    boxShadow: "0 0 12px #f33ce9",
                  }}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-bg-raised md:px-10"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="hud-label shrink-0 text-accent-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-base text-ink-strong sm:text-lg">
                      {faq.q}
                    </span>
                  </div>
                  <Plus
                    size={16}
                    weight="bold"
                    className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isOpen ? "rotate-45 text-accent-ink" : "text-muted"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pl-14 text-sm leading-relaxed text-muted md:px-10 md:pl-18">
                        {faq.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
