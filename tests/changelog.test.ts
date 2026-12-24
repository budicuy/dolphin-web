import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CHANGELOG_MAX_PAGE,
  clampChangelogPage,
  hasNextPageLink,
  mergeChangelogEntries,
  normalizeChangelogEntries,
} from "../lib/changelog-utils.ts";

describe("clampChangelogPage", () => {
  it("clamps invalid and out-of-range page numbers safely", () => {
    assert.equal(clampChangelogPage(Number.NaN), 1);
    assert.equal(clampChangelogPage(0), 1);
    assert.equal(clampChangelogPage(-5), 1);
    assert.equal(clampChangelogPage(3.9), 3);
    assert.equal(clampChangelogPage(2), 2);
    assert.equal(clampChangelogPage(999), CHANGELOG_MAX_PAGE);
    assert.equal(clampChangelogPage(Number.POSITIVE_INFINITY), 1);
  });
});

describe("hasNextPageLink", () => {
  it("detects rel=next in GitHub Link header", () => {
    assert.equal(
      hasNextPageLink(
        '<https://api.github.com/repos/budicuy/dolphin-launcher/releases?page=2&per_page=5>; rel="next", <https://api.github.com/repos/budicuy/dolphin-launcher/releases?page=6&per_page=5>; rel="last"',
      ),
      true,
    );
    assert.equal(
      hasNextPageLink(
        '<https://api.github.com/repos/budicuy/dolphin-launcher/releases?page=1&per_page=5>; rel="prev"',
      ),
      false,
    );
    assert.equal(hasNextPageLink(null), null);
    assert.equal(hasNextPageLink(""), null);
  });
});

describe("normalizeChangelogEntries", () => {
  it("filters drafts and missing tags, and handles non-array responses", () => {
    assert.deepEqual(
      normalizeChangelogEntries({ message: "API rate limit" }),
      [],
    );
    assert.deepEqual(normalizeChangelogEntries(null), []);

    const entries = normalizeChangelogEntries([
      {
        tag_name: "v0.17.0",
        name: "Dolphin Launcher v0.17.0 (Beta)",
        body: "### Added\r\n- Feature A",
        published_at: "2026-12-22T16:31:42Z",
        html_url:
          "https://github.com/budicuy/dolphin-launcher/releases/tag/v0.17.0",
        prerelease: true,
        draft: false,
      },
      {
        tag_name: "v0.17.1-draft",
        draft: true,
      },
      {
        name: "Missing tag",
        draft: false,
      },
      {
        tag_name: "v0.16.1",
        prerelease: false,
      },
    ]);

    assert.equal(entries.length, 2);
    assert.deepEqual(entries[0], {
      version: "v0.17.0",
      title: "Dolphin Launcher v0.17.0 (Beta)",
      body: "### Added\r\n- Feature A",
      publishedAt: "2026-12-22T16:31:42Z",
      htmlUrl:
        "https://github.com/budicuy/dolphin-launcher/releases/tag/v0.17.0",
      prerelease: true,
    });
    assert.deepEqual(entries[1], {
      version: "v0.16.1",
      title: "v0.16.1",
      body: "",
      publishedAt: "",
      htmlUrl:
        "https://github.com/budicuy/dolphin-launcher/releases/tag/v0.16.1",
      prerelease: false,
    });
  });
});

describe("mergeChangelogEntries", () => {
  it("deduplicates by version while preserving order", () => {
    const existing = [
      {
        version: "v0.17.0",
        title: "v0.17.0",
        body: "",
        publishedAt: "",
        htmlUrl: "",
        prerelease: true,
      },
      {
        version: "v0.16.1",
        title: "v0.16.1",
        body: "",
        publishedAt: "",
        htmlUrl: "",
        prerelease: true,
      },
    ];
    const incoming = [
      {
        version: "v0.16.1",
        title: "dup",
        body: "",
        publishedAt: "",
        htmlUrl: "",
        prerelease: true,
      },
      {
        version: "v0.16.0",
        title: "v0.16.0",
        body: "",
        publishedAt: "",
        htmlUrl: "",
        prerelease: true,
      },
    ];

    const merged = mergeChangelogEntries(existing, incoming);
    assert.deepEqual(
      merged.map((item) => item.version),
      ["v0.17.0", "v0.16.1", "v0.16.0"],
    );
  });
});

import {
  parseChangelogMarkdown,
  parseInlineMarkdown,
} from "../lib/changelog-markdown.ts";

describe("parseChangelogMarkdown", () => {
  it("parses CRLF sections into added, changed, fixed, and security categories", () => {
    const md = [
      "### Added",
      "- **Delta updates for Kuro Games (*Wuthering Waves* & *Punishing: Gray Raven*):** Uses `.krpdiff`.",
      "",
      "### Changed",
      "- Unified progress bar.",
      "",
      "### Fixed",
      "- No fallback on `ENOSPC`.",
      "",
      "### Security",
      "- Upgraded `zip`.",
    ].join("\r\n");

    const groups = parseChangelogMarkdown(md);
    assert.deepEqual(
      groups.map((g) => ({
        heading: g.heading,
        category: g.category,
        count: g.items.length,
      })),
      [
        { heading: "Added", category: "added", count: 1 },
        { heading: "Changed", category: "changed", count: 1 },
        { heading: "Fixed", category: "fixed", count: 1 },
        { heading: "Security", category: "security", count: 1 },
      ],
    );
  });

  it("preserves orphan bullets without a preceding heading", () => {
    const groups = parseChangelogMarkdown("- First note\n- Second note");
    assert.equal(groups.length, 1);
    assert.equal(groups[0].heading, null);
    assert.equal(groups[0].category, "other");
    assert.equal(groups[0].items.length, 2);
  });

  it("handles empty input cleanly", () => {
    assert.deepEqual(parseChangelogMarkdown(""), []);
    assert.deepEqual(parseChangelogMarkdown("   \n\r\n  "), []);
  });
});

describe("parseInlineMarkdown", () => {
  it("parses bold with nested italic, inline code, and safe links", () => {
    const nodes = parseInlineMarkdown(
      "**Delta (*Wuthering Waves*):** `zip` see [docs](https://example.com) and [bad](javascript:alert(1))",
    );

    assert.deepEqual(nodes, [
      {
        type: "strong",
        children: [
          { type: "text", value: "Delta (" },
          {
            type: "em",
            children: [{ type: "text", value: "Wuthering Waves" }],
          },
          { type: "text", value: "):" },
        ],
      },
      { type: "text", value: " " },
      { type: "code", value: "zip" },
      { type: "text", value: " see " },
      { type: "link", label: "docs", href: "https://example.com" },
      { type: "text", value: " and bad" },
    ]);
  });

  it("handles unclosed delimiters safely without throwing", () => {
    const nodes = parseInlineMarkdown("Unclosed **bold and *italic and `code");
    assert.deepEqual(nodes, [
      { type: "text", value: "Unclosed **bold and *italic and `code" },
    ]);
  });
});
