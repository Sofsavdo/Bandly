import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT23: LangModule = {
  id: 'ru.u23', titleUz: '13-unit: Iltimos va buyruq: скажи́те, покажи́те', descUz: 'Odob bilan so‘rash va ko‘rsatma berish: buyruq shakli (-йте), «мо́жно…?», «не…» va ko‘cha-yozuvlar.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u23l1', titleUz: 'Скажи́те, покажи́те, подожди́те', canDoUz: 'odob bilan iltimos qila olasiz: «Skazhite, pozhaluysta…», «Pokazhite…», «Podozhdite…»',
      blocks: [
        { title: 'Buyruq shakli: fe’l + -те', body: ['Rus tilida iltimos va ko‘rsatma fe’lning buyruq shaklida beriladi. «Siz» ga: -йте yoki -ите: чита́йте (o‘qing), скажи́те (ayting), покажи́те (ko‘rsating), подожди́те (kuting). «Sen» ga -те tushib qoladi: скажи́, покажи́.', '«Пожа́луйста» qo‘shilsa — ohang yumshaydi: «Скажи́те, пожа́луйста, где вокза́л?» — bu eng foydali ibora.'],
          table: [{ a: 'Скажи́те!', b: 'Ayting! (siz)' }, { a: 'Скажи́!', b: 'Ayt! (sen)' }, { a: 'Подожди́те!', b: 'Kuting!' }, { a: 'Помоги́те!', b: 'Yordam bering!' }] },
      ],
      cards: [["скажи'те", 'ayting'], ["покажи'те", 'ko‘rsating'], ["подожди'те", 'kuting'], ["помоги'те", 'yordam bering'], ["посмотри'те", 'qarang'], ["послу'шайте", 'eshiting'], ["чита'йте", 'o‘qing'], ["Скажи'те, пожа'луйста, где вокза'л?", 'Ayting-chi, iltimos, vokzal qayerda?'], ["Покажи'те, пожа'луйста, меню'.", 'Menyuni ko‘rsating, iltimos.'], ["Подожди'те, пожа'луйста.", 'Kuting, iltimos.'], ["Помоги'те мне, пожа'луйста.", 'Menga yordam bering, iltimos.']],
      sentences: [["Скажи'те, пожа'луйста, где апте'ка?", ["Скажи'те,", "пожа'луйста,", 'где', "апте'ка?"], 'Ayting-chi, iltimos, dorixona qayerda?'], ["Подожди'те, пожа'луйста.", ["Подожди'те,", "пожа'луйста."], 'Kuting, iltimos.']],
      dialog: [['A', "Скажи'те, пожа'луйста, где вокза'л?", 'Ayting-chi, iltimos, vokzal qayerda?'], ['B', "Вокза'л далеко'. Подожди'те, пожа'луйста.", 'Vokzal uzoqda. Kuting, iltimos.'], ['A', "Спаси'бо! Помоги'те мне, пожа'луйста.", 'Rahmat! Menga yordam bering, iltimos.']],
      writing: [['Ruscha «Kuting, iltimos» deb yozing', "Подожди'те, пожа'луйста"], ['Ruscha «Menyuni ko‘rsating, iltimos» deb yozing', "Покажи'те, пожа'луйста, меню'"], ['Ruscha «Menga yordam bering, iltimos» deb yozing', "Помоги'те мне, пожа'луйста"]],
    }),
    mk({
      id: 'ru.u23l2', titleUz: 'Мо́жно войти́? Мо́жно вопро́с?', canDoUz: 'ruxsat so‘ray olasiz (Мо́жно войти́?) va ruxsat berish yoki rad etishni tushunasiz',
      blocks: [
        { title: 'Мо́жно + fe’l = …sa bo‘ladimi?', body: ['«Мо́жно» dan keyin fe’l o‘z asl (-ть) shaklida turadi: Мо́жно войти́? (Kirsam bo‘ladimi?) Мо́жно сесть? (O‘tirsam bo‘ladimi?)', 'Javob: Да, коне́чно! (Albatta!) yoki Извини́те, нельзя́. (Kechirasiz, mumkin emas.) Taklif qilganda: Входи́те! Сади́тесь!'] },
      ],
      cards: [["войти'", 'kirmoq'], ['сесть', 'o‘tirmoq (o‘tirish uchun)'], ["вопро'с", 'savol'], ["откры'ть", 'ochmoq'], ["закры'ть", 'yopmoq'], ['дверь', 'eshik'], ["позвони'ть", 'qo‘ng‘iroq qilmoq'], ["коне'чно", 'albatta'], ["нельзя'", 'mumkin emas'], ["Мо'жно войти'?", 'Kirsam bo‘ladimi?'], ["Мо'жно вопро'с?", 'Savol bersam bo‘ladimi?'], ["Мо'жно откры'ть окно'?", 'Oynani ochsam bo‘ladimi?'], ["Входи'те!", 'Kiring!'], ["Сади'тесь, пожа'луйста.", 'O‘tiring, iltimos.']],
      sentences: [["Мо'жно войти'?", ["Мо'жно", "войти'?"], 'Kirsam bo‘ladimi?'], ["Мо'жно сесть здесь?", ["Мо'жно", 'сесть', 'здесь?'], 'Bu yerga o‘tirsam bo‘ladimi?']],
      dialog: [['A', "Мо'жно войти'?", 'Kirsam bo‘ladimi?'], ['B', "Да, коне'чно! Входи'те. Сади'тесь, пожа'луйста.", 'Albatta! Kiring. O‘tiring, iltimos.'], ['A', "Мо'жно вопро'с?", 'Savol bersam bo‘ladimi?'], ['B', "Коне'чно.", 'Albatta.'], ['A', "Мо'жно откры'ть окно'?", 'Oynani ochsam bo‘ladimi?'], ['B', "Извини'те, нельзя'.", 'Kechirasiz, mumkin emas.']],
      writing: [['Ruscha «Kirsam bo‘ladimi?» deb yozing', "Мо'жно войти'"], ['Ruscha «Savol bersam bo‘ladimi?» deb yozing', "Мо'жно вопро'с"], ['Ruscha «Kechirasiz, mumkin emas» deb yozing', "Извини'те, нельзя'"]],
    }),
    mk({
      id: 'ru.u23l3', titleUz: 'Не…! Taqiqlar va yozuvlar', canDoUz: '«Не кури́те», «Не опа́здывайте» kabi taqiqlarni va ko‘cha yozuvlarini (вход, вы́ход, откры́то) tushunasiz',
      blocks: [
        { title: 'Taqiq: не + buyruq', body: ['Taqiq uchun buyruqdan oldin «не» qo‘yiladi: Не кури́те! (Chekmang!) Не опа́здывайте! (Kechikmang!) Не волну́йтесь! (Xavotir olmang!).', 'Yozuvlarda esa ko‘pincha fe’lning asl shakli ishlatiladi: «Не кури́ть» (Chekish mumkin emas). Kirish — вход, chiqish — вы́ход, ochiq — откры́то, yopiq — закры́то.'] },
      ],
      cards: [['вход', 'kirish'], ["вы'ход", 'chiqish'], ["откры'то", 'ochiq'], ["закры'то", 'yopiq'], ["осторо'жно", 'ehtiyot bo‘ling'], ["кури'ть", 'chekmoq'], ["Не кури'ть!", 'Chekish mumkin emas!'], ["Не кури'те здесь.", 'Bu yerda chekmang.'], ["Не волну'йтесь.", 'Xavotir olmang.'], ["Не опа'здывайте.", 'Kechikmang.'], ["Не входи'те.", 'Kirmang.']],
      sentences: [["Не кури'те здесь.", ['Не', "кури'те", 'здесь.'], 'Bu yerda chekmang.'], ["Не волну'йтесь.", ['Не', "волну'йтесь."], 'Xavotir olmang.']],
      dialog: [['A', "Извини'те, мо'жно кури'ть здесь?", 'Kechirasiz, bu yerda chekish mumkinmi?'], ['B', "Нет, нельзя'. Здесь не кури'ть.", 'Yo‘q, mumkin emas. Bu yerda chekilmaydi.'], ['A', "Где вы'ход?", 'Chiqish qayerda?'], ['B', "Вот вы'ход. Не опа'здывайте!", 'Mana chiqish. Kechikmang!']],
      passages: [["Осторо'жно! Не входи'те. Закры'то.", 'Ehtiyot bo‘ling! Kirmang. Yopiq.', 'Bu yozuv nima deydi?', ['Kirish mumkin emas, yopiq', 'Bu yerda chekish mumkin', 'Chiqish shu yerda', 'Do‘kon ochiq'], 0]],
      writing: [['Ruscha «Chekish mumkin emas!» deb yozing', "Не кури'ть"], ['Ruscha «Kechikmang» deb yozing', "Не опа'здывайте"], ['Ruscha «Xavotir olmang» deb yozing', "Не волну'йтесь"]],
    }),
  ],
};
