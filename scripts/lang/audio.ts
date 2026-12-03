// Til kursi audiosini ElevenLabs bilan yaratadi (bir marta; qayta ishga tushirilsa tayyorlarini o'tkazib yuboradi).
// Ishlatish: NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts ko [--dry] [--reserve 5000] [--verify]
// Kalit kodda yo'q: bulut sessiyasida proksi o'zi qo'yadi (ELEVENLABS_API_KEY ixtiyoriy). --verify: har bir klip qayta matnga o'giriladi (Scribe) va farqlari chiqariladi.
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { COURSES } from '../../src/content/course';
import { audioTexts } from '../../src/lang/audioTexts';
import type { LangId } from '../../src/lang/types';

const lang = (process.argv[2] ?? 'ko') as LangId;
const course = COURSES[lang];
if (!course) throw new Error(`Noma'lum til: ${lang}`);
const arg = (n: string) => { const i = process.argv.indexOf(`--${n}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const DRY = process.argv.includes('--dry'), VERIFY = process.argv.includes('--verify');
const RESERVE = Number(arg('reserve') ?? 5000);
/** eleven_v4_turbo: 1 belgi ≈ 0,5 kredit (haqiqiy sarf ko'rib tasdiqlangan); boshqa model bo'lsa --rate=1 */
const RATE = Number(arg('rate') ?? 0.5);
const KEY = process.env.ELEVENLABS_API_KEY || 'proxy-injected';
const ISO: Record<LangId, { tts: string; stt: string }> = { ko: { tts: 'ko', stt: 'kor' }, de: { tts: 'de', stt: 'deu' }, ru: { tts: 'ru', stt: 'rus' }, tr: { tts: 'tr', stt: 'tur' } };
/** Rus urg'u belgisi (´) TTS ga yuborilmaydi (ba'zan alohida belgi deb o'qiladi); fayl kaliti asl matndan. */
const ttsText = (t: string): string => t.normalize('NFD').replace(/\u0301/g, '').normalize('NFC');
const DIR = join(new URL('../../', import.meta.url).pathname, 'public/audio', lang);
mkdirSync(DIR, { recursive: true });
const manPath = join(DIR, 'manifest.json');
const manifest: { clips: string[] } = existsSync(manPath) ? JSON.parse(readFileSync(manPath, 'utf8')) : { clips: [] };
const have = new Set(manifest.clips);
const save = () => writeFileSync(manPath, JSON.stringify({ clips: [...have].sort() }) + '\n');

const items = audioTexts(course);
// --prune: kursdan chiqarilgan matnlarning klipi o'chiriladi
if (process.argv.includes('--prune')) { const keep = new Set(items.map((x) => x.key)); for (const k of [...have]) if (!keep.has(k)) { have.delete(k); try { unlinkSync(join(DIR, `${k}.mp3`)); } catch { /* yo'q */ } console.log(`o'chirildi: ${k}`); } save(); }
const todo = items.filter((x) => !have.has(x.key) || !existsSync(join(DIR, `${x.key}.mp3`)));
const chars = todo.reduce((s, x) => s + x.text.length, 0);
console.log(`${lang}: jami ${items.length} matn, yaratiladi ${todo.length} ta, ${chars} belgi`);
if (DRY) process.exit(0);

async function credits(): Promise<number> {
  const r = await fetch('https://api.elevenlabs.io/v1/user/subscription', { headers: { 'xi-api-key': KEY } });
  const d = await r.json() as { character_count: number; character_limit: number };
  return d.character_limit - d.character_count;
}
let left = await credits();
console.log(`Kredit qoldig'i: ${left}, zaxira: ${RESERVE}, taxminiy sarf: ${Math.round(chars * RATE)}`);
if (left - chars * RATE < RESERVE) { console.error(`Kredit yetmaydi (zaxira ${RESERVE} saqlanadi).`); process.exit(1); }

let done = 0; const bad: string[] = [];
for (const x of todo) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${course.voices[x.voice]}?output_format=mp3_44100_64`, {
    method: 'POST', headers: { 'xi-api-key': KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ text: ttsText(x.text), model_id: 'eleven_v4_turbo', language_code: ISO[lang].tts }),
  });
  if (!r.ok) { console.error(`✗ ${x.text}: HTTP ${r.status}`); bad.push(x.text); if (r.status === 429 || r.status === 401) break; continue; }
  const buf = Buffer.from(await r.arrayBuffer());
  writeFileSync(join(DIR, `${x.key}.mp3`), buf);
  have.add(x.key); done++;
  if (done % 20 === 0) { save(); console.log(`  ${done}/${todo.length}`); }
  if (VERIFY) {
    const fd = new FormData(); fd.append('model_id', 'scribe_v1'); fd.append('language_code', ISO[lang].stt); fd.append('file', new Blob([buf], { type: 'audio/mpeg' }), 'a.mp3');
    const s = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': KEY }, body: fd }).then((q) => q.json() as Promise<{ text?: string }>).catch(() => ({ text: '' }));
    const norm = (t: string) => ttsText(t).toLowerCase().replace(/ё/g, 'е').replace(/[\s.,!?«»—-]/g, '');
    if (norm(s.text ?? '') !== norm(x.text)) console.log(`  ⚠ farq: «${x.text}» → «${s.text}»`);
  }
}
save();
console.log(`Tayyor: ${done} ta yaratildi${bad.length ? `, ${bad.length} ta xato` : ''}.`);
left = await credits(); console.log(`Kredit qoldig'i: ${left}`);
if (bad.length) process.exit(1);
