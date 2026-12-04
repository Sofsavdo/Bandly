import type { ArticleBody } from './types';

// Boshqa tillar bo'yicha maqolalar (koreys, nemis, turk, rus). Faktlar: rasmiy tashkilotlar sahifalari va jo'natuvchi agentliklar qo'llanmalari (2025–2026).
export const LANGS_UZ: Record<string, ArticleBody> = {
  'koreys-tilini-noldan-oqish': {
    title: 'Koreys tilini noldan o‘rganish: Hangul’dan B2 gacha yo‘l xaritasi',
    desc: 'Koreys tilini qayerdan boshlash: Hangul alifbosi, talaffuz qoidalari, birinchi grammatika va so‘zlar. A1 dan B2 gacha bosqichma-bosqich reja.',
    intro: 'Koreys tili o‘zbek tilida so‘zlashuvchilar uchun kutilganidan osonroq: gap tartibi bir xil (ega — to‘ldiruvchi — fe’l), qo‘shimchalar so‘z oxiriga qo‘shiladi. Eng katta to‘siq — yangi alifbo, lekin Hangul bir necha kunda o‘rganiladi.',
    secs: [
      ['1-qadam: Hangul alifbosi', 'Hangul 14 ta asosiy undosh va 10 ta asosiy unlidan iborat. Harflar bo‘g‘in bloklariga yig‘iladi: ㄱ + ㅏ = 가. Bir haftada o‘qishni o‘rganish mumkin, agar har kuni 15–20 daqiqa mashq qilsangiz.', 'Muhimi — harfni ovoz bilan birga o‘rganish: ㄱ, ㅋ va ㄲ uch xil eshitiladi, buni faqat tinglab farqlaysiz.'],
      ['2-qadam: talaffuz qoidalari', 'Koreyscha yozilishi va o‘qilishi har doim bir xil emas: 한국어 [hanguko] deb o‘qiladi (bog‘lanish), 감사합니다 [kamsahamnida] (burunlashish). Bu qoidalarni so‘z bilan birga eshitib o‘rganing.', 'Darslarda har bir so‘zning o‘zbekcha o‘qilishi va ona tilida so‘zlashuvchining ovozi bo‘lsa, xatolar kamayadi.'],
      ['3-qadam: A1–A2 — kundalik va ish tili', 'Birinchi oylarda tanishuv, raqamlar, vaqt, xarid, yo‘l va ish joyidagi ko‘rsatmalarni o‘rganing. Muloyim shakl -아요/어요 va o‘tgan zamon -았/었어요 eng ko‘p ishlatiladi.', 'Har kuni yangi so‘zlarni takrorlash (oraliqli takrorlash) — bir haftada o‘rganganni unutmaslikning eng samarali usuli.'],
      ['4-qadam: B1–B2 — fikr bildirish va rasmiy til', 'B1 da sabab (-기 때문에), ko‘chirma gap (-다고 해요), taxmin (-는 것 같아요) qoliplari keladi. B2 da rasmiy uslub (-습니다), e’lon va maqolalarni tushunish, ish joyida hisobot berish o‘rganiladi.', 'Sellzen’da koreys kursi Hangul’dan B2 gacha: har darsda tinglash, o‘qish, gapirish va yozish mashqlari, grammatika ma’lumotnomasi va EPS-TOPIK mashq testi bor.'],
    ],
    faq: [['Koreys tilini o‘rganish qancha vaqt oladi?', 'Har kuni 20–30 daqiqa shug‘ullansangiz, A2 ga taxminan 6–8 oyda, B1 ga 1 yildan ko‘proq vaqtda yetish mumkin. Bu shaxsiy tezlikka bog‘liq.'], ['Hangul’ni bilmasdan boshlasa bo‘ladimi?', 'Yo‘q, birinchi navbatda Hangul’ni o‘rganing: lotin harflaridagi “transkripsiya” talaffuzni buzadi.']],
  },
  'eps-topik-imtihoni-formati': {
    title: 'EPS-TOPIK imtihoni: format, ball va tayyorgarlik bo‘yicha qo‘llanma',
    desc: 'EPS-TOPIK — Koreyada ishlash uchun koreys tili imtihoni. Hozirgi kompyuter/planshet (UBT) formati, bo‘limlar, ball va tayyorlanish rejasi.',
    intro: 'EPS-TOPIK — Koreyaning Ishga ruxsat tizimi (EPS) bo‘yicha ishga ketmoqchi bo‘lganlar topshiradigan koreys tili imtihoni. Uni Koreya inson resurslarini rivojlantirish xizmati (HRD Korea) o‘tkazadi, O‘zbekistonda esa ro‘yxatga olish Tashqi mehnat migratsiyasi agentligi orqali bo‘ladi.',
    secs: [
      ['Imtihon formati', 'Imtihon kompyuter yoki planshetda (CBT/UBT) o‘tkaziladi. Jo‘natuvchi davlatlar agentliklarining 2025 yilgi qo‘llanmalariga ko‘ra: tinglash — 20 savol, o‘qish — 20 savol, jami 40 savol va 50 daqiqa. Hamma savollar 4 variantli.', 'Har bir bo‘lim 100 ballgacha, jami 200 ball. Rasmiy talablar har yili e’lon qilinadi — topshirishdan oldin agentlik saytini tekshiring.'],
      ['Ball va tanlov', 'EPS-TOPIK’da yuqori ball tanlovda ustunlik beradi, lekin yakuniy tanlov kvota, soha va ko‘nikma testiga ham bog‘liq. 2026 yilda O‘zbekistonda ishlab chiqarish va xizmat sohalari uchun 8 mingdan ortiq nomzod ro‘yxatdan o‘tdi.', 'Ya’ni “o‘tish” yetarli emas: imkon qadar yuqori ball olishga harakat qiling.'],
      ['Nimalar so‘raladi', 'Tinglashda: rasmga mos so‘z, qisqa suhbat, ish joyidagi ko‘rsatma va e’lonlar. O‘qishda: belgilar va ogohlantirishlar, jadval, e’lon, qisqa matn va asosiy fikr.', 'So‘zlar asosan kundalik hayot, ish joyi, xavfsizlik, asbob-uskunalar va Koreyadagi hayot mavzularidan.'],
      ['Tayyorgarlik rejasi', 'Avval Hangul va A1–A2 darajasini to‘liq o‘zlashtiring, keyin har hafta mashq testi yeching va xatolaringizni tahlil qiling. Tinglashga ko‘proq vaqt ajrating — u ko‘pchilik uchun qiyinroq bo‘lim.', 'Sellzen’dagi EPS-TOPIK mashq testi ham 20 + 20 savoldan iborat va savollar siz o‘tgan darslardan tuziladi; natijada taxminiy ball (200 dan) va zaif bo‘lim ko‘rsatiladi.'],
    ],
    faq: [['EPS-TOPIK va TOPIK bir xilmi?', 'Yo‘q. TOPIK — umumiy koreys tili sertifikati (o‘qish va boshqa maqsadlar uchun), EPS-TOPIK esa faqat EPS tizimi orqali ishlash uchun.'], ['Imtihonga qancha vaqt tayyorlanish kerak?', 'Noldan boshlasangiz, odatda kamida 4–6 oy muntazam mashq kerak bo‘ladi.']],
  },
  'nemis-tilini-noldan-b2-gacha': {
    title: 'Nemis tilini noldan B2 gacha o‘rganish: bosqichlar va maslahatlar',
    desc: 'Nemis tilini qanday boshlash: artikllar, fe’l o‘rni, kelishiklar. A1 dan B2 gacha reja, imtihonlar va kundalik mashq usullari.',
    intro: 'Nemis tili Germaniya, Avstriya va Shveytsariyada ishlash va o‘qish uchun kerak. Uning asosiy qiyinchiliklari — artikllar (der, die, das), gapdagi fe’l o‘rni va kelishiklar. To‘g‘ri tartibda o‘rgansangiz, ular tizimli va mantiqiy.',
    secs: [
      ['A1: poydevor', 'Talaffuz (ä, ö, ü, ch, ß), tanishuv, raqamlar, vaqt, oila va xarid. Har bir otni artikli bilan yod oling: der Tisch, die Tür, das Fenster — keyin o‘zgartirish qiyin bo‘ladi.', 'Fe’l gapda ikkinchi o‘rinda turadi: Heute gehe ich zur Arbeit.'],
      ['A2: kundalik hayot', 'O‘tgan zamon (Perfekt: ich habe gearbeitet), Dativ, sabab va shart (weil, wenn), shifokor, uy-joy va ish. A2 dan keyin oddiy suhbat va xatlarni tushunasiz.', 'Ko‘p kasb yo‘nalishlarida A2 — minimal boshlang‘ich talab.'],
      ['B1: mustaqil foydalanuvchi', 'Präteritum, Relativsätze, Passiv, Konjunktiv II (ich würde, ich hätte). B1 — ko‘p ish va migratsiya dasturlarida eng ko‘p so‘raladigan daraja.', 'Bu bosqichda rasmiy xat, e’lon va ish suhbatlarini mashq qiling.'],
      ['B2: ishonchli muloqot', 'O‘tmishdagi shart (hätte gemacht), o‘zlashtirma gap (Konjunktiv I), murakkab bog‘lovchilar (je … desto), rasmiy uslub va bahs. B2 — tibbiyot va ko‘plab malakali kasblarda so‘raladigan daraja.', 'Sellzen’da nemis kursi noldan B2 gacha, shuningdek hamshiralik, qurilish, haydovchilik va mehmonxona kasb modullari bor.'],
    ],
    faq: [['Artikllarni qanday eslab qolish mumkin?', 'Otni doim artikli bilan o‘rganing va rang bilan belgilang (der — ko‘k, die — qizil, das — yashil). Ba’zi qo‘shimchalar yordam beradi: -ung, -heit, -keit doim die.'], ['B1 ga qancha vaqtda yetish mumkin?', 'Muntazam o‘qisangiz, odatda 9–12 oy. Intensiv kurslarda tezroq.']],
  },
  'germaniyada-ishlash-uchun-nemis-tili': {
    title: 'Germaniyada ishlash uchun nemis tili: B1, B2 va Goethe imtihoni',
    desc: 'Germaniyada ishlash uchun qaysi daraja kerak, Goethe-Zertifikat B1/B2 qanday tuzilgan va O‘zbekiston–Germaniya migratsiya kelishuvi nimani o‘zgartirdi.',
    intro: 'O‘zbekiston va Germaniya 2024 yil 15 sentyabrda migratsiya va mobillik bo‘yicha kelishuv imzoladi; u 2025 yil 5 martda kuchga kirdi. Shundan so‘ng hamshiralar va boshqa mutaxassislarni tashkiliy ravishda ishga yuborish dasturlari boshlandi. Ularning deyarli barchasida asosiy shart — nemis tili.',
    secs: [
      ['Qaysi daraja kerak', 'Talab ish beruvchi va dasturga qarab farq qiladi. Hamshiralik dasturlarida ko‘pincha kamida B1 so‘raladi, ba’zi ish beruvchilar B1 dan B2 gacha bo‘lgan kursni o‘zlari to‘laydi. Kasbni to‘liq tan oldirish uchun odatda B2 kerak bo‘ladi.', 'Aniq talabni har doim konkret dastur yoki ish beruvchidan bilib oling.'],
      ['Goethe-Zertifikat B2 tuzilishi', 'Imtihon 4 moduldan iborat: o‘qish (65 daqiqa), tinglash (taxminan 40 daqiqa), yozish (75 daqiqa: forumga fikr va rasmiy xabar) va gapirish (15 daqiqa, juftlikda). Modullarni alohida yoki birga topshirish mumkin.', 'B1 ham xuddi shu 4 moduldan iborat, faqat topshiriqlar soddaroq.'],
      ['Imtihonda nima muhim', 'Yozishda rasmiy uslub: Sehr geehrte Damen und Herren, Mit freundlichen Grüßen. Gapirishda fikrni asoslash: Meiner Meinung nach …, einerseits … andererseits. O‘qishda — matnning asosiy fikri va tafsilotini ajratish.', 'Kasb tili (hamshiralik, smena topshirish, hujjatlashtirish) imtihonda so‘ralmasa ham, ishda birinchi kundan kerak bo‘ladi.'],
      ['Tayyorgarlik', 'A1–A2 ni puxta o‘zlashtiring, keyin B1 grammatikasi va rasmiy xatlarga o‘ting. Har kuni tinglang va gapiring — eng ko‘p ball yo‘qotiladigan joy aynan shu.', 'Sellzen’da nemis kursi B2 gacha, B1 va B2 o‘qish modullari rasmiy xat, e’lon va maqolalar asosida tuzilgan.'],
    ],
    faq: [['Goethe sertifikati qancha muddat amal qiladi?', 'Sertifikatning o‘zida muddat ko‘rsatilmaydi, lekin ko‘p ish beruvchi va idoralar so‘nggi 1–2 yil ichida olinganini so‘raydi.'], ['Faqat B1 bilan Germaniyada ishlasa bo‘ladimi?', 'Ba’zi dasturlarda ha, lekin ko‘pincha ish davomida B2 gacha o‘qishni davom ettirish talab qilinadi.']],
  },
  'turk-tilini-oqish-ozbeklar-uchun': {
    title: 'Turk tilini o‘rganish: o‘zbek tilida so‘zlashuvchilar uchun qo‘llanma',
    desc: 'Turk tili o‘zbek tiliga qanchalik yaqin, qayerdan boshlash, qaysi qoidalarga e’tibor berish va TYS sertifikati haqida.',
    intro: 'Turk va o‘zbek tillari bir oiladan: ikkalasida ham qo‘shimchalar so‘z oxiriga qo‘shiladi, fe’l gap oxirida keladi va unli uyg‘unligi bor. Shuning uchun o‘zbeklar turk tilini boshqa tillarga qaraganda tezroq o‘rganadi — lekin “o‘xshash” so‘zlarning ma’nosi ba’zan boshqacha.',
    secs: [
      ['Alifbo va talaffuz', 'Turk alifbosi lotin yozuvida, 29 harf. O‘zbekchadan farqli harflar: c [j], ç [ch], ş [sh], ğ (yumshoq g, ko‘pincha o‘qilmaydi), ı (orqa qator i), ö va ü.', 'Bir necha kunda o‘qishni o‘rganasiz; asosiy ish — tinglab, talaffuzni to‘g‘rilash.'],
      ['Unli uyg‘unligi', 'Qo‘shimcha o‘zakning oxirgi unlisiga moslashadi: ev-ler (uylar), okul-lar (maktablar); gel-iyor-um, oku-yor-um. Bu qoida o‘zbek tilida qisman bor, turk tilida esa qat’iy.', 'Qoidani jadvaldan yod olmasdan, ko‘p misol eshitib o‘zlashtirish osonroq.'],
      ['“Soxta do‘st” so‘zlar', 'Ba’zi so‘zlar o‘xshaydi, lekin ma’nosi farq qiladi: turkcha “bakmak” — qaramoq (o‘zbekcha “boqmoq” emas), “sağ” — o‘ng tomon yoki tirik, “çalışmak” — ishlash ham, o‘qish va harakat qilish ham. Har yangi so‘zni gap ichida o‘rganing.', 'Turk teleseriallari va yangiliklari — tinglashni rivojlantirishning qulay manbai.'],
      ['Sertifikat: TYS', 'Yunus Emre instituti o‘tkazadigan Türkçe Yeterlik Sınavı (TYS) o‘qish, tinglash, yozish va gapirishni CEFR bo‘yicha baholaydi; natijaga qarab B2 yoki C1 sertifikati beriladi. Imtihon uch sessiyadan iborat, gapirish yakka tartibda.', 'Sellzen’da turk kursi alifbodan B2 gacha: har bir unitda madaniyat haqida “Bilasizmi?” bloki va rasmiy uslub darslari bor.'],
    ],
    faq: [['Turk tilini o‘rganish qancha vaqt oladi?', 'O‘zbek tilida so‘zlashuvchilar odatda A2 ga 3–4 oyda, B1 ga 8–10 oyda yetadi (kuniga 20–30 daqiqa bilan).'], ['TYS natijasi qancha amal qiladi?', 'Odatda ikki yil; aniq muddatni imtihon e’lonidan tekshiring.']],
  },
  'rus-tilini-erkin-gapirish': {
    title: 'Rus tilida erkin gapirish: kelishiklar, urg‘u va kundalik nutq',
    desc: 'Rus tilini noldan qanday o‘rganish: kirill alifbosi, urg‘u, kelishiklar va fe’l turlari. A1 dan B2 gacha reja va TRKI sertifikati haqida.',
    intro: 'Ko‘pchilik rus tilini tushunadi, lekin gapirishga qiynaladi: kelishik qo‘shimchalari, urg‘u va fe’l turlari xato qilishga majbur qiladi. Bu qiyinchiliklarni bosqichma-bosqich o‘rganish mumkin.',
    secs: [
      ['Kirill alifbosi va urg‘u', 'Kirill alifbosini bir haftada o‘rganish mumkin. Eng muhimi — urg‘u: u yozuvda belgilanmaydi, lekin so‘zning o‘qilishini o‘zgartiradi (молоко́ — [malako]). Yangi so‘zni doim urg‘usi bilan o‘rganing.', 'Darslarda urg‘u belgisi (á) va ona tilida so‘zlashuvchining ovozi bo‘lishi juda foydali.'],
      ['Kelishiklar', 'Rus tilida 6 ta kelishik bor va qo‘shimcha otning jinsiga bog‘liq. Hammasini birdaniga emas, vaziyat bo‘yicha o‘rganing: “у меня нет …” (qaratqich), “я иду в …” (tushum), “я живу в …” (old ko‘makchi).', 'Tayyor iboralarni yod olish — kelishiklarni “his qilish”ning tezroq yo‘li.'],
      ['Fe’l turlari', 'Har bir fe’lning ikki turi bor: tugallanmagan (делать) va tugallangan (сделать). Birinchisi jarayon va takrorni, ikkinchisi natijani bildiradi.', 'B1–B2 da ravishdosh (делая, сделав) va sifatdosh (работающий, подписанный) qo‘shiladi — rasmiy matnda ular juda ko‘p.'],
      ['Sertifikat va daraja', 'Rus tilining xalqaro sertifikati — TRKI (TORFL). B1 (TRKI-1) darajasida beshta subtest bor: leksika va grammatika, o‘qish, tinglash, yozish va gapirish.', 'Sellzen’da rus kursi kirill alifbosidan B2 gacha: har bir so‘zda urg‘u belgisi, ovozli mashqlar va gapirishni tekshirish bor.'],
    ],
    faq: [['Rus tilini tushunaman, lekin gapira olmayman — nima qilish kerak?', 'Har kuni qisqa iboralarni ovoz chiqarib takrorlang va javob berishni mashq qiling: tushunish va gapirish — alohida ko‘nikmalar.'], ['Kelishiklarni yod olish shartmi?', 'Jadvalni bilish foydali, lekin amalda tayyor iboralar va ko‘p tinglash tezroq natija beradi.']],
  },
};
