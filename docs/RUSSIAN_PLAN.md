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
1. **TAYYOR (shu PR):** dvigatel (`LangId 'ru'`, normalizatsiya, kirill klaviatura, rus G2P, nutq tanish), «Kirill alifbosi» moduli (5 dars) + 1-unit (tanishuv) + 2-unit (bu kim/nima, jins, raqamlar) — 11 dars. 
2. **A1 (10 unit) — TAYYOR, hub'da ochiq (Beta):** 3-unit oila (у меня есть, yosh), 4-unit ovqat va xarid (tushum kelishigi -у, kafe, narx), 5-unit kun tartibi (fe'l qoliplari 1- va 2-tur, soat), 6-unit shahar va yo'l (joylar, yo'nalish, transport). 7-unit uy-joy (sifat jinsi, в/на + -е), 8-unit ish va kasb (vosita kelishigi -ом/-ем, hafta kunlari, могу/умею), 9-unit salomatlik (болит, dorixona, tez yordam), 10-unit o'tgan zamon (был/была, -л/-ла/-ли, kechagi kun hikoyasi). Jami 35 dars.
3. **A2 (10 unit) — TAYYOR:** 11-unit qaratqich (нет + …, egalik, из/для, miqdor), 12-unit kelasi zamon va fe'l turlari (бу́ду, де́лать — сде́лать), 13-unit harakat fe'llari (идти́/ходи́ть, е́хать/е́здить, Куда́/Где, пришёл/ушёл), 14-unit jo'nalish kelishigi (кому́), нра́вится, на́до/мо́жно/нельзя́. 15-unit tasvirlash va qiyoslash (лу́чше, са́мый), 16-unit rasmiy joylar (hujjat, bank, pochta, navbat), 17-unit bo'sh vaqt (занима́ться, Дава́й…), 18-unit ob-havo va fasllar, 19-unit sayohat (vokzal, mehmonxona, yordam so'rash), 20-unit vosita kelishigi (с кем?), o'zim haqimda hikoya, ko'cha yozuvlarini o'qish. Kurs jami: alifbo + 20 unit, 65 dars.
   Keyingi bosqich (B1): unit nazorat testlari va «tayyorlik» foizi, uzunroq matnlar, fe'l turlarining nozik farqlari, rasmiy xat va telefon suhbatlari.
4. **Ochildi (2026-12-02):** A1 to'liq va audio tekshirilgan — `RU_LIVE = true`, hub'da «Beta».

## Sifat va cheklovlar
- Hamma darslar «Beta»; rus tilini ona tili sifatida biladigan korrektor kontentning 15–20% ini ko'rib chiqishi kerak.
- Audio: ElevenLabs (ikki ona tilida so'zlashuvchi ovoz: A va B rollari), `NODE_USE_ENV_PROXY=1 npx tsx scripts/lang/audio.ts ru --verify` — har bir klip qayta matnga o'girilib tekshiriladi. Urg'u belgisi TTS ga yuborilmaydi.
- Gapirish mashqi: tanish tizimi sizni tushundimi (so'z darajasida solishtirish) — talaffuzning akustik bahosi emas.

## A1 va A2 to'ldirildi (2026-12-02, egasi talabi: «A1 va A2 to'liq, hatosiz, sifatli»)
- **A1 (+5 modul):** 11-unit raqamlar 11–1000 va pul, 12-unit egalik (мой/твой/наш/ваш/его/её/их) va почему/какой, 13-unit buyruq va iltimos (-йте, «Можно…?», «Не…!»), 14-unit mahsulotlar/taomlar/ta'm, 15-unit ranglar va kundalik narsalar (Чей? Чья?), `ru.r1` o'qish va tinglash (A1).
- **A2 (+10 modul):** 26-unit sifat kelishiklari (новый дом / в новом доме / новую машину), 27-unit murakkab gap (что, потому что, если, когда, чтобы), 28-unit tezlik va vaqt (всегда…никогда не, через/назад, Во сколько?), 29-unit qaytma fe'llar (-ся, находится, называется), 30-unit ish qidirish va ish joyi, 31-unit ijara va uy nosozliklari, 32-unit tartib sonlar va sanalar, 33-unit do'konda (o'lcham, qaytarish, shikoyat), 34-unit fikr bildirish va tushuntirish so'rash, 35-unit sayohat (chegara, aeroport, bojxona), `ru.r2` o'qish va tinglash (A2).
- Hozirgi hajm: 116 dars, 1264 karta; yangi so'z va iboralar A1 ≈ 520, A2 jami ≈ 1 200+ (rasmiy A2 minimumi ≈ 1 300 ga yaqin). Id'lar o'zgarmagan: eski o'quvchilarning progressi saqlanadi, unit sarlavhalari qayta raqamlangan.
- Audio: hammasi ElevenLabs bilan yaratilgan (1 794 klip). **Hali qilinmagan:** ona tilida so'zlashuvchi korrektor (15–20% kontent), B1.

## Lug'at kengaytirildi (2026-12-02, 2-bosqich)
- **+7 A1 modul** (16–22-unit): kasblar va ish joylari, uy jihozlari va kundalik buyumlar, hayvonlar va tabiat, shahar joylari va ko'cha («куда?» в/на + -у), ko'p ishlatiladigan fe'llar 1, o'qish-yozish-xotira, telefon-kompyuter-aloqa.
- Hozir: 137 dars, 1 516 karta, 2 113 audio klip. Yangi so'z va iboralar A1 ≈ 825, A2 jami ≈ 1 440 (rasmiy minimumga yetdi).
- Unit sarlavhalari tartib bo'yicha qayta raqamlangan (1–42); id'lar o'zgarmagan.
