import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT44: LangModule = {
  id: 'ru.u44', titleUz: '43-unit: Shart mayli: бы', descUz: 'Muloyim istak, amalga oshmagan shart va muloyim iltimos: хоте́л бы, е́сли бы, вы не могли́ бы.',
  lessons: [
    mk({
      id: 'ru.u44l1', titleUz: 'Muloyim istak: хоте́л бы', canDoUz: 'istak va maslahatni muloyim ayta olasiz',
      blocks: [{ title: 'бы', body: ['O‘tgan zamon + бы = muloyim istak: Я хоте́л бы ко́фе — Men qahva istardim. Ayol: Я хоте́ла бы рабо́тать здесь.', 'Maslahat: На ва́шем ме́сте я бы пошёл к врачу́ — Sizning o‘rningizda shifokorga borardim.'] }],
      cards: [["бы", '(shart yuklamasi)'], ["хоте'л бы", 'istardim (erkak)'], ["хоте'ла бы", 'istardim (ayol)'], ["Я хоте'л бы ко'фе.", 'Men qahva istardim.'], ["Я хоте'ла бы рабо'тать здесь.", 'Men bu yerda ishlashni istardim.'], ["на ва'шем ме'сте", 'sizning o‘rningizda'], ["пошёл", 'borardim, bordi (erkak)'], ["На ва'шем ме'сте я бы пошёл к врачу'.", 'Sizning o‘rningizda shifokorga borardim.'], ["Бы'ло бы хорошо'.", 'Yaxshi bo‘lardi.'], ["сове'т", 'maslahat'], ["посове'товали", 'maslahat berardingiz'], ["Что бы вы посове'товали?", 'Nima maslahat berardingiz?']],
      sentences: [["Я хоте'л бы ко'фе.", ["Я", "хоте'л", "бы", "ко'фе."], 'Men qahva istardim.'], ["Бы'ло бы хорошо'.", ["Бы'ло", "бы", "хорошо'."], 'Yaxshi bo‘lardi.']],
      dialog: [['A', "Что бы вы посове'товали?", 'Nima maslahat berardingiz?'], ['B', "На ва'шем ме'сте я бы пошёл к врачу'.", 'Sizning o‘rningizda shifokorga borardim.'], ['A', "Да, бы'ло бы хорошо'.", 'Ha, yaxshi bo‘lardi.'], ['B', "Я хоте'л бы ко'фе.", 'Men qahva istardim.']],
      writing: [['Ruscha «Yaxshi bo‘lardi» deb yozing', "Бы'ло бы хорошо'"], ['Ruscha «Men qahva istardim» deb yozing', "Я хоте'л бы ко'фе"]],
    }),
    mk({
      id: 'ru.u44l2', titleUz: 'Amalga oshmagan shart: е́сли бы', canDoUz: 'bo‘lmagan holat haqida “…ganida …ardim” deya olasiz',
      blocks: [{ title: 'е́сли бы … бы', body: ['Ikkala qismda ham o‘tgan zamon + бы: Е́сли бы я знал, я бы сказа́л — Bilganimda aytardim.', 'Е́сли бы у меня́ бы́ло вре́мя, я бы пришёл — Vaqtim bo‘lganida kelardim.'] }],
      cards: [["е'сли бы", 'agar … bo‘lganida'], ["вре'мя", 'vaqt'], ["пришёл", 'keldi (erkak)'], ["Е'сли бы у меня' бы'ло вре'мя, я бы пришёл.", 'Vaqtim bo‘lganida kelardim.'], ["знал", 'bilardi (erkak)'], ["сказа'л", 'aytdi (erkak)'], ["Е'сли бы я знал, я бы сказа'л.", 'Bilganimda aytardim.'], ["де'ньги", 'pul'], ["бы'ли", 'bo‘ldi (ko‘plik)'], ["купи'л", 'sotib oldi (erkak)'], ["маши'ну", 'mashinani'], ["Е'сли бы бы'ли де'ньги, я бы купи'л маши'ну.", 'Pul bo‘lganida mashina olardim.'], ["жаль", 'afsus'], ["О'чень жаль.", 'Juda afsus.']],
      sentences: [["Е'сли бы я знал, я бы сказа'л.", ["Е'сли", "бы", "я", "знал,", "я", "бы", "сказа'л."], 'Bilganimda aytardim.'], ["О'чень жаль.", ["О'чень", "жаль."], 'Juda afsus.']],
      dialog: [['A', "Почему' ты не пришёл вчера'?", 'Kecha nega kelmading?'], ['B', "Я не знал. Е'сли бы я знал, я бы пришёл.", 'Bilmadim. Bilganimda kelardim.'], ['A', "Жаль!", 'Afsus!'], ['B', "Да, о'чень жаль.", 'Ha, juda afsus.']],
      writing: [['Ruscha «Bilganimda aytardim» deb yozing', "Е'сли бы я знал, я бы сказа'л"], ['Ruscha «Juda afsus» deb yozing', "О'чень жаль"]],
    }),
    mk({
      id: 'ru.u44l3', titleUz: 'Muloyim iltimos: вы не могли́ бы', canDoUz: 'notanish odamdan juda muloyim iltimos qila olasiz',
      blocks: [{ title: 'Не могли́ бы вы…?', body: ['Вы не могли́ бы + fe’l (noaniq shakl)? = “…olmaysizmi?” — eng muloyim iltimos: Вы не могли́ бы помо́чь? — Yordam bera olmaysizmi?', 'Javob: Коне́чно — Albatta. С удово́льствием — Bajonidil.'] }],
      cards: [["могли' бы", 'qila olarmidingiz'], ["помо'чь", 'yordam bermoq'], ["Вы не могли' бы помо'чь?", 'Yordam bera olmaysizmi?'], ["ме'дленнее", 'sekinroq'], ["Вы не могли' бы говори'ть ме'дленнее?", 'Sekinroq gapira olmaysizmi?'], ["повтори'ть", 'takrorlamoq'], ["Не могли' бы вы повтори'ть?", 'Takrorlab bera olmaysizmi?'], ["откры'ть", 'ochmoq'], ["окно'", 'deraza'], ["Вы не могли' бы откры'ть окно'?", 'Derazani ochib bera olmaysizmi?'], ["Коне'чно.", 'Albatta.'], ["С удово'льствием.", 'Bajonidil.']],
      sentences: [["Вы не могли' бы помо'чь?", ["Вы", "не", "могли'", "бы", "помо'чь?"], 'Yordam bera olmaysizmi?'], ["Не могли' бы вы повтори'ть?", ["Не", "могли'", "бы", "вы", "повтори'ть?"], 'Takrorlab bera olmaysizmi?']],
      dialog: [['A', "Извини'те, вы не могли' бы помо'чь?", 'Kechirasiz, yordam bera olmaysizmi?'], ['B', "Коне'чно.", 'Albatta.'], ['A', "Вы не могли' бы говори'ть ме'дленнее?", 'Sekinroq gapira olmaysizmi?'], ['B', "С удово'льствием.", 'Bajonidil.']],
      writing: [['Ruscha «Yordam bera olmaysizmi» deb yozing', "Вы не могли' бы помо'чь"], ['Ruscha «Albatta» deb yozing', "Коне'чно"]],
    }),
  ],
};
