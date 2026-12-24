export interface ChangelogEntry {
  version: string;
  title: string;
  body: string;
  publishedAt: string;
  htmlUrl: string;
  prerelease: boolean;
}

export interface ChangelogPage {
  entries: ChangelogEntry[];
  page: number;
  hasMore: boolean;
}

export const CHANGELOG_PAGE_SIZE = 5;
export const CHANGELOG_MAX_PAGE = 50;

const DEFAULT_RELEASES_URL =
  "https://github.com/budicuy/dolphin-launcher/releases";

interface RawGitHubRelease {
  tag_name?: unknown;
  name?: unknown;
  body?: unknown;
  published_at?: unknown;
  html_url?: unknown;
  prerelease?: unknown;
  draft?: unknown;
}

export function clampChangelogPage(page: number): number {
  if (!Number.isFinite(page)) return 1;
  const floored = Math.floor(page);
  if (floored < 1) return 1;
  if (floored > CHANGELOG_MAX_PAGE) return CHANGELOG_MAX_PAGE;
  return floored;
}

export function hasNextPageLink(linkHeader: string | null): boolean | null {
  if (!linkHeader || !linkHeader.trim()) return null;
  return /rel=["']?next["']?/i.test(linkHeader);
}

export function normalizeChangelogEntries(raw: unknown): ChangelogEntry[] {
  if (!Array.isArray(raw)) return [];

  const entries: ChangelogEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const release = item as RawGitHubRelease;
    if (release.draft === true) continue;
    if (typeof release.tag_name !== "string" || !release.tag_name.trim()) {
      continue;
    }

    const version = release.tag_name.trim();
    const title =
      typeof release.name === "string" && release.name.trim()
        ? release.name.trim()
        : version;
    const body = typeof release.body === "string" ? release.body : "";
    const publishedAt =
      typeof release.published_at === "string" ? release.published_at : "";
    const htmlUrl =
      typeof release.html_url === "string" && release.html_url.trim()
        ? release.html_url.trim()
        : `${DEFAULT_RELEASES_URL}/tag/${encodeURIComponent(version)}`;

    entries.push({
      version,
      title,
      body,
      publishedAt,
      htmlUrl,
      prerelease: release.prerelease === true,
    });
  }

  return entries;
}

export function mergeChangelogEntries(
  existing: ChangelogEntry[],
  incoming: ChangelogEntry[],
): ChangelogEntry[] {
  const seen = new Set(existing.map((entry) => entry.version));
  const merged = [...existing];
  for (const entry of incoming) {
    if (!seen.has(entry.version)) {
      seen.add(entry.version);
      merged.push(entry);
    }
  }
  return merged;
}
