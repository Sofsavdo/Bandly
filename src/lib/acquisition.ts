// Jalb qilish manbasi (UTM): sahifa ochilganda utm_* (yoki tashqi referrer) birinchi va oxirgi teginish sifatida qurilmada saqlanadi;
// hisob bo'lsa serverga yuboriladi (POST /api/acq). Faqat manba/vosita/kampaniya — shaxsiy ma'lumot yo'q.
import { getAccount, onAccountChange } from './account';

export interface Touch { source: string; medium?: string; campaign?: string; content?: string; ts: number }
const K_FIRST = 'sz.acq.first', K_LAST = 'sz.acq.last', K_SENT = 'sz.acq.sent';
const get = (k: string): Touch | null => { try { return JSON.parse(localStorage.getItem(k) ?? 'null') as Touch | null; } catch { return null; } };
const put = (k: string, v: unknown): void => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* xotira yopiq */ } };

/** URL (search va hash ichidagi so'rov) va referrer'dan teginish; ichki o'tishlar va manbasiz kirish — null. */
export function touchFrom(href: string, referrer: string, now = Date.now()): Touch | null {
  let u: URL; try { u = new URL(href); } catch { return null; }
  const q = new URLSearchParams(u.search);
  const hq = u.hash.includes('?') ? new URLSearchParams(u.hash.slice(u.hash.indexOf('?') + 1)) : null;
  const p = (k: string) => q.get(k) ?? hq?.get(k) ?? undefined;
  const source = p('utm_source');
  if (source) return { source, medium: p('utm_medium'), campaign: p('utm_campaign'), content: p('utm_content'), ts: now };
  try {
    const r = referrer ? new URL(referrer) : null;
    if (r && r.host && r.host !== u.host) {
      const h = r.host.replace(/^www\./, '').replace(/^(l|lm|m)\./, '');
      const known = /instagram/.test(h) ? 'instagram' : /t\.me|telegram/.test(h) ? 'telegram' : /google\./.test(h) ? 'google' : /facebook|fb\./.test(h) ? 'facebook' : /youtube|youtu\.be/.test(h) ? 'youtube' : /tiktok/.test(h) ? 'tiktok' : h.split('.').slice(-2, -1)[0] ?? h;
      return { source: known, medium: 'referral', ts: now };
    }
  } catch { /* noto'g'ri referrer */ }
  return null;
}

function send(): void {
  const acc = getAccount(); const last = get(K_LAST);
  if (!acc || !last || get(K_SENT)?.ts === last.ts) return;
  void fetch('/api/acq', { method: 'POST', headers: { 'content-type': 'application/json', 'x-token': acc.token }, body: JSON.stringify({ first: get(K_FIRST), last }) })
    .then((r) => { if (r.ok) put(K_SENT, last); }).catch(() => undefined);
}

/** Ilova ochilganda bir marta: teginishni yozadi va (hisob bo'lsa) yuboradi; kirgandan keyin ham yuboradi. */
export function initAcquisition(): void {
  if (typeof window === 'undefined') return;
  const t = touchFrom(location.href, document.referrer);
  if (t) { if (!get(K_FIRST)) put(K_FIRST, t); put(K_LAST, t); }
  send();
  onAccountChange(send);
}
