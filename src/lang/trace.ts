// Qo'lda yozish mashqi: o'quvchi barmoq/sichqoncha bilan harfni chizadi; tizim chizilgan izni etalon shakl (shriftdan) bilan solishtiradi.
// Sof funksiyalar (testlanadi): kanvas faqat yupqa qatlam (TraceView). Baho — «izning shaklga mosligi» (qamrov va aniqlik), imlo emas.
export const GRID = 48;
export type Mask = Uint8Array; // GRID×GRID, 1 = bo'yalgan

export const emptyMask = (): Mask => new Uint8Array(GRID * GRID);
const at = (m: Mask, x: number, y: number): number => (x < 0 || y < 0 || x >= GRID || y >= GRID ? 0 : m[y * GRID + x]!);
const count = (m: Mask): number => { let n = 0; for (let i = 0; i < m.length; i++) n += m[i]!; return n; };

/** Maskani chegaralovchi quti bo'yicha butun to'rga cho'zadi (joylashuv va o'lchamga bog'liq bo'lmaslik uchun; nisbat saqlanadi). */
export function normalize(m: Mask, pad = 3): Mask {
  let x0 = GRID, y0 = GRID, x1 = -1, y1 = -1;
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (m[y * GRID + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return emptyMask();
  const w = x1 - x0 + 1, h = y1 - y0 + 1, side = Math.max(w, h), scale = (GRID - 2 * pad) / side;
  const ox = pad + ((GRID - 2 * pad) - w * scale) / 2, oy = pad + ((GRID - 2 * pad) - h * scale) / 2;
  const out = emptyMask();
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (m[y * GRID + x]) {
    const nx0 = Math.floor(ox + (x - x0) * scale), ny0 = Math.floor(oy + (y - y0) * scale), nx1 = Math.ceil(ox + (x - x0 + 1) * scale), ny1 = Math.ceil(oy + (y - y0 + 1) * scale);
    for (let yy = ny0; yy < ny1; yy++) for (let xx = nx0; xx < nx1; xx++) if (xx >= 0 && yy >= 0 && xx < GRID && yy < GRID) out[yy * GRID + xx] = 1;
  }
  return out;
}

/** Maskani r katak kengaytiradi (yaqin masofa bilan solishtirish uchun). */
export function dilate(m: Mask, r: number): Mask {
  const out = emptyMask();
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
    if (!m[y * GRID + x]) continue;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < GRID && yy < GRID) out[yy * GRID + xx] = 1; }
  }
  return out;
}

export interface TraceScore { coverage: number; precision: number; ok: boolean }
/** Baho: coverage — etalonning qancha qismi iz bilan qoplangan; precision — iz qancha qismi etalon yaqinida. */
export function scoreInk(glyph: Mask, ink: Mask, o: { memory: boolean }): TraceScore {
  if (count(ink) < 8 || count(glyph) === 0) return { coverage: 0, precision: 0, ok: false };
  const g = o.memory ? normalize(glyph) : glyph, i = o.memory ? normalize(ink) : ink;
  const r = o.memory ? 2 : 3; // xotiradan: qattiqroq (shakl nisbati muhim); ustidan chizishda: yumshoqroq
  const dI = dilate(i, r), dG = dilate(g, r);
  let cov = 0, prec = 0;
  for (let k = 0; k < g.length; k++) { if (g[k] && dI[k]) cov++; if (i[k] && dG[k]) prec++; }
  const coverage = cov / count(g), precision = prec / count(i);
  const need = o.memory ? 0.65 : 0.6; // simulyatsiya (tebranish, burilish, o'lcham): to'g'ri harf 100% o'tdi, boshqa harf 0% (scripts/lang tuning)
  return { coverage, precision, ok: coverage >= need && precision >= need };
}

/** Chizilgan polyline'larni (0..1 koordinatalar) maskaga aylantiradi: kanvassiz tekshirish va izni qayta chizish uchun. */
export function rasterize(strokes: { x: number; y: number }[][], lineWidth = 0.07): Mask {
  const m = emptyMask(); const rad = Math.max(1, Math.round((lineWidth * GRID) / 2));
  const stamp = (cx: number, cy: number) => { for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) if (dx * dx + dy * dy <= rad * rad) { const x = Math.round(cx) + dx, y = Math.round(cy) + dy; if (x >= 0 && y >= 0 && x < GRID && y < GRID) m[y * GRID + x] = 1; } };
  for (const s of strokes) for (let k = 0; k < s.length; k++) {
    const a = s[k]!, b = s[k + 1] ?? a; const steps = Math.max(1, Math.ceil(Math.hypot((b.x - a.x) * GRID, (b.y - a.y) * GRID)));
    for (let t = 0; t <= steps; t++) stamp((a.x + ((b.x - a.x) * t) / steps) * (GRID - 1), (a.y + ((b.y - a.y) * t) / steps) * (GRID - 1));
  }
  return m;
}
