"use client";

import {
  AppWindow,
  CaretDown,
  Check,
  Copy,
  Desktop,
  GameController,
  LinuxLogo,
  ShieldCheck,
  TerminalWindow,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { InstallCommandBar } from "@/components/ui/install-command-bar";
import { SectionHeader } from "@/components/ui/section-header";
import {
  fadeUpVariant,
  SMOOTH_EASE,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import type { ReleaseSummary } from "@/lib/releases";

const STEP_ICONS = [TerminalWindow, AppWindow, GameController] as const;

export function InstallFaq({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();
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

  const distros = Array.from(
    new Set([...dict.installFaq.matrix.distros, "Silverblue", "NixOS"]),
  );
  const desktops = Array.from(
    new Set([...dict.installFaq.matrix.desktops, "XFCE"]),
  );

  const activeChannelLabel = releases.hasStableRelease
    ? (releases.launcherStable ?? dict.releaseBadges.stableTag)
    : releases.launcherRolling;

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
    <section
      id="install"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeader
        eyebrow={dict.installFaq.eyebrow}
        title={dict.installFaq.title}
        subtitle={dict.installFaq.subtitle}
      />

      <div className="mx-auto mt-10 max-w-3xl">
        <InstallCommandBar hasStableRelease={releases.hasStableRelease} />
      </div>

      {/* 3-Step Quick Install */}
      <div className="mt-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold tracking-wider text-ink-300 uppercase">
            {dict.installFaq.stepsTitle}
          </h3>
          <span className="rounded-full border border-hairline-subtle bg-obsidian-900/90 px-3 py-1 font-mono text-xs text-ink-300">
            {activeChannelLabel}
          </span>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {dict.installFaq.steps.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? TerminalWindow;
            return (
              <motion.div
                key={step.step}
                variants={fadeUpVariant}
                className="glass-card flex flex-col gap-4 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-purple/30 bg-brand-violet/20 text-brand-purple">
                    <Icon size={22} weight="duotone" />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-ink-500">
                    {step.step}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-semibold text-ink-50 sm:text-lg">
                    {step.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-300">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Uninstall Transparency & Distro Matrix */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass-panel flex flex-col justify-between gap-5 rounded-2xl p-6 lg:col-span-7"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-semantic-green/30 bg-semantic-green/10 text-semantic-green">
              <ShieldCheck size={24} weight="duotone" />
            </div>
            <div className="min-w-0 space-y-1.5">
              <span className="inline-block rounded-full border border-semantic-green/30 bg-semantic-green/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-semantic-green uppercase">
                {dict.installFaq.uninstall.badge}
              </span>
              <h3 className="text-lg font-semibold text-ink-50 sm:text-xl">
                {dict.installFaq.uninstall.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-300">
                {dict.installFaq.uninstall.description}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-hairline-subtle bg-obsidian-950/90 p-2.5 pl-3.5">
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-ink-50 sm:text-[13px]">
                {dict.installFaq.uninstall.command}
              </code>
              <button
                type="button"
                onClick={handleCopyUninstall}
                aria-label={
                  copiedUninstall
                    ? dict.installBar.copied
                    : dict.installBar.copy
                }
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-hairline-strong bg-obsidian-850 px-3 py-1.5 text-xs font-medium text-ink-50 transition-colors hover:border-brand-purple/60 hover:bg-obsidian-800"
              >
                {copiedUninstall ? (
                  <>
                    <Check
                      size={14}
                      weight="bold"
                      className="text-semantic-green"
                    />
                    <span>{dict.installBar.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} weight="regular" />
                    <span>{dict.installBar.copy}</span>
                  </>
                )}
              </button>
            </div>
            <p className="font-mono text-xs text-ink-500">
              {dict.installFaq.uninstall.note}
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass-card flex flex-col justify-between gap-5 rounded-2xl p-6 lg:col-span-5"
        >
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-ink-50">
              {dict.installFaq.matrix.title}
            </h3>
            <p className="text-sm text-ink-300">
              {dict.installFaq.matrix.subtitle}
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-300 uppercase">
                <LinuxLogo
                  size={14}
                  weight="duotone"
                  className="text-brand-purple"
                />
                <span>{dict.installFaq.matrix.distrosLabel}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {distros.map((distro) => (
                  <span
                    key={distro}
                    className="rounded-lg border border-hairline-subtle bg-obsidian-850/90 px-2.5 py-1 text-xs font-medium text-ink-50"
                  >
                    {distro}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-300 uppercase">
                <Desktop
                  size={14}
                  weight="duotone"
                  className="text-semantic-cyan"
                />
                <span>{dict.installFaq.matrix.desktopsLabel}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {desktops.map((desktop) => (
                  <span
                    key={desktop}
                    className="rounded-lg border border-hairline-subtle bg-obsidian-850/90 px-2.5 py-1 text-xs font-medium text-ink-300"
                  >
                    {desktop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FAQ Accordion */}
      <div className="mt-14 space-y-5">
        <h3 className="text-xl font-semibold tracking-tight text-ink-50 sm:text-2xl">
          {dict.installFaq.faqTitle}
        </h3>

        <div className="space-y-3">
          {dict.installFaq.faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            const buttonId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={faq.q}
                className="glass-card overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02] sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-semibold text-ink-50 sm:text-base">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                    className="shrink-0 text-ink-300"
                  >
                    <CaretDown size={18} weight="bold" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                      className="border-t border-hairline-subtle px-5 py-4 sm:px-6 sm:py-5"
                    >
                      <p className="text-sm leading-relaxed text-ink-300 sm:text-[15px]">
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
