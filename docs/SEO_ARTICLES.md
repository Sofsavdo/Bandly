# SEO maqolalar

Qidiruvdan (Google) kirish uchun ochiq maqolalar; ilova interfeysida ko'rsatilmaydi. 30 ta maqola × 6 til (uz, ru, en, kk, ky, tg) + har tilda indeks.

- Yo'llar: `/maqolalar`, `/ru/stati`, `/en/articles`, `/kk/makalalar`, `/ky/makalalar`, `/tg/maqolaho` (+ `/<slug>`). Slug barcha tilda bir xil.
- Kontent: `scripts/seo/articles/<til>.ts` (asosiy 20 ta) va `more-<til>.ts` (qo'shimcha 10 ta). Slug ro'yxati: `scripts/seo/articles/types.ts`.
- Generator: `scripts/seo/articles.ts` → `npx tsx scripts/seo/gen.ts` `public/` ichiga HTML, `sitemap.xml` (hreflang, JSON-LD) yozadi. Test: `scripts/seo/gen.test.ts` (30×6 maqola, hajm, structured data, provayder nomlari yo'qligi).
- Yangi maqola: `types.ts` dagi ro'yxatga slug qo'shing, har 6 tilda matn yozing, `gen.ts` ni ishga tushiring.
- Til tanlagichi sayt bilan bir xil (bayroq + ro'yxat); tanlangan til ilova bilan bir xil kalitda (`bandly.lang`) saqlanadi.
- Maxfiylik: maqolalarda AI/ovoz provayder nomlari bo'lmasin (test tekshiradi).
- Google Search Console'ga `https://sellzen.uz/sitemap.xml` yuboring.
