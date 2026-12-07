// Cached offscreen 4-point glowing star sprites to eliminate per-frame ctx.shadowBlur GPU stalls.
const spriteCache = new Map<string, HTMLCanvasElement>();

export function getStarSprite(
  fillColor = "#ffffff",
  glowColor = "#f33ce9",
): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const key = `${fillColor}|${glowColor}`;
  const cached = spriteCache.get(key);
  if (cached) return cached;

  const size = 96;
  const half = size / 2;
  const r = 20;
  const inner = r * 0.2;

  const offscreen = document.createElement("canvas");
  offscreen.width = size;
  offscreen.height = size;
  const ctx = offscreen.getContext("2d");
  if (!ctx) return null;

  ctx.save();
  ctx.translate(half, half);
  ctx.fillStyle = fillColor;
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  spriteCache.set(key, offscreen);
  return offscreen;
}

export function stampStarSprite(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number,
) {
  if (r <= 0.2 || alpha <= 0.01) return;
  // Sprite radius is 20px inside 96x96 canvas (ratio 4.8x radius)
  const drawSize = r * 4.8;
  const halfDraw = drawSize * 0.5;
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  if (rot === 0) {
    ctx.drawImage(sprite, x - halfDraw, y - halfDraw, drawSize, drawSize);
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.drawImage(sprite, -halfDraw, -halfDraw, drawSize, drawSize);
  ctx.restore();
}
