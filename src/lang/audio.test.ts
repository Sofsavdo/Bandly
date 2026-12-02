// Ovoz qatlami: sekin internet, uzilish, brauzer to'sishi, xotira (bir fayl bir marta yuklanadi), manifestda yo'q matn
import assert from 'node:assert/strict';
import { clipKey, voiceKey } from '../lib/clipHash';

const T = { ok: '일', slow: '삼', down: '육', html: '칠', block: '십', pre: '영' };
let fetches: string[] = [];
let mode: 'ok' | 'slow' | 'down' | 'html' = 'ok';
let playError: string | null = null;
class FakeAudio {
  static all: FakeAudio[] = [];
  src = ''; preload = ''; playbackRate = 1; currentTime = 0; onended: (() => void) | null = null; onerror: (() => void) | null = null; played: string[] = [];
  constructor() { FakeAudio.all.push(this); }
  pause() { /* */ }
  play(): Promise<void> {
    if (playError && !this.src.startsWith('data:')) return Promise.reject(Object.assign(new Error(playError), { name: playError }));
    this.played.push(this.src); setTimeout(() => this.onended?.(), 1); return Promise.resolve();
  }
}
Object.assign(globalThis, {
  Audio: FakeAudio,
  fetch: async (u: string) => {
    fetches.push(u);
    if (u.endsWith('manifest.json')) return new Response(JSON.stringify({ clips: [...Object.values(T).map((c) => clipKey(c)), voiceKey(T.ok, 'b')] }), { status: 200 });
    if (mode === 'down') throw new Error('offline');
    if (mode === 'slow') await new Promise((r) => setTimeout(r, 480));
    if (mode === 'html') return new Response('<html>', { status: 200, headers: { 'content-type': 'text/html' } });
    return new Response(new Blob(['x']), { status: 200, headers: { 'content-type': 'audio/mpeg' } });
  },
});
let blobN = 0; (URL as unknown as { createObjectURL: () => string }).createObjectURL = () => `blob:${++blobN}`;
const mp3 = () => fetches.filter((u) => u.endsWith('.mp3')).length;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const a = await import('./audio');
const seen: string[] = []; a.subscribeAudio(() => seen.push(a.audioState()));
a.preloadAudio('ko'); await wait(30);

// 0) bosish ichida «ochish»: jim fayl bir marta chalinadi, ikkinchi chaqiruv hech narsa qilmaydi
a.unlockAudio(); a.unlockAudio();
assert.equal(FakeAudio.all.length, 1, 'bitta umumiy element');
assert.equal(FakeAudio.all[0]!.played.filter((s) => s.startsWith('data:audio')).length, 1);

// 1) manifestda yo'q matn: tarmoqqa chiqilmaydi, jim
fetches = [];
assert.equal(await a.playAudio('ko', 'yo‘q matn'), false); assert.equal(a.audioState(), 'idle'); assert.equal(fetches.length, 0);

// 2) oddiy chalish + xotira: ikkinchi marta qayta yuklanmaydi; umumiy elementdan chalinadi
assert.equal(await a.playAudio('ko', T.ok), true); assert.equal(await a.playAudio('ko', T.ok), true);
assert.equal(mp3(), 1, 'fayl bir marta yuklanadi'); assert.equal(FakeAudio.all.length, 1);
assert.ok(FakeAudio.all[0]!.played.filter((s) => s.startsWith('blob:')).length === 2, 'xotiradagi nusxadan chalinadi');

// 2b) suhbatdagi ikkinchi rol (B) — alohida fayl, ya'ni o'z ovozi
fetches = [];
assert.equal(await a.playAudio('ko', T.ok, 1, 'b'), true);
assert.ok(fetches.some((u) => u.includes(voiceKey(T.ok, 'b'))) && !fetches.some((u) => u.includes(clipKey(T.ok) + '.mp3')), 'B ovozi alohida fayldan');
assert.notEqual(voiceKey(T.ok, 'b'), clipKey(T.ok));
assert.equal(a.hasAudio('ko', T.ok, 'b'), true); assert.equal(a.hasAudio('ko', T.pre, 'b'), false);

// 3) oldindan yuklash: keyin chalish tarmoqsiz
a.prefetchAudio('ko', [T.pre, T.pre, 'yo‘q matn']); await wait(40);
assert.equal(mp3(), 2, 'oldindan yuklandi (takror va manifestda yo‘qlari o‘tkazib yuborildi)');
assert.equal(await a.playAudio('ko', T.pre), true); assert.equal(mp3(), 2);

// 4) sekin internet: «yuklanmoqda» ko'rinadi, so'ng chalinadi
mode = 'slow'; seen.length = 0;
assert.equal(await a.playAudio('ko', T.slow), true);
assert.ok(seen.includes('loading'), `sekin internetda «yuklanmoqda» ko‘rinishi kerak: ${seen}`); assert.equal(a.audioState(), 'idle');

// 5) uzilish: «yuklanmadi», 2 marta urinadi; internet qaytgach «qayta urinish» ishlaydi
mode = 'down'; fetches = [];
assert.equal(await a.playAudio('ko', T.down), false); assert.equal(a.audioState(), 'failed'); assert.equal(mp3(), 2, 'ikki urinish');
mode = 'ok'; a.retryAudio(); await wait(40);
assert.equal(a.audioState(), 'idle'); assert.ok(FakeAudio.all[0]!.played.some((s) => s.startsWith('blob:')) && FakeAudio.all[0]!.src.startsWith('blob:'));

// 6) SPA «200 HTML» (fayl yo'q): xato deb hisoblanadi, jim emas
mode = 'html';
assert.equal(await a.playAudio('ko', T.html), false); assert.equal(a.audioState(), 'failed');

// 7) brauzer avtomatik chalishni to'sdi: «blocked»
mode = 'ok'; playError = 'NotAllowedError';
assert.equal(await a.playAudio('ko', T.block), false); assert.equal(a.audioState(), 'blocked');
playError = null; a.retryAudio(); await wait(40); assert.equal(a.audioState(), 'idle');
console.log('audio.test: OK');
