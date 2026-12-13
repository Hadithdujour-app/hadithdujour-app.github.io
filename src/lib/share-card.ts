import type { Hadith } from "./types";
import { squash } from "./quiz";

/** Dessine une jolie carte visuelle (PNG) du hadith, prête à être partagée. */
export async function renderHadithCard(h: Hadith, opts: { dark?: boolean } = {}): Promise<Blob> {
  const W = 1080, H = 1350;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const dark = !!opts.dark;
  const bg = dark ? "#0b1714" : "#f7f3ea";
  const surface = dark ? "#11231e" : "#fffdf8";
  const ink = dark ? "#eaf1ec" : "#1b2b25";
  const primary = dark ? "#52b58d" : "#0f5a45";
  const gold = dark ? "#d4b25c" : "#a88430";
  const muted = dark ? "#9db3a8" : "#5e6e66";

  if (document.fonts?.ready) await document.fonts.ready;
  g.fillStyle = bg; g.fillRect(0, 0, W, H);

  // motif discret
  g.save(); g.globalAlpha = dark ? 0.09 : 0.12; g.strokeStyle = gold; g.lineWidth = 1.5;
  for (let y = 0; y < H + 64; y += 96) for (let x = 0; x < W + 64; x += 96) star(g, x, y, 34);
  g.restore();

  // carte en arche
  const x = 80, y = 90, w = W - 160, hh = H - 180;
  g.fillStyle = surface; g.strokeStyle = gold; g.lineWidth = 3;
  g.beginPath();
  g.moveTo(x, y + hh - 40);
  g.lineTo(x, y + 280);
  g.bezierCurveTo(x, y + 90, x + w / 2 - 150, y + 30, x + w / 2, y);
  g.bezierCurveTo(x + w / 2 + 150, y + 30, x + w, y + 90, x + w, y + 280);
  g.lineTo(x + w, y + hh - 40);
  g.quadraticCurveTo(x + w, y + hh, x + w - 40, y + hh);
  g.lineTo(x + 40, y + hh);
  g.quadraticCurveTo(x, y + hh, x, y + hh - 40);
  g.closePath(); g.fill(); g.stroke();

  g.textAlign = "center";
  g.fillStyle = gold; star(g, W / 2, y + 120, 26, true);
  g.fillStyle = primary; g.font = "600 44px 'Cormorant Garamond', Georgia, serif";
  g.fillText("HADITH DU JOUR   ·   حديث اليوم", W / 2, y + 205);

  // arabe
  g.fillStyle = ink; g.direction = "rtl";
  let size = 64;
  const arabic = h.arabic;
  let lines: string[] = [];
  for (; size >= 36; size -= 4) {
    g.font = `${size}px Amiri, 'Noto Naskh Arabic', serif`;
    lines = wrap(g, arabic, w - 160);
    if (lines.length * size * 1.75 < 430) break;
  }
  let cy = y + 300;
  for (const l of lines) { g.fillText(l, W / 2, cy); cy += size * 1.75; }

  g.direction = "ltr";
  cy += 30;
  g.strokeStyle = gold; g.lineWidth = 2;
  g.beginPath(); g.moveTo(W / 2 - 80, cy); g.lineTo(W / 2 + 80, cy); g.stroke();
  cy += 60;

  // français
  g.fillStyle = ink;
  let fs = 38; let fl: string[] = [];
  for (; fs >= 24; fs -= 2) {
    g.font = `${fs}px 'Cormorant Garamond', Georgia, serif`;
    fl = wrap(g, (h.french.includes("«") ? squash(h.french) : "« " + squash(h.french) + " »"), w - 170);
    if (fl.length * fs * 1.45 < y + hh - 190 - cy) break;
  }
  for (const l of fl) { g.fillText(l, W / 2, cy); cy += fs * 1.45; }

  g.fillStyle = muted; g.font = "28px Inter, system-ui, sans-serif";
  const ref = h.references.map((r) => `${r.collection} n°${r.number}`).join(" · ");
  g.fillText(`${ref} — ${h.grade}`, W / 2, y + hh - 80);
  g.fillStyle = gold; g.font = "24px Inter, system-ui, sans-serif";
  g.fillText("Un hadith par jour", W / 2, y + hh - 40);

  return await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("canvas"))), "image/png"));
}

function star(g: CanvasRenderingContext2D, cx: number, cy: number, r: number, fill = false) {
  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.62;
    const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
    i === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
  }
  g.closePath();
  fill ? g.fill() : g.stroke();
}

function wrap(g: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
