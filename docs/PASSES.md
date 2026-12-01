# 1 kunga / 7 kunga faollashtirish (ichki nomi: Kun pass / Hafta pass; aksiya)

Qisqa muddatli ruxsat: maktab o'quvchilari va sinab ko'rmoqchi bo'lganlar uchun. Oylik tarifdan alohida **aksiya** sifatida
ko'rsatiladi (Tariflar sahifasining tepasida va Sellzen ovozli suhbat limiti tugaganda).

| Pass | Muddat | Standart narx | Ovozli suhbat |
|---|---|---|---|
| Kun | 1 kun | 9 900 so'm | 6 daqiqa |
| Hafta | 7 kun | 29 900 so'm | 20 daqiqa |

- Ichida: General English bo'limlari (darslar, grammar, mock) — kunlik cheklovsiz; Sellzen ovozi faqat pass daqiqasi bilan.
- **Admin → Limitlar → Narxlar**: `PASS_DAY_PRICE`, `PASS_DAY_VOICE_MIN`, `PASS_WEEK_PRICE`, `PASS_WEEK_VOICE_MIN`. **Narx 0 — o'chiq** (aksiya ko'rinmaydi, sotilmaydi).
- Xarajat: jonli o'lchov bo'yicha ovoz daqiqasi ≈ $0,058 (`PRICE_LIVE_PER_MIN` — token kelmaganda zaxira narx). Eng og'ir holatda (kurs 11 500 so'm/$): Kun pass ≈ 3 900 so'm (narxning 40%), Hafta pass ≈ 13 300 so'm (45%). Tariflar v2 (2026-12-01).
- Faol obunasi yoki passi bor o'quvchiga sotilmaydi (409). Pass tugagach qayta sotib olish mumkin.
- To'lov oqimi mavjud (Hamyon / o'z karta tizimi): `track = pass_day | pass_week`; summa va kun serverdan olinadi.
- Ovoz daqiqasi: `passes` jadvali (`voice_sec`, `used_sec`), `addCall` sarfni yozadi. Oylik obunasi bor kishida oylik hisob ishlaydi.
- Kod: `server/passes.ts`, `server/payments.ts`, `server/callMinutes.ts`, `src/components/PassOffer.tsx`; testlar `server/passes.test.ts`, e2e F4.

## Aksiya sanasi va taymer
Admin → Limitlar → «Aksiya sanasi»: boshlanish/tugash (bo'sh = doim yoqiq). Oyna tashqarisida pass sotilmaydi (server tekshiradi); tugash vaqtigacha mijozda orqaga sanovchi taymer ko'rinadi.

## Promo kodlar
Admin → Limitlar → «Promo kodlar»: kod (yoki avtomatik), kunlar, limit, tugash sanasi. Foydalanuvchi **Tariflar** sahifasidagi «Promo kodingiz bormi?» maydoniga kiritadi → bepul General English (Sellzen ovozisiz). Bir hisob bir kodni bir marta ishlatadi; noto'g'ri urinishlar IP bo'yicha cheklanadi. Instagram/Telegram shartini bajarganlarga kodni qo'lda berasiz.

## «N do'st → bepul General English» aksiyasi
Admin → Limitlar → Taklif: `INVITE_TARGET` (standart 3), `INVITE_DAYS` (standart 30, 0 = o'chiq). Faol do'st = birinchi mashg'ulotni bajargan va Telegram yoki telefon bilan bog'langan hisob. Har to'liq `INVITE_TARGET` ta do'st uchun yangi mukofot (takrorlanadi). Mukofot xarajatsiz: Sellzen ovozli suhbat daqiqasi 0.
Kod: `server/promo.ts`, `server/referral.ts` (`maybeInviteReward`), `server/promo.test.ts`, e2e F5.
