// Speaking imtihonchisining ovozi. Brauzer ovozi (speechSynthesis) ISHLATILMAYDI:
//  1) matn uchun tayyor ElevenLabs klipi bo'lsa — o'sha (skriptdagi savollar, hammasi oldindan yaratilgan);
//  2) AI bergan yangi savol uchun — server `/api/tts` (feature: 'exam'): tayyor klipdagi bilan BIR XIL ovoz, serverda keshlanadi;
//  3) ikkalasi ham bo'lmasa — jim: savol ekranda yozilgan turadi (ovoz o'rniga brauzer ovozi chalinmaydi).
import { getAccount } from './account';
import { playClip } from './clips';
import { splitSentences, type Signal } from './speech';
import { playPrepared } from './tts';

async function fetchExamAudio(text: string): Promise<string | null> {
  const acc = getAccount();
  if (!acc) return null;
  try {
    const r = await fetch('/api/tts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: acc.token, text: text.slice(0, 280), feature: 'exam' }), signal: AbortSignal.timeout(20_000) });
    return r.ok ? URL.createObjectURL(await r.blob()) : null;
  } catch { return null; }
}

/** true — ovoz chalindi (klip yoki server); false — ovoz yo'q (matn ekranda qoladi). */
export async function sayExam(text: string, signal: Signal): Promise<boolean> {
  if (signal.cancelled) return false;
  if (await playClip(text, signal)) return true;
  let played = false;
  for (const s of splitSentences(text)) {
    if (signal.cancelled) return played;
    if (await playClip(s, signal)) { played = true; continue; }
    const url = await fetchExamAudio(s);
    if (!url) continue;
    if (signal.cancelled) { URL.revokeObjectURL(url); return played; }
    if (await playPrepared(url, signal)) played = true;
  }
  return played;
}
