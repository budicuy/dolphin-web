import { cacheLife } from "next/cache";
import {
  CHANGELOG_PAGE_SIZE,
  type ChangelogEntry,
  type ChangelogPage,
  clampChangelogPage,
  hasNextPageLink,
  normalizeChangelogEntries,
} from "@/lib/changelog-utils";

export type { ChangelogEntry, ChangelogPage };

export const DEFAULT_CHANGELOG_PAGE: ChangelogPage = {
  entries: [],
  page: 1,
  hasMore: false,
};

export interface ReleaseSummary {
  launcherRolling: string;
  launcherStable: string | null;
  hasStableRelease: boolean;
  protonVersion: string;
  launcherReleaseUrl: string;
  protonReleaseUrl: string;
}

export const DEFAULT_RELEASE_SUMMARY: ReleaseSummary = {
  launcherRolling: "v0.8.0",
  launcherStable: null,
  hasStableRelease: false,
  protonVersion: "v0.1.6",
  launcherReleaseUrl: "https://github.com/budicuy/dolphin-launcher/releases",
  protonReleaseUrl: "https://github.com/budicuy/dolphin-proton/releases/latest",
};

interface GitHubReleaseItem {
  tag_name?: string;
  prerelease?: boolean;
  draft?: boolean;
  html_url?: string;
}

const GITHUB_HEADERS = {
  Accept: "application/vnd.github+json",
  "User-Agent": "dolphin-web",
} as const;

export async function getLiveReleaseSummary(): Promise<ReleaseSummary> {
  "use cache";
  cacheLife({
    stale: 1800,
    revalidate: 1800,
    expire: 1800,
  });

  try {
    const [launcherResult, protonResult] = await Promise.allSettled([
      fetch(
        "https://api.github.com/repos/budicuy/dolphin-launcher/releases?per_page=5",
        {
          headers: GITHUB_HEADERS,
          signal: AbortSignal.timeout(3500),
        },
      ),
      fetch(
        "https://api.github.com/repos/budicuy/dolphin-proton/releases/latest",
        {
          headers: GITHUB_HEADERS,
          signal: AbortSignal.timeout(3500),
        },
      ),
    ]);

    let launcherRolling = DEFAULT_RELEASE_SUMMARY.launcherRolling;
    let launcherStable = DEFAULT_RELEASE_SUMMARY.launcherStable;
    let hasStableRelease = DEFAULT_RELEASE_SUMMARY.hasStableRelease;
    let launcherReleaseUrl = DEFAULT_RELEASE_SUMMARY.launcherReleaseUrl;

    if (launcherResult.status === "fulfilled" && launcherResult.value.ok) {
      const releases =
        (await launcherResult.value.json()) as GitHubReleaseItem[];
      if (Array.isArray(releases)) {
        const published = releases.filter(
          (item) => !item.draft && item.tag_name,
        );

        const stable = published.find(
          (item) => !item.prerelease && item.tag_name?.startsWith("v"),
        );
        if (stable?.tag_name) {
          launcherStable = stable.tag_name;
          hasStableRelease = true;
          if (stable.html_url) {
            launcherReleaseUrl = stable.html_url;
          }
        }

        const rolling = published.find(
          (item) =>
            item.prerelease || item.tag_name?.toLowerCase().includes("rolling"),
        );
        if (rolling?.tag_name) {
          launcherRolling = rolling.tag_name;
          if (!hasStableRelease && rolling.html_url) {
            launcherReleaseUrl = rolling.html_url;
          }
        }
      }
    }

    let protonVersion = DEFAULT_RELEASE_SUMMARY.protonVersion;
    let protonReleaseUrl = DEFAULT_RELEASE_SUMMARY.protonReleaseUrl;

    if (protonResult.status === "fulfilled" && protonResult.value.ok) {
      const protonData = (await protonResult.value.json()) as GitHubReleaseItem;
      if (protonData.tag_name) {
        protonVersion = protonData.tag_name;
      }
      if (protonData.html_url) {
        protonReleaseUrl = protonData.html_url;
      }
    }

    return {
      launcherRolling,
      launcherStable,
      hasStableRelease,
      protonVersion,
      launcherReleaseUrl,
      protonReleaseUrl,
    };
  } catch {
    return DEFAULT_RELEASE_SUMMARY;
  }
}

export async function getLiveChangelogPage(
  page = 1,
  perPage = CHANGELOG_PAGE_SIZE,
): Promise<ChangelogPage> {
  "use cache";
  cacheLife({
    stale: 1800,
    revalidate: 1800,
    expire: 1800,
  });

  const safePage = clampChangelogPage(page);
  const safePerPage = CHANGELOG_PAGE_SIZE;
  void perPage;

  try {
    const res = await fetch(
      `https://api.github.com/repos/budicuy/dolphin-launcher/releases?page=${safePage}&per_page=${safePerPage}`,
      {
        headers: GITHUB_HEADERS,
        signal: AbortSignal.timeout(3500),
      },
    );

    if (!res.ok) {
      return { entries: [], page: safePage, hasMore: false };
    }

    const raw = (await res.json()) as unknown;
    const entries = normalizeChangelogEntries(raw);
    const linkHasNext = hasNextPageLink(res.headers.get("link"));
    const hasMore =
      linkHasNext ?? (Array.isArray(raw) && raw.length === safePerPage);

    return {
      entries,
      page: safePage,
      hasMore,
    };
  } catch {
    return { entries: [], page: safePage, hasMore: false };
  }
}
