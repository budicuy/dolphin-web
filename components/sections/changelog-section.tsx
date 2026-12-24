"use client";

import { ArrowUpRight, CaretRight, CircleNotch } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useId, useState, useTransition } from "react";
import { loadMoreChangelog } from "@/app/actions/changelog";
import { useLocale } from "@/components/providers/app-providers";
import { ChapterBar } from "@/components/ui/chapter-bar";
import { CornerStar } from "@/components/ui/corner-star";
import {
  type ChangelogCategory,
  type InlineNode,
  parseChangelogMarkdown,
} from "@/lib/changelog-markdown";
import {
  type ChangelogEntry,
  type ChangelogPage,
  mergeChangelogEntries,
} from "@/lib/changelog-utils";
import { blurRevealVariant, SMOOTH_EASE, viewportOnce } from "@/lib/motion";

const RELEASES_URL = "https://github.com/budicuy/dolphin-launcher/releases";

const CATEGORY_DOT_CLASS: Record<ChangelogCategory, string> = {
  added: "bg-[#38bdf8]",
  changed: "bg-[#a855f7]",
  fixed: "bg-semantic-green",
  security: "bg-[#f59e0b]",
  other: "bg-muted",
};

function renderInlineNodes(
  nodes: InlineNode[],
  keyPrefix: string,
): ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${node.type}-${index}`;
    if (node.type === "text") {
      return <span key={key}>{node.value}</span>;
    }
    if (node.type === "code") {
      return (
        <code
          key={key}
          className="border border-accent-magenta/25 bg-accent-magenta/10 px-1.5 py-0.5 font-mono text-[11.5px] text-[#f9a8f5]"
        >
          {node.value}
        </code>
      );
    }
    if (node.type === "link") {
      return (
        <a
          key={key}
          href={node.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-ink underline decoration-accent-magenta/45 underline-offset-2 transition-colors hover:text-ink-strong hover:decoration-accent-ink"
        >
          {node.label}
        </a>
      );
    }
    if (node.type === "strong") {
      return (
        <strong key={key} className="font-semibold text-ink-strong">
          {renderInlineNodes(node.children, key)}
        </strong>
      );
    }
    return (
      <em key={key} className="text-ink italic">
        {renderInlineNodes(node.children, key)}
      </em>
    );
  });
}

function formatReleaseDate(publishedAt: string): string {
  if (!publishedAt) return "";
  return publishedAt.slice(0, 10);
}

export function ChangelogSection({
  initialPage,
  embedded = false,
}: {
  initialPage: ChangelogPage;
  embedded?: boolean;
}) {
  const { dict } = useLocale();
  const sectionIdPrefix = useId();
  const [entries, setEntries] = useState<ChangelogEntry[]>(initialPage.entries);
  const [currentPage, setCurrentPage] = useState<number>(initialPage.page);
  const [hasMore, setHasMore] = useState<boolean>(initialPage.hasMore);
  const [openVersion, setOpenVersion] = useState<string | null>(
    initialPage.entries[0]?.version ?? null,
  );
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleLoadMore() {
    if (!hasMore || isPending) return;
    setLoadError(null);
    const nextPage = currentPage + 1;

    startTransition(async () => {
      try {
        const result = await loadMoreChangelog(nextPage);
        if (result.entries.length === 0) {
          setHasMore(false);
          if (!result.hasMore) {
            setCurrentPage(result.page);
          }
          return;
        }
        setEntries((prev) => mergeChangelogEntries(prev, result.entries));
        setCurrentPage(result.page);
        setHasMore(result.hasMore);
      } catch {
        setLoadError(dict.changelog.errorState);
      }
    });
  }

  const content = (
    <>
      <motion.div
        variants={blurRevealVariant}
        initial={false}
        whileInView="visible"
        viewport={viewportOnce}
        className={`flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between ${
          embedded
            ? "px-6 py-8 md:px-10 md:py-10"
            : "px-6 py-12 md:px-10 md:py-16"
        }`}
      >
        <div>
          {embedded ? (
            <div className="hud-label mb-1.5 text-accent-ink">
              {dict.changelog.chapterMeta}
            </div>
          ) : null}
          {embedded ? (
            <h3 className="font-display text-2xl text-ink-strong sm:text-3xl">
              {dict.changelog.titleLead}{" "}
              <span className="font-serif-editorial font-medium text-accent-ink italic">
                {dict.changelog.titleAccent}
              </span>
            </h3>
          ) : (
            <h2 className="font-display text-3xl text-ink-strong sm:text-5xl">
              {dict.changelog.titleLead}{" "}
              <span className="font-serif-editorial font-medium text-accent-ink italic">
                {dict.changelog.titleAccent}
              </span>
            </h2>
          )}
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {dict.changelog.subtitle}
          </p>
        </div>

        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="invert-block hud-label inline-flex shrink-0 items-center justify-center gap-2 border border-line-strong bg-bg-raised px-4 py-2.5 text-ink-strong"
        >
          <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          <span>{dict.changelog.githubCta}</span>
        </a>
      </motion.div>

      {entries.length === 0 ? (
        <div className="border-t border-line bg-bg-sunken px-6 py-10 text-sm text-muted md:px-10">
          {dict.changelog.emptyState}
        </div>
      ) : (
        <>
          <div className="divide-y divide-line border-t border-line">
            {entries.map((entry, index) => {
              const isOpen = openVersion === entry.version;
              const isLatest = index === 0;
              const panelId = `${sectionIdPrefix}-panel-${entry.version}`;
              const dateLabel = formatReleaseDate(entry.publishedAt);
              const groups = isOpen ? parseChangelogMarkdown(entry.body) : [];

              return (
                <div
                  key={entry.version}
                  className={`group relative transition-colors ${
                    isOpen ? "bg-bg-raised/65" : "bg-bg"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? "scale-y-100"
                        : "scale-y-0 group-hover:scale-y-100"
                    }`}
                    style={{
                      background: "#f33ce9",
                      boxShadow: "0 0 12px #f33ce9",
                    }}
                  />

                  <div className="flex items-center">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenVersion(isOpen ? null : entry.version)
                      }
                      className="flex min-w-0 flex-1 items-center gap-3 px-6 py-4 text-left transition-colors hover:bg-bg-raised/60 md:px-10 md:py-5"
                    >
                      <CaretRight
                        size={14}
                        weight="bold"
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen
                            ? "rotate-90 text-accent-ink"
                            : "text-faint group-hover:text-ink-strong"
                        }`}
                      />
                      <span className="font-mono text-sm font-bold text-ink-strong sm:text-[15px]">
                        {entry.version}
                      </span>
                      {dateLabel ? (
                        <span className="font-mono text-xs text-faint">
                          · {dateLabel}
                        </span>
                      ) : null}
                      {isLatest ? (
                        <span className="border border-accent-magenta/50 bg-accent-magenta/15 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-accent-ink uppercase">
                          {dict.changelog.latestBadge}
                        </span>
                      ) : null}
                      {entry.prerelease ? (
                        <span className="border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-faint uppercase">
                          {dict.changelog.betaBadge}
                        </span>
                      ) : null}
                    </button>

                    <a
                      href={entry.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${dict.changelog.openReleaseAria} ${entry.version}`}
                      className="mr-4 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-transparent text-faint transition-colors hover:border-line-strong hover:bg-bg-raised hover:text-ink-strong md:mr-8"
                    >
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: SMOOTH_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 px-6 pb-7 pl-12 md:px-10 md:pb-8 md:pl-[66px]">
                          {groups.map((group, groupIndex) => (
                            <div
                              key={`${entry.version}-${group.heading ?? "notes"}-${groupIndex}`}
                            >
                              {group.heading ? (
                                <h3 className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.14em] text-ink-strong uppercase sm:text-[13px]">
                                  <span
                                    aria-hidden="true"
                                    className={`h-2 w-2 shrink-0 ${CATEGORY_DOT_CLASS[group.category]}`}
                                  />
                                  <span>{group.heading}</span>
                                </h3>
                              ) : null}
                              <ul className="space-y-2">
                                {group.items.map((itemNodes, itemIndex) => {
                                  const itemKey = `${entry.version}-g${groupIndex}-i${itemIndex}`;
                                  return (
                                    <li
                                      key={itemKey}
                                      className="relative break-words pl-4 text-sm leading-relaxed text-muted"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="absolute top-[9px] left-0 h-1.5 w-1.5 rounded-full bg-accent-ink"
                                      />
                                      {renderInlineNodes(itemNodes, itemKey)}
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-line bg-bg-sunken px-6 py-5 sm:flex-row sm:items-center md:px-10">
            <div className="space-y-1">
              <span className="hud-label text-faint">
                {entries.length} {dict.changelog.loadedLabel}
                {!hasMore ? ` · ${dict.changelog.allLoaded}` : ""}
              </span>
              {loadError ? (
                <p className="text-xs text-[#f87171]">{loadError}</p>
              ) : null}
            </div>

            {hasMore ? (
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isPending}
                className="invert-block hud-label inline-flex shrink-0 items-center justify-center gap-2 border border-line-strong bg-bg px-5 py-2.5 text-ink-strong disabled:cursor-wait disabled:opacity-60"
              >
                {isPending ? (
                  <>
                    <CircleNotch
                      size={14}
                      weight="bold"
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    <span>{dict.changelog.loading}</span>
                  </>
                ) : (
                  <span>{dict.changelog.loadMore}</span>
                )}
              </button>
            ) : null}
          </div>
        </>
      )}
    </>
  );

  if (embedded) {
    return (
      <div id="changelog" className="border-b border-line bg-bg">
        {content}
      </div>
    );
  }

  return (
    <section
      id="changelog"
      className="section-star-zone border-t border-line bg-bg"
    >
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <CornerStar position="tl" />
        <CornerStar position="tr" />
        <ChapterBar
          code={dict.changelog.chapterCode}
          title={dict.changelog.chapterTitle}
          meta={dict.changelog.chapterMeta}
        />
        {content}
      </div>
    </section>
  );
}
