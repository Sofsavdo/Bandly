// SEO maqolalar (public/<til-yo'li>/): ilova interfeysida ko'zga tashlanmaydi; kompyuter footer'ida kichik havola va admin panelda ro'yxat.
// Yo'llar scripts/seo/articles.ts dagi ART_DIR bilan bir xil bo'lishi shart (articles.test.ts tekshiradi).
import type { Lang } from '../i18n';

export const ARTICLES_DIR: Record<Lang, string> = { uz: '/maqolalar/', ru: '/ru/stati/', en: '/en/articles/', kk: '/kk/makalalar/', ky: '/ky/makalalar/', tg: '/tg/maqolaho/' };
export const articlesHref = (lang: Lang): string => ARTICLES_DIR[lang] ?? ARTICLES_DIR.uz;

/** Huquqiy sahifalar va bepul vositalar faqat o'zbek va rus tilida: boshqa interfeys tillarida ruscha versiya ochiladi. */
const RU_LIKE = (lang: Lang): boolean => lang !== 'uz';
export const legalHref = (kind: 'privacy' | 'terms', lang: Lang): string => (kind === 'privacy' ? (RU_LIKE(lang) ? '/ru/konfidentsialnost' : '/maxfiylik') : (RU_LIKE(lang) ? '/ru/usloviya' : '/shartlar'));
export const toolsHref = (lang: Lang): string => (RU_LIKE(lang) ? '/ru/vositalar/' : '/vositalar/');
