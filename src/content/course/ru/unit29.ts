import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT29: LangModule = {
  id: 'ru.u29', titleUz: '37-unit: Ish qidirish, suhbat va ish joyi', descUz: 'Vakansiya, rezyume, ish suhbati, shartnoma va ish joyidagi asosiy gaplar.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u29l1', titleUz: 'Вакансия, резюме, график', canDoUz: 'ish e’lonini o‘qiy olasiz va ish so‘rab murojaat qila olasiz: Я ищу́ рабо́ту, у меня́ есть о́пыт',
      blocks: [
        { title: 'Ish e’lonida nima bor', body: ['Ваканси́я — bo‘sh ish o‘rni. Резюме́ — qisqa tarjimai hol. Гра́фик — ish jadvali: «два че́рез два» — 2 kun ish, 2 kun dam. Сме́на — ish smenasi (kunduzgi, tungi).', 'Muloqot: Я ищу́ рабо́ту. У вас есть ваканси́я? У меня́ есть о́пыт. Вот моё резюме́.'] },
      ],
      cards: [["ваканси'я", 'bo‘sh ish o‘rni'], ["резюме'", 'rezyume'], ["гра'фик", 'ish jadvali'], ["сме'на", 'smena'], ["тре'буется", 'kerak (e’londa)'], ["Я ищу' рабо'ту.", 'Men ish qidiryapman.'], ["У вас есть ваканси'я?", 'Sizda bo‘sh ish o‘rni bormi?'], ["У меня' есть о'пыт.", 'Mening tajribam bor.'], ["Вот моё резюме'.", 'Mana mening rezyumem.'], ["два че'рез два", '2 kun ish, 2 kun dam']],
      sentences: [["Я ищу' рабо'ту.", ['Я', "ищу'", "рабо'ту."], 'Men ish qidiryapman.'], ["У вас есть ваканси'я?", ['У', 'вас', 'есть', "ваканси'я?"], 'Sizda bo‘sh ish o‘rni bormi?']],
      dialog: [['A', "Здра'вствуйте! Я ищу' рабо'ту. У вас есть ваканси'я?", 'Salom! Men ish qidiryapman. Sizda bo‘sh ish o‘rni bormi?'], ['B', "Да. Тре'буется продаве'ц. Како'й у вас о'пыт?", 'Ha. Sotuvchi kerak. Qanday tajribangiz bor?'], ['A', "У меня' есть о'пыт. Вот моё резюме'.", 'Tajribam bor. Mana rezyumem.'], ['B', "Хорошо'. Гра'фик — два че'рез два.", 'Yaxshi. Jadval — ikki kun ish, ikki kun dam.']],
      passages: [["Тре'буется продаве'ц. Гра'фик: два че'рез два. Зарпла'та — со'рок ты'сяч рубле'й.", 'Sotuvchi kerak. Jadval: ikki kun ish, ikki kun dam. Maosh — qirq ming rubl.', 'Maosh qancha?', ['Qirq ming rubl', 'Ikki ming rubl', 'Besh yuz rubl', 'Ko‘rsatilmagan'], 0]],
      writing: [['Ruscha «Men ish qidiryapman» deb yozing', "Я ищу' рабо'ту"], ['Ruscha «Mening tajribam bor» deb yozing', "У меня' есть о'пыт"], ['Ruscha «Mana mening rezyumem» deb yozing', "Вот моё резюме'"]],
    }),
    mk({
      id: 'ru.u29l2', titleUz: 'Ish suhbati', canDoUz: 'ish suhbatida asosiy savollarga javob bera olasiz: oldin qayerda ishlagan, qachon boshlay oladi, rozimi',
      blocks: [
        { title: 'Suhbatdagi savollar', body: ['Ish beruvchi so‘raydi: Где вы ра́ньше рабо́тали? (Oldin qayerda ishlagansiz?) Когда́ мо́жно нача́ть? (Qachon boshlash mumkin?) Вы согла́сны? (Rozimisiz?)', 'Javob: Я рабо́тал в магази́не. Я могу́ нача́ть за́втра. Да, я согла́сен (erkak) / согла́сна (ayol). Испыта́тельный срок — sinov muddati.'] },
      ],
      cards: [["ра'ньше", 'ilgari, oldin'], ["нача'ть", 'boshlamoq'], ["согла'сен", 'roziman (erkak)'], ["согла'сна", 'roziman (ayol)'], ['срок', 'muddat'], ["на ры'нке", 'bozorda'], ["Где вы ра'ньше рабо'тали?", 'Oldin qayerda ishlagansiz?'], ["Я рабо'тал в магази'не.", 'Men do‘konda ishlaganman.'], ["Когда' мо'жно нача'ть?", 'Qachon boshlash mumkin?'], ["Я могу' нача'ть за'втра.", 'Men ertadan boshlay olaman.'], ["Вы согла'сны?", 'Rozimisiz?'], ["Кака'я у вас зарпла'та?", 'Maoshingiz qancha?']],
      sentences: [["Я рабо'тал в магази'не.", ['Я', "рабо'тал", 'в', "магази'не."], 'Men do‘konda ishlaganman.'], ["Я могу' нача'ть за'втра.", ['Я', "могу'", "нача'ть", "за'втра."], 'Men ertadan boshlay olaman.']],
      dialog: [['A', "Где вы ра'ньше рабо'тали?", 'Oldin qayerda ishlagansiz?'], ['B', "Я рабо'тал в магази'не и на ры'нке.", 'Men do‘konda va bozorda ishlaganman.'], ['A', "Когда' мо'жно нача'ть?", 'Qachon boshlash mumkin?'], ['B', "Я могу' нача'ть за'втра. Кака'я зарпла'та?", 'Men ertadan boshlay olaman. Maosh qancha?'], ['A', "Со'рок ты'сяч. Вы согла'сны?", 'Qirq ming. Rozimisiz?'], ['B', "Да, я согла'сен!", 'Ha, roziman!']],
      writing: [['Ruscha «Oldin qayerda ishlagansiz?» deb yozing', "Где вы ра'ньше рабо'тали"], ['Ruscha «Men ertadan boshlay olaman» deb yozing', "Я могу' нача'ть за'втра"], ['Ruscha «Rozimisiz?» deb yozing', "Вы согла'сны"]],
    }),
    mk({
      id: 'ru.u29l3', titleUz: 'Ish joyida: boshliq, shartnoma, avans', canDoUz: 'ish joyida kerakli gaplarni ayta olasiz: shartnoma, avans, boshliq bilan gaplashish, xavfsizlik ko‘rsatmasi',
      blocks: [
        { title: 'Ish joyi so‘zlari', body: ['нача́льник — boshliq, колле́га — hamkasb, догово́р — shartnoma (imzolashdan oldin o‘qing!), ава́нс — maoshning oldindan beriladigan qismi, зарпла́та — maosh.', 'Xavfsizlik: Наде́ньте ка́ску. = Kaskani kiying. Inson xavfsizligi uchun ko‘rsatmalar buyruq shaklida beriladi — «Покажи́те догово́р, пожа́луйста» deb so‘rash huquqingiz bor.'] },
      ],
      cards: [["нача'льник", 'boshliq'], ["колле'га", 'hamkasb'], ["догово'р", 'shartnoma'], ["ава'нс", 'avans'], ["ка'ска", 'kaska (bosh himoyasi)'], ["Подпиши'те догово'р.", 'Shartnomani imzolang.'], ["Покажи'те догово'р, пожа'луйста.", 'Shartnomani ko‘rsating, iltimos.'], ["Когда' ава'нс?", 'Avans qachon?'], ["Наде'ньте ка'ску.", 'Kaskani kiying.'], ["Мой нача'льник хоро'ший.", 'Mening boshlig‘im yaxshi.']],
      sentences: [["Покажи'те догово'р, пожа'луйста.", ["Покажи'те", "догово'р,", "пожа'луйста."], 'Shartnomani ko‘rsating, iltimos.'], ["Наде'ньте ка'ску.", ["Наде'ньте", "ка'ску."], 'Kaskani kiying.']],
      dialog: [['A', "Здра'вствуйте, нача'льник. Когда' ава'нс?", 'Salom, boshliq. Avans qachon?'], ['B', "Ава'нс в пя'тницу. Подпиши'те догово'р.", 'Avans juma kuni. Shartnomani imzolang.'], ['A', "Покажи'те догово'р, пожа'луйста. Я хочу' прочита'ть.", 'Shartnomani ko‘rsating, iltimos. Men o‘qimoqchiman.'], ['B', "Коне'чно. И наде'ньте ка'ску.", 'Albatta. Va kaskani kiying.']],
      writing: [['Ruscha «Shartnomani ko‘rsating, iltimos» deb yozing', "Покажи'те догово'р, пожа'луйста"], ['Ruscha «Avans qachon?» deb yozing', "Когда' ава'нс"], ['Ruscha «Kaskani kiying» deb yozing', "Наде'ньте ка'ску"]],
    }),
  ],
};
