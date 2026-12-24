export type InlineNode =
  | { type: "text"; value: string }
  | { type: "strong"; children: InlineNode[] }
  | { type: "em"; children: InlineNode[] }
  | { type: "code"; value: string }
  | { type: "link"; label: string; href: string };

export type ChangelogCategory =
  | "added"
  | "changed"
  | "fixed"
  | "security"
  | "other";

export interface ChangelogSectionGroup {
  heading: string | null;
  category: ChangelogCategory;
  items: InlineNode[][];
}

function classifyHeading(heading: string | null): ChangelogCategory {
  if (!heading) return "other";
  const lower = heading.trim().toLowerCase();
  if (lower.startsWith("added") || lower.startsWith("new")) return "added";
  if (lower.startsWith("changed") || lower.startsWith("improved")) {
    return "changed";
  }
  if (lower.startsWith("fixed") || lower.startsWith("bug")) return "fixed";
  if (lower.startsWith("security")) return "security";
  return "other";
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function pushText(nodes: InlineNode[], value: string): void {
  if (!value) return;
  const last = nodes[nodes.length - 1];
  if (last && last.type === "text") {
    last.value += value;
  } else {
    nodes.push({ type: "text", value });
  }
}

function findClosingSingleStar(text: string, from: number): number {
  let idx = from;
  while (idx < text.length) {
    if (text[idx] === "*") {
      // Skip double asterisks (handled as bold delimiter)
      if (text[idx + 1] === "*") {
        idx += 2;
        continue;
      }
      return idx;
    }
    idx += 1;
  }
  return -1;
}

export function parseInlineMarkdown(text: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let i = 0;

  while (i < text.length) {
    const ch = text[i];

    // Inline code: `...`
    if (ch === "`") {
      const end = text.indexOf("`", i + 1);
      if (end !== -1 && end > i + 1) {
        nodes.push({ type: "code", value: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
      pushText(nodes, ch);
      i += 1;
      continue;
    }

    // Markdown link: [label](url) with balanced parentheses inside url
    if (ch === "[") {
      const closeBracket = text.indexOf("]", i + 1);
      if (closeBracket !== -1 && text[closeBracket + 1] === "(") {
        let depth = 1;
        let p = closeBracket + 2;
        while (p < text.length && depth > 0) {
          if (text[p] === "(") depth += 1;
          else if (text[p] === ")") depth -= 1;
          if (depth > 0) p += 1;
        }
        if (depth === 0) {
          const label = text.slice(i + 1, closeBracket);
          const href = text.slice(closeBracket + 2, p).trim();
          if (isSafeHttpUrl(href)) {
            nodes.push({ type: "link", label, href });
          } else {
            pushText(nodes, label);
          }
          i = p + 1;
          continue;
        }
      }
      pushText(nodes, ch);
      i += 1;
      continue;
    }

    // Strong: **...**
    if (ch === "*" && text[i + 1] === "*") {
      const end = text.indexOf("**", i + 2);
      if (end !== -1 && end > i + 2) {
        nodes.push({
          type: "strong",
          children: parseInlineMarkdown(text.slice(i + 2, end)),
        });
        i = end + 2;
        continue;
      }
      pushText(nodes, "**");
      i += 2;
      continue;
    }

    // Emphasis: *...*
    if (ch === "*") {
      const end = findClosingSingleStar(text, i + 1);
      if (end !== -1 && end > i + 1) {
        nodes.push({
          type: "em",
          children: parseInlineMarkdown(text.slice(i + 1, end)),
        });
        i = end + 1;
        continue;
      }
      pushText(nodes, ch);
      i += 1;
      continue;
    }

    pushText(nodes, ch);
    i += 1;
  }

  return nodes;
}

export function parseChangelogMarkdown(
  markdown: string,
): ChangelogSectionGroup[] {
  const normalized = markdown.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return [];

  const groups: ChangelogSectionGroup[] = [];
  let current: ChangelogSectionGroup | null = null;

  const ensureGroup = (heading: string | null): ChangelogSectionGroup => {
    const group: ChangelogSectionGroup = {
      heading,
      category: classifyHeading(heading),
      items: [],
    };
    current = group;
    groups.push(group);
    return group;
  };

  for (const rawLine of normalized.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;

    const headingMatch = line.match(/^#{2,4}\s+(.+)$/);
    if (headingMatch) {
      ensureGroup(headingMatch[1].trim());
      continue;
    }

    const group = current ?? ensureGroup(null);

    const bulletMatch = line.match(/^[-*]\s+(.+)$/);
    const content = bulletMatch ? bulletMatch[1].trim() : line;
    if (content) {
      group.items.push(parseInlineMarkdown(content));
    }
  }

  return groups.filter((group) => group.items.length > 0);
}
