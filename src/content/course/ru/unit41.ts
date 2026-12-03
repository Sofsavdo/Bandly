import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT41: LangModule = {
  id: 'ru.u41', titleUz: '20-unit: Ko‘p ishlatiladigan fe’llar 1', descUz: 'Olmoq, bermoq, ochmoq, yopmoq, sotib olmoq, sotmoq, kutmoq, topmoq — hozirgi zamonda.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u41l1', titleUz: 'Брать, давать, открывать, закрывать', canDoUz: 'to‘rtta asosiy fe’lni hozirgi zamonda ishlata olasiz',
      blocks: [{ title: 'Hozirgi zamon: я …', body: ['брать → я беру́, ты берёшь, он берёт. дава́ть → я даю́, ты даёшь. открыва́ть → я открыва́ю. закрыва́ть → я закрыва́ю.', 'Qolip: «Я беру́ ключ» — kalitni olaman. «Я даю́ кни́гу» — kitob beraman. «Я открыва́ю дверь» — eshikni ochaman.'] }],
      cards: [["брать", 'olmoq'], ["дава'ть", 'bermoq'], ["открыва'ть", 'ochmoq'], ["закрыва'ть", 'yopmoq'], ["беру'", 'olaman'], ["даю'", 'beraman'], ["открыва'ю", 'ochaman'], ["закрыва'ю", 'yopaman'], ["Я беру' ключ.", 'Kalitni olaman.'], ["Я даю' кни'гу.", 'Kitob beraman.'], ["Я открыва'ю дверь.", 'Eshikni ochaman.'], ["Я закрыва'ю окно'.", 'Oynani yopaman.']],
      sentences: [["Я беру' ключ.", ["Я", "беру'", "ключ."], 'Kalitni olaman.'], ["Я открыва'ю дверь.", ["Я", "открыва'ю", "дверь."], 'Eshikni ochaman.']],
      dialog: [['A', "Что ты де'лаешь?", 'Nima qilyapsan?'], ['B', "Я открыва'ю окно'.", 'Oynani ochyapman.'], ['A', "Мне ну'жен ключ.", 'Menga kalit kerak.'], ['B', "Вот ключ.", 'Mana kalit.']],
      writing: [['Ruscha «Kalitni olaman» deb yozing', "Я беру' ключ"], ['Ruscha «Eshikni ochaman» deb yozing', "Я открыва'ю дверь"]],
    }),
    mk({
      id: 'ru.u41l2', titleUz: 'Покупать, продавать, платить, ждать', canDoUz: 'savdo fe’llarini hozirgi zamonda ishlata olasiz: покупаю, продаю, плачу, жду',
      blocks: [{ title: 'Savdo fe’llari', body: ['покупа́ть → я покупа́ю; продава́ть → я продаю́; плати́ть → я плачу́, ты пла́тишь; ждать → я жду, ты ждёшь; находи́ть → я нахожу́.', '«Я покупа́ю хлеб» — non sotib olaman. «Я жду авто́бус» — avtobus kutyapman.'] }],
      cards: [["покупа'ть", 'sotib olmoq'], ["продава'ть", 'sotmoq'], ["плати'ть", 'to‘lamoq'], ["ждать", 'kutmoq'], ["находи'ть", 'topmoq'], ["покупа'ю", 'sotib olaman'], ["продаю'", 'sotaman'], ["жду", 'kutaman'], ["Я покупа'ю хлеб.", 'Non sotib olaman.'], ["Я жду авто'бус.", 'Avtobus kutyapman.'], ["Я нахожу' рабо'ту.", 'Ish topyapman.'], ["Она' продаёт я'блоки.", 'U olma sotadi.']],
      sentences: [["Я покупа'ю хлеб.", ["Я", "покупа'ю", "хлеб."], 'Non sotib olaman.'], ["Я жду авто'бус.", ["Я", "жду", "авто'бус."], 'Avtobus kutyapman.']],
      dialog: [['A', "Что вы хоти'те?", 'Nima xohlaysiz?'], ['B', "Я покупа'ю хлеб.", 'Non sotib olyapman.'], ['A', "А она'?", 'U-chi?'], ['B', "Она' продаёт я'блоки.", 'U olma sotadi.']],
      writing: [['Ruscha «Non sotib olaman» deb yozing', "Я покупа'ю хлеб"], ['Ruscha «Avtobus kutyapman» deb yozing', "Я жду авто'бус"]],
    }),
    mk({
      id: 'ru.u41l3', titleUz: 'Спрашивать, отвечать, показывать, помогать', canDoUz: 'muloqot fe’llarini ishlata olasiz: спрашиваю, отвечаю, показываю, помогаю',
      blocks: [{ title: 'Muloqot fe’llari', body: ['спра́шивать → я спра́шиваю (so‘rayman); отвеча́ть → я отвеча́ю (javob beraman); пока́зывать → я пока́зываю (ko‘rsataman); помога́ть → я помога́ю (yordam beraman).', '«Я помога́ю бра́ту» — akamga yordam beraman. Kimga? so‘zi -у: бра́ту, ма́ме → ма́ме.'] }],
      cards: [["спра'шивать", 'so‘ramoq'], ["отвеча'ть", 'javob bermoq'], ["пока'зывать", 'ko‘rsatmoq'], ["помога'ть", 'yordam bermoq'], ["спра'шиваю", 'so‘rayman'], ["отвеча'ю", 'javob beraman'], ["пока'зываю", 'ko‘rsataman'], ["помога'ю", 'yordam beraman'], ["Я помога'ю бра'ту.", 'Akamga yordam beraman.'], ["Я отвеча'ю на вопро'с.", 'Savolga javob beraman.'], ["Я пока'зываю доро'гу.", 'Yo‘lni ko‘rsataman.'], ["Он спра'шивает а'дрес.", 'U manzilni so‘rayapti.']],
      sentences: [["Я помога'ю бра'ту.", ["Я", "помога'ю", "бра'ту."], 'Akamga yordam beraman.'], ["Он спра'шивает а'дрес.", ["Он", "спра'шивает", "а'дрес."], 'U manzilni so‘rayapti.']],
      dialog: [['A', "Помоги'те мне, пожа'луйста.", 'Menga yordam bering, iltimos.'], ['B', "Да, я помога'ю.", 'Ha, yordam beraman.'], ['A', "Покажи'те доро'гу.", 'Yo‘lni ko‘rsating.'], ['B', "Я пока'зываю: напра'во.", 'Ko‘rsataman: o‘ngga.']],
      writing: [['Ruscha «Akamga yordam beraman» deb yozing', "Я помога'ю бра'ту"], ['Ruscha «U manzilni so‘rayapti» deb yozing', "Он спра'шивает а'дрес"]],
    }),
  ],
};
