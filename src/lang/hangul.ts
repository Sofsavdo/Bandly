// i18n-ignore-file (Hangul harflari va o'zbekcha tovush belgilari — interfeys matni emas)
// Hangul: bo'g'in yig'ish/ajratish, o'zbekcha o'qilishi va jamo klaviaturasi uchun "IME" avtomati. Sof funksiyalar (testlangan).
export const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
export const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
export const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

export const isSyllable = (ch: string): boolean => { const c = ch.codePointAt(0) ?? 0; return c >= 0xac00 && c <= 0xd7a3; };

export function compose(cho: string, jung: string, jong = ''): string {
  const a = CHO.indexOf(cho), b = JUNG.indexOf(jung), c = JONG.indexOf(jong);
  if (a < 0 || b < 0 || c < 0) throw new Error(`Hangul: bo'g'in yig'ib bo'lmadi (${cho}${jung}${jong})`);
  return String.fromCodePoint(0xac00 + (a * 21 + b) * 28 + c);
}

export function decompose(ch: string): { cho: string; jung: string; jong: string } | null {
  if (!isSyllable(ch)) return null;
  const n = ch.codePointAt(0)! - 0xac00;
  return { cho: CHO[Math.floor(n / 588)]!, jung: JUNG[Math.floor((n % 588) / 28)]!, jong: JONG[n % 28]! };
}

// ---------------- O'zbekcha o'qilishi ----------------
// Bitta izchil sxema (barcha darslarda bir xil). Boshlang'ich g/k, d/t, b/p oralig'ida eshitiladi — darsda alohida tushuntiriladi.
export const READ_CHO: Record<string, string> = { ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r', ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '', ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h' };
export const READ_JUNG: Record<string, string> = { ㅏ: 'a', ㅐ: 'e', ㅑ: 'ya', ㅒ: 'ye', ㅓ: 'o', ㅔ: 'e', ㅕ: 'yo', ㅖ: 'ye', ㅗ: 'o‘', ㅘ: 'wa', ㅙ: 'we', ㅚ: 'we', ㅛ: 'yo‘', ㅜ: 'u', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅠ: 'yu', ㅡ: 'ï', ㅢ: 'ïy', ㅣ: 'i' };
// Oxirgi undosh (patchim): 7 ta vakil tovush
const READ_JONG: Record<string, string> = { ㄱ: 'k', ㄲ: 'k', ㄳ: 'k', ㄴ: 'n', ㄵ: 'n', ㄶ: 'n', ㄷ: 't', ㄹ: 'l', ㄺ: 'k', ㄻ: 'm', ㄼ: 'l', ㄽ: 'l', ㄾ: 'l', ㄿ: 'p', ㅀ: 'l', ㅁ: 'm', ㅂ: 'p', ㅄ: 'p', ㅅ: 't', ㅆ: 't', ㅇ: 'ng', ㅈ: 't', ㅊ: 't', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 't' };
const Y_VOWELS = new Set(['ㅣ', 'ㅑ', 'ㅕ', 'ㅛ', 'ㅠ']);

/** Bitta bo'g'inning o'zbekcha o'qilishi (tovush o'zgarishlarisiz: har bir bo'g'in alohida). */
export function readSyllable(ch: string): string {
  const d = decompose(ch);
  if (!d) return ch;
  let cho = READ_CHO[d.cho] ?? '';
  let v = READ_JUNG[d.jung] ?? '';
  if (d.cho === 'ㅅ' && Y_VOWELS.has(d.jung)) { cho = 'sh'; v = v.replace(/^y/, ''); } // 시 → shi, 샤 → sha
  return cho + v + (d.jong ? READ_JONG[d.jong] ?? '' : '');
}
/** So'z/ibora o'qilishi: bo'g'inlar birlashtiriladi; bo'sh joy saqlanadi. */
export function readText(s: string): string { return [...s].map((c) => (c === ' ' ? ' ' : readSyllable(c))).join(''); }

/** So'zni bo'g'inlarga ajratib, har birining o'qilishini beradi (o'qishni o'rganayotganlar uchun: 아이 → 아 = a, 이 = i). */
export function breakdown(tx: string): { syl: string; read: string }[] {
  return [...tx].filter((c) => isSyllable(c)).map((c) => ({ syl: c, read: readSyllable(c) }));
}
/** Bo'g'inning harflari: 나 → ㄴ + ㅏ (yig'ilishini ko'rsatish uchun). */
export function jamoOf(syl: string): string[] { const d = decompose(syl); return d ? [d.cho, d.jung, d.jong].filter(Boolean) : []; }

// ---------------- Jamo klaviaturasi (IME avtomati) ----------------
const V2: Record<string, string> = { 'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ' };
const C2: Record<string, string> = { 'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ' };
const C2_SPLIT: Record<string, [string, string]> = Object.fromEntries(Object.entries(C2).map(([k, v]) => [v, [k[0]!, k[1]!]]));
const isVowel = (j: string) => JUNG.includes(j);
const isCons = (j: string) => CHO.includes(j) || JONG.includes(j);

/** Jamo ketma-ketligini bo'g'inlarga yig'adi (telefonda koreys klaviaturasi bo'lmaganda: ekrandagi jamo paneli). */
export function composeJamo(input: string): string {
  let out = '';
  let cho = '', jung = '', jong = '';
  const flush = () => {
    if (cho && jung) out += compose(cho, jung, jong);
    else out += cho + jung + jong; // to'liq bo'lmagan bo'g'in: jamo o'z holicha
    cho = jung = jong = '';
  };
  for (const j of input) {
    if (!isVowel(j) && !isCons(j)) { flush(); out += j; continue; }
    if (isVowel(j)) {
      if (!cho && !jung) { jung = j; flush(); continue; } // yolg'iz unli
      if (cho && !jung) { jung = j; continue; }
      if (jung && !jong) { const m = V2[jung + j]; if (m) { jung = m; continue; } flush(); jung = j; flush(); continue; }
      // oxirgi undosh keyingi bo'g'inning boshiga o'tadi
      const split = C2_SPLIT[jong];
      let moved: string;
      if (split) { jong = split[0]; moved = split[1]; } else { moved = jong; jong = ''; }
      flush(); cho = moved; jung = j; continue;
    }
    // undosh
    if (!cho && !jung) { cho = j; continue; }
    if (cho && !jung) { flush(); cho = j; continue; }
    if (!jong) { if (JONG.includes(j) && j !== '') { jong = j; continue; } flush(); cho = j; continue; }
    const m = C2[jong + j];
    if (m && !C2_SPLIT[jong]) { jong = m; continue; }
    flush(); cho = j;
  }
  flush();
  return out;
}

/** Ekrandagi jamo paneli (2-beolsik tartibida emas: o'rganish uchun qulay guruhlar). */
export const KEYBOARD_ROWS: string[][] = [
  ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'],
  ['ㅋ', 'ㅌ', 'ㅍ', 'ㅎ', 'ㄲ', 'ㄸ', 'ㅃ', 'ㅆ', 'ㅉ'],
  ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ', 'ㅐ', 'ㅔ'],
  ['ㅑ', 'ㅕ', 'ㅛ', 'ㅠ', 'ㅒ', 'ㅖ'],
];

/** Javobni solishtirish: bo'sh joylar va shakl (NFC) e'tiborsiz. */
export const normalizeKo = (s: string): string => s.normalize('NFC').replace(/[\s.,!?]/g, '');

/** Alohida harf (jamo) ko'rsatkichi: undosh — boshlang'ich tovushi, unli — o'z tovushi; ㅇ — jim. */
export const readJamo = (j: string): string => (j === 'ㅇ' ? '–' : READ_JUNG[j] ?? READ_CHO[j] ?? '');
