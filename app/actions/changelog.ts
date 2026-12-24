"use server";

import {
  CHANGELOG_PAGE_SIZE,
  type ChangelogPage,
  clampChangelogPage,
} from "@/lib/changelog-utils";
import { getLiveChangelogPage } from "@/lib/releases";

export async function loadMoreChangelog(page: number): Promise<ChangelogPage> {
  const safePage = clampChangelogPage(page);
  return getLiveChangelogPage(safePage, CHANGELOG_PAGE_SIZE);
}
