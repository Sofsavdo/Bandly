// Tushunarlilik (clarity): Scribe har so'zga "ishonch" (logprob) beradi. Mashq bu so'zlarni mashina ham qiyin tanigan joylar deb ko'rsatadi.
// Bu IELTS talaffuz bahosi EMAS (u uchun ovozning o'zini eshitadigan ekspert kerak) — faqat «qaysi so'zlar noaniq chiqdi» ishorasi.
export interface ClarityTurn { score: number | null | undefined; seconds: number; weak?: string[] }

/** Javoblar bo'yicha o'rtacha tushunarlilik, %: vaznli (gapirilgan soniya) geometrik o'rtacha so'z ishonchi = exp(o'rtacha logprob). Ma'lumot yo'q bo'lsa null. */
export function clarityPct(turns: ClarityTurn[]): number | null {
  let w = 0, sum = 0;
  for (const t of turns) {
    if (typeof t.score !== 'number' || !Number.isFinite(t.score)) continue;
    const wt = Math.max(1, t.seconds);
    w += wt; sum += Math.min(0, t.score) * wt;
  }
  return w ? Math.round(Math.exp(sum / w) * 100) : null;
}

/** Barcha javoblardagi noaniq so'zlar: eng ko'p uchragani oldin, takrorsiz, ko'pi bilan `max` ta. */
export function weakList(turns: { weak?: string[] }[], max = 8): string[] {
  const n = new Map<string, number>();
  for (const t of turns) for (const x of t.weak ?? []) n.set(x, (n.get(x) ?? 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, max).map(([w]) => w);
}

/** Foizga qarab qisqa izoh darajasi (matn interfeysda tarjima qilinadi). */
export function clarityLevel(pct: number | null): 'high' | 'mid' | 'low' | null {
  return pct === null ? null : pct >= 92 ? 'high' : pct >= 80 ? 'mid' : 'low';
}
