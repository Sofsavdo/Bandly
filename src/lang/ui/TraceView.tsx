import { Eraser, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { L } from '../../i18n';
import { playAudio } from '../audio';
import { GRID, rasterize, scoreInk, type Mask } from '../trace';

const FONT = '"Noto Sans KR","Noto Sans CJK KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
type Pt = { x: number; y: number };

/** Harfning etalon maskasi: tizim shriftida to'rga chizib o'qiladi (shrift yo'q bo'lsa bo'sh qaytadi). */
export function glyphMask(ch: string): Mask {
  const c = document.createElement('canvas'); c.width = c.height = GRID;
  const g = c.getContext('2d', { willReadFrequently: true }); const m = new Uint8Array(GRID * GRID);
  if (!g) return m;
  g.fillStyle = '#000'; g.font = `700 ${Math.round(GRID * 0.82)}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, GRID / 2, GRID / 2 + GRID * 0.04);
  const d = g.getImageData(0, 0, GRID, GRID).data;
  for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3]! > 110 ? 1 : 0;
  return m;
}

/** Qo'lda yozish: barmoq yoki sichqoncha bilan chizing. «Ustidan chizish» — xira etalon ustida; «Xotiradan» — bo'sh maydonda, tekshirgach to'g'ri shakl ko'rsatiladi. */
export function TraceView({ ex, onDone }: { ex: { glyph: string; cue: string; memory: boolean; say?: string }; onDone: (ok: boolean, correct: string) => void }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const strokes = useRef<Pt[][]>([]);
  const drawing = useRef(false);
  const [has, setHas] = useState(false);
  const [res, setRes] = useState<{ ok: boolean; skipped?: boolean } | null>(null);
  const glyph = useMemo(() => glyphMask(ex.glyph), [ex.glyph]);
  const SIZE = 300;

  const paint = (showGlyph: boolean, faint: boolean) => {
    const cv = ref.current; const g = cv?.getContext('2d'); if (!cv || !g) return;
    g.clearRect(0, 0, cv.width, cv.height);
    // yo'naltiruvchi to'r (+) — shaklni joylashtirishga yordam beradi
    g.strokeStyle = 'rgba(120,120,160,.22)'; g.lineWidth = 2; g.setLineDash([6, 6]);
    g.beginPath(); g.moveTo(cv.width / 2, 8); g.lineTo(cv.width / 2, cv.height - 8); g.moveTo(8, cv.height / 2); g.lineTo(cv.width - 8, cv.height / 2); g.stroke(); g.setLineDash([]);
    if (showGlyph) { g.fillStyle = faint ? 'rgba(90,70,200,.16)' : 'rgba(34,160,90,.35)'; g.font = `700 ${Math.round(cv.width * 0.82)}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ex.glyph, cv.width / 2, cv.height / 2 + cv.width * 0.04); }
    g.strokeStyle = '#1a1a2e'; g.lineWidth = cv.width * 0.07; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const s of strokes.current) { g.beginPath(); s.forEach((p, i) => (i ? g.lineTo(p.x * cv.width, p.y * cv.height) : g.moveTo(p.x * cv.width, p.y * cv.height))); if (s.length === 1) g.lineTo(s[0]!.x * cv.width + 0.1, s[0]!.y * cv.height); g.stroke(); }
  };
  useEffect(() => { strokes.current = []; setHas(false); setRes(null); paint(!ex.memory, true); }, [ex.glyph, ex.memory]); // eslint-disable-line react-hooks/exhaustive-deps

  const pos = (e: React.PointerEvent): Pt => { const r = ref.current!.getBoundingClientRect(); return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) }; };
  const down = (e: React.PointerEvent) => { if (res) return; e.preventDefault(); (e.target as Element).setPointerCapture?.(e.pointerId); drawing.current = true; strokes.current.push([pos(e)]); setHas(true); paint(!ex.memory, true); };
  const move = (e: React.PointerEvent) => { if (!drawing.current || res) return; e.preventDefault(); strokes.current[strokes.current.length - 1]!.push(pos(e)); paint(!ex.memory, true); };
  const up = () => { drawing.current = false; };
  const clear = () => { strokes.current = []; setHas(false); paint(!ex.memory, true); };
  const check = () => {
    const ink: Mask = rasterize(strokes.current);
    const glyphPixels = glyph.reduce((a, b) => a + b, 0);
    // shrift yo'q bo'lsa (etalon bo'sh) — baholab bo'lmaydi: urinish hisobga olinadi
    const r = glyphPixels < 20 ? { ok: true, skipped: true } : { ok: scoreInk(glyph, ink, { memory: ex.memory }).ok };
    setRes(r); paint(true, false);
    onDone(r.ok, ex.glyph);
  };

  return (
    <div className="ex ex-trace">
      <div className="ex-q">{ex.memory ? L('Harfni xotiradan yozing') : L('Harfni ustidan chizing')}</div>
      <div className="trace-cue">
        <b>{ex.cue}</b>
        {ex.say && <button type="button" className="speak-btn ref-play" onClick={() => void playAudio('ko', ex.say!)} aria-label={L('Tinglash')}><Volume2 size={18} aria-hidden="true" /></button>}
      </div>
      <canvas ref={ref} className="trace-canvas" width={SIZE * 2} height={SIZE * 2} style={{ width: SIZE, height: SIZE, touchAction: 'none' }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up} aria-label={L('Chizish maydoni')} role="img" />
      <p className="muted trace-tip">{ex.memory ? L('Yuqoridan pastga, chapdan o‘ngga chizing. Tekshirgach to‘g‘ri shakl yashil ko‘rinadi.') : L('Xira shakl ustidan yuqoridan pastga, chapdan o‘ngga chizing.')}</p>
      {!res && (
        <div className="trace-actions">
          <button type="button" className="btn" onClick={clear} disabled={!has}><Eraser size={16} aria-hidden="true" /> {L('Tozalash')}</button>
          <button type="button" className="btn primary" onClick={check} disabled={!has}>{L('Tekshirish')}</button>
        </div>
      )}
      {res?.skipped && <p className="muted">{L('Bu qurilmada koreys shrifti yo‘q: shaklni baholab bo‘lmadi, urinishingiz hisobga olindi.')}</p>}
    </div>
  );
}
