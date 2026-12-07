"use client";

import { Check, Copy, Minus, Plus } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { InstallCommandBar } from "@/components/ui/install-command-bar";
import { blurRevealVariant, SMOOTH_EASE, viewportOnce } from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";

export function InstallFaq({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();
  const faqIdPrefix = useId();
  const [copiedUninstall, setCopiedUninstall] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopyUninstall() {
    try {
      await navigator.clipboard.writeText(dict.installFaq.uninstall.command);
      setCopiedUninstall(true);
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
    <section id="install" className="section-fuchsia-wash border-t border-line">
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <span aria-hidden="true" className="tick -top-[5px] -left-[5px] z-40" />
        <span
          aria-hidden="true"
          className="tick -top-[5px] -right-[5px] z-40"
        />
        <ChapterBar
          code={dict.installFaq.chapterCode}
          title={dict.installFaq.chapterTitle}
          meta={dict.installFaq.chapterMeta}
        />

        <motion.div
          variants={blurRevealVariant}
          initial="hidden"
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

          {/* 4-Column Hardware & OS Specs */}
          <div className="grid grid-cols-1 gap-px border-b border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {dict.installFaq.requirements.specs.map((spec) => (
              <div key={spec.label} className="bg-bg p-5 md:p-6">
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

            <div className="flex w-full max-w-md flex-col gap-2 border border-line-strong bg-bg px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-ink-strong sm:text-[13px]">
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
                className={`invert-block hud-label inline-flex shrink-0 items-center justify-center gap-1.5 rounded-none border px-3 py-1.5 ${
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

        {/* 5 Hairline Accessible FAQs */}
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
              <div key={faq.q}>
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
                  {isOpen ? (
                    <Minus
                      size={16}
                      weight="bold"
                      className="shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                  ) : (
                    <Plus
                      size={16}
                      weight="bold"
                      className="shrink-0 text-muted"
                      aria-hidden="true"
                    />
                  )}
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
