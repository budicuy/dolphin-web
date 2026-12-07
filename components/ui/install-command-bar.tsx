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

export function InstallCommandBar({
  hasStableRelease,
}: {
  hasStableRelease: boolean;
}) {
  const { dict } = useLocale();
  const [channel, setChannel] = useState<InstallChannel>("rolling");
  const [origin, setOrigin] = useState<string>(DEFAULT_SITE_ORIGIN);
  const [copied, setCopied] = useState(false);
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

  return (
    <div className="w-full">
      <div className="relative rounded-none border border-line-strong bg-bg-sunken">
        <span aria-hidden="true" className="tick -top-[5px] -left-[5px]" />
        <span aria-hidden="true" className="tick -top-[5px] -right-[5px]" />
        <span aria-hidden="true" className="tick -bottom-[5px] -left-[5px]" />
        <span aria-hidden="true" className="tick -bottom-[5px] -right-[5px]" />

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

        <div className="flex flex-col gap-3 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <code
            className={`min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-[13px] ${
              isStableDisabled ? "text-faint line-through" : "text-ink-strong"
            }`}
          >
            <span className="mr-2 select-none text-accent-ink">$</span>
            {command}
          </code>

          <button
            type="button"
            disabled={isStableDisabled}
            onClick={handleCopy}
            className={`hud-label inline-flex shrink-0 items-center justify-center gap-1.5 rounded-none border px-4 py-2 transition-colors ${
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
