// O'qilishi (transkripsiya) interfeys tilining yozuvida: manba — o'zbek lotin yozuvidagi o'qilish (annyonghaseyo‘, vasser, minya zavut).
// Rus, qozoq, qirg'iz, tojik foydalanuvchisi uchun kirillga o'giriladi (har tilning o'z harflari bilan), ingliz uchun o'zbekka xos belgilar soddalashtiriladi.
// O'zbek tilida — o'zgarmaydi.
type L = 'uz' | 'en' | 'ru' | 'kk' | 'ky' | 'tg';

const O_LONG: Record<string, string> = { ru: 'о', kk: 'ө', ky: 'ө', tg: 'ӯ' };   // o‘
const GH: Record<string, string> = { ru: 'г', kk: 'ғ', ky: 'г', tg: 'ғ' };       // g‘
const Q: Record<string, string> = { ru: 'к', kk: 'қ', ky: 'к', tg: 'қ' };        // q
const H: Record<string, string> = { ru: 'х', kk: 'һ', ky: 'х', tg: 'ҳ' };        // h
const NG: Record<string, string> = { ru: 'нг', kk: 'ң', ky: 'ң', tg: 'нг' };     // ng
const UE: Record<string, string> = { ru: 'ю', kk: 'ү', ky: 'ү', tg: 'ю' };       // ü (nemis, turk)
const OE: Record<string, string> = { ru: 'ё', kk: 'ө', ky: 'ө', tg: 'ё' };       // ö
const BASE: Record<string, string> = { a: 'а', b: 'б', c: 'ц', d: 'д', e: 'е', f: 'ф', g: 'г', i: 'и', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', w: 'в', x: 'х', y: 'й', z: 'з', ı: 'ы', ï: 'ы', ʼ: 'ь' };
const VOWEL = /[aeiouıïöü]/;

function toCyr(s: string, lang: string, course: string): string {
  const src = s.replace(/[ʻ'`’]/g, '‘');
  let out = '';
  for (let i = 0; i < src.length; i++) {
    const raw = src[i]!; const c = raw.toLowerCase(); const up = raw !== c;
    const nx = (src[i + 1] ?? '').toLowerCase(); const prev = (src[i - 1] ?? '').toLowerCase();
    const atStart = !prev || !/\p{L}/u.test(prev);
    let r: string | null = null; let skip = 0;
    if (c === 'o' && nx === '‘') { r = O_LONG[lang]!; skip = 1; }
    else if (c === 'g' && nx === '‘') { r = GH[lang]!; skip = 1; }
    else if (c === 's' && nx === 'h') { r = 'ш'; skip = 1; }
    else if (c === 'c' && nx === 'h') { r = 'ч'; skip = 1; }
    else if (c === 't' && nx === 's') { r = 'ц'; skip = 1; }
    else if (c === 'n' && nx === 'g' && (src[i + 2] ?? '') !== '‘') { r = NG[lang]!; skip = 1; }
    else if (c === 'y' && 'aouе'.includes(nx) && nx) { r = { a: 'я', o: 'ё', u: 'ю' }[nx as 'a' | 'o' | 'u'] ?? 'е'; skip = 1; if (nx === 'o' && src[i + 2] === '‘') { r = 'й'; skip = 0; } }
    else if (c === 'y' && nx === 'e') { r = 'е'; skip = 1; }
    else if (c === 'e') r = atStart || VOWEL.test(prev) ? 'э' : 'е';
    else if (c === 'j') r = course === 'ko' ? 'дж' : 'ж';
    else if (c === 'q') r = Q[lang]!;
    else if (c === 'h') r = H[lang]!;
    else if (c === 'ü') r = UE[lang]!;
    else if (c === 'ö') r = OE[lang]!;
    else if (c === '‘') r = '';
    else r = BASE[c] ?? null;
    if (r === null) { out += raw; continue; }
    out += up && r ? r[0]!.toUpperCase() + r.slice(1) : r;
    i += skip;
  }
  return out;
}

/** O'qilishni interfeys tiliga moslaydi. course — kurs id (koreys «j» = «дж»). */
export function readFor(read: string, lang: L | string, course = ''): string {
  if (!read || lang === 'uz') return read;
  if (lang === 'en') return read.replace(/o[‘ʻ'’]/g, 'o').replace(/g[‘ʻ'’]/g, 'gh').replace(/O[‘ʻ'’]/g, 'O').replace(/G[‘ʻ'’]/g, 'Gh').replace(/x/g, 'kh').replace(/ʼ/g, '’');
  if (lang === 'ru' || lang === 'kk' || lang === 'ky' || lang === 'tg') return toCyr(read, lang, course);
  return read;
}
