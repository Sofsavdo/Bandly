# Rus tili kursi: reja (2026-12-02 qarori)

**Pozitsiya (reklama quroli):** «Ruscha erkin gapiring va tushuning» — kundalik gapirish, erkin tushunish, erkin gapirish.
Biz o'quvchini **ishga ketishga** yoki **migrant imtihoniga** tayyorlovchi ilova sifatida ko'rsatmaymiz (ilovada, reklamada va kurs tavsifida «migrant», «mardikor», «patent» so'zlari ishlatilmaydi).
Lekin kurs dasturi shunday tuzilganki, A1–A2 ni tugatgan o'quvchiga rus tili bo'yicha davlat testlari (til qismi) oson bo'ladi: lug'at, grammatika, o'qish, tinglash va yozish shu darajaning rasmiy minimumini qamraydi.

**Kimga:** rus tilini bilmaydigan yoki ozgina tushunadigan o'zbek tilida so'zlashuvchi (ayniqsa lotin yozuvida o'qigan yoshlar — ular kirillni bilmaydi). Rus tili o'qituvchisini tayyorlamaymiz: maqsad — muloqot.

## Metodika
1. **Gapirish birinchi:** har darsda suhbat namunasi (ikki ovoz), missiya (rolli suhbat) va «eshiting — takrorlang» gapirish mashqi (server rus tilida taniydi, `x-expect: ru`).
2. **Grammatika chetda qolmaydi:** har unitda bitta aniq qoida qisqa jadval bilan (jins → kelishiklar → fe'l zamonlari → fe'l turlari), so'ng darhol mashq. Qoida faqat kerak bo'lganda va o'zbek tili bilan solishtirib.
3. **Xatosiz yozish:** yozish topshiriqlari qat'iy tekshiriladi (bosh harf, tinish belgisi, urg'u belgisi va ё/е farqi hisobga olinmaydi — qolgan har bir harf to'g'ri bo'lishi shart). Jins mosligi kabi grammatik xatolar alohida topshiriqlarda («моя дом» — xato).
4. **Urg'u ko'rinadi:** darslarda ko'p bo'g'inli so'zlarning hammasida urg'u (´) belgilanadi (test tekshiradi); o'qilishi urg'usiz «o» → «a» qoidasi bilan avtomatik hosil bo'ladi (`src/lang/ru/pronounce.ts`).
5. **Kirill klaviatura:** telefonda rus klaviaturasi bo'lmasa ham ekrandagi ЙЦУКЕН klaviatura bilan yoziladi; xohlasa telefon klaviaturasiga o'tadi.
6. Koreys/nemis dvigateli: tanishtirilmasdan savol yo'q, SRS takrorlash, 2 qismli dars (2 × 4 daqiqa), daraja/ko'nikma profili.

## Bosqichlar
1. **TAYYOR (shu PR):** dvigatel (`LangId 'ru'`, normalizatsiya, kirill klaviatura, rus G2P, nutq tanish), «Kirill alifbosi» moduli (5 dars) + 1-unit (tanishuv) + 2-unit (bu kim/nima, jins, raqamlar) — 11 dars. Hub'da hali «Tez kunda» (`RU_LIVE = false`), kurs `#/til/ru` orqali ichki ko'rikda ochiladi.
2. **A1 (≈ 10 unit), jarayonda:** TAYYOR — 3-unit oila (у меня есть, yosh), 4-unit ovqat va xarid (tushum kelishigi -у, kafe, narx), 5-unit kun tartibi (fe'l qoliplari 1- va 2-tur, soat), 6-unit shahar va yo'l (joylar, yo'nalish, transport). Qolgan: oila; ovqat va do'kon (narx, «сколько стоит»); vaqt va kun tartibi (hozirgi zamon fe'llari); shahar va yo'l (транспорт, «как пройти»); uy-joy; ish va kasb; salomatlik (врач, аптека); telefon va xabar; o'tgan zamon. Kelishiklar asta-sekin: predlog (в/на + -е) → tushum → qaratqich.
3. **A2:** fe'l turlari (совершенный/несовершенный), harakat fe'llari, qiyoslash, rasmiy murojaat (idora, bank, shifokor), uzunroq suhbatlar va matnlar; unit nazorat testlari va «tayyorlik» foizi.
4. **Ochish sharti:** A1 ning birinchi yarmi (≈ 5 unit) tayyor va audio tekshirilgan bo'lsa — `RU_LIVE = true`, hub'da «Beta».

## Sifat va cheklovlar
- Hamma darslar «Beta»; rus tilini ona tili sifatida biladigan korrektor kontentning 15–20% ini ko'rib chiqishi kerak.
- Audio: ElevenLabs (ikki ona tilida so'zlashuvchi ovoz: A va B rollari), `NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts ru --verify` — har bir klip qayta matnga o'girilib tekshiriladi. Urg'u belgisi TTS ga yuborilmaydi.
- Gapirish mashqi: tanish tizimi sizni tushundimi (so'z darajasida solishtirish) — talaffuzning akustik bahosi emas.
