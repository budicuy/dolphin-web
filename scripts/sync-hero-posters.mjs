#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = join(process.cwd(), "public/images/hero-wall");
const TMP_DIR = "/tmp/dolphin-hero-wall";

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(TMP_DIR, { recursive: true });

async function fetchWithRetry(url, attempts = 4) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64)" },
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return res;
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  throw lastErr;
}

async function fetchJson(url) {
  const res = await fetchWithRetry(url);
  return res.json();
}

async function downloadAndConvertWebp(id, url) {
  const res = await fetchWithRetry(url);
  const buf = Buffer.from(await res.arrayBuffer());
  const tmpFile = join(TMP_DIR, `${id}.src`);
  const outFile = join(OUT_DIR, `${id}.webp`);
  writeFileSync(tmpFile, buf);

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      tmpFile,
      "-vf",
      "scale=960:-2:flags=lanczos",
      "-c:v",
      "libwebp",
      "-quality",
      "84",
      outFile,
    ],
    { stdio: "ignore" },
  );
  return outFile;
}

async function getSteamBackgroundUrl(appid) {
  const data = await fetchJson(
    `https://store.steampowered.com/api/appdetails?appids=${appid}`,
  );
  const item = data?.[String(appid)]?.data;
  if (!item) throw new Error(`No Steam data for ${appid}`);
  return item.header_image || item.background_raw || item.background;
}

async function main() {
  const sources = [];

  // 1. HoYoverse Global HYP API (Genshin, HSR, ZZZ, HI3)
  const hyp = await fetchJson(
    "https://sg-hyp-api.hoyoverse.com/hyp/hyp-connect/api/getAllGameBasicInfo?launcher_id=VYTpXlbWo8&language=en-us",
  );
  const hypMap = new Map();
  for (const g of hyp?.data?.game_info_list ?? []) {
    const biz = g?.game?.biz;
    const bgUrl = g?.backgrounds?.[0]?.background?.url;
    if (biz && bgUrl) hypMap.set(biz, bgUrl);
  }

  const hoyoGames = [
    ["genshin", "hk4e_global", "Genshin Impact"],
    ["hsr", "hkrpg_global", "Honkai: Star Rail"],
    ["zzz", "nap_global", "Zenless Zone Zero"],
    ["hi3", "bh3_global", "Honkai Impact 3rd"],
  ];
  for (const [id, biz, title] of hoyoGames) {
    const url = hypMap.get(biz);
    if (!url) throw new Error(`Missing HoYoverse background for ${biz}`);
    sources.push({ id, title, url, source: "HoYoverse HYP API" });
  }

  // 2. Kuro Launcher CDN (Wuthering Waves) with Steam fallback
  let wuwaUrl = null;
  try {
    const kuro = await fetchJson(
      "https://prod-alicdn-gamestarter.kurogame.com/launcher/launcher/50004_obOHXFrFanqsaIEOmuKroCcbZkQRBC7c/G153/information/en.json",
    );
    wuwaUrl = kuro?.slideshow?.[0]?.url ?? null;
  } catch {
    wuwaUrl = null;
  }
  if (!wuwaUrl) {
    wuwaUrl = await getSteamBackgroundUrl(3513350);
  }
  sources.push({
    id: "wuwa",
    title: "Wuthering Waves",
    url: wuwaUrl,
    source: "Kuro Games CDN",
  });

  // 3. Arknights: Endfield Official Gryphline CDN
  let arknightsUrl =
    "https://web-static.hg-cdn.com/endfield/official-v4/_next/static/media/share-oversea.6f430b84.jpg";
  try {
    const htmlRes = await fetchWithRetry("https://endfield.gryphline.com/");
    const html = await htmlRes.text();
    const match = html.match(
      /https:\/\/web-static\.hg-cdn\.com\/endfield\/official-v4\/_next\/static\/media\/share-oversea\.[a-f0-9]+\.(jpg|png|webp)/i,
    );
    if (match?.[0]) arknightsUrl = match[0];
  } catch {
    // Use fallback official Gryphline share key art.
  }
  sources.push({
    id: "arknights",
    title: "Arknights: Endfield",
    url: arknightsUrl,
    source: "Gryphline Official CDN",
  });

  // 4. Steam Store Official CDN (God of War, RE2, RE4, RE Requiem, RDR2)
  const steamGames = [
    ["god-of-war", 1593500, "God of War"],
    ["re2", 883710, "Resident Evil 2"],
    ["re4", 2050650, "Resident Evil 4"],
    ["re-requiem", 3764200, "Resident Evil Requiem"],
    ["rdr2", 1174180, "Red Dead Redemption 2"],
  ];
  for (const [id, appid, title] of steamGames) {
    const url = await getSteamBackgroundUrl(appid);
    sources.push({ id, title, url, source: `Steam App ${appid}` });
  }

  for (const item of sources) {
    await downloadAndConvertWebp(item.id, item.url);
    console.log(`OK  ${item.id.padEnd(12)} <- ${item.source} (${item.title})`);
  }

  rmSync(TMP_DIR, { recursive: true, force: true });
  console.log(`\nSynced ${sources.length} local WebP posters to ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
