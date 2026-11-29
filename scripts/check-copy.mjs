import assert from "node:assert/strict";
import { en } from "../lib/i18n/en.ts";
import { id } from "../lib/i18n/id.ts";

const BANNED_TERMS = [
  "delve",
  "foster",
  "leverage",
  "utilize",
  "facilitate",
  "empower",
  "streamline",
  "robust",
  "cutting-edge",
  "paradigm shift",
  "game changer",
  "tapestry",
  "realm",
  "beacon",
  "multifaceted",
  "meticulous",
  "intricate",
  "paramount",
  "transformative",
  "elevate",
  "embark",
  "supercharge",
  "harness",
  "ever-evolving",
  "seamless",
  "next-gen",
  "effortless",
  "console-grade",
];

const DEAD_KEYS = ["finalCta", "releaseBadges"];
const EXPECTED_CHAPTER_IDS = [
  "hero",
  "interface",
  "engine",
  "games",
  "proton",
  "install",
];
const REQUIRED_PROTON_VALUES = ["3.1.1", "3.1", "NTSYNC", "2.38"];

function collectStrings(node, path = "root", out = []) {
  if (typeof node === "string") {
    out.push({ path, value: node });
    return out;
  }
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i += 1) {
      collectStrings(node[i], `${path}[${i}]`, out);
    }
    return out;
  }
  if (node && typeof node === "object") {
    for (const [key, val] of Object.entries(node)) {
      collectStrings(val, `${path}.${key}`, out);
    }
    return out;
  }
  return out;
}

function assertIdenticalStructure(a, b, path = "root") {
  assert.equal(typeof a, typeof b, `Type mismatch at ${path}`);
  if (typeof a === "string") {
    assert.ok(a.trim().length > 0, `Empty string in EN at ${path}`);
    assert.ok(b.trim().length > 0, `Empty string in ID at ${path}`);
    return;
  }
  if (Array.isArray(a)) {
    assert.ok(Array.isArray(b), `Expected array in ID at ${path}`);
    assert.equal(
      a.length,
      b.length,
      `Array length mismatch at ${path}: ${a.length} vs ${b.length}`,
    );
    for (let i = 0; i < a.length; i += 1) {
      assertIdenticalStructure(a[i], b[i], `${path}[${i}]`);
    }
    return;
  }
  if (a && typeof a === "object") {
    assert.ok(
      b && typeof b === "object" && !Array.isArray(b),
      `Expected object in ID at ${path}`,
    );
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b).sort();
    assert.deepEqual(keysA, keysB, `Key mismatch at ${path}`);
    for (const key of keysA) {
      assertIdenticalStructure(a[key], b[key], `${path}.${key}`);
    }
  }
}

function assertNoDeadKeys(dict, lang) {
  for (const deadKey of DEAD_KEYS) {
    assert.equal(
      Object.hasOwn(dict, deadKey),
      false,
      `[${lang}] Dead v1 key "${deadKey}" must not exist`,
    );
  }
}

function scanStrings(dict, lang) {
  const entries = collectStrings(dict, lang);
  const violations = [];

  for (const { path, value } of entries) {
    if (value.includes("—")) {
      violations.push(`${path}: contains em-dash (—)`);
    }
    if (/\bhyperx\b/i.test(value) || value.toLowerCase().includes("hyperx")) {
      violations.push(`${path}: contains "hyperx"`);
    }
    for (const term of BANNED_TERMS) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${escaped}\\b`, "i");
      if (regex.test(value)) {
        violations.push(
          `${path}: contains banned term "${term}" in "${value}"`,
        );
      }
    }
  }

  assert.equal(
    violations.length,
    0,
    `[${lang}] Copy lint violations:\n${violations.join("\n")}`,
  );
}

function assertTechnicalFacts(dict, lang) {
  assert.equal(
    dict.installFaq?.uninstall?.command,
    "dolphin-launcher --uninstall",
    `[${lang}] installFaq.uninstall.command must be "dolphin-launcher --uninstall"`,
  );

  const distros = dict.installFaq?.matrix?.distros ?? [];
  assert.ok(
    distros.includes("Ubuntu 24.04+"),
    `[${lang}] installFaq.matrix.distros must include "Ubuntu 24.04+"`,
  );
  assert.ok(
    distros.includes("Debian Testing/13"),
    `[${lang}] installFaq.matrix.distros must include "Debian Testing/13"`,
  );

  const matrixSubtitle = dict.installFaq?.matrix?.subtitle ?? "";
  assert.ok(
    matrixSubtitle.includes("2.35") && matrixSubtitle.includes("2.38"),
    `[${lang}] installFaq.matrix.subtitle must mention "2.35" and "2.38"`,
  );

  const faq4Answer = dict.installFaq?.faqs?.[3]?.a ?? "";
  assert.ok(
    faq4Answer.includes("install.sh --uninstall") &&
      faq4Answer.includes("games/") &&
      faq4Answer.includes("prefixes/"),
    `[${lang}] installFaq.faqs[3].a must mention "install.sh --uninstall", "games/", and "prefixes/"`,
  );

  const chapters = dict.ruler?.chapters ?? [];
  assert.equal(
    chapters.length,
    6,
    `[${lang}] ruler.chapters must have length 6`,
  );
  assert.deepEqual(
    chapters.map((c) => c.id),
    EXPECTED_CHAPTER_IDS,
    `[${lang}] ruler.chapters IDs must match ${EXPECTED_CHAPTER_IDS.join(", ")}`,
  );
  assert.deepEqual(
    chapters.map((c) => c.code),
    ["00", "01", "02", "03", "04", "05"],
    `[${lang}] ruler.chapters codes must be 00..05`,
  );

  assert.equal(
    dict.tour?.chapterCode,
    "01",
    `[${lang}] tour.chapterCode must be "01"`,
  );
  assert.equal(
    dict.bento?.chapterCode,
    "02",
    `[${lang}] bento.chapterCode must be "02"`,
  );
  assert.equal(
    dict.games?.chapterCode,
    "03",
    `[${lang}] games.chapterCode must be "03"`,
  );
  assert.equal(
    dict.protonSpotlight?.chapterCode,
    "04",
    `[${lang}] protonSpotlight.chapterCode must be "04"`,
  );
  assert.equal(
    dict.installFaq?.chapterCode,
    "05",
    `[${lang}] installFaq.chapterCode must be "05"`,
  );

  const metrics = dict.protonSpotlight?.metrics ?? [];
  assert.equal(
    metrics.length,
    4,
    `[${lang}] protonSpotlight.metrics must have length 4`,
  );
  const metricText = metrics.map((m) => `${m.value} ${m.detail}`).join(" | ");
  for (const requiredVal of REQUIRED_PROTON_VALUES) {
    assert.ok(
      metricText.includes(requiredVal),
      `[${lang}] protonSpotlight.metrics must include "${requiredVal}"`,
    );
  }
}

assertIdenticalStructure(en, id);

for (const [lang, dict] of [
  ["en", en],
  ["id", id],
]) {
  assertNoDeadKeys(dict, lang);
  scanStrings(dict, lang);
  assertTechnicalFacts(dict, lang);
}

console.log("PASS copy audit (EN + ID)");
