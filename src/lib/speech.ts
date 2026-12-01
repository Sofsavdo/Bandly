// Brauzerning nutqni tanish (SpeechRecognition) va ovoz sintezi (speechSynthesis) imkoniyatlari.
// Ovoz yozib olinmaydi va serverga yuborilmaydi. Nutqni matnga o'girishni brauzer ishlab chiqaruvchisining xizmati bajaradi.

interface RecResult { isFinal: boolean; 0: { transcript: string } }
interface RecEvent { resultIndex: number; results: ArrayLike<RecResult> }
interface Rec {
  lang: string; continuous: boolean; interimResults: boolean;
  onresult: ((e: RecEvent) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null;
  onaudiostart: (() => void) | null; onspeechstart: (() => void) | null;
  start(): void; stop(): void; abort(): void;
}
type RecCtor = new () => Rec;
const ctor = (): RecCtor | undefined => {
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

/** Brauzer nutq tanishi mavjudmi — FAQAT jonli (oraliq) matn kerak bo'lgan Challenge o'yini uchun. Boshqa hamma ovozli mashqlar serverda tanadi. */
export const browserSttSupported = (): boolean => !!ctor();
/** Ovozli javob mumkinmi: server tanishi (ElevenLabs Scribe) tayyor yoki holati kutilmoqda. Brauzer tanishi ishlatilmaydi (egasi qarori 2026-12-01). */
export const sttSupported = (): boolean => serverSttReady() || sttStatusPending();
export const ttsSupported = (): boolean => 'speechSynthesis' in window;

export interface Signal { cancelled: boolean }

/** Eng silliq ingliz ovozini tanlaydi: tabiiy/onlayn ovozlar va Britaniya/AQSh talaffuzi afzal, hind lahjasi eng oxirda. */
const GOOD = /(natural|neural|online|premium|enhanced|google uk english|google us english|samantha|serena|daniel|karen|moira|libby|sonia|jenny|aria|ryan|guy)/i;
export function bestVoice(prefix: string): SpeechSynthesisVoice | undefined {
  if (!ttsSupported()) return undefined;
  const all = window.speechSynthesis.getVoices();
  const pool = all.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(prefix.toLowerCase()));
  if (!pool.length) return undefined;
  const score = (v: SpeechSynthesisVoice) => {
    const l = v.lang.toLowerCase().replace('_', '-');
    return (GOOD.test(v.name) ? 10 : 0) + (l === 'en-gb' ? 3 : l === 'en-us' ? 2.5 : /^en-(au|ca|ie|za|nz)/.test(l) ? 1 : l === 'en-in' ? -6 : 0) + (v.localService ? 0 : 1.5);
  };
  return [...pool].sort((a, b) => score(b) - score(a))[0];
}

/** Sellzen uchun bitta doimiy (erkak) ovoz: bir suhbatda ovoz almashmasin — ingliz ovozlari ichidan erkak ovozi afzal. */
const MALE = /(\bmale\b|daniel|david|guy|ryan|alex\b|fred|george|james|mark|thomas|oliver|arthur|aaron|rishi|christopher|eric|roger|brian)/i;
const FEMALE = /(female|samantha|serena|karen|moira|libby|sonia|jenny|aria|zira|susan|hazel|victoria|tessa|fiona|kate|emma|amy|joanna|salli|kimberly|ivy|linda|heera|catherine)/i;
export function tutorVoice(): SpeechSynthesisVoice | undefined {
  if (!ttsSupported()) return undefined;
  const en = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'));
  const score = (v: SpeechSynthesisVoice) => (MALE.test(v.name) ? 20 : 0) - (FEMALE.test(v.name) ? 20 : 0) + (/en[-_]gb/i.test(v.lang) ? 3 : /en[-_]us/i.test(v.lang) ? 2 : 0) + (v.localService ? 0 : 1);
  return [...en].sort((a, b) => score(b) - score(a))[0];
}
/** Berilgan ovozda gapiradi (ovoz tanlanmaydi — doim bir xil). */
export function sayWithVoice(text: string, signal: Signal, voice: SpeechSynthesisVoice | undefined, prosody: Prosody = { pitch: 1, rate: 0.98, volume: 1 }): Promise<void> {
  return new Promise((resolve) => {
    const guard = setTimeout(done, Math.max(1500, text.length * 90 + 1500));
    let finished = false;
    function done() { if (finished) return; finished = true; clearTimeout(guard); resolve(); }
    if (!ttsSupported() || signal.cancelled) { setTimeout(done, Math.min(1500, text.length * 30)); return; }
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) { try { u.voice = voice; } catch { /* */ } u.lang = voice.lang; }
    u.rate = prosody.rate; u.pitch = prosody.pitch; u.volume = prosody.volume;
    u.onend = done; u.onerror = done;
    synth.speak(u);
  });
}

/** Ustoz gapirishi. onend ishlamaydigan qurilmalar uchun taxminiy vaqtdan keyin ham tugaydi. */
export interface Prosody { pitch: number; rate: number; volume: number }
/** Inglizcha matn faqat ElevenLabs bilan oldindan yaratilgan audio orqali aytiladi (brauzer ovozi ishlatilmaydi — egasi qarori 2026-11-18).
 *  Butun matn uchun fayl bo'lmasa, gaplarga bo'linadi va har bir gapning fayli navbat bilan chalinadi; fayli yo'q gap jim o'tkaziladi. */
export async function say(text: string, signal: Signal, lang = 'en-GB', prosody: Prosody = { pitch: 1, rate: 0.95, volume: 1 }): Promise<void> {
  void prosody;
  if (!lang.toLowerCase().startsWith('en')) return;
  if (await playClip(text, signal)) return;
  for (const s of splitSentences(text)) { if (signal.cancelled) return; await playClip(s, signal); }
}

/** Matnni gaplarga bo'lish (generator ham xuddi shu funksiyadan foydalanadi — kalitlar mos keladi). */
export function splitSentences(text: string): string[] {
  return text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+(?=[A-Z"“‘'])/).map((x) => x.trim()).filter(Boolean);
}

export const stopSpeaking = (): void => { stopClip(); stopUz(); if (ttsSupported()) window.speechSynthesis.cancel(); };

export type MicStatus = 'starting' | 'mic' | 'speech';
export interface TurnOptions {
  silenceMs: number;       // nutqdan keyin shuncha sukut = javob tugadi
  maxMs: number;           // eng ko'p davomiylik
  noSpeechMs?: number;     // umuman gapirilmasa
  lang?: string;           // tanish tili: en-US, en-GB, en-IN
  /** Ona tilida ham gapirish mumkin (ovozli ustoz). Bo'lmasa — mashq inglizcha: server faqat ingliz tilida taniydi */
  mixed?: boolean;
  onInterim: (text: string) => void;
  onStatus?: (s: MicStatus) => void;
  /** Ovoz balandligi 0..1 (faqat server tanishida): ekranda "ovoz kelyapti" ko'rsatkichi uchun */
  onLevel?: (v: number) => void;
  signal: Signal;
  endRef: { current: (() => void) | null }; // "Tugatdim" tugmasi
}
/** heard: mikrofon biror ovoz oldimi (false — mikrofon jim; undefined — brauzer tanishi, bilinmaydi) */
export interface TurnResult { text: string; seconds: number; latencyMs: number; heard?: boolean; /** Ovoz bo'lagi (faqat Speaking: hisobotda AI talaffuzni eshitib baholashi uchun, xotirada, saqlanmaydi) */ blob?: Blob; mime?: string; /** Server tanishi (Scribe): so'zlar ishonchining o'rtacha logprob'i (≤ 0) va noaniq so'zlar */ score?: number | null; weak?: string[] }

export class SpeechError extends Error {
  constructor(public code: 'denied' | 'network' | 'nomic' | 'unstable' | 'unsupported', message: string) { super(message); }
}

const isMobile = (): boolean => /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);

/** Bitta javobni tinglaydi. Ovoz xotirada saqlanmaydi, faqat tanilgan matn qaytadi.
 *  Telefonlarda (Android Chrome) `continuous` ishonchsiz: natijalar takrorlanadi va oraliq natijalar "yakuniy" deb
 *  belgilanadi. Shuning uchun u yerda har bir iborani alohida seans qilib, o'zimiz yig'amiz. */
export function listenTurn(o: TurnOptions & { live?: boolean }): Promise<TurnResult> {
  // Jonli (oraliq) matn kerak bo'lgan yagona o'yin (Challenge) brauzer tanishida qoladi; qolgan hammasi — faqat server (Scribe)
  if (o.live) return browserTurn(o);
  if (serverSttReady()) return serverTurn(o);
  const unavailable = () => Promise.reject<TurnResult>(new SpeechError('unsupported', L('Ovozli tanish hozir mavjud emas — yozib javob bering.')));
  // Sahifa endi ochilgan va server holati hali kelmagan: kutamiz (ko'pi bilan 3 s); tayyor bo'lmasa — yozma rejim, brauzer tanishiga tushilmaydi
  if (sttStatusPending()) return waitSttStatus().then(() => (serverSttReady() ? serverTurn(o) : unavailable()));
  return unavailable();
}

function browserTurn(o: TurnOptions & { live?: boolean }): Promise<TurnResult> {
  return new Promise((resolve, reject) => {
    const C = ctor();
    if (!C) { reject(new SpeechError('unsupported', L('Brauzer nutqni tanishni qo‘llamaydi'))); return; }
    const mobile = isMobile();
    const rec = new C();
    rec.lang = o.lang ?? 'en-US';
    rec.continuous = !mobile;
    rec.interimResults = true;
    (rec as unknown as { maxAlternatives: number }).maxAlternatives = 1;
    const start = Date.now();
    let firstAt = 0, lastAt = 0, done = false;
    const chunks: string[] = [];
    let interim = '';
    const restarts: number[] = [];
    o.onStatus?.('starting');

    const compose = () => `${chunks.join(' ')} ${interim}`.replace(/\s+/g, ' ').trim();
    const finish = () => {
      if (done) return;
      done = true;
      clearInterval(timer);
      o.endRef.current = null;
      try { rec.onend = null; rec.stop(); } catch { /* */ }
      resolve({ text: compose(), seconds: firstAt ? (lastAt - firstAt) / 1000 : 0, latencyMs: firstAt ? firstAt - start : Date.now() - start });
    };
    const fail = (e: SpeechError) => { if (done) return; done = true; clearInterval(timer); o.endRef.current = null; try { rec.onend = null; rec.abort(); } catch { /* */ } reject(e); };
    o.endRef.current = finish;

    const addFinal = (t: string) => {
      const last = chunks[chunks.length - 1];
      if (last && (t === last || last.endsWith(t))) return;            // takrorlangan natija
      if (last && t.startsWith(last)) { chunks[chunks.length - 1] = t; return; } // kengaygan variant
      chunks.push(t);
    };

    rec.onresult = (e) => {
      const now = Date.now();
      if (!firstAt) firstAt = now;
      lastAt = now;
      let liveInterim = '';
      for (let k = e.resultIndex; k < e.results.length; k++) {
        const r = e.results[k];
        const text = r[0].transcript.trim();
        const conf = (r[0] as unknown as { confidence?: number }).confidence;
        // Android: ba'zan oraliq natija isFinal=true va ishonch 0 bilan keladi: uni oraliq deb olamiz
        if (r.isFinal && conf !== 0) { if (text) addFinal(text); interim = ''; } else liveInterim = text;
      }
      interim = liveInterim;
      o.onInterim(compose());
    };
    rec.onaudiostart = () => o.onStatus?.('mic');
    rec.onspeechstart = () => { lastAt = Date.now(); o.onStatus?.('speech'); };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') fail(new SpeechError('denied', 'Mikrofonga ruxsat berilmadi'));
      else if (e.error === 'audio-capture') fail(new SpeechError('nomic', L('Mikrofon topilmadi')));
      else if (e.error === 'network') fail(new SpeechError('network', L('Nutqni tanish internet talab qiladi, aloqa yo‘q')));
      else if (e.error === 'language-not-supported') fail(new SpeechError('unsupported', L('Bu til qo‘llanmaydi')));
      // 'no-speech' va 'aborted' oddiy hollar: onend da qayta ishga tushiriladi
    };
    const begin = () => { try { rec.start(); } catch { /* allaqachon ishlayapti */ } };
    rec.onend = () => {
      if (done) return;
      const now = Date.now();
      restarts.push(now);
      while (restarts.length && now - restarts[0] > 4000) restarts.shift();
      if (restarts.length > 10) { fail(new SpeechError('unstable', L('Nutqni tanish barqaror ishlamayapti'))); return; }
      setTimeout(begin, restarts.length > 3 ? 500 : 120); // tez-tez uzilsa kutish oshiriladi (qotib qolmaslik uchun)
    };
    begin();

    const timer = setInterval(() => {
      if (o.signal.cancelled) { finish(); return; }
      const now = Date.now();
      if (firstAt && now - lastAt > o.silenceMs) finish();
      else if (!firstAt && now - start > (o.noSpeechMs ?? 12_000)) finish();
      else if (now - start > o.maxMs) finish();
    }, 200);
  });
}

// ---------------- Hissiyotli ovoz ----------------
import type { Emotion, Reaction } from '../content/roasts';
import { playClip, stopClip } from './clips';
import { playUz, stopUz, uzTtsExpressive } from './tts';
import { serverSttReady, serverTurn, sttStatusPending, waitSttStatus } from './voiceTurn';
import { L } from '../i18n';

/** Brauzer ovozida hissiyot faqat ohang (pitch), tezlik va balandlik orqali beriladi. */
export const PROSODY: Record<Emotion, Prosody> = {
  happy: { pitch: 1.1, rate: 1, volume: 1 },
  angry: { pitch: 0.7, rate: 1.2, volume: 1 },
  laugh: { pitch: 1.35, rate: 1.1, volume: 1 },
  disappointed: { pitch: 0.65, rate: 0.8, volume: 0.9 },
  impressed: { pitch: 1.25, rate: 1, volume: 1 },
};

export const hasVoice = (prefix: string): boolean => ttsSupported() && window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith(prefix));

/** Reaksiyani aytadi: o'zbekcha ovoz bo'lsa o'zbekcha, bo'lmasa inglizcha variant. Kulgi uchun avval "ha-ha". */
export async function sayReaction(r: Reaction, signal: Signal): Promise<'uz' | 'en'> {
  if (r.emotion === 'laugh' && !(await uzTtsExpressive())) await say('Ha, ha, ha, ha!', signal, 'en-GB', { pitch: 1.7, rate: 1.3, volume: 1 });
  // 1) Serverdagi o'zbekcha neyron ovoz (sozlangan bo'lsa), 2) brauzerdagi o'zbek ovozi, 3) inglizcha variant
  if (await playUz(r.uz, r.emotion, signal)) return 'uz';
  await say(r.en, signal, 'en-GB', PROSODY[r.emotion]); // o'zbekcha neyron ovoz bo'lmasa — inglizcha variantning tayyor audiosi (brauzer ovozi emas)
  return 'en';
}
