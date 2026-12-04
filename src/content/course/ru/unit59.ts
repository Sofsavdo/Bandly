import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT59: LangModule = {
  id: 'ru.u59', titleUz: '59-unit: Rasmiy idoralar (B2)', descUz: 'Rad javobiga e’tiroz, yashash ruxsatnomasi va fuqarolik, rasmiy shikoyat.',
  lessons: [
    mk({
      id: 'ru.u59l1', titleUz: 'Qarorga e’tiroz', canDoUz: 'rad javobiga qanday e’tiroz bildirishni bilasiz',
      blocks: [{ title: 'Обжа́ловать реше́ние', body: ['Мне отказа́ли — Menga rad javobi berishdi. Я хочу́ обжа́ловать реше́ние — Qarorga e’tiroz bildirmoqchiman.', 'Срок обжа́лования — ме́сяц — E’tiroz muddati bir oy. Ну́жно написа́ть заявле́ние — Ariza yozish kerak.'] }],
      cards: [["отказа'ли", 'rad etishdi'], ["Мне отказа'ли.", 'Menga rad javobi berishdi.'], ["обжа'ловать", 'e’tiroz bildirmoq (rasmiy)'], ["Я хочу' обжа'ловать реше'ние.", 'Qarorga e’tiroz bildirmoqchiman.'], ["срок обжа'лования", 'e’tiroz muddati'], ["ме'сяц", 'oy'], ["Срок обжа'лования оди'н ме'сяц.", 'E’tiroz muddati — bir oy.'], ["оди'н", 'bir'], ["юри'ст", 'yurist'], ["Сове'тую обрати'ться к юри'сту.", 'Yuristga murojaat qilishni maslahat beraman.'], ["сове'тую", 'maslahat beraman'], ["юри'сту", 'yuristga']],
      sentences: [["Мне отказа'ли.", ["Мне", "отказа'ли."], 'Menga rad javobi berishdi.'], ["Я хочу' обжа'ловать реше'ние.", ["Я", "хочу'", "обжа'ловать", "реше'ние."], 'Qarorga e’tiroz bildirmoqchiman.']],
      dialog: [['A', "Мне отказа'ли. Я хочу' обжа'ловать реше'ние.", 'Menga rad javobi berishdi. Qarorga e’tiroz bildirmoqchiman.'], ['B', "Срок обжа'лования оди'н ме'сяц.", 'E’tiroz muddati — bir oy.'], ['A', "Что мне де'лать?", 'Nima qilishim kerak?'], ['B', "Сове'тую обрати'ться к юри'сту.", 'Yuristga murojaat qilishni maslahat beraman.']],
      writing: [['Ruscha «Menga rad javobi berishdi» deb yozing', "Мне отказа'ли"], ['Ruscha «Qarorga e’tiroz bildirmoqchiman» deb yozing', "Я хочу' обжа'ловать реше'ние"]],
    }),
    mk({
      id: 'ru.u59l2', titleUz: 'Yashash ruxsatnomasi va fuqarolik', canDoUz: 'ruxsatnoma va fuqarolik shartlari haqida so‘ray olasiz',
      blocks: [{ title: 'Вид на жи́тельство', body: ['РВП — vaqtinchalik yashash ruxsati, вид на жи́тельство — yashash guvohnomasi, гражда́нство — fuqarolik.', 'Каки́е усло́вия ну́жно вы́полнить? — Qanday shartlarni bajarish kerak? Ну́жно сдать экза́мен по ру́сскому языку́.'] }],
      cards: [["вид на жи'тельство", 'yashash guvohnomasi'], ["гражда'нство", 'fuqarolik'], ["усло'вия", 'shartlar'], ["вы'полнить", 'bajarmoq'], ["Каки'е усло'вия ну'жно вы'полнить?", 'Qanday shartlarni bajarish kerak?'], ["по ру'сскому языку'", 'rus tilidan'], ["Ну'жно сдать экза'мен по ру'сскому языку'.", 'Rus tilidan imtihon topshirish kerak.'], ["подтверди'ть", 'tasdiqlamoq'], ["дохо'д", 'daromad'], ["Ну'жно подтверди'ть дохо'д.", 'Daromadni tasdiqlash kerak.'], ["Я хочу' получи'ть вид на жи'тельство.", 'Yashash guvohnomasini olmoqchiman.']],
      sentences: [["Каки'е усло'вия ну'жно вы'полнить?", ["Каки'е", "усло'вия", "ну'жно", "вы'полнить?"], 'Qanday shartlarni bajarish kerak?'], ["Ну'жно подтверди'ть дохо'д.", ["Ну'жно", "подтверди'ть", "дохо'д."], 'Daromadni tasdiqlash kerak.']],
      dialog: [['A', "Я хочу' получи'ть вид на жи'тельство.", 'Yashash guvohnomasini olmoqchiman.'], ['B', "Хорошо'.", 'Yaxshi.'], ['A', "Каки'е усло'вия ну'жно вы'полнить?", 'Qanday shartlarni bajarish kerak?'], ['B', "Ну'жно сдать экза'мен по ру'сскому языку' и подтверди'ть дохо'д.", 'Rus tilidan imtihon topshirish va daromadni tasdiqlash kerak.']],
      writing: [['Ruscha «Qanday shartlarni bajarish kerak» deb yozing', "Каки'е усло'вия ну'жно вы'полнить"], ['Ruscha «Daromadni tasdiqlash kerak» deb yozing', "Ну'жно подтверди'ть дохо'д"]],
    }),
    mk({
      id: 'ru.u59l3', titleUz: 'Rasmiy shikoyat', canDoUz: 'xizmatdan norozilikni rasmiy shaklda bildira olasiz',
      blocks: [{ title: 'Жа́лоба', body: ['Я хочу́ подать жа́лобу — Shikoyat bermoqchiman. Э́то недопусти́мо — Bu yo‘l qo‘yib bo‘lmas holat.', 'Talab: Прошу́ верну́ть де́ньги — Pulni qaytarishingizni so‘rayman. Прошу́ отве́тить в тече́ние неде́ли — Bir hafta ichida javob berishingizni so‘rayman.'] }],
      cards: [["отве'тим", 'javob beramiz'], ["жа'лоба", 'shikoyat'], ["пода'ть", 'bermoq, topshirmoq'], ["Я хочу' пода'ть жа'лобу.", 'Shikoyat bermoqchiman.'], ["недопусти'мо", 'yo‘l qo‘yib bo‘lmas'], ["Э'то недопусти'мо.", 'Bu yo‘l qo‘yib bo‘lmas holat.'], ["прошу'", 'so‘rayman'], ["верну'ть", 'qaytarmoq'], ["Прошу' верну'ть де'ньги.", 'Pulni qaytarishingizni so‘rayman.'], ["в тече'ние неде'ли", 'bir hafta ichida'], ["Прошу' отве'тить в тече'ние неде'ли.", 'Bir hafta ichida javob berishingizni so‘rayman.'], ["Изви'ните, мы прове'рим.", 'Kechirasiz, tekshiramiz.']],
      sentences: [["Э'то недопусти'мо.", ["Э'то", "недопусти'мо."], 'Bu yo‘l qo‘yib bo‘lmas holat.'], ["Прошу' верну'ть де'ньги.", ["Прошу'", "верну'ть", "де'ньги."], 'Pulni qaytarishingizni so‘rayman.']],
      dialog: [['A', "Я хочу' пода'ть жа'лобу. Я жду уже' три часа'.", 'Shikoyat bermoqchiman. Uch soatdan beri kutyapman.'], ['B', "Изви'ните, мы прове'рим.", 'Kechirasiz, tekshiramiz.'], ['A', "Э'то недопусти'мо. Прошу' верну'ть де'ньги.", 'Bu yo‘l qo‘yib bo‘lmas holat. Pulni qaytarishingizni so‘rayman.'], ['B', "Мы отве'тим в тече'ние неде'ли.", 'Bir hafta ichida javob beramiz.']],
      writing: [['Ruscha «Shikoyat bermoqchiman» deb yozing', "Я хочу' пода'ть жа'лобу"], ['Ruscha «Pulni qaytarishingizni so‘rayman» deb yozing', "Прошу' верну'ть де'ньги"]],
    }),
  ],
};
