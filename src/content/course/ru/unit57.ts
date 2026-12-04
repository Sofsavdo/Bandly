import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT57: LangModule = {
  id: 'ru.u57', titleUz: '56-unit: Majburiyat va maslahat (rasmiy)', descUz: 'сле́дует, необходи́мо, прихо́дится, не сто́ит, сто́ит.',
  lessons: [
    mk({
      id: 'ru.u57l1', titleUz: 'сле́дует, необходи́мо', canDoUz: 'rasmiy ko‘rsatmadagi majburiyatni tushuna olasiz',
      blocks: [{ title: 'Rasmiy “kerak”', body: ['Dativ + сле́дует / необходи́мо + infinitiv: Вам сле́дует обрати́ться в миграцио́нный центр — Migratsiya markaziga murojaat qilishingiz lozim.', 'Необходи́мо предъяви́ть па́спорт — Pasportni ko‘rsatish shart.'] }],
      cards: [["сле'дует", 'lozim'], ["обрати'ться", 'murojaat qilmoq'], ["Вам сле'дует обрати'ться в миграцио'нный центр.", 'Migratsiya markaziga murojaat qilishingiz lozim.'], ["миграцио'нный центр", 'migratsiya markazi'], ["необходи'мо", 'shart, zarur'], ["предъяви'ть", 'ko‘rsatmoq (hujjat)'], ["Необходи'мо предъяви'ть па'спорт.", 'Pasportni ko‘rsatish shart.'], ["обяза'тельно", 'majburiy, albatta'], ["Обяза'тельно возьми'те с собо'й ко'пию.", 'Nusxani albatta o‘zingiz bilan oling.'], ["с собо'й", 'o‘zingiz bilan'], ["Куда' мне обрати'ться?", 'Qayerga murojaat qilay?'], ["Что ещё необходи'мо?", 'Yana nima zarur?']],
      sentences: [["Необходи'мо предъяви'ть па'спорт.", ["Необходи'мо", "предъяви'ть", "па'спорт."], 'Pasportni ko‘rsatish shart.'], ["Вам сле'дует обрати'ться в миграцио'нный центр.", ["Вам", "сле'дует", "обрати'ться", "в", "миграцио'нный", "центр."], 'Migratsiya markaziga murojaat qilishingiz lozim.']],
      dialog: [['A', "Куда' мне обрати'ться?", 'Qayerga murojaat qilay?'], ['B', "Вам сле'дует обрати'ться в миграцио'нный центр.", 'Migratsiya markaziga murojaat qilishingiz lozim.'], ['A', "Что ещё необходи'мо?", 'Yana nima zarur?'], ['B', "Необходи'мо предъяви'ть па'спорт. Обяза'тельно возьми'те с собо'й ко'пию.", 'Pasportni ko‘rsatish shart. Nusxani albatta o‘zingiz bilan oling.']],
      writing: [['Ruscha «Pasportni ko‘rsatish shart» deb yozing', "Необходи'мо предъяви'ть па'спорт"], ['Ruscha «Qayerga murojaat qilay» deb yozing', "Куда' мне обрати'ться"]],
    }),
    mk({
      id: 'ru.u57l2', titleUz: 'прихо́дится — majbur bo‘lyapman', canDoUz: 'sharoit tufayli majburiyatni ayta olasiz',
      blocks: [{ title: 'прихо́дится / пришло́сь', body: ['Dativ + прихо́дится (hozir) / пришло́сь (o‘tgan) + infinitiv = “majbur bo‘lmoq”: Мне прихо́дится рабо́тать по выходны́м.', 'Пришло́сь взять такси́ — Taksi olishga majbur bo‘ldim.'] }],
      cards: [["прихо'дится", 'majbur bo‘lyapman'], ["по выходны'м", 'dam olish kunlari'], ["Мне прихо'дится рабо'тать по выходны'м.", 'Dam olish kunlari ham ishlashga majburman.'], ["пришло'сь", 'majbur bo‘ldim'], ["такси'", 'taksi'], ["Пришло'сь взять такси'.", 'Taksi olishga majbur bo‘ldim.'], ["ждать", 'kutmoq'], ["Нам пришло'сь до'лго ждать.", 'Uzoq kutishga majbur bo‘ldik.'], ["до'лго", 'uzoq'], ["Почему' ты так уста'л?", 'Nega bunchalik charchading?'], ["Как ты добра'лся?", 'Qanday yetib kelding?']],
      sentences: [["Пришло'сь взять такси'.", ["Пришло'сь", "взять", "такси'."], 'Taksi olishga majbur bo‘ldim.'], ["Мне прихо'дится рабо'тать по выходны'м.", ["Мне", "прихо'дится", "рабо'тать", "по", "выходны'м."], 'Dam olish kunlari ham ishlashga majburman.']],
      dialog: [['A', "Почему' ты так уста'л?", 'Nega bunchalik charchading?'], ['B', "Мне прихо'дится рабо'тать по выходны'м.", 'Dam olish kunlari ham ishlashga majburman.'], ['A', "Как ты добра'лся?", 'Qanday yetib kelding?'], ['B', "Авто'бус не пришёл, пришло'сь взять такси'.", 'Avtobus kelmadi, taksi olishga majbur bo‘ldim.']],
      writing: [['Ruscha «Taksi olishga majbur bo‘ldim» deb yozing', "Пришло'сь взять такси'"], ['Ruscha «Uzoq kutishga majbur bo‘ldik» deb yozing', "Нам пришло'сь до'лго ждать"]],
    }),
    mk({
      id: 'ru.u57l3', titleUz: 'сто́ит / не сто́ит — arziydi / arzimaydi', canDoUz: 'maslahat va ogohlantirish bera olasiz',
      blocks: [{ title: 'сто́ит + infinitiv', body: ['Сто́ит посмотре́ть э́тот фильм — Bu filmni ko‘rishga arziydi.', 'Не сто́ит беспоко́иться — Xavotir olishga arzimaydi. Не сто́ит подпи́сывать, не чита́я — O‘qimasdan imzolash yaramaydi.'] }],
      cards: [["сто'ит", 'arziydi'], ["посмотре'ть", 'ko‘rmoq'], ["Сто'ит посмотре'ть э'тот фильм.", 'Bu filmni ko‘rishga arziydi.'], ["фильм", 'film'], ["не сто'ит", 'arzimaydi, kerak emas'], ["беспоко'иться", 'xavotir olmoq'], ["Не сто'ит беспоко'иться.", 'Xavotir olishga hojat yo‘q.'], ["рискова'ть", 'tavakkal qilmoq'], ["Не сто'ит рискова'ть.", 'Tavakkal qilishga arzimaydi.'], ["Я бою'сь опозда'ть.", 'Kechikishdan qo‘rqyapman.'], ["Что посове'туешь?", 'Nima maslahat berasan?']],
      sentences: [["Сто'ит посмотре'ть э'тот фильм.", ["Сто'ит", "посмотре'ть", "э'тот", "фильм."], 'Bu filmni ko‘rishga arziydi.'], ["Не сто'ит беспоко'иться.", ["Не", "сто'ит", "беспоко'иться."], 'Xavotir olishga hojat yo‘q.']],
      dialog: [['A', "Что посове'туешь?", 'Nima maslahat berasan?'], ['B', "Сто'ит посмотре'ть э'тот фильм.", 'Bu filmni ko‘rishga arziydi.'], ['A', "Я бою'сь опозда'ть.", 'Kechikishdan qo‘rqyapman.'], ['B', "Не сто'ит беспоко'иться.", 'Xavotir olishga hojat yo‘q.']],
      writing: [['Ruscha «Xavotir olishga hojat yo‘q» deb yozing', "Не сто'ит беспоко'иться"], ['Ruscha «Tavakkal qilishga arzimaydi» deb yozing', "Не сто'ит рискова'ть"]],
    }),
  ],
};
