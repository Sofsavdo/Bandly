# To'rt AI tahlilining yakuniy xulosasi (2026-12-05)

Egasi to'rt AI (DeepSeek, ChatGPT, Gemini, Kimi) tahlilini jamladi. Har bir da'vo **kod, hujjat va production holati** bilan solishtirildi. Natija: nima to'g'ri (va tuzatildi), nima eskirgan yoki noto'g'ri, nima egasi qaroriga bog'liq.

## 1. Manbalar qanchalik ishonchli

| AI | Kodni ko'rdimi | Baho |
|---|---|---|
| **ChatGPT** | Ha (GitHub, docs, kod fayllari) | Eng foydali. Aniq texnik topilmalarining deyarli hammasi tekshiruvda to'g'ri chiqdi (faqat backup holati tasdiqlanmadi). Raqobatchi narxlari tashqi manba, tekshirilmagan |
| **Kimi** | Ha, lekin eski hujjatlarni (README) o'qigan | Strategiya g'oyalari yaxshi, **texnik da'volari eskirgan** (README o'zi eskirgan edi) |
| **DeepSeek** | Qisman | Bozor va strategiya yaxshi, ba'zi raqamlar manbasiz («72% o'zlashtirish», raqobatchi narxlari) |
| **Gemini** | Yo'q («repo yopiq» deb o'ylagan) | Faqat sayt tashqarisidan; umumiy xulosalar. Bitta aniq topilma foydali («20 + 20» tushunarsiz) |

## 2. Da'volarni tekshirish natijasi

**Belgilar:** ✅ to'g'ri · 🔧 to'g'ri va shu PR'da tuzatildi · ♻️ eskirgan · ❌ noto'g'ri · ❓ tekshirib bo'lmadi · 👤 egasi qarori kerak

### Texnik va xavfsizlik

| # | Da'vo (kim) | Natija | Izoh va harakat |
|---|---|---|---|
| 1 | To'lov muvaffaqiyatsiz bo'lganda foydalanuvchiga `hello@example.com` ko'rsatiladi (ChatGPT) | 🔧 | `src/brand.ts` da haqiqatan shunday edi. Endi «Yordamga yozish» tugmasi yordam chatiga olib boradi; placeholder o'chirildi. Egasi rasmiy email bersa, qo'shiladi |
| 2 | README ovoz haqida eskirgan (ChatGPT) | 🔧 | README «ovoz yuborilmaydi, SpeechRecognition» der edi. Hozir ovoz serverga ketadi (Scribe, Gemini Live). README yangilandi |
| 3 | Starter tarifida turk tili yo'q (ChatGPT) | 🔧 | `planRows` va `config` da «nemis, koreys, rus» edi. Turk qo'shildi, 5 tilga tarjima qilindi |
| 4 | «20 + 20» nima ekani tushunarsiz (Gemini) | 🔧 | Endi «oyiga 20 Writing + 20 Speaking» |
| 5 | «AI ustoz haqiqiy AI emas, 13 xatoni qoida bilan topadi» (Kimi) | ♻️ | README eskirgan edi. Production: `coach: true`, `live: true`; qoidaviy rejim faqat zaxira. README tuzatildi |
| 6 | «Talaffuz baholanmaydi» (Kimi) | ❌ | Speaking imtihonida AI ovozni eshitib talaffuzni baholaydi (`server/ai.ts`, `pron`). Til kurslarida bo'g'in solishtirish bor (`speakCheck.ts`) |
| 7 | «XP mijoz tomonida, aldash mumkin» (Kimi; README ham shunday degan) | ♻️ | `server/xp.ts`: server har hodisani bir marta qabul qiladi, manba va kun chegarasi bor. README tuzatildi |
| 8 | «Telegram Mini App'ga aylantiring» (Kimi) | ♻️ | Bot allaqachon `web_app` tugmalari bilan ishlaydi |
| 9 | Server joylashuvi va maxfiylik siyosati ziddiyatda (ChatGPT) | ✅👤 | Siyosat «serverlar Yevropada» deydi, arxitektura hujjatida «sfo (AQSh)da qolish» (A11). Production regionni tekshira olmadim (Railway ulanishi yo'q). **Egasi:** Railway'da regionni ko'rib, siyosatni moslashtiring |
| 10 | Zaxira nusxa shu volume'da (ChatGPT, DeepSeek) | ✅👤 | Kod off-site S3 yuklashni qo'llaydi (`BACKUP_S3_*`, `server/offsite.ts`). Production'da yoqilganini bilmayman. **Egasi:** tekshirib, `runbooks/backup-restore.md` bo'yicha yoqing |
| 11 | Bepul foydalanuvchilar uchun global kunlik ovoz limiti yo'q (ChatGPT) | ✅👤 | `LIVE_FREE_GLOBAL_DAILY_MINUTES` standarti 0 = cheksiz. Shaxsiy limit bor. **Egasi:** Admin/Railway'da qiymat bering (masalan, 300 daq/kun) |
| 12 | VIP tarifida marja ~34% (ChatGPT) | ✅👤 | Hisob to'g'ri: 450 daq × $0,058 ≈ $26. Narx o'zgarmaydi (egasi qoidasi); P95 foydalanishni kuzatib borish va jonli xarajatni nazorat qilish |
| 13 | Pullik dars kontenti frontend bundle'da (ChatGPT) | ✅ | `TECHNICAL_ARCHITECTURE` C2 da ma'lum. Mock javoblari serverda. Biznes ta'siri past; keyin darslarni serverdan berish (P2) |
| 14 | Telefon raqami SMS bilan tasdiqlanmaydi (ChatGPT) | ✅👤 | `server/credentials.ts` da ochiq yozilgan; Telegram orqali tiklash bor. SMS provayder — egasi qarori |
| 15 | GitHub CI ishlamayapti (DeepSeek, ChatGPT) | ✅👤 | Hisob to'lovi sababli. Testlar qo'lda o'tkaziladi (har PR'da bajarilmoqda) |
| 16 | Jonli ovoz uchun zaxira provayder yo'q (DeepSeek, Kimi) | ✅👤 | Gemini kvotasi hozir ham tugagan (429). Qaror: to'lov rejimi yoki DeepSeek zaxirasi |
| 17 | O'zbekcha neyron ovoz yo'q (DeepSeek, Kimi) | ✅👤 | README'da ochiq cheklov. TTS provayderi va o'zbek ovozi — egasi qarori |
| 18 | SQLite va bitta server (ChatGPT) | ✅ | Hozir qayta yozish shart emas (ChatGPT o'zi ham shunday degan). PostgreSQL — ko'p instance yoki lock paydo bo'lganda |
| 19 | Asosiy JS bo'lagi katta (DeepSeek) | ⚠️ | Asosiy bo'lak ~225 KB (gzip), dars kontenti alohida bo'laklarda (~1 MB gzip) dars ochilganda yuklanadi. P2: dars ma'lumotlarini bo'laklash |
| 20 | `bandly.*` kalitlari qolgan (DeepSeek, Kimi) | ✅ | Texnik qarz. Migratsiya o'quvchi progressini yo'qotish xavfi tufayli shoshilmasdan, ko'chirish skripti bilan |
| 21 | Kontent ona tili tekshiruvidan o'tmagan (DeepSeek, ChatGPT) | ✅👤 | STATUS #8. Korrektor kerak (egasi) |

### Biznes va strategiya (4 AI ning umumiy fikri)

| # | G'oya | Konsensus | Bizga foydasi |
|---|---|---|---|
| A | Fokus: IELTS + CEFR + General English asosiy sotiladigan mahsulot | 4/4 | Yuqori. Marketing va landing shu yo'nalishda; boshqa tillar «qo'shimcha kuch» sifatida |
| B | To'lov: Click/Payme/Uzum merchant | 3/4 | Eng yuqori. STATUS #1 (egasi: shartnoma). Bu 3% → 30% o'tkazish uchun asosiy ish |
| C | O'quv markazlari uchun B2B pilot | 3/4 | Yuqori. STATUS #9; guruh va hisobot kodda bor. Narxlar — faqat pilot gipotezasi (15–25 ming so'm/o'quvchi), egasi qarori |
| D | Diagnostika → xato → mos dars → qayta tekshirish sikli («3 xato → 3 dars») | 4/4 | Eng yuqori mahsulot ishi, D7 retention uchun. STATUS #4 |
| E | Ijtimoiy isbot: natijalarni raqamlarda ko'rsatish | 4/4 | Yuqori; foydalanuvchi o'sishi (boshlang'ich va hozirgi mock) kartochkasi |
| F | Ro'yxatdan oldin qiymat berish («aha» lahzasi) | 3/4 | O'rta. Mehmon daraja testini hozir ham ko'radi (Kimi qisman adashgan); bepul darslarni mehmonga ochish — tajriba qilib ko'rish (egasi qarori) |
| G | AI xarajatini tushumning 20–25% ida ushlash | 2/4 | Yuqori. #11 va #12 |
| H | «AI + jonli repetitor» marketplace | 2/4 | Yangi biznes modeli: **hozir qo'shilmaydi** (egasi qoidasi). Keyingi rejada |
| I | Brendni qayta nomlash (DeepSeek) | 1/4 | **Rad etildi**: nom 2026-11-21 da egasi tomonidan tanlangan; sarlavhada «ingliz tili va imtihonlar» pozitsiyasi bor |

### Tekshirilmagan ma'lumotlar

Quyidagilar tashqi manbalardan olingan, men ularni mustaqil tasdiqlay olmadim: raqobatchi narxlari (MockCenter, Karvon, Scorify, CEFR AI, Ustozim, Englify), IT eksport raqamlari, imtihon qatnashchilari soni, «72% o'zlashtirish oshdi», Kimi'ning WeCan/Engoo.uz taqqoslashi, ChatGPT'ning 3-dekabr tarixiy ko'rsatkichlari (1 287 foydalanuvchi, 2 to'lov, D7 3,6%) — bular ichki auditdan, yangi admin eksporti bilan qayta tekshirilishi kerak. Qaror qabul qilishdan oldin narxlarni raqobatchi saytlaridan qo'lda tekshiring.

## 3. Shu PR'da joriy etilgan

1. To'lov xatosida soxta email o'rniga ishlaydigan yordam tugmasi.
2. README ovoz, AI ustoz va XP bo'yicha to'g'rilandi.
3. Starter tarifiga turk tili qo'shildi, «20 + 20» tushunarli bo'ldi (5 tilga tarjima bilan).
4. `docs/STATUS.md`: egasi qarorlari kerak bo'lgan P0 ishlar qo'shildi.

## 4. Keyingi ishlar (ustuvorlik bo'yicha)

**Egasi qarorlari (tez, kod yozmasdan):**
1. Railway regionini tekshirib, maxfiylik siyosatini haqiqatga moslashtirish.
2. `LIVE_FREE_GLOBAL_DAILY_MINUTES` ni belgilash.
3. Off-site backup yoqilganini tasdiqlash.
4. Rasmiy support email (ixtiyoriy; yordam chati ishlayapti).
5. Gemini to'lov rejimi yoki zaxira provayder.
6. Click/Payme/Uzum shartnomasi.

**Dasturchi ishlari:**
1. «3 xato → 3 dars» sikli va shaxsiy reja (D7 retention).
2. O'sish isboti kartochkasi (boshlang'ich va hozirgi natija).
3. Landing va marketingni IELTS/CEFR + General English markaziga qaratish.
4. Dars ma'lumotlarini bo'laklash (mobil tezlik), keyin server tomonidan berish.
5. `bandly.*` kalitlarini xavfsiz ko'chirish.

**90 kunlik maqsadlar (ChatGPT taklifi, kuzatish uchun):** D7 retention 3,6% → 12–15%; ro'yxatdan to'lovgacha 0,155% → 1,5%; to'lov oynasidan to'lovgacha ~3% → 30%; AI xarajati tushumning 20–25% idan oshmasin.
