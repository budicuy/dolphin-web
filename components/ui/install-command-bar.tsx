"use client";

import {
  Check,
  Copy,
  TerminalWindow,
  WarningCircle,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { ISLAND_SPRING } from "@/lib/motion";

type Channel = "rolling" | "stable";

const INSTALL_COMMANDS: Record<Channel, string> = {
  rolling:
    "curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh -s -- --channel rolling",
  stable:
    "curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh",
};

export function InstallCommandBar({
  hasStableRelease,
  compact = false,
}: {
  hasStableRelease: boolean;
  compact?: boolean;
}) {
  const { dict } = useLocale();
  const pillId = useId();
  const [channel, setChannel] = useState<Channel>("rolling");
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const isStableDisabled = channel === "stable" && !hasStableRelease;
  const command = INSTALL_COMMANDS[channel];

  const handleChannelChange = (nextChannel: Channel) => {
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
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      // Fallback if clipboard API is unavailable.
      setCopied(false);
    }
  };

  const hintText = isStableDisabled
    ? dict.installBar.disabledHint
    : channel === "rolling"
      ? dict.installBar.rollingHint
      : dict.installBar.stableHint;

  return (
    <div className="w-full">
      <div
        className={`glass-panel rounded-2xl border border-hairline-subtle ${
          compact ? "p-2.5 sm:p-3" : "p-3 sm:p-3.5"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
          <div
            role="tablist"
            aria-label="Release channel"
            className="inline-flex items-center rounded-full border border-hairline-subtle bg-obsidian-950/80 p-1"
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
                  className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active ? "text-ink-50" : "text-ink-300 hover:text-ink-50"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId={`install-channel-${pillId}`}
                      transition={ISLAND_SPRING}
                      className="dolphin-gradient-bg absolute inset-0 rounded-full"
                    />
                  ) : null}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          {isStableDisabled ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-1 text-xs font-medium text-amber-300">
              <WarningCircle size={14} weight="bold" aria-hidden="true" />
              {dict.installBar.stableComingSoon}
            </span>
          ) : (
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-ink-500 sm:inline-flex">
              <TerminalWindow size={14} aria-hidden="true" />
              sh · x86_64
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-hairline-subtle bg-obsidian-950/90 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <code
            className={`min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-[13px] ${
              isStableDisabled ? "text-ink-500 line-through" : "text-ink-50"
            }`}
          >
            <span className="mr-2 select-none text-brand-purple">$</span>
            {command}
          </code>

          <button
            type="button"
            disabled={isStableDisabled}
            onClick={handleCopy}
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              isStableDisabled
                ? "cursor-not-allowed border border-hairline-subtle bg-obsidian-850/60 text-ink-500 opacity-60"
                : copied
                  ? "border border-semantic-green/40 bg-semantic-green/15 text-semantic-green"
                  : "border border-hairline-strong bg-obsidian-850 text-ink-50 hover:border-brand-purple/60 hover:bg-obsidian-800"
            }`}
          >
            {copied ? (
              <>
                <Check size={15} weight="bold" aria-hidden="true" />
                <span>{dict.installBar.copied}</span>
              </>
            ) : (
              <>
                <Copy size={15} aria-hidden="true" />
                <span>{dict.installBar.copy}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {!compact ? (
        <p className="mt-2.5 px-1 text-xs leading-relaxed text-ink-500">
          {hintText}
        </p>
      ) : null}
    </div>
  );
}
