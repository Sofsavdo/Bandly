# Til kurslari (koreys, nemis, turk, rus): arxitektura va sifat jarayoni

> Holat (2026-12-04): to'rt til A1 dan B2 gacha (ko 234, de 209, ru 198, tr 190 dars), hammasi ovozli, «Beta» belgisi olib tashlangan. C1/C2 — keyinroq. Audit: `docs/AUDIT_2026-12-04.md`.

Maqsad: ingliz tilidan tashqari tillarni **noldan, to'rt ko'nikma bilan** (tinglash, o'qish, gapirish, yozish) o'rgatish. Imtihon — nazorat nuqtasi, dastur emas.
Reja va asos: bozor/metodika tahlili (2026-12-01 sessiya). Bu hujjat — kodda nima bor va qanday kengaytiriladi.

## Tuzilma
| Qatlam | Joy | Mazmuni |
|---|---|---|
| Dvigatel (sof mantiq, testlangan) | `src/lang/` | `hangul.ts` (bo'g'in yig'ish, jamo→bo'g'in avtomati, o'zbekcha o'qilishi), `session.ts` (har safar yangi mashqlar, SRS aralashmasi, tekshirish, ochilish), `store.ts` (progress), `audio.ts` (oldindan yaratilgan fayllar) |
| Kontent | `src/content/course/<til>/` | dars ma'lumotlari (o'zbekcha tushuntirish, kartalar, gaplar, suhbatlar). Interfeys tarjimasi kataloguga kirmaydi (faqat o'zbek o'quvchi uchun) |
| UI | `src/pages/Course.tsx`, `src/lang/ui/` | hub, xarita, dars, pleyer, jamo klaviaturasi. Alohida `lang` bo'lagi (lazy) |
| Audio | `public/audio/<til>/<kalit>.mp3` + `manifest.json` | `scripts/lang/audio.ts` yaratadi. **Brauzer ovozi hech qachon ishlatilmaydi** |
| Progress | `localStorage['bandly.course.v1']` | `{ ko: { srs, done } }`, hisobga avtomatik sinxronlanadi (`progressMerge.ts` da birlashtirish) |

## Mashq mantiqi
- Darsdagi **kartalar** (harf, so'z, ibora) + `syllables` + `sentences` ma'lumot. Mashqlar ulardan **har safar generatsiya qilinadi** (qat'iy savol banki yo'q — yodlab bo'lmaydi).
- Tartib: o'rgatish (3 tadan: ko'rsatish → darhol eslash) → aralash mashq (har kartaga 2 xil tur) + oldingi darslardan muddati kelgan takrorlash → juftlash → ishlab chiqarish (gap tuzish, jamo bilan yozish).
- Xato jazosiz: oxirida bir marta qayta so'raladi. Keyingi dars uchun kamida 60% (Hangul tekshiruvi: 85%).
- Hangul'ni bilganlar uchun `#/til/ko/check`: o'tsa 8 ta Hangul darsi o'tilgan hisoblanadi.

## Yangi til qo'shish (nemis uchun yo'l)
1. `src/lang/types.ts` da `LangId` ga qo'shish; `src/content/course/de/*.ts` (darslar, A1 dan); `COURSES` da ro'yxatga olish.
2. Tilga xos mantiq alohida fayl (nemis: artikl/jins ranglari, umlaut tugmalari) — `hangul.ts` kabi sof va testlangan.
3. `scripts/lang/audio.ts` dagi `ISO` jadvaliga til kodlari va ovozlar (`course.voices`). `--verify` bilan tekshirish.
4. Pleyerdagi `LANG` konstantasi va yo'l (`#/til/de`) umumlashtiriladi (hozir koreys uchun).

## Sifat jarayoni (kontent to'g'riligi)
AI yaratgan koreys/nemis kontentida xato bo'lishi mumkin; o'quvchi xatoni sezmaydi. Shuning uchun:
1. **Avtomatik:** `content.test.ts` (id'lar, bo'laklar, o'qilishi, audio qamrovi), `audio.ts --verify` (ovoz → Scribe → matn: so'z/iboralar bo'yicha 6/90 farq topilgan, qayta yaratildi; **yakka bo'g'in klipi STT bilan tekshirilmaydi** — noaniq).
2. **Rasmiy asos:** darslar CEFR "can-do", Goethe so'z ro'yxatlari, TOPIK/Sejong dasturiga mos tuziladi.
3. **Tanlab ona tili tekshiruvi (tavsiya):** har yangi darsning 15–20% ini ona tilida so'zlashuvchi tekshirsin (o'qituvchi emas, korrektor). Har darajadan tasodifiy 15 ta audio nutqni matnga aylantirish orqali tekshiriladi.
4. **Foydalanuvchi shikoyati** tugmasi (keyingi PR) va admin ko'rib chiqishi.

## O'quv dvigateli (1-bosqich yakunlandi)
- **Takrorlash sessiyasi** (`#/til/ko/review`): barcha o'tilgan kartalardan muddati kelganlar + ko'p xato qilinganlar (zaif); xaritada kartochka.
- **Missiya (suhbat-rolli o'yin):** dars suhbatidan avtomatik; sherik gapi eshitiladi, o'quvchi javobni tanlaydi (variantlar boshqa darslardagi javoblardan).
- **Yo'naltirilgan yozish:** `lesson.writing` (jamo klaviaturasi + bo'sh joy tugmasi), aniq tekshiruv, qabul qilinadigan variantlar ro'yxati.
- **Ko'nikmalar profili:** tinglash, o'qish, yozish, gapirish bo'yicha so'nggi aniqlik (`LangProgress.skills`, eski natijalar 20% ga kamayadi); eng zaifi xaritada aytiladi.

## Daraja testi va reja (2-bosqich yakunlandi)
- `#/til/ko/placement`: Hangul bilasizmi? → noldan: testsiz; bilganlar: jim test (Hangul 85%, keyingi modullar 4 savoldan 3 tasi, birinchi o'tolmagan joyda to'xtaydi) → maqsad (ish, o'qish, kundalik, qiziqish) → kunlik vaqt (10/15/20/30) → reja.
- Test **jim**: javob ko'rsatilmaydi, qayta so'ralmaydi, XP va SRS yozilmaydi (Player `quiet`). O'tgan modullar darslari "o'tilgan" belgilanadi.
- Reja (`LangProgress.plan`): har 10 daqiqada 1 dars (≈8 daq dars + ≈2 daq takrorlash); tugash muddati taxmin. Xaritada "Bugungi maqsad" (kunlik daqiqa, seriya); qurilmalar o'rtasida birlashadi.
- Yangi modullar qo'shilganda test ularni avtomatik qamrab oladi (modullar ketma-ketligi bo'yicha).

## Dars qismlari va ovoz ishonchliligi
- **Dars 2 qismga bo'linadi** (har biri ≈ 4–5 daqiqa): `buildSession` bir marta quriladi, `splitSession` uni o'rtaga eng yaqin joyda kesadi (yangi karta bilan uning savoli orasida emas). 1-qism natijalari (SRS, XP) darhol saqlanadi, lekin dars «o'tilgan» bo'lmaydi: u `<dars>.p1` kaliti bilan yoziladi (xaritada «1/2 · davom eting»). Darsni 2-qism yopadi: foiz ikkala qism bo'yicha umumiy; bosqich (milestone) va `lang_done_ko` faqat shunda hisoblanadi.
- **Ovoz** (`src/lang/audio.ts`): bitta umumiy `<audio>` elementi, birinchi bosishda (`unlockAudio`) «ochiladi» — iOS/Safari bosishsiz chalishga shundan keyin ruxsat beradi. Sessiya fayllari oldindan yuklanadi (`prefetchAudio`, blob xotirada), holat (`loading/failed/blocked`) `AudioStatus` orqali ko'rinadi va «Ovozni yoqish» tugmasi bor. `audio.test.ts` sekin internet, uzilish, HTML-200, to'silish holatlarini tekshiradi; `content.test.ts` har bir sessiyadagi har bir `say` fayli borligini (`audioOf`) tekshiradi.
- Suhbat namunasi qatorlari va dars tushuntirishidagi ovozi bor so'zlar bosib eshitiladi; javobdan keyingi karta yonida ham tinglash tugmasi bor.

## Rasmlar
- So'z rasmlari emoji emas: `public/pics/ko/<nom>.svg` (82 ta, yagona uslub: yumshoq rangli doira + tekis vektor). Manba kodi `scripts/lang/pics/*.ts` (`npx tsx scripts/lang/pics/gen.ts` qayta yaratadi; `shot.ts` ko'rik varag'ini PNG qiladi, `appshot.ts` haqiqiy ilovada tekshiradi). So'z→rasm xaritasi `src/content/course/ko/pics.ts`; `content.test.ts` har bir so'zning noyob, mavjud va kichik SVG'i borligini tekshiradi.
- Rasmlarni qo'lda chizilgan vektor qilish sababi: rasm generatsiyasi kredit talab qiladi, tashqi rasm banklariga tarmoq yopiq. Kelajakda professional illyustratsiya yoki fotolarga almashtirish uchun faqat `public/pics/ko/` fayllari va `PICS` xaritasini almashtirish yetarli.

## Tillar yo'l xaritasi (holat: 2026-12-04)
- **Hozir:** koreys, nemis, turk, rus — hammasi A1 dan B2 gacha, ovozli, «Beta» yo'q. Darajalar: `CefrLevel = 'A1' | 'A2' | 'B1' | 'B2'` (`src/lang/types.ts`); B1/B2 to'lov qoidasi A2 bilan bir xil.
- **Rus tili pozitsiyasi (egasi qarori):** «erkin gapirish va tushunish» — migrant/ishga ketish deb ko'rsatilmaydi (e2e tekshiradi).
- **Nemis:** ish va Ausbildung yo'nalishi; Goethe uslubidagi mashq testi (`#/til/de/mock`, Hören 15 + Lesen 15, 30 darsdan keyin, har modul 60%). Sertifikat bermaydi — foydalanuvchiga halol aytiladi.
- **Koreys:** EPS-TOPIK mashq testi (15+15, 20 darsdan keyin) va to'liq test (20+20 = 40 savol, 50 daqiqalik taymer — rasmiy UBT formati, 40 darsdan keyin).
- **Keyingi:** C1/C2 (egasi qarori bilan keyinroq); Goethe Schreiben/Sprechen modullari; arab tili — talab «Xabar bering» bosishlari bilan o'lchanadi (`lang_waitlist_ar`).
- **Qoida:** yangi til foydalanuvchilar soni 10–15 mingga yetganda qo'shiladi.

## Kurslar boshqa interfeys tillarida (2026-12-04)
- Darslardagi o'zbekcha tushuntirish, ma'no va topshiriqlar interfeys tiliga (ru, en, kk, ky, tg) o'giriladi; o'rganilayotgan til matni (`tx`, `parts`, `accept`, audio) o'zgarmaydi.
- Katalog: `src/i18n/catalog-course.json` (`npx tsx scripts/i18n/course-catalog.ts`; `npm run i18n:check` mosligini tekshiradi). Kontent o'zgarsa — shu buyruqni qayta ishga tushiring.
- Server: `GET /api/i18n/<til>/course/<kurs>` (faqat kurs sahifasida yuklanadi, asosiy lug'atni kattalashtirmaydi). Tarjimalar `i18n` jadvalida; metodist qo'lda tuzatgani ustun.
- Tarjima: Metodist kabineti → Tarjimalar → «Til kurslarini AI bilan tarjima qilish» (faqat admin). Server fonda barcha tillarni navbat bilan tarjima qiladi (~19 ming matn × 5 til, bir necha soat; deploy bo'lsa qayta bosish kifoya — tayyorlari qayta tarjima qilinmaydi). Sifat darvozasi (`server/i18nQuality.ts`) o'zbekcha qolgan tarjimani rad etadi.
- Mijoz: `src/lang/l10n.ts` (matnlarni yig'ish va almashtirish, testlangan), `src/lang/courseDict.ts` (yuklash, kesh). Tarjima bo'lmagan matn o'zbekcha qoladi.
- Rus tilidagi interfeysda rus tili kursi ro'yxatda ko'rsatilmaydi.

## Navbatdagi ishlar
- Gapirish: bo'g'in/jamo darajasida solishtirish tayyor (`speakCheck.ts`, `x-expect: ko|de|ru|tr`); keyingi bosqich — akustik talaffuz bahosi.
- Yozish: gap → qisqa matn, AI fikr + qayta yozish.
- Ichki matnlarni rus/qozoq tiliga tarjima (hozir faqat o'zbekcha).
- Umumiy ro'yxat: `docs/STATUS.md` → «Keyingi ishlar».

## O'qilishi (talaffuz) manbai
- Kontentdagi `read` qo'lda yozilmaydi: `src/lang/pronounce.ts` (G2P) yozilishdan hosil qiladi (bog'lanish, burunlashish, qattiqlashish, ㅎ, ㄹ qoidalari).
- Qoidalar qamramagan joylar (ㄴ-qo'shilishi, so'zlar orasidagi qattiqlashish) — faqat `src/content/course/ko/make.ts` dagi `READ_FIX` da; `content.test.ts` hamma `read` shu manbaga mosligini tekshiradi.
- Yangi dars qo'shish: `mk({...})` (`make.ts`) — karta/gap/suhbat qisqa tuplelar; keyin `npx tsx scripts/lang/audio.ts ko --verify`.

## Tarif qarori (egasi, 2026-12-02)
- **Xarajat:** til kurslari ish vaqtida deyarli bepul (statik kontent + tayyor audio; gapirish tekshiruvi soatiga ≈ $0,20, kuniga 40 daqiqa/foydalanuvchi, platforma bo'yicha 600 daqiqa). Bir martalik: audio yaratish kreditlari (koreys ≈ 4,9 ming, nemis ≈ 18,9 ming, rus ≈ 4,9 ming) va Scribe tekshiruvi.
- **Qaror:** barcha tillarning **A1 darajasi to'liq bepul**; **A2 dan boshlab oylik pullik** (alohida «Tillar» tarifi; All Access va Premium ichiga kiradi). Narx hali belgilanmagan (taklif: 79 000 so'm/oy, Admin → Narxlar orqali o'zgaradi).
- **Beta davri (tugagan, tarix):** B1 chiqquncha hammasi bepul edi. Beta davrida o'tilgan darslar abadiy ochiq qoladi (ingliz tilidagi «ochilgan dars abadiy ochiq» qoidasi bilan bir xil).
- **Amalga oshirildi (2026-12-02):** yangi `lang` obuna turi.
  - Server: `server/pricing.ts` (`tracksOf('lang')`, narx `PLAN_PRICE_LANG`, standart 79 000 so'm/oy; 3 oy −10%, 12 oy = 10 oy), `server/entitle.ts` `hasLangAccess` (= `lang` YOKI `exam`+`grammar`, ya'ni All Access/Premium), `server/settings.ts` (`LANG_PAYWALL`, `PLAN_PRICE_LANG`), `/api/pay/config` → `limits.lang.paywall`, admin «Obuna berish» ro'yxatida «Tillar».
  - Mijoz: `src/lang/access.ts` (`isPaidModule`: `level !== 'A1'` yoki `optional`; `isLangLocked`: o'tilgan darslar qulflanmaydi), `src/pages/Course.tsx` (Pro belgisi, xaritadagi taklif kartasi, paywall ekrani, nazorat qulfi), `Pricing` va landing narxlar kartalari, `Profile` obuna qatori, `PaySheet`, hodisalar `lang_paywall_view` / `lang_paywall_click`.
  - **Yoqish tartibi (Admin → Narxlar):** `LANG_PAYWALL` — `0` hammasi bepul (standart, Beta); `1` oldindan e'lon (qulf yo'q, xaritada «tez orada pullik» yozuvi); `2` A2+ va kasb modullari qulf. Narx: `PLAN_PRICE_LANG`.
  - Qoidalar: A1 doim bepul; to'lov yoqilishidan oldin o'tilgan darslar takrorlash uchun ochiq qoladi; admin `lang` ni «Obuna berish»da bera oladi.
  - Testlar: `src/lang/access.test.ts`, `server/{payments,entitle,settings}.test.ts`, `src/lib/entitlement.test.ts`, e2e `LANG-2`.

## Til ochish: do'st yoki to'lov (egasi qarori, 2026-12-02 — yuqoridagi «A1 doim bepul» qoidasini almashtiradi)
Har til **alohida**. Qulf faqat `LANG_PAYWALL = 2` da ishlaydi (standart 0 — hammasi bepul).
| Daraja | Qanday ochiladi | Sozlama (Admin → Narxlar) |
|---|---|---|
| Boshlanish (birinchi 2 modul: alifbo/tovushlar + 1-unit) | shartsiz bepul | `LANG_FREE_MODULES` (2) |
| A1 ning qolgani | **2 faol do'st** (doimiy) yoki **15 000 so'm bir marta** (doimiy, obuna emas) | `LANG_A1_FRIENDS`, `LANG_A1_PRICE` |
| A2 va undan yuqori, kasb modullari | **5 faol do'st** (doimiy) yoki **49 000 so'm / oy** (30 kun) | `LANG_A2_FRIENDS`, `LANG_A2_PRICE` |
| Hamma tillar, hamma darajalar | «Tillar» tarifi (79 000/oy), All Access, Premium — shartsiz | `PLAN_PRICE_LANG` |
- **Faol do'st:** shaxsiy havola orqali kelgan, birinchi darsni tugatgan va Telegram yoki telefon bilan bog'langan hisob (`referral.qualifiedFriends`, soxta hisoblarga qarshi). Do'stlar **sarflanadi**: rus A1 (2) + nemis A1 (2) = 4 faol do'st; A2 alohida 5 ta.
- **Qo'rqitmaslik qoidasi (egasi, 2026-12-02):** bepul qism tugaguncha o'quvchi shart, narx yoki tarif haqida HECH NARSA ko'rmaydi (xaritada belgi va karta yo'q; navbati kelmagan darsda — oddiy «oldingi darsdan keyin»). A1 sharti 1-unit tugab, keyingi darsga kelganda chiqadi; A2 sharti — A1 tugagach. Tarifi borlarga hech qachon chiqmaydi.
- **Qulf ekrani** (`src/lang/ui/Unlock.tsx`): tabrik + bitta gapda shart (masalan «2 ta do'stingizni taklif qiling — bepul ochiladi, yoki bir martalik 15 000 so'm») + shaxsiy havola (nusxalash, Telegram, ulashish) + to'lov tugmasi; do'stlar yetarli bo'lsa o'zi ochiladi. Avvalgi tavsif: progress (masalan 1/2), shaxsiy havola (`/?ref=KOD#/til/<til>` — do'st to'g'ri shu kursga tushadi), «Nusxalash», «Telegram'da yuborish», «Ulashish», kutilayotgan do'stlar soni; yetarli bo'lsa «Do'stlar bilan ochish». Yonida bitta tilni to'lash va «Tillar» tarifi. Holat har 8 soniyada yangilanadi.
- **Server:** `server/langUnlock.ts` (`lang_unlocks` jadvali), `GET /api/lang/status`, `POST /api/lang/unlock`, to'lov turlari `lang_a1_<til>` (days 0 — doimiy) va `lang_a2_<til>` (30 kun) — `payments.createPayment/applyResult` (narx faqat serverda; «Tillar» bo'lsa — 409).
- O'tilgan darslar har doim ochiq qoladi. Testlar: `server/langUnlock.test.ts`, `src/lang/access.test.ts`, e2e `LANG-2`, `LANG-3`.

## Koreys A1 va A2 to'ldirildi (2026-12-02)
- **A1 (+5 modul):** 9-unit 11–1000 va pul (xitoy-koreys sonlari, 원, sof koreys sonlari va yosh), 10-unit sifatlar va ranglar (-아/어요, ㅂ-notekis), 11-unit tezlik, hobbi, yoqtirish (항상…가끔, 좋아해요/잘해요), 12-unit his-tuyg'u va ahvol, 13-unit bozor (meva-sabzavot, sanagichlar, savdolashish), `ko.r0` o'qish va tinglash (A1).
- **A2 (+5 modul):** 31-unit qiyoslash (보다, 제일, 같아요), 32-unit pochta/qaytarish/ta'mir, 33-unit reja va qaror (-기로 했어요, -게 됐어요, -(으)ㄹ까 해요), 34-unit suhbat tuslari (-네요, -죠, -거든요), 35-unit sabab va maslahat (-아/어서, -는 게 좋아요, -(으)ㄴ 지), 36-unit dehqonchilik, qurilish, zavod (EPS sohalari).
- Unit id'lari saqlangan (eski progress ishlaydi); sarlavhalar 1–36 qayta raqamlangan. Grammatika ma'lumotnomasiga 17 ta yangi qolip qo'shildi.
- Hozir: 122 dars, 1 214 karta, 1 754 audio. Yangi so'z A1 ≈ 440, A2 jami ≈ 1 100 (TOPIK 2-daraja ≈ 1 500 ga yetmaydi).

## Koreys lug'ati kengaytirildi (2-bosqich, 2026-12-02)
- +15 modul: A1 — kasblar va ish joylari, shahar joylari 2, uy jihozlari, hayvonlar va tabiat, tashqi ko'rinish va xarakter, sport; A2 — ko'p ishlatiladigan fe'llar, telefon-kompyuter-internet, kurs va o'qish, bayramlar va mehmonlik, dorixona va shifokor, aeroport, restoran va koreys taomlari, uy yumushlari, vaqt ravishlari.
- Hozir: 167 dars, 1 659 karta, 2 228 audio. Yangi so'z va iboralar A1 ≈ 630, A2 jami ≈ 1 476 (TOPIK 2-daraja ≈ 1 500 ga yaqin).
