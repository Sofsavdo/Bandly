// i18n-ignore-file (Hangul va tovush belgilari)
// Talaffuz generatori: yozilishdan HAQIQIY o'qilishni hosil qiladi (bog'lanish, burunlashish, qattiqlashish, ㅎ qoidalari),
// so'ng o'zbekcha belgilarda yozadi (src/lang/hangul.ts sxemasi). So'z (bo'sh joy) ichida ishlaydi; so'zlar orasida to'xtash deb hisoblanadi.
// Qamrab olinmaydi (A1 da kerak emas): ㄴ-qo'shilishi (십육 → 심뉵), tanglay tovushi (같이 → 가치), ㄹ-qattiqlashishi (발달). Bunday so'zlar uchun kartada `read` qo'lda beriladi.
import { CHO, JONG, JUNG, READ_CHO, READ_JUNG, decompose } from './hangul';

interface Syl { cho: string; jung: string; jong: string; raw?: string; lat?: boolean }
const SINGLE_NEUTRAL: Record<string, string> = { ㄱ: 'ㄱ', ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㄴ: 'ㄴ', ㄷ: 'ㄷ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㄹ: 'ㄹ', ㅁ: 'ㅁ', ㅂ: 'ㅂ', ㅍ: 'ㅂ', ㅇ: 'ㅇ' };
const COMPOUND: Record<string, [string, string]> = { ㄳ: ['ㄱ', 'ㅅ'], ㄵ: ['ㄴ', 'ㅈ'], ㄶ: ['ㄴ', 'ㅎ'], ㄺ: ['ㄹ', 'ㄱ'], ㄻ: ['ㄹ', 'ㅁ'], ㄼ: ['ㄹ', 'ㅂ'], ㄽ: ['ㄹ', 'ㅅ'], ㄾ: ['ㄹ', 'ㅌ'], ㄿ: ['ㄹ', 'ㅍ'], ㅀ: ['ㄹ', 'ㅎ'], ㅄ: ['ㅂ', 'ㅅ'] };
// ㄺ: ㄹ + ㄱ; ㄳ: ㄱ + ㅅ ... (birinchi qism qoladi, ikkinchisi ko'chadi). Undoshdan oldin: ㄳ→ㄱ, ㄵ→ㄴ, ㄶ→ㄴ, ㄺ→ㄱ, ㄻ→ㅁ, ㄼ→ㄹ, ㄽ→ㄹ, ㄾ→ㄹ, ㄿ→ㅂ, ㅀ→ㄹ, ㅄ→ㅂ
const BEFORE_CONS: Record<string, string> = { ㄳ: 'ㄱ', ㄵ: 'ㄴ', ㄶ: 'ㄴ', ㄺ: 'ㄱ', ㄻ: 'ㅁ', ㄼ: 'ㄹ', ㄽ: 'ㄹ', ㄾ: 'ㄹ', ㄿ: 'ㅂ', ㅀ: 'ㄹ', ㅄ: 'ㅂ' };
// Unli oldidan ko'chadigan qism: ㅅ qo'shma undoshda qattiq (ㅆ) bo'ladi
const MOVED: Record<string, string> = { ㅅ: 'ㅆ' };
const TENSE: Record<string, string> = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' };
const ASP: Record<string, string> = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅈ: 'ㅊ', ㅂ: 'ㅍ' };
// Patchim + ㅎ → kuchli undosh (ㅅ ㅆ ㅈ ㅊ ㅌ ㄷ → ㅌ)
const HASP: Record<string, string> = { ㄱ: 'ㅋ', ㄲ: 'ㅋ', ㅋ: 'ㅋ', ㄷ: 'ㅌ', ㅅ: 'ㅌ', ㅆ: 'ㅌ', ㅈ: 'ㅌ', ㅊ: 'ㅌ', ㅌ: 'ㅌ', ㅂ: 'ㅍ', ㅍ: 'ㅍ' };
const NASAL: Record<string, string> = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };

const READ_JONG: Record<string, string> = { ㄱ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng' };
const Y_VOWELS = new Set(['ㅣ', 'ㅑ', 'ㅕ', 'ㅛ', 'ㅠ']);

function applyPair(a: Syl, b: Syl): void {
  if (!a.jong) return;
  // 1) unli bilan boshlanuvchi bo'g'in (ㅇ): bog'lanish
  if (b.cho === 'ㅇ') {
    if (a.jong === 'ㅇ') return;
    if (a.jong === 'ㅎ') { a.jong = ''; return; }
    const comp = COMPOUND[a.jong];
    if (comp) {
      if (comp[1] === 'ㅎ') { b.cho = comp[0]; a.jong = ''; return; } // 많이 → 마니
      a.jong = comp[0]; b.cho = MOVED[comp[1]] ?? comp[1]; return;       // 읽어 → 일거, 없어 → 업써
    }
    if (b.jung === 'ㅣ' && (a.jong === 'ㄷ' || a.jong === 'ㅌ')) { b.cho = a.jong === 'ㄷ' ? 'ㅈ' : 'ㅊ'; a.jong = ''; return; } // 구개음화: 같이 → 가치, 굳이 → 구지
    b.cho = a.jong; a.jong = ''; return;                                 // 먹어 → 머거
  }
  // 2) ㅎ qoidalari
  const comp = COMPOUND[a.jong];
  const last = comp ? comp[1] : a.jong;
  if ((a.jong === 'ㅎ' || a.jong === 'ㄶ' || a.jong === 'ㅀ') && ASP[b.cho] && b.cho !== 'ㅂ') { b.cho = ASP[b.cho]!; a.jong = comp ? comp[0] : ''; return; } // 좋다 → 조타
  if (b.cho === 'ㅎ' && HASP[a.jong]) { b.cho = HASP[a.jong]!; a.jong = ''; return; } // 입학 → 이팍, 못해요 → 모태요
  void last;
  // 3) undosh oldidan: betaraflashtirish
  a.jong = BEFORE_CONS[a.jong] ?? SINGLE_NEUTRAL[a.jong] ?? a.jong;
  // 4) ㄹ qoidalari va burunlashish
  if (b.cho === 'ㄹ') { if (['ㅁ', 'ㅇ', 'ㄱ', 'ㅂ'].includes(a.jong)) b.cho = 'ㄴ'; else if (a.jong === 'ㄴ') a.jong = 'ㄹ'; }
  else if (b.cho === 'ㄴ' && a.jong === 'ㄹ') b.cho = 'ㄹ';
  if (a.jong === 'ㄹ' && b.cho === 'ㄹ') b.lat = true; // ㄹ+ㄹ → «ll» (신라 → shilla)
  if ((b.cho === 'ㄴ' || b.cho === 'ㅁ') && NASAL[a.jong]) { a.jong = NASAL[a.jong]!; return; }
  // 5) qattiqlashish: ㄱ/ㄷ/ㅂ dan keyin ㄱ ㄷ ㅂ ㅅ ㅈ
  if (['ㄱ', 'ㄷ', 'ㅂ'].includes(a.jong) && TENSE[b.cho]) { b.cho = TENSE[b.cho]!; }
}

function parse(word: string): Syl[] {
  return [...word].map((ch) => { const d = decompose(ch); return d ? { ...d } : { cho: '', jung: '', jong: '', raw: ch }; });
}
function render(s: Syl, prev?: Syl): string {
  if (s.raw !== undefined) return s.raw;
  let c = s.lat ? 'l' : READ_CHO[s.cho] ?? '';
  let v = READ_JUNG[s.jung] ?? '';
  if (s.cho === 'ㅅ' && Y_VOWELS.has(s.jung)) { c = 'sh'; v = v.replace(/^y/, ''); }
  // oldingi bo'g'inning oxirgi undoshi bilan bir xil harf qattiq bo'lib takrorlansa (학교 → hak-kyo): uchinchi harf yozilmaydi
  if (prev && prev.jong && READ_JONG[prev.jong] && c.length === 2 && c[0] === c[1] && READ_JONG[prev.jong] === c[0]) c = c[0]!;
  return c + v + (s.jong ? READ_JONG[SINGLE_NEUTRAL[BEFORE_CONS[s.jong] ?? s.jong] ?? BEFORE_CONS[s.jong] ?? s.jong] ?? '' : '');
}

/** Bitta so'zning (bo'sh joysiz) o'qilishi. */
export function pronounceWord(word: string): string {
  const syl = parse(word);
  for (let i = 0; i + 1 < syl.length; i++) if (!syl[i]!.raw && !syl[i + 1]!.raw) applyPair(syl[i]!, syl[i + 1]!);
  return syl.map((s, i) => render(s, syl[i - 1])).join('');
}
/** Ibora/gap: so'zlar bo'sh joy bilan, tinish belgilari tashlanadi. */
export const pronounce = (text: string): string => text.normalize('NFC').split(/\s+/).map((w) => pronounceWord(w.replace(/[.,!?]/g, ''))).filter(Boolean).join(' ');
void CHO; void JUNG; void JONG;
