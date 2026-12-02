import assert from 'node:assert/strict';
import { emptyMask, GRID, rasterize, scoreInk, normalize } from './trace';

// Etalon: ㅏ ga o'xshash shakl — tik chiziq va o'ng tomonda qisqa chiziq (kanvassiz, geometriya bilan)
const A = rasterize([[{ x: 0.4, y: 0.15 }, { x: 0.4, y: 0.85 }], [{ x: 0.4, y: 0.5 }, { x: 0.7, y: 0.5 }]]);
const jitter = (strokes: { x: number; y: number }[][], dx: number, dy: number, s = 1) => strokes.map((st) => st.map((p) => ({ x: 0.5 + (p.x - 0.5) * s + dx, y: 0.5 + (p.y - 0.5) * s + dy })));
const base = [[{ x: 0.4, y: 0.15 }, { x: 0.4, y: 0.85 }], [{ x: 0.4, y: 0.5 }, { x: 0.7, y: 0.5 }]];

// 1) Aniq ustiga chizish (trace) — o'tadi
assert.ok(scoreInk(A, rasterize(jitter(base, 0.01, 0.01)), { memory: false }).ok, 'ustidan chizilgan iz o‘tadi');
// 2) Boshqa shakl (ㅗ: gorizontal chiziq + tepada qisqa tik) — o'tmaydi
const O = rasterize([[{ x: 0.15, y: 0.7 }, { x: 0.85, y: 0.7 }], [{ x: 0.5, y: 0.7 }, { x: 0.5, y: 0.35 }]]);
assert.ok(!scoreInk(A, O, { memory: false }).ok, 'boshqa harf shakli o‘tmaydi (trace)');
assert.ok(!scoreInk(A, O, { memory: true }).ok, 'boshqa harf shakli o‘tmaydi (xotiradan)');
// 3) Xotiradan: o'lcham va joylashuv boshqacha bo'lsa ham shakl to'g'ri — o'tadi
assert.ok(scoreInk(A, rasterize(jitter(base, 0.12, -0.08, 0.6)), { memory: true }).ok, 'kichik va siljigan, lekin to‘g‘ri shakl xotiradan o‘tadi');
// 4) Xotiradan: shakl noto'g'ri nisbatda (ㅏ o'rniga yotiq chiziq) — o'tmaydi
assert.ok(!scoreInk(A, rasterize([[{ x: 0.1, y: 0.5 }, { x: 0.9, y: 0.5 }]]), { memory: true }).ok, 'yotiq chiziq ㅏ emas');
// 5) Bo'sh yoki juda kam iz — o'tmaydi
assert.ok(!scoreInk(A, emptyMask(), { memory: false }).ok, 'bo‘sh iz');
assert.ok(!scoreInk(A, rasterize([[{ x: 0.5, y: 0.5 }, { x: 0.5, y: 0.51 }]], 0.02), { memory: false }).ok, 'nuqta');
// 6) Tartibsiz chiziqlar (scribble) o'tmaydi
const scribble = rasterize(Array.from({ length: 6 }, (_, k) => [{ x: 0.05 + 0.15 * k, y: 0.05 }, { x: 0.95 - 0.1 * k, y: 0.95 }, { x: 0.05, y: 0.5 + 0.07 * k }]));
assert.ok(!scoreInk(A, scribble, { memory: false }).ok, 'tartibsiz chiziq o‘tmaydi');
// normalize: bo'sh mask bo'sh qoladi, o'lcham to'rga cho'ziladi
assert.equal(normalize(emptyMask()).reduce((a, b) => a + b, 0), 0);
const tiny = rasterize([[{ x: 0.45, y: 0.4 }, { x: 0.45, y: 0.6 }]], 0.03); const big = normalize(tiny);
let maxY = 0; for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (big[y * GRID + x]) maxY = Math.max(maxY, y);
assert.ok(maxY > GRID * 0.8, 'kichik shakl to‘rga cho‘ziladi');
console.log('trace.test: OK');

// Regressiya: qo'l tebranishi, biroz burilish va o'lcham farqi bilan 6 ta unli shakli (deterministik urug')
{
  let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
  type P = { x: number; y: number };
  const shapes: Record<string, P[][]> = {
    A: [[{ x: 0.4, y: 0.15 }, { x: 0.4, y: 0.85 }], [{ x: 0.4, y: 0.5 }, { x: 0.7, y: 0.5 }]], Eo: [[{ x: 0.6, y: 0.15 }, { x: 0.6, y: 0.85 }], [{ x: 0.6, y: 0.5 }, { x: 0.3, y: 0.5 }]],
    O: [[{ x: 0.15, y: 0.65 }, { x: 0.85, y: 0.65 }], [{ x: 0.5, y: 0.65 }, { x: 0.5, y: 0.3 }]], U: [[{ x: 0.15, y: 0.35 }, { x: 0.85, y: 0.35 }], [{ x: 0.5, y: 0.35 }, { x: 0.5, y: 0.7 }]],
    I: [[{ x: 0.5, y: 0.1 }, { x: 0.5, y: 0.9 }]], Eu: [[{ x: 0.1, y: 0.5 }, { x: 0.9, y: 0.5 }]],
  };
  const wob = (st: P[][], amp: number, rot: number, sc: number): P[][] => st.map((s) => s.map((p) => { const x = (p.x - 0.5) * sc, y = (p.y - 0.5) * sc, c = Math.cos(rot), sn = Math.sin(rot); return { x: 0.5 + x * c - y * sn + (rnd() - 0.5) * amp, y: 0.5 + x * sn + y * c + (rnd() - 0.5) * amp }; }));
  let ok = 0, tot = 0, fp = 0, ftot = 0;
  for (const [n, st] of Object.entries(shapes)) for (let t = 0; t < 30; t++) for (const [m, ost] of Object.entries(shapes)) {
    const r = scoreInk(rasterize(st), rasterize(wob(ost, 0.05, (rnd() - 0.5) * 0.28, 0.75 + rnd() * 0.3)), { memory: true });
    if (n === m) { tot++; if (r.ok) ok++; } else { ftot++; if (r.ok) fp++; }
  }
  assert.ok(ok / tot >= 0.95, `to‘g‘ri harf o‘tishi ${ok}/${tot}`); assert.ok(fp / ftot <= 0.03, `noto‘g‘ri harf o‘tib ketishi ${fp}/${ftot}`);
}
console.log('trace.test (simulyatsiya): OK');
