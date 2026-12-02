// Kurs kontenti yaxlitligi: id'lar noyob, maydonlar to'liq, gap bo'laklari to'g'ri, o'qilishi izchil, audio to'liq (fayllar mavjud).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { COURSES, lessonsOf } from '../content/course';
import { audioTexts } from './audioTexts';
import { rd } from '../content/course/ko/make';
import { decompose, normalizeKo, readText } from './hangul';

const ko = COURSES.ko;
const lessons = lessonsOf(ko);
const ids = new Set<string>();
// o'qilish tovush o'zgarishi sababli ataylab farq qiladigan so'zlar (yozilishidan boshqacha o'qiladi)
const READ_OVERRIDES = new Set(['한국어', '학교', '학생', '우즈베키스탄', '저는 학생입니다', '제 이름은 알리입니다']);

for (const l of lessons) {
  assert.ok(!ids.has(l.id), `dars id takrorlangan: ${l.id}`); ids.add(l.id);
  assert.ok(l.titleUz && l.canDoUz && l.blocks.length > 0 && l.cards.length >= 5, `${l.id}: to'liq emas`);
  assert.ok(l.minutes >= 4 && l.minutes <= 15, `${l.id}: davomiyligi`);
  for (const c of l.cards) {
    assert.ok(!ids.has(c.id), `karta id takrorlangan: ${c.id}`); ids.add(c.id);
    assert.ok(c.tx && c.read && c.uz, `${c.id}: maydon bo'sh`);
    assert.ok(!/[A-Z]/.test(c.read.replace(/^[A-Z]/, '')), `${c.id}: o'qilish kichik harf bilan`);
    // so'z kartalari (oddiy so'zlar): o'qilishi harf qoidalari bilan mos (istisnolar ro'yxatda)
    if (l.id.startsWith('ko.h') && c.kind === 'word' && !READ_OVERRIDES.has(c.tx)) assert.equal(c.read, readText(c.tx), `${c.id}: ${c.tx} o'qilishi`);
    if (c.kind === 'word' || c.kind === 'phrase') for (const ch of c.tx.replace(/[\s?.,!]/g, '')) assert.ok(decompose(ch), `${c.id}: Hangul bo'lmagan belgi «${ch}»`);
  }
  for (const s of l.sentences ?? []) {
    assert.ok(!ids.has(s.id), `gap id takrorlangan: ${s.id}`); ids.add(s.id);
    assert.equal(normalizeKo(s.parts.join('')), normalizeKo(s.tx), `${s.id}: bo'laklar gapga teng`);
    assert.ok(s.parts.length >= 2 && s.read && s.uz, `${s.id}: to'liq emas`);
  }
  for (const d of l.dialog ?? []) assert.ok(d.tx && d.read && d.uz, `${l.id}: suhbat qatori to'liq emas`);
  for (const s of l.syllables ?? []) assert.ok(decompose(s), `${l.id}: bo'g'in ${s}`);
}
// Hangul harf kartalari: harflar takrorlanmaydi va hammasi o'rgatiladi (14 asosiy + 5 qattiq undosh va 10 unli + 11 murakkab)
const letters = lessons.flatMap((l) => l.cards).filter((c) => c.kind === 'letter').map((c) => c.tx);
assert.equal(new Set(letters).size, letters.length, 'harflar takrorlanmagan');
for (const j of 'ㅏㅓㅗㅜㅡㅣㅇㄴㅁㄹㄱㄷㅂㅅㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉㅑㅕㅛㅠㅐㅔㅘㅝㅟㅢ') assert.ok(letters.includes(j), `harf o'rgatilmagan: ${j}`);

// O'qilishi (read) bitta manbadan: yozilishdan generator + READ_FIX istisnolari (qo'lda yozilgan farqlar yo'q)
for (const l of lessons) {
  for (const c of l.cards) if (c.kind !== 'letter' && !/[ㄱ-ㅣ]/.test(c.tx)) assert.equal(c.read, rd(c.tx), `${c.id}: ${c.tx} o'qilishi generator bilan mos emas`);
  for (const s of l.sentences ?? []) assert.equal(s.read, rd(s.tx), `${s.id}: gap o'qilishi`);
  for (const d of l.dialog ?? []) assert.equal(d.read, rd(d.tx), `${l.id}: suhbat o'qilishi «${d.tx}»`);
}

// Audio: kursdagi har bir matn uchun fayl va manifest yozuvi bor
const man = JSON.parse(readFileSync('public/audio/ko/manifest.json', 'utf8')) as { clips: string[] };
const have = new Set(man.clips);
const miss = audioTexts(ko).filter((x) => !have.has(x.key) || !existsSync(`public/audio/ko/${x.key}.mp3`));
assert.deepEqual(miss.map((m) => m.text), [], `audio yo'q: npx tsx scripts/lang/audio.ts ko`);
console.log(`content.test: OK (${lessons.length} dars, ${lessons.flatMap((l) => l.cards).length} karta, ${audioTexts(ko).length} audio)`);

// Mashq dvigateli ovozlashtirishni faqat kursdagi matnlar bilan so'raydi (aks holda 404): har bir sessiyadagi barcha `say` ro'yxatda
import { audioOf, buildSession, seeded, emptyProgress } from './session';
const keys = new Set(audioTexts(ko).map((x) => `${x.voice}:${x.text}`));
for (const l of lessons) for (let sd = 1; sd <= 6; sd++) for (const e of buildSession({ course: ko, lesson: l, progress: emptyProgress(), now: 1, rnd: seeded(sd), speak: true })) {
  for (const t of audioOf(e)) assert.ok(keys.has(`${t.voice}:${t.text}`), `${l.id}: «${t.text}» (${t.voice}) uchun audio yo'q (${e.kind})`);
}
console.log('content.test (audio qamrovi): OK');

// Yozish topshiriqlari va suhbatlar: yaxlitlik
for (const l of lessons) {
  for (const w of l.writing ?? []) { assert.ok(w.id && w.promptUz && w.accept.length > 0, `${l.id}: yozish topshirig'i to'liq emas`); for (const a of w.accept) for (const ch of a.replace(/[\s?.,!]/g, '')) assert.ok(decompose(ch), `${w.id}: «${a}» da Hangul bo'lmagan belgi`); assert.ok(!ids.has(w.id), `yozish id takrorlangan ${w.id}`); ids.add(w.id); }
  if (l.dialog) assert.ok(l.dialog.some((d) => d.who === 'A') && l.dialog.some((d) => d.who === 'B'), `${l.id}: suhbatda ikki rol bo'lishi kerak`);
}
console.log('content.test (yozish, suhbat): OK');

// Grammatika ma'lumotnomasi: har bir misol kursdagi audio bor matn; dars mavjud
import { GRAMMAR } from '../content/course/ko/grammar';
{
  const spoken = new Set(audioTexts(ko).map((x) => x.text));
  const gids = new Set<string>();
  for (const g of GRAMMAR) {
    assert.ok(!gids.has(g.id), `grammatika id takrorlangan: ${g.id}`); gids.add(g.id);
    const l = lessons.find((x) => x.id === g.lesson); assert.ok(l, `${g.id}: dars yo'q (${g.lesson})`);
    assert.ok(spoken.has(g.ex), `${g.id}: misol «${g.ex}» uchun audio yo'q`);
    const texts = [...l!.cards.map((c) => c.tx), ...(l!.sentences ?? []).map((x) => x.tx)]; assert.ok(texts.includes(g.ex), `${g.id}: misol «${g.ex}» ${g.lesson} darsida yo'q`);
    assert.ok(g.titleUz && g.formulaUz && g.exUz, `${g.id}: matn to'liq emas`);
    const lv = ko.modules.find((m) => m.lessons.some((x) => x.id === g.lesson))!.level; assert.equal(g.level, lv, `${g.id}: daraja darsga mos emas`);
  }
  assert.ok(GRAMMAR.length >= 50, `kamida 50 grammatika qolipi: ${GRAMMAR.length}`);
}
console.log('content.test (grammatika): OK');

// Matnni tushunish: har savol 4 ta noyob variant, to'g'ri javob indeksi, matn audiosi bor
{
  const spoken = new Set(audioTexts(ko).map((x) => x.text)); let n = 0;
  for (const l of lessons) for (const ps of l.passages ?? []) {
    n++; assert.equal(ps.options.length, 4, `${ps.id}: 4 variant`); assert.equal(new Set(ps.options).size, 4, `${ps.id}: variantlar noyob`);
    assert.ok(ps.answer >= 0 && ps.answer < 4 && ps.q && ps.uz && ps.tx, `${ps.id}: to'liq emas`);
    assert.ok(spoken.has(ps.tx.trim()), `${ps.id}: audio ro'yxatda yo'q`);
    for (const ch of ps.tx.replace(/[\s?.,!]/g, '')) assert.ok(decompose(ch), `${ps.id}: Hangul bo'lmagan belgi «${ch}»`);
  }
  assert.ok(n >= 15, `kamida 15 ta matn: ${n}`);
}
console.log('content.test (matnni tushunish): OK');

// Lug'at qamrovi: gap/suhbat/matn/yozish javoblaridagi so'zlar o'rgatilgan bo'lishi kerak. Qo'lda ko'rib chiqilgan (tanish so'zning shakli: ot+입니다/이에요, 켜요→켜세요 ...) istisnolar:
import { unknownWords } from './vocabAudit';
{
  const REVIEWED = new Set(['팔입니다', '육입니다', '세', '명입니다', '형이에요', '책이에요', '역에서', '찍으면', '켜세요', '이십오', '낼게요', '민수입니다', '명입니다']);
  const bad: string[] = [];
  for (const [id, ws] of Object.entries(unknownWords(ko))) for (const w of ws) if (!REVIEWED.has(w)) bad.push(`${id}:${w}`);
  assert.deepEqual(bad, [], `tanishtirilmagan so‘zlar (karta qo‘shing yoki gapni o‘zgartiring): ${bad.join(' ')}`);
}
console.log('content.test (lug‘at qamrovi): OK');

// Rasmlar: har bir so'zning o'z rasm fayli bor (haqiqiy SVG, kichik), rasmlar noyob, emoji qolmagan
{
  const { PICS } = await import('../content/course/ko/pics');
  const slugs = Object.values(PICS);
  assert.equal(new Set(slugs).size, slugs.length, 'har bir so‘zning rasmi noyob bo‘lishi kerak (variantlar aralashib ketmasin)');
  const { readdirSync, statSync } = await import('node:fs');
  const files = new Set(readdirSync('public/pics/ko').filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)));
  for (const [w, slug] of Object.entries(PICS)) {
    assert.ok(/^[a-z]+$/.test(slug), `${w}: rasm nomi noto‘g‘ri «${slug}»`);
    assert.ok(files.has(slug), `${w}: public/pics/ko/${slug}.svg yo‘q (npx tsx scripts/lang/pics/gen.ts)`);
    const txt = readFileSync(`public/pics/ko/${slug}.svg`, 'utf8');
    assert.ok(txt.startsWith('<svg') && txt.includes('viewBox="0 0 96 96"') && txt.trimEnd().endsWith('</svg>'), `${slug}: SVG shakli`);
    assert.ok(statSync(`public/pics/ko/${slug}.svg`).size < 9000, `${slug}: fayl juda katta`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(slug), 'emoji emas');
  }
  for (const f of files) assert.ok(slugs.includes(f), `public/pics/ko/${f}.svg hech bir so‘zga ulanmagan (keraksiz fayl)`);
}
console.log('content.test (rasmlar): OK');

// Suhbat ovozlari: A rol — birinchi ovoz, B rol — ikkinchi ovoz (matn kartada ham bo'lsa ham alohida fayl)
{
  const items = audioTexts(ko);
  for (const l of lessonsOf(ko)) for (const d of l.dialog ?? []) assert.ok(items.some((x) => x.text === d.tx.trim() && x.voice === (d.who === 'B' ? 'b' : 'a')), `${l.id}: «${d.tx}» ${d.who}-ovozi yo'q`);
  assert.ok(items.filter((x) => x.voice === 'b').length >= 20, 'ikkinchi ovoz qatorlari bor');
}
console.log('ko.test (suhbat ovozlari): OK');
