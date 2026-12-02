import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT12: LangModule = {
  id: 'ru.u12', titleUz: '24-unit: Kelasi zamon va fe’l turlari', descUz: 'Rejalaringizni ayting (бу́ду + fe’l) va «qildim» bilan «qilib qo‘ydim» farqini o‘rganing (де́лать — сде́лать).', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u12l1', titleUz: 'Kelasi zamon: бу́ду + fe’l', canDoUz: 'ertaga va kelajakda nima qilishingizni ayta olasiz, boshqalardan so‘ray olasiz',
      blocks: [
        { title: 'бу́ду + fe’lning boshlang‘ich shakli', body: ['Я бу́ду рабо́тать = Ishlayman (kelajakda, jarayon). Faqat бу́ду o‘zgaradi, asosiy fe’l o‘zgarmaydi:'],
          table: [{ a: 'я бу́ду', b: 'ты бу́дешь' }, { a: 'он, она́ бу́дет', b: 'мы бу́дем' }, { a: 'вы бу́дете', b: 'они́ бу́дут' }] },
        { title: 'Vaqt so‘zlari', body: ['ско́ро (tez orada), че́рез час (bir soatdan keyin), на сле́дующей неде́ле (keyingi haftada). Joy bilan: Он бу́дет до́ма = U uyda bo‘ladi.'] },
      ],
      cards: [["бу'ду", 'bo‘laman (kelasi zamon)'], ["Я бу'ду рабо'тать.", 'Men ishlayman (kelajakda).'], ["Что ты бу'дешь де'лать за'втра?", 'Ertaga nima qilasan?'], ["Мы бу'дем отдыха'ть.", 'Biz dam olamiz.'], ["Он бу'дет до'ма.", 'U uyda bo‘ladi.'], ["Они' бу'дут в Москве'.", 'Ular Moskvada bo‘lishadi.'], ["ско'ро", 'tez orada'], ["че'рез час", 'bir soatdan keyin'], ["на сле'дующей неде'ле", 'keyingi haftada']],
      sentences: [["За'втра я бу'ду рабо'тать.", ["За'втра", 'я', "бу'ду", "рабо'тать."], 'Ertaga ishlayman.'], ["Че'рез час он бу'дет до'ма.", ["Че'рез", 'час', 'он', "бу'дет", "до'ма."], 'Bir soatdan keyin u uyda bo‘ladi.']],
      dialog: [['A', "Что ты бу'дешь де'лать за'втра?", 'Ertaga nima qilasan?'], ['B', "Я бу'ду рабо'тать. А ве'чером я бу'ду отдыха'ть.", 'Ishlayman. Kechqurun esa dam olaman.'], ['A', "А на сле'дующей неде'ле?", 'Keyingi haftada-chi?'], ['B', "На сле'дующей неде'ле мы бу'дем в Москве'.", 'Keyingi haftada Moskvada bo‘lamiz.']],
      writing: [['Ruscha «Men ishlayman» (kelajakda) deb yozing', "Я бу'ду рабо'тать"], ['Ruscha «Ertaga nima qilasan?» deb yozing', "Что ты бу'дешь де'лать за'втра?"]],
    }),
    mk({
      id: 'ru.u12l2', titleUz: 'Fe’l turlari: де́лать — сде́лать', canDoUz: 'jarayon va natija fe’llarini farqlay olasiz: «qildim» va «qilib bo‘ldim»',
      blocks: [
        { title: 'Jarayon yoki natija', body: ['Rus fe’llari juft bo‘ladi. Birinchisi — jarayon (qanday qilinadi, takrorlanadi): де́лать. Ikkinchisi — natija (qilib bo‘lindi): сде́лать. O‘zbekcha «yozdim» va «yozib qo‘ydim» farqiga o‘xshaydi.', 'Я чита́л кни́гу = Kitob o‘qidim (jarayon). Я прочита́л кни́гу = Kitobni o‘qib bo‘ldim (natija).'],
          table: [{ a: 'де́лать', b: 'сде́лать', c: 'qilmoq' }, { a: 'чита́ть', b: 'прочита́ть', c: 'o‘qimoq' }, { a: 'писа́ть', b: 'написа́ть', c: 'yozmoq' }, { a: 'гото́вить', b: 'пригото́вить', c: 'pishirmoq' }, { a: 'покупа́ть', b: 'купи́ть', c: 'sotib olmoq' }] },
      ],
      cards: [["сде'лать", 'qilib bo‘lmoq'], ["Я всё сде'лал.", 'Hammasini qilib bo‘ldim.'], ["прочита'ть", 'o‘qib bo‘lmoq'], ["Я прочита'л кни'гу.", 'Kitobni o‘qib bo‘ldim.'], ["писа'ть", 'yozmoq'], ["написа'ть", 'yozib bo‘lmoq'], ["письмо'", 'xat'], ["Я написа'л письмо'.", 'Xatni yozib qo‘ydim.'], ["пригото'вить", 'pishirib qo‘ymoq'], ["Ма'ма пригото'вила обе'д.", 'Oyim tushlikni tayyorlab qo‘ydi.'], ["покупа'ть", 'sotib olmoq (jarayon)'], ["купи'ть", 'sotib olmoq (natija)'], ["Я купи'л хлеб.", 'Non sotib oldim.']],
      sentences: [["Я прочита'л кни'гу.", ['Я', "прочита'л", "кни'гу."], 'Kitobni o‘qib bo‘ldim.'], ["Ма'ма пригото'вила обе'д.", ["Ма'ма", "пригото'вила", "обе'д."], 'Oyim tushlikni tayyorlab qo‘ydi.']],
      dialog: [['A', "Ты всё сде'лал?", 'Hammasini qilib bo‘ldingmi?'], ['B', "Да, я всё сде'лал.", 'Ha, hammasini qilib bo‘ldim.'], ['A', "А письмо' написа'л?", 'Xatni-chi, yozdingmi?'], ['B', "Нет, ещё не написа'л.", 'Yo‘q, hali yozmadim.'], ['A', "А хлеб купи'л?", 'Non oldingmi?'], ['B', "Да, купи'л.", 'Ha, oldim.']],
      writing: [['Ruscha «Non sotib oldim» deb yozing (erkak)', "Я купи'л хлеб"], ['Ruscha «Kitobni o‘qib bo‘ldim» deb yozing (erkak)', "Я прочита'л кни'гу"]],
    }),
    mk({
      id: 'ru.u12l3', titleUz: 'Va’da va reja: сде́лаю, куплю́, позвоню́', canDoUz: 'nima qilib qo‘yishingizni va’da qila olasiz: «qo‘ng‘iroq qilaman», «sotib olaman», «yozaman»',
      blocks: [
        { title: 'Natija fe’li + hozirgi zamon qo‘shimchasi = kelasi zamon', body: ['Natija fe’llarida hozirgi zamon yo‘q: ularning shakli kelasi zamonni bildiradi. Я сде́лаю = qilib qo‘yaman, Я куплю́ = sotib olaman, Я позвоню́ = qo‘ng‘iroq qilaman.', 'Farq: Я бу́ду звони́ть = qo‘ng‘iroq qilib turaman (jarayon); Я позвоню́ = (bir marta) qo‘ng‘iroq qilaman (natija).'] },
      ],
      cards: [["Я сде'лаю э'то за'втра.", 'Buni ertaga qilib qo‘yaman.'], ["Я куплю' хлеб.", 'Non sotib olaman.'], ["позвони'ть", 'qo‘ng‘iroq qilmoq'], ["Я позвоню' ве'чером.", 'Kechqurun qo‘ng‘iroq qilaman.'], ["Ты мне позвони'шь?", 'Menga qo‘ng‘iroq qilasanmi?'], ["Я тебе' позвоню'.", 'Senga qo‘ng‘iroq qilaman.'], ["Я напишу' тебе'.", 'Senga yozaman.'], ["пое'хать", 'jo‘nab ketmoq'], ["Мы пое'дем в Ташке'нт.", 'Toshkentga boramiz.'], ["Обеща'ю!", 'Va’da beraman!'], ["то'чно", 'aniq']],
      sentences: [["Я позвоню' ве'чером.", ['Я', "позвоню'", "ве'чером."], 'Kechqurun qo‘ng‘iroq qilaman.'], ["За'втра я куплю' хлеб.", ["За'втра", 'я', "куплю'", 'хлеб.'], 'Ertaga non sotib olaman.']],
      dialog: [['A', "Ты купи'л хлеб?", 'Non oldingmi?'], ['B', "Нет. Я куплю' хлеб за'втра, то'чно.", 'Yo‘q. Ertaga albatta olaman.'], ['A', "Ты мне позвони'шь?", 'Menga qo‘ng‘iroq qilasanmi?'], ['B', "Да, я тебе' позвоню' ве'чером. Обеща'ю!", 'Ha, kechqurun qo‘ng‘iroq qilaman. Va’da!'], ['A', "Хорошо'. А в суббо'ту мы пое'дем в Ташке'нт.", 'Yaxshi. Shanba kuni esa Toshkentga boramiz.']],
      writing: [['Ruscha «Kechqurun qo‘ng‘iroq qilaman» deb yozing', "Я позвоню' ве'чером"], ['Ruscha «Non sotib olaman» deb yozing', "Я куплю' хлеб"]],
    }),
  ],
};
