# Nemis tili kursi: reja (2026-12-02 qarori)

**Maqsad:** o'zbek tilida so'zlashuvchi boshlovchi nemis tilini noldan A1 → A2 → B1 gacha ish va Ausbildung uchun o'rganadi. Hamshira va Ausbildung uchun B1–B2 sertifikat kerak (Goethe/telc), shuning uchun kurs imtihon formatiga tayyorlaydi, lekin sertifikat bermaydi (buni foydalanuvchiga halol aytamiz).

## Nima koreys dvigatelidan qayta ishlatiladi
Mashq generatori (`session.ts`), SRS, 2 qismli dars, ovoz qatlami, imtihon/mock mexanizmi, ma'lumotnoma, progress sinxroni, rasm kartochkalari.

## Tilga xos qismlar (yozish kerak)
| Qism | Koreys | Nemis |
|---|---|---|
| Yozuv | Hangul (jamo, bo'g'in yig'ish, qo'lda chizish) | Lotin: yozish **klaviatura** bilan; ä ö ü ß tugmalari |
| O'qilishi (G2P) | `pronounce.ts` (Hangul → o'zbek lotin) | `de/pronounce.ts` (sch, ch, ei/ie/eu/äu, w=v, v=f, z=ts, j=y, -ig, qisqa/uzun unli) |
| Normalizatsiya (javobni tekshirish) | `normalizeKo` | kichik harf, ä=ae, ö=oe, ü=ue, ß=ss, tinish belgilarisiz; **otlar bosh harfda** yozilishi alohida eslatma |
| Maxsus mexanika | patchim, honorific | **artikl va jins** (der/die/das ranglari), ko'plik, fe'l qo'shilishi, so'z tartibi (V2, ramka) |
| Boshlang'ich modul | Hangul (8 dars) | «Nemis tovushlari va harflari» (3 dars: alifbo, umlaut/ß, ch/sch/ei/ie) |
| Imtihon | EPS-TOPIK mock | Goethe A1/A2/B1 formatidagi bo'limlar (Hören, Lesen, Schreiben, Sprechen) |

## Bosqichlar
1. **Dvigatelni umumlashtirish:** `LangId = 'ko' | 'de'`, til profili (`profile.ts`), yo'llar (`#/til/de`), hub, progress, audio (`public/audio/de`), `scripts/lang/audio.ts` ISO jadvali.
2. **Tovushlar moduli + 1–2 unit** (vertikal kesim): G2P, artikl ranglari, audio, testlar; bu bosqichdan keyin kursni foydalanuvchilarga ko'rsatish mumkin.
3. **A1 (≈ 10 unit × 3 dars):** Goethe «Start Deutsch 1» mavzulari: tanishuv, raqam/vaqt/sana, oila, ovqat/xarid, kun tartibi, uy, yo'l/transport, ish, salomatlik/shifokor.
4. **A2** (ish va Ausbildung leksikasi), **B1** (xat, intervyu, hamshiralik leksikasi) va imtihon mock'lari.

## Sifat va cheklovlar
- Hamma darslar «Beta»; nemis tilini biladigan korrektor kontentning 15–20% ni ko'rib chiqishi kerak.
- Gapirish mashqi: nutq tanish (ElevenLabs Scribe, `de`) mosligini tekshiradi, talaffuz sifatini emas.
- Audio: ElevenLabs TTS (nemis ovozlari), `scripts/lang/audio.ts de`. Kredit: yangi kalitli hisobda ≈27 mingga yaqin.

## Holat (2026-12)
- A1 to'liq: tovushlar, 1–17-unit, o'qish moduli R1 (≈ 60 dars).
- A2 to'liq: 19–30-unit (Perfekt, Akkusativ/Dativ, ajraladigan fe'llar, weil/dass/wenn, qiyoslash, buyruq va o'zlik fe'llari, reja, hamshiralik, ariza, idoralar) + o'qish moduli R2.
- Qolgan: B1 (xat, intervyu, hamshiralik leksikasi), Goethe formatidagi mock'lar, ona tili egasi tomonidan tekshiruv.
- Qoida: har darsdagi gap/suhbat/yozuv faqat oldin o'rgatilgan so'zlardan (de.test.ts tekshiradi).
- Kasblar: A2 asosiy kursi umumiy ish joyiga moslangan (qurilish, ombor, zavod, oshxona, ofis). Ixtiyoriy kasb modullari (`optional: true`, bir-biridan mustaqil, asosiy kurs tugagach ochiladi): hamshiralik (k1), qurilish va ustaxona (k2), haydovchi va ombor (k3), oshxona/restoran/mehmonxona (k4). Keyingi kasblar: zavod va ishlab chiqarish, savdo, tozalash, bog‘bonchilik/dehqonchilik.

## A2 to'ldirildi (2026-12-02): 31–37-unitlar
- 31-unit Wechselpräpositionen (Wo? Dativ / Wohin? Akkusativ, stehen-stellen, liegen-legen, sitzen-setzen), 32-unit sifat tugatmalari (ein neuer Job, den neuen Chef, in einer ruhigen Straße), 33-unit odobli iltimos va Modalverben Präteritum (Könnten Sie…, Ich hätte gern…, konnte/musste/wollte, Es tut mir leid), 34-unit fikr va rozilik, 35-unit uy-joy (Miete, Kaution, Nebenkosten, nosozlik), 36-unit yo'lda (Straßenbahn, Fahrkarte, Flughafen), 37-unit bank va pochta.
- Hozir: 129 dars, 1 372 karta, 1 808 audio klip. Yangi so'zlar A1 ≈ 640, A2 jami ≈ 1 250 (+ kasb modullari ≈ 120).
- Qolgan: ona tilida so'zlashuvchi korrektor; B1 (Relativsatz, Genitiv, Passiv, Konjunktiv II kengaytirilgan).

## Lug'at kengaytirildi (2026-12-02, 2-bosqich): 38–40-unitlar
- 38 tabiat va hayvonlar, 39 telefon-kompyuter-internet, 40 maktab va o'qish. A2 jami ≈ 1 316 (rasmiy minimum ≈ 1 300), kasb modullari bilan ≈ 1 435. Hozir 138 dars.
