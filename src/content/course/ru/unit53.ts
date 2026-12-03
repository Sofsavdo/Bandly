import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT53: LangModule = {
  id: 'ru.u53', titleUz: '53-unit: Yangiliklar va xabarlar', descUz: 'Qisqa yangilik, ob-havo prognozi va eshitgan xabarni boshqaga aytib berish.',
  lessons: [
    mk({
      id: 'ru.u53l1', titleUz: 'Yangiliklar', canDoUz: 'qisqa yangilikdagi asosiy faktni tushuna olasiz',
      blocks: [{ title: 'Но́вости', body: ['но́вости — yangiliklar, по да́нным — ma’lumotlarga ko‘ra, вы́росли — oshdi, сни́зилась — kamaydi, произошла́ ава́рия — avariya yuz berdi.', 'Це́ны вы́росли — Narxlar oshdi. Два челове́ка пострада́ли — Ikki kishi jabrlandi.'] }],
      cards: [["но'вости", 'yangiliklar'], ["по да'нным", 'ma’lumotlarga ko‘ra'], ["це'ны", 'narxlar'], ["вы'росли", 'oshdi'], ["Це'ны вы'росли.", 'Narxlar oshdi.'], ["безрабо'тица", 'ishsizlik'], ["сни'зилась", 'kamaydi'], ["Безрабо'тица сни'зилась.", 'Ishsizlik kamaydi.'], ["ава'рия", 'avariya'], ["на тра'ссе", 'trassada'], ["произошла'", 'yuz berdi'], ["На тра'ссе произошла' ава'рия.", 'Trassada avariya yuz berdi.'], ["пострада'ли", 'jabrlandi (ko‘plik)'], ["Два челове'ка пострада'ли.", 'Ikki kishi jabrlandi.'], ["Ты смотре'л но'вости?", 'Yangiliklarni ko‘rdingmi?'], ["Ужа'сно!", 'Dahshat!']],
      sentences: [["Це'ны вы'росли.", ["Це'ны", "вы'росли."], 'Narxlar oshdi.'], ["На тра'ссе произошла' ава'рия.", ["На", "тра'ссе", "произошла'", "ава'рия."], 'Trassada avariya yuz berdi.']],
      dialog: [['A', "Ты смотре'л но'вости?", 'Yangiliklarni ko‘rdingmi?'], ['B', "Да. На тра'ссе произошла' ава'рия.", 'Ha. Trassada avariya yuz berdi.'], ['A', "Ужа'сно!", 'Dahshat!'], ['B', "Два челове'ка пострада'ли.", 'Ikki kishi jabrlandi.']],
      writing: [['Ruscha «Narxlar oshdi» deb yozing', "Це'ны вы'росли"], ['Ruscha «Ishsizlik kamaydi» deb yozing', "Безрабо'тица сни'зилась"]],
    }),
    mk({
      id: 'ru.u53l2', titleUz: 'Ob-havo prognozi', canDoUz: 'ob-havo prognozini tushunib, nima qilishni bila olasiz',
      blocks: [{ title: 'Прогно́з пого́ды', body: ['ожида́ется — kutilmoqda, температу́ра опу́стится — harorat tushadi, си́льный ве́тер — kuchli shamol.', 'За́втра ожида́ется дождь — Ertaga yomg‘ir kutilmoqda. Води́тели, бу́дьте осторо́жны — Haydovchilar, ehtiyot bo‘ling.'] }],
      cards: [["прогно'з пого'ды", 'ob-havo prognozi'], ["слы'шал", 'eshitdi (erkak)'], ["Ты слы'шал прогно'з пого'ды?", 'Ob-havo prognozini eshitdingmi?'], ["ожида'ется", 'kutilmoqda'], ["За'втра ожида'ется дождь.", 'Ertaga yomg‘ir kutilmoqda.'], ["опу'стится", 'tushadi'], ["до нуля'", 'nolgacha'], ["Температу'ра опу'стится до нуля'.", 'Harorat nolgacha tushadi.'], ["Бу'дет хо'лодно?", 'Sovuq bo‘ladimi?'], ["води'тели", 'haydovchilar'], ["бу'дьте осторо'жны", 'ehtiyot bo‘ling'], ["Води'тели, бу'дьте осторо'жны.", 'Haydovchilar, ehtiyot bo‘ling.'], ["си'льный ве'тер", 'kuchli shamol']],
      sentences: [["За'втра ожида'ется дождь.", ["За'втра", "ожида'ется", "дождь."], 'Ertaga yomg‘ir kutilmoqda.'], ["Води'тели, бу'дьте осторо'жны.", ["Води'тели,", "бу'дьте", "осторо'жны."], 'Haydovchilar, ehtiyot bo‘ling.']],
      dialog: [['A', "Ты слы'шал прогно'з пого'ды?", 'Ob-havo prognozini eshitdingmi?'], ['B', "Да, за'втра ожида'ется дождь.", 'Ha, ertaga yomg‘ir kutilmoqda.'], ['A', "Бу'дет хо'лодно?", 'Sovuq bo‘ladimi?'], ['B', "Да, температу'ра опу'стится до нуля'.", 'Ha, harorat nolgacha tushadi.']],
      writing: [['Ruscha «Ertaga yomg‘ir kutilmoqda» deb yozing', "За'втра ожида'ется дождь"], ['Ruscha «Haydovchilar ehtiyot bo‘ling» deb yozing', "Води'тели, бу'дьте осторо'жны"]],
    }),
    mk({
      id: 'ru.u53l3', titleUz: 'Eshitgan xabarni aytib berish', canDoUz: '“deyishadi”, “yozishyapti” deb xabar yetkaza olasiz',
      blocks: [{ title: 'Говоря́т, что…', body: ['говоря́т, что … — … deyishadi, пи́шут, что … — … deb yozishyapti, я чита́л, что … — … ekanini o‘qidim.', 'Xabarni tekshirish: Э́то пра́вда? — Bu rostmi? На́до прове́рить — Tekshirish kerak.'] }],
      cards: [["говоря'т", 'deyishadi'], ["снег", 'qor'], ["Говоря'т, что за'втра бу'дет снег.", 'Ertaga qor yog‘adi deyishadi.'], ["чита'л", 'o‘qidim (erkak)'], ["Я чита'л, что це'ны вы'росли.", 'Narxlar oshgani haqida o‘qidim.'], ["пи'шут", 'yozishyapti'], ["зарпла'ты", 'maoshlar'], ["повы'сят", 'oshirishadi'], ["Пи'шут, что зарпла'ты повы'сят.", 'Maoshlarni oshirishadi deb yozishyapti.'], ["пра'вда", 'rost, haqiqat'], ["Э'то пра'вда?", 'Bu rostmi?'], ["на'до", 'kerak'], ["прове'рить", 'tekshirmoq'], ["Не зна'ю, на'до прове'рить.", 'Bilmayman, tekshirish kerak.']],
      sentences: [["Э'то пра'вда?", ["Э'то", "пра'вда?"], 'Bu rostmi?'], ["Говоря'т, что за'втра бу'дет снег.", ["Говоря'т,", "что", "за'втра", "бу'дет", "снег."], 'Ertaga qor yog‘adi deyishadi.']],
      dialog: [['A', "Говоря'т, что за'втра бу'дет снег.", 'Ertaga qor yog‘adi deyishadi.'], ['B', "Э'то пра'вда?", 'Bu rostmi?'], ['A', "Да. И пи'шут, что зарпла'ты повы'сят.", 'Ha. Maoshlarni oshirishadi deb ham yozishyapti.'], ['B', "Не зна'ю, на'до прове'рить.", 'Bilmayman, tekshirish kerak.']],
      writing: [['Ruscha «Bu rostmi» deb yozing', "Э'то пра'вда"], ['Ruscha «Ertaga qor yog‘adi deyishadi» deb yozing', "Говоря'т, что за'втра бу'дет снег"]],
    }),
  ],
};
