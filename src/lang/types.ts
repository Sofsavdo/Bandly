// Til kurslari (koreys, nemis, rus, turk): ingliz tili kursidan mustaqil, lekin takrorlash, XP, audio va progress sinxronini qayta ishlatadi.
export type LangId = 'ko' | 'de' | 'ru' | 'tr';
export type CardKind = 'letter' | 'syllable' | 'word' | 'phrase';

/** O'rganiladigan birlik (so'z, ibora, harf). `read` — o'zbekcha o'qilishi (sxema src/lang/hangul.ts da), `uz` — ma'nosi. */
export interface Card {
  id: string;
  tx: string;          // maqsad tilidagi yozuv (한국어)
  read: string;        // o'zbekcha o'qilishi
  pic?: string;        // rasm nomi (public/pics/ko/<nom>.svg): konkret otlar uchun
  uz: string;          // o'zbekcha ma'nosi
  kind: CardKind;
  say?: string;        // ovozlashtiriladigan matn (harf uchun: 가 kabi bo'g'in); bo'lmasa tx
  note?: string;       // qisqa o'zbekcha izoh / yodlash yordami
}
/** Gap tuzish mashqi uchun: `parts` — bo'laklar (qo'shimchalar alohida), `tx` — to'liq gap. */
export interface Sentence { id: string; tx: string; parts: string[]; read: string; uz: string; say?: string }
export interface Block { title?: string; body: string[]; table?: { a: string; b: string; c?: string }[] }
export interface DialogLine { who: 'A' | 'B'; tx: string; read: string; uz: string }

/** Yo'naltirilgan yozish (A1): o'quvchi maqsad tilida gap yozadi; qabul qilinadigan javoblar ro'yxati, aniq tekshiruv. */
/** O'qish/tinglash matni (belgi, e'lon, jadval, xabar): savol va 4 variant. */
export interface Passage { id: string; tx: string; uz: string; q: string; options: string[]; answer: number }
export interface WriteTask { id: string; promptUz: string; hintUz?: string; accept: string[] }

export interface LangLesson {
  id: string;
  titleUz: string;
  canDoUz: string;               // "Dars oxirida siz ... qila olasiz" (o'lchanadigan natija)
  minutes: number;
  blocks: Block[];               // qisqa tushuntirish (o'zbekcha, koreys bilan qiyoslab)
  cards: Card[];
  syllables?: string[];          // Hangul: o'qish mashqi uchun bo'g'inlar (audio bor)
  sentences?: Sentence[];
  dialog?: DialogLine[];
  typing?: boolean;              // jamo klaviaturasi bilan yozish mashqi
  passages?: Passage[];          // matnni tushunish (B1): belgilar, e'lonlar, jadvallar
  writing?: WriteTask[];         // gap yozish topshiriqlari (A1: qisqa, aniq tekshiriladi)
}
export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2';
/** optional — kasb bo'yicha ixtiyoriy modul: asosiy kurs tugagach ochiladi, bir-biridan mustaqil, daraja tayyorligiga kirmaydi. */
export interface LangModule { id: string; titleUz: string; descUz: string; lessons: LangLesson[]; level?: CefrLevel; optional?: boolean }
export interface LangCourse { id: LangId; titleUz: string; nativeName: string; status: 'live'; modules: LangModule[]; voices: { a: string; b: string } }

/** Mashqlar: hammasi deterministik tekshiriladi (AI kerak emas), takrorlanganda yangi variantlar hosil bo'ladi. */
export type PickMode = 'hear' | 'see' | 'back' | 'read' | 'comp' | 'pic';
export type Exercise =
  | { kind: 'learn'; card: Card }
  | { kind: 'trace'; cardId: string; glyph: string; cue: string; memory: boolean; say?: string }
  | { kind: 'pick'; mode: PickMode; cardId: string; prompt: string; say?: string; options: string[]; answer: number; /** matn bo'yicha savol (comp) */ question?: string; /** to'liq tarjima (javobdan keyin) */ translation?: string; /** faqat tinglash: matn ko'rsatilmaydi */ listenOnly?: boolean; /** o'qishni endi o'rganayotganlar uchun: so'zning o'qilishi (faqat Hangul darslarida, 'see' savollarida) */ hint?: string }
  | { kind: 'build'; id: string; promptUz: string; tiles: string[]; answer: string; say?: string }
  | { kind: 'type'; cardId: string; promptUz: string; answer: string; say?: string }
  | { kind: 'talk'; id: string; introUz: string; turns: TalkTurn[] }
  | { kind: 'write'; id: string; promptUz: string; hintUz?: string; accept: string[] }
  | { kind: 'speak'; cardId: string; tx: string; read: string; uz: string; say: string }
  | { kind: 'match'; pairs: { id: string; a: string; b: string; say?: string }[] };

/** Suhbat-rolli o'yin: sherik (A) gapi eshitiladi, o'quvchi (B) navbatida to'g'ri javobni tanlaydi. */
export interface TalkTurn { who: 'A' | 'B'; tx: string; read: string; uz: string; say: string; options?: string[]; answer?: number }
export type Skill = 'listen' | 'read' | 'write' | 'speak';
export type SkillStats = Record<Skill, { ok: number; n: number }>;

export type Goal = 'work' | 'study' | 'daily' | 'fun';
/** Shaxsiy reja: maqsad, kunlik vaqt, daraja testi natijasi (qaysi darsdan boshlangan). */
export interface LangPlan { goal: Goal; minutes: number; at: number; startLesson: string | null; tested: boolean }
export interface DailyLog { day: string; secs: number; sessions: number }

export interface LangProgress {
  srs: Record<string, { box: number; due: number; seen: number; correct: number; wrong: number }>;
  plan?: LangPlan;
  daily?: DailyLog;                                                 // bugungi mashg'ulot: soniya va sessiyalar
  skills?: SkillStats;                                              // ko'nikmalar bo'yicha so'nggi aniqlik (tinglash, o'qish, yozish, gapirish)
  done: Record<string, { n: number; best: number; at: number }>;   // dars id → urinishlar, eng yaxshi aniqlik (0–100), oxirgi sana
}
