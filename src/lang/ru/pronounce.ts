// Rus yozuvi → o'zbekcha lotin yozuvida taxminiy o'qilishi (G2P). Tovush (audio) har doim asosiy, bu faqat yordam.
// Urg'u (´) darslarda yoziladi: urg'usiz «о» → «a» (молоко́ = malako), urg'usiz «е, я» (so'z oxiridan tashqari) → «i» (сестра́ = sistra).
// Undoshlar: so'z oxirida jarangsizlanadi (хлеб = xlep), jarangsiz undosh oldidan ham (всё = fsyo, ло́жка = loshka). «ь» → «ʼ» (yumshoqlik).
// Qoidalar qamramagan so'zlar (что = shto, сего́дня = sivodnya ...) — READ_FIX (src/content/course/ru/make.ts).
export const STRESS = '́';
const VOWELS = 'аеёиоуыэюя';
const isV = (c: string | undefined): boolean => !!c && VOWELS.includes(c);
const VOICED: Record<string, string> = { б: 'п', в: 'ф', г: 'к', д: 'т', ж: 'ш', з: 'с' };
const VOICELESS = 'пфктшсхцчщ';
const HUSH = 'жшцчщ'; // bulardan keyin ё/ю/я/и «y» siz o'qiladi

/** So'zdagi urg'uli unli o'rni (harf indeksi, urg'u belgisisiz): ´ yoki ё bo'yicha; bitta unli bo'lsa o'sha; noma'lum bo'lsa -1. */
export function stressIndex(raw: string): number {
  let idx = -1, n = 0;
  const letters: string[] = [];
  for (const ch of raw) { if (ch === STRESS) { if (letters.length) idx = letters.length - 1; continue; } letters.push(ch); }
  if (idx >= 0) return idx;
  const yo = letters.indexOf('ё'); if (yo >= 0) return yo;
  let last = -1; for (let i = 0; i < letters.length; i++) if (isV(letters[i])) { n++; last = i; }
  return n === 1 ? last : -1;
}

function word(raw: string): string {
  const st = stressIndex(raw);
  const w = [...raw.replace(/́/g, '')];
  // -ого / -его (sifat va olmosh qo'shimchasi): г → в
  const s = w.join('').replace(/([ое])го$/, '$1во').replace(/т?ься$|тся$/, 'ца');
  const L = [...s];
  const reduce = st >= 0; // urg'u ma'lum bo'lsagina unlilar qisqartiriladi
  let out = '';
  for (let i = 0; i < L.length; i++) {
    const c = L[i]!, p = L[i - 1], n = L[i + 1];
    const stressed = !reduce || i === st;
    const afterCons = p !== undefined && !isV(p) && p !== 'ь' && p !== 'ъ';
    const final = i === L.length - 1;
    switch (c) {
      case 'а': out += 'a'; break;
      case 'о': out += stressed ? 'o' : 'a'; break;
      case 'у': out += 'u'; break;
      case 'ы': out += 'i'; break;
      case 'и': out += 'i'; break;
      case 'э': out += 'e'; break;
      case 'е': out += afterCons ? (stressed || final ? 'e' : 'i') : (stressed || final ? 'ye' : 'yi'); break;
      case 'ё': out += afterCons && HUSH.includes(p!) ? 'o' : 'yo'; break;
      case 'ю': out += afterCons && HUSH.includes(p!) ? 'u' : 'yu'; break;
      case 'я': out += afterCons ? (stressed || final ? 'ya' : 'i') : (stressed || final ? 'ya' : 'yi'); break;
      case 'й': out += 'y'; break;
      case 'ь': out += n && isV(n) ? '' : 'ʼ'; break; // семья́ = semya: unli oldidan yozilmaydi (ya ichida)
      case 'ъ': break;
      default: {
        // Undosh: so'z oxirida yoki jarangsiz undosh oldidan jarangsizlanadi
        const next = n === 'ь' ? L[i + 2] : n;
        const dev = VOICED[c] && (next === undefined || VOICELESS.includes(next)) ? VOICED[c]! : c;
        // Jarangli undosh oldidan (в dan tashqari) jarangsiz → jarangli: вокза́л = vagzal, сде́лать = zdelatʼ
        const voi = next && 'бгджз'.includes(next) ? ({ к: 'г', с: 'з', т: 'д', п: 'б', ф: 'в', ш: 'ж' } as Record<string, string>)[dev] ?? dev : dev;
        out += LAT[voi] ?? voi;
      }
    }
  }
  return out.replace(/([bdfgklmnprstvxz])\1/g, '$1'); // qo'sh undosh bitta o'qiladi (класс = klas)
}
const LAT: Record<string, string> = { б: 'b', в: 'v', г: 'g', д: 'd', ж: 'j', з: 'z', к: 'k', л: 'l', м: 'm', н: 'n', п: 'p', р: 'r', с: 's', т: 't', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh' };

/** Matn (bo'sh joy va tinish belgilari saqlanadi). */
export function pronounceRu(text: string): string {
  return text.toLowerCase().replace(/[а-яё́]+/g, (w) => word(w));
}
/** Urg'u belgisisiz yozuv (ovoz yaratish, tekshirish uchun). */
export const plainRu = (s: string): string => s.normalize('NFD').replace(/́/g, '').normalize('NFC');
