import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT42: LangModule = {
  id: 'ru.u42', titleUz: '21-unit: O‘qish, yozish va xotira', descUz: 'O‘rganish fe’llari: o‘rganmoq, takrorlamoq, eslamoq, unutmoq, yozmoq, tinglamoq; maktab so‘zlari.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u42l1', titleUz: 'Учиться и учить', canDoUz: 'o‘qish haqida oddiy gaplar ayta olasiz: Я учу слова, Я повторяю урок',
      blocks: [{ title: 'O‘qish fe’llari', body: ['учи́ть (yodlamoq, o‘rgatmoq) → я учу́ слова́. повторя́ть → я повторя́ю уро́к. по́мнить → я по́мню. забыва́ть → я забыва́ю, я забы́л.', 'Muhim juftlik: «Я учу́сь» — o‘qiyman (o‘zim), «Я учу́ слова́» — so‘zlarni yodlayman.'] }],
      cards: [["учи'ть", 'yodlamoq'], ["повторя'ть", 'takrorlamoq'], ["по'мнить", 'eslamoq'], ["забыва'ть", 'unutmoq'], ["слова'", 'so‘zlar'], ["уро'к", 'dars'], ["Я учу' слова'.", 'So‘zlarni yodlayman.'], ["Я повторя'ю уро'к.", 'Darsni takrorlayman.'], ["Я по'мню э'то слово'.", 'Bu so‘zni eslayman.'], ["Я забы'л слово'.", 'So‘zni unutdim.'], ["сло'во", 'so‘z'], ["уро'к", 'dars']],
      sentences: [["Я учу' слова'.", ["Я", "учу'", "слова'."], 'So‘zlarni yodlayman.'], ["Я повторя'ю уро'к.", ["Я", "повторя'ю", "уро'к."], 'Darsni takrorlayman.']],
      dialog: [['A', "Что ты де'лаешь?", 'Nima qilyapsan?'], ['B', "Я учу' слова'.", 'So‘zlarni yodlayapman.'], ['A', "Я по'мню уро'к.", 'Men darsni eslayman.'], ['B', "А я забы'л.", 'Men esa unutdim.']],
      writing: [['Ruscha «So‘zlarni yodlayman» deb yozing', "Я учу' слова'"], ['Ruscha «Darsni takrorlayman» deb yozing', "Я повторя'ю уро'к"]],
    }),
    mk({
      id: 'ru.u42l2', titleUz: 'Maktab va kurs', canDoUz: 'maktab va kurs so‘zlarini ishlata olasiz: урок, учитель, ученик, тетрадь, экзамен',
      blocks: [{ title: 'Maktab so‘zlari', body: ['ученик (o‘quvchi), класс, тетрадь (daftar), ручка ✓, учебник (darslik), экзамен, ответ (javob), вопрос ✓, ошибка (xato), курс.', '«У меня́ экза́мен» — mening imtihonim bor. «Э́то оши́бка» — bu xato.'] }],
      cards: [["учени'к", 'o‘quvchi'], ["кла'сс", 'sinf'], ["тетра'дь", 'daftar'], ["уче'бник", 'darslik'], ["экза'мен", 'imtihon'], ["отве'т", 'javob'], ["оши'бка", 'xato'], ["курс", 'kurs'], ["У меня' экза'мен.", 'Mening imtihonim bor.'], ["Э'то оши'бка.", 'Bu xato.'], ["Я пишу' в тетра'ди.", 'Daftarga yozyapman.'], ["Где уче'бник?", 'Darslik qayerda?']],
      sentences: [["У меня' экза'мен.", ["У", "меня'", "экза'мен."], 'Mening imtihonim bor.'], ["Э'то оши'бка.", ["Э'то", "оши'бка."], 'Bu xato.']],
      dialog: [['A', "У вас экза'мен?", 'Sizda imtihon bormi?'], ['B', "Да, за'втра.", 'Ha, ertaga.'], ['A', "Где ваш уче'бник?", 'Darsligingiz qayerda?'], ['B', "Вот он.", 'Mana u.']],
      writing: [['Ruscha «Mening imtihonim bor» deb yozing', "У меня' экза'мен"], ['Ruscha «Bu xato» deb yozing', "Э'то оши'бка"]],
    }),
    mk({
      id: 'ru.u42l3', titleUz: 'Читать, писать, слушать', canDoUz: 'o‘qish, yozish va tinglash haqida gapira olasiz: Я читаю, пишу, слушаю',
      blocks: [{ title: 'To‘rt ko‘nikma', body: ['чита́ть → я чита́ю; писа́ть → я пишу́, ты пи́шешь; слу́шать → я слу́шаю; говори́ть → я говорю́.', 'Qolip: «Я чита́ю кни́гу, пишу́ письмо́, слу́шаю му́зыку». «Мне интере́сно» — menga qiziq.'] }],
      cards: [["слу'шать", 'tinglamoq'], ["пишу'", 'yozaman'], ["слу'шаю", 'tinglayman'], ["письмо'", 'xat'], ["му'зыка", 'musiqa'], ["Я пишу' письмо'.", 'Xat yozaman.'], ["Я слу'шаю му'зыку.", 'Musiqa tinglayman.'], ["Я чита'ю и пишу'.", 'O‘qiyman va yozaman.'], ["Мне интере'сно.", 'Menga qiziq.'], ["Он пи'шет в тетра'ди.", 'U daftarga yozadi.'], ["слу'шайте", 'tinglang'], ["чита'йте", 'o‘qing']],
      sentences: [["Я пишу' письмо'.", ["Я", "пишу'", "письмо'."], 'Xat yozaman.'], ["Я слу'шаю му'зыку.", ["Я", "слу'шаю", "му'зыку."], 'Musiqa tinglayman.']],
      dialog: [['A', "Что ты де'лаешь?", 'Nima qilyapsan?'], ['B', "Я пишу' письмо'.", 'Xat yozyapman.'], ['A', "А я слу'шаю му'зыку.", 'Men esa musiqa tinglayapman.'], ['B', "Мне интере'сно.", 'Menga qiziq.']],
      writing: [['Ruscha «Xat yozaman» deb yozing', "Я пишу' письмо'"], ['Ruscha «Musiqa tinglayman» deb yozing', "Я слу'шаю му'зыку"]],
    }),
  ],
};
