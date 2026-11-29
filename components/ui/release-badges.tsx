"use client";

import { ArrowUpRight, Cpu, Tag } from "@phosphor-icons/react";
import { useLocale } from "@/components/providers/app-providers";
import type { ReleaseSummary } from "@/lib/releases";

export function ReleaseBadges({ releases }: { releases: ReleaseSummary }) {
  const { dict } = useLocale();

  const launcherVersion =
    releases.hasStableRelease && releases.launcherStable
      ? releases.launcherStable
      : releases.launcherRolling;

  const launcherChannelTag = releases.hasStableRelease
    ? dict.releaseBadges.stableTag
    : dict.releaseBadges.rollingTag;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={releases.launcherReleaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1.5 text-xs transition-colors hover:border-brand-purple/50 hover:bg-obsidian-850"
      >
        <Tag
          size={14}
          weight="duotone"
          className="text-brand-purple"
          aria-hidden="true"
        />
        <span className="text-ink-300">{dict.releaseBadges.launcherLabel}</span>
        <span className="rounded-full bg-brand-purple/15 px-2 py-0.5 font-mono text-[11px] font-medium text-ink-50">
          {launcherVersion}
        </span>
        <span className="text-[11px] font-medium text-brand-magenta">
          {launcherChannelTag}
        </span>
        <ArrowUpRight
          size={13}
          className="text-ink-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-50"
          aria-hidden="true"
        />
      </a>

      <a
        href={releases.protonReleaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full border border-hairline-subtle bg-obsidian-900/80 px-3 py-1.5 text-xs transition-colors hover:border-semantic-cyan/40 hover:bg-obsidian-850"
      >
        <Cpu
          size={14}
          weight="duotone"
          className="text-semantic-cyan"
          aria-hidden="true"
        />
        <span className="text-ink-300">{dict.releaseBadges.protonLabel}</span>
        <span className="rounded-full bg-semantic-cyan/10 px-2 py-0.5 font-mono text-[11px] font-medium text-semantic-cyan">
          {releases.protonVersion}
        </span>
        <ArrowUpRight
          size={13}
          className="text-ink-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-50"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
