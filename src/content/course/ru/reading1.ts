import type { LangModule } from '../../../lang/types';
import { mk } from './make';

/** A1 o'qish va tinglash: narx, o'zi haqida, kun tartibi (lug'at oldingi A1 darslaridan). */
export const READ1: LangModule = {
  id: 'ru.r1', titleUz: 'O‘qish va tinglash (A1)', descUz: 'Birinchi matnlar: narx yozuvi, o‘zi haqida, kun tartibi. O‘qing yoki eshiting va savolga javob bering.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.r1l1', titleUz: 'Narx va do‘kon yozuvlari', canDoUz: 'do‘kondagi narx yozuvi va qisqa e’lonni o‘qib, narx va ish vaqtini topa olasiz',
      blocks: [
        { title: 'Narx yozuvi', body: ['Narx yozuvida mahsulot va raqam bo‘ladi: Хлеб — со́рок рубле́й. Faqat shu ikkisini toping.', 'Savolga javob berishdan oldin matnni bir marta o‘qing, bir marta eshiting.'] },
      ],
      cards: [["Хлеб - со'рок рубле'й.", 'Non — qirq rubl.'], ["Молоко' - сто рубле'й.", 'Sut — yuz rubl.'], ["Сок - сто пятьдеся'т рубле'й.", 'Sharbat — bir yuz ellik rubl.'], ["Магази'н откры'т.", 'Do‘kon ochiq.'], ["Сего'дня выходно'й.", 'Bugun dam olish kuni.'], ["Ка'сса там.", 'Kassa u yerda.'], ["Э'то дёшево.", 'Bu arzon.'], ["Здесь рис и сыр.", 'Bu yerda guruch va pishloq bor.']],
      sentences: [["Хлеб — со'рок рубле'й.", ['Хлеб', '—', "со'рок", "рубле'й."], 'Non — qirq rubl.'], ["Магази'н откры'т, ка'сса там.", ["Магази'н", "откры'т,", "ка'сса", 'там.'], 'Do‘kon ochiq, kassa u yerda.']],
      dialog: [['A', "Ско'лько сто'ит хлеб?", 'Non qancha turadi?'], ['B', "Хлеб - со'рок рубле'й.", 'Non — qirq rubl.'], ['A', "А молоко'?", 'Sut-chi?'], ['B', "Молоко' — сто рубле'й. Ка'сса там.", 'Sut — yuz rubl. Kassa u yerda.']],
      passages: [
        ["Хлеб — со'рок рубле'й. Молоко' — сто рубле'й.", 'Non — qirq rubl. Sut — yuz rubl.', 'Sut qancha turadi?', ['Yuz rubl', 'Qirq rubl', 'Ikki yuz rubl', 'Besh rubl'], 0],
        ["Магази'н откры'т. Ка'сса там.", 'Do‘kon ochiq. Kassa u yerda.', 'Kassa qayerda?', ['U yerda', 'Bu yerda', 'Uyda', 'Ko‘chada'], 0],
        ["Сего'дня выходно'й. Магази'н закры'т.", 'Bugun dam olish kuni. Do‘kon yopiq.', 'Do‘kon qanday?', ['Yopiq', 'Ochiq', 'Katta', 'Arzon'], 0],
        ["Сок — сто пятьдеся'т рубле'й. Э'то до'рого.", 'Sharbat — bir yuz ellik rubl. Bu qimmat.', 'Sharbat haqida nima deyilgan?', ['Qimmat', 'Arzon', 'Yangi', 'Sovuq'], 0],
        ["Здесь рис, сыр и чай. Всё дёшево.", 'Bu yerda guruch, pishloq va choy bor. Hammasi arzon.', 'Bu yerda nima arzon?', ['Hammasi', 'Faqat guruch', 'Faqat pishloq', 'Hech narsa'], 0],
      ],
      writing: [['Ruscha «Non — qirq rubl» deb yozing', "Хлеб - со'рок рубле'й"], ['Ruscha «Do‘kon ochiq» deb yozing', "Магази'н откры'т"], ['Ruscha «Bu arzon» deb yozing', "Э'то дёшево"]],
    }),
    mk({
      id: 'ru.r1l2', titleUz: 'O‘zi haqida: ism, yosh, oila', canDoUz: 'o‘zi haqida 3–4 gapli matnni (ism, yosh, kasb, oila) o‘qib yoki eshitib tushunasiz',
      blocks: [
        { title: 'Tanishuv matni', body: ['Odatda tartib: ism → yosh → kasb → oila. Savol berishdan oldin shu to‘rt ma’lumotni toping.', 'Siz bunday gaplarni 1–3-unitlarda o‘rgandingiz — endi matn bo‘lib o‘qiymiz.'] },
      ],
      cards: [["Меня' зову'т А'нна.", 'Mening ismim Anna.'], ["Мне два'дцать лет.", 'Men yigirma yoshdaman.'], ["Я студе'нтка.", 'Men talabaman (qiz).'], ["У меня' есть брат и сестра'.", 'Mening akam va singlim bor.'], ["Мой брат - строи'тель.", 'Mening akam — quruvchi.'], ["Мы живём в Ташке'нте.", 'Biz Toshkentda yashaymiz.'], ["Мою' ма'му зову'т Ма'рия.", 'Onamning ismi Mariya.'], ["Э'то мой друг.", 'Bu mening do‘stim.']],
      sentences: [["Меня' зову'т А'нна, мне два'дцать лет.", ['Меня\'', "зову'т", "А'нна,", 'мне', "два'дцать", 'лет.'], 'Mening ismim Anna, men yigirma yoshdaman.'], ["Мой брат — строи'тель.", ['Мой', 'брат', '—', "строи'тель."], 'Mening akam — quruvchi.']],
      dialog: [['A', "Как вас зову'т?", 'Ismingiz nima?'], ['B', "Меня' зову'т А'нна. Мне два'дцать лет.", 'Mening ismim Anna. Men yigirma yoshdaman.'], ['A', "Вы студе'нтка?", 'Siz talabamisiz?'], ['B', "Да. У меня' есть брат. Он строи'тель.", 'Ha. Mening akam bor. U quruvchi.']],
      passages: [
        ["Меня' зову'т А'нна. Мне два'дцать лет. Я студе'нтка.", 'Mening ismim Anna. Men yigirma yoshdaman. Men talabaman.', 'Anna necha yoshda?', ['20', '12', '25', '30'], 0],
        ["У меня' есть брат и сестра'. Мой брат — строи'тель.", 'Mening akam va singlim bor. Akam — quruvchi.', 'Akasi kim bo‘lib ishlaydi?', ['Quruvchi', 'Shifokor', 'O‘qituvchi', 'Haydovchi'], 0],
        ["Мы живём в Ташке'нте. Наш дом большо'й.", 'Biz Toshkentda yashaymiz. Bizning uy katta.', 'Ular qayerda yashaydi?', ['Toshkentda', 'Moskvada', 'Samarqandda', 'Buxoroda'], 0],
        ["Мою ма'му зову'т Ма'рия. Она' врач.", 'Mening onamning ismi Mariya. U shifokor.', 'Onasi kim?', ['Shifokor', 'Quruvchi', 'Talaba', 'Sotuvchi'], 0],
        ["Э'то мой друг. Ему' три'дцать лет. Он рабо'тает в банке.", 'Bu mening do‘stim. U o‘ttiz yoshda. U bankda ishlaydi.', 'Do‘st qayerda ishlaydi?', ['Bankda', 'Do‘konda', 'Maktabda', 'Kasalxonada'], 0],
      ],
      writing: [['Ruscha «Mening ismim Anna» deb yozing', "Меня' зову'т А'нна"], ['Ruscha «Mening akam — quruvchi» deb yozing', "Мой брат - строи'тель"], ['Ruscha «Biz Toshkentda yashaymiz» deb yozing', "Мы живём в Ташке'нте"]],
    }),
    mk({
      id: 'ru.r1l3', titleUz: 'Kun tartibi va shahar', canDoUz: 'kun tartibi va shahar haqidagi oddiy matnni o‘qib tushunasiz (ish, ovqat, yo‘l)',
      blocks: [
        { title: 'Kun tartibi matni', body: ['Vaqt tartibi bilan o‘qing: ertalab → kunduz → kechqurun. «У́тром», «днём», «ве́чером» so‘zlari kalit.', 'Kimning kun tartibi? «Я» — o‘zi haqida; «он» — boshqa kishi haqida. Shuni birinchi aniqlang.'] },
      ],
      cards: [["Я рабо'таю в магази'не.", 'Men do‘konda ishlayman.'], ["У'тром я за'втракаю до'ма.", 'Ertalab uyda nonushta qilaman.'], ["Я иду' на рабо'ту пешко'м.", 'Men ishga piyoda ketaman.'], ["Ве'чером я до'ма.", 'Kechqurun uydaman.'], ["Вокза'л далеко'.", 'Vokzal uzoqda.'], ["Банк ря'дом.", 'Bank yaqinda.'], ["Мой брат живёт далеко'.", 'Akam uzoqda yashaydi.'], ["Я чита'ю кни'гу.", 'Men kitob o‘qiyman.']],
      sentences: [["У'тром я за'втракаю до'ма.", ["У'тром", 'я', "за'втракаю", "до'ма."], 'Ertalab uyda nonushta qilaman.'], ["Я иду' на рабо'ту пешко'м.", ['Я', "иду'", 'на', "рабо'ту", "пешко'м."], 'Men ishga piyoda ketaman.']],
      dialog: [['A', "Где вы рабо'таете?", 'Qayerda ishlaysiz?'], ['B', "Я рабо'таю в магази'не. У'тром я иду' на рабо'ту пешко'м.", 'Men do‘konda ishlayman. Ertalab ishga piyoda ketaman.'], ['A', "А ве'чером?", 'Kechqurun-chi?'], ['B', "Ве'чером я до'ма.", 'Kechqurun uydaman.']],
      passages: [
        ["Я рабо'таю в магази'не. У'тром я иду' на рабо'ту пешко'м.", 'Men do‘konda ishlayman. Ertalab ishga piyoda ketaman.', 'U ishga qanday boradi?', ['Piyoda', 'Mashinada', 'Avtobusda', 'Metroda'], 0],
        ["У'тром я за'втракаю до'ма: хлеб, сыр и чай.", 'Ertalab uyda nonushta qilaman: non, pishloq va choy.', 'Nonushtada nima bor?', ['Non, pishloq va choy', 'Faqat sharbat', 'Go‘sht', 'Hech narsa'], 0],
        ["Банк ря'дом, а вокза'л далеко'.", 'Bank yaqinda, vokzal esa uzoqda.', 'Nima yaqin?', ['Bank', 'Vokzal', 'Aeroport', 'Bozor'], 0],
        ["Ве'чером я до'ма. Я чита'ю кни'гу.", 'Kechqurun uydaman. Kitob o‘qiyman.', 'Kechqurun u nima qiladi?', ['Kitob o‘qiydi', 'Ishlaydi', 'Futbol o‘ynaydi', 'Uxlaydi'], 0],
        ["Мой брат живёт далеко'. Он рабо'тает на за'воде.", 'Akam uzoqda yashaydi. U zavodda ishlaydi.', 'Akasi qayerda ishlaydi?', ['Zavodda', 'Do‘konda', 'Bankda', 'Maktabda'], 0],
      ],
      writing: [['Ruscha «Men do‘konda ishlayman» deb yozing', "Я рабо'таю в магази'не"], ['Ruscha «Bank yaqinda» deb yozing', "Банк ря'дом"], ['Ruscha «Kechqurun uydaman» deb yozing', "Ве'чером я до'ма"]],
    }),
  ],
};
