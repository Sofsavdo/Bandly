// SEO maqolalar (qidiruvdan kirish uchun): har tilda bir xil slug'lar va tartib. Kontent faylari: uz.ts, ru.ts, en.ts, kk.ts, ky.ts, tg.ts.
export const SLUGS = [
  'ielts-nima-va-qanday-tayyorlanish', 'ielts-writing-task-2-insho-tuzilishi', 'ielts-speaking-uch-qism', 'ielts-reading-strategiyalari', 'ielts-listening-xatolari',
  'ielts-band-qanday-hisoblanadi', 'cefr-darajalari-qaysi-daraja', 'multilevel-imtihoni', 'sat-imtihoni-tuzilishi', 'ingliz-tilini-noldan-oqish',
  'grammatikani-qayerdan-boshlash', 'gapirishni-oqish', 'soz-boyligini-oshirish', 'tinglab-tushunish-konikmasi', 'ai-ustoz-bilan-oqish',
  'maktab-oquvchilari-uchun-ingliz-tili', 'ingliz-tili-darajasini-aniqlash', 'kuniga-15-daqiqa-odat', 'xatolar-ustida-ishlash', 'talaffuz-ozbek-tilida-gapiruvchilar',
] as const;
/** Qo'shimcha maqolalar (more-<til>.ts). */
export const SLUGS_MORE = [
  'ielts-writing-task-1-qanday-yoziladi', 'ielts-mock-testlar-qanday-ishlatiladi', 'ingliz-tilida-email-yozish', 'frazal-fellar-qanday-oqish', 'idiomalar-va-iboralar',
  'ish-suhbati-uchun-ingliz-tili', 'chet-elda-oqish-uchun-til-talablari', 'present-perfect-oson-tushuntirish', 'film-va-musiqa-bilan-ingliz-tili', 'imtihon-stressini-kamaytirish',
] as const;
/** Boshqa tillar (koreys, nemis, turk, rus) bo'yicha maqolalar (langs-<til>.ts). */
export const SLUGS_LANGS = [
  'koreys-tilini-noldan-oqish', 'eps-topik-imtihoni-formati', 'nemis-tilini-noldan-b2-gacha', 'germaniyada-ishlash-uchun-nemis-tili', 'turk-tilini-oqish-ozbeklar-uchun', 'rus-tilini-erkin-gapirish',
] as const;
export const ALL_SLUGS: readonly string[] = [...SLUGS, ...SLUGS_MORE, ...SLUGS_LANGS];
export type Slug = (typeof SLUGS)[number] | (typeof SLUGS_MORE)[number] | (typeof SLUGS_LANGS)[number];
/** secs: har biri [sarlavha, ...paragraflar]. faq: [savol, javob]. */
export interface ArticleBody { title: string; desc: string; intro: string; secs: string[][]; faq: [string, string][] }
export type Lang6 = 'uz' | 'ru' | 'en' | 'kk' | 'ky' | 'tg';
export type ArticleSet = Record<Slug, ArticleBody>;
