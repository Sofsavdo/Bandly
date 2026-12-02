import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT10: LangModule = {
  id: 'ru.u10', titleUz: '10-unit: O‘tgan zamon', descUz: 'Kecha qayerda bo‘lganingizni va nima qilganingizni aytib bering: o‘tgan zamon jinsga qarab.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u10l1', titleUz: 'Был, была́, бы́ли', canDoUz: 'qayerda bo‘lganingizni ayta olasiz; o‘tgan zamonni jinsga qarab to‘g‘ri tanlaysiz',
      blocks: [
        { title: 'O‘tgan zamon jinsga qarab o‘zgaradi', body: ['Rus tilida o‘tgan zamon shaxsga emas, JINSGA qarab o‘zgaradi: erkak — был, ayol — была́, ko‘plik — бы́ли. Demak, ayol kishi «Я была́», erkak «Я был» deydi.', 'Qayerda bo‘lgansiz? — Где вы бы́ли? Javob: Я был до́ма (uyda), Я была́ на рабо́те (ishda).'],
          table: [{ a: 'он, я (erkak)', b: 'был' }, { a: 'она́, я (ayol)', b: 'была́' }, { a: 'оно́', b: 'бы́ло' }, { a: 'мы, вы, они́', b: 'бы́ли' }] },
      ],
      cards: [['был', 'edi, bo‘ldi (erkak)'], ["была'", 'edi, bo‘ldi (ayol)'], ["бы'ло", 'edi (o‘rta jins)'], ["бы'ли", 'edi (ko‘plik)'], ["вчера'", 'kecha'], ["до'ма", 'uyda'], ["Где ты был вчера'?", 'Kecha qayerda eding? (erkakka)'], ["Вчера' я был до'ма.", 'Kecha uyda edim (erkak).'], ["Я была' на рабо'те.", 'Men ishda edim (ayol).'], ["Мы бы'ли в Москве'.", 'Biz Moskvada edik.'], ["в магази'не", 'do‘konda'], ["Вчера' бы'ло хорошо'.", 'Kecha yaxshi bo‘ldi.']],
      sentences: [["Она' была' в магази'не.", ["Она'", "была'", 'в', "магази'не."], 'U do‘konda edi.'], ["Вчера' мы бы'ли до'ма.", ["Вчера'", 'мы', "бы'ли", "до'ма."], 'Kecha biz uyda edik.']],
      dialog: [['A', "Где ты был вчера'?", 'Kecha qayerda eding?'], ['B', "Я был до'ма. А ты?", 'Uyda edim. Sen-chi?'], ['A', "Я была' на рабо'те, пото'м в магази'не.", 'Ishda edim, keyin do‘konda.'], ['B', "Хорошо'!", 'Yaxshi!']],
      writing: [['Ruscha «Kecha uyda edim» deb yozing (erkak)', "Вчера' я был до'ма"], ['Ruscha «Men ishda edim» deb yozing (ayol)', "Я была' на рабо'те"], ['Ruscha «Biz Moskvada edik» deb yozing', "Мы бы'ли в Москве'"]],
    }),
    mk({
      id: 'ru.u10l2', titleUz: 'O‘tgan zamon fe’llari: -л, -ла, -ли', canDoUz: 'kecha nima qilganingizni ayta olasiz va boshqalardan so‘ray olasiz',
      blocks: [
        { title: 'Qolip juda oson', body: ['Fe’lning boshlang‘ich shaklidan -ть olib tashlanadi va -л (erkak), -ла (ayol), -ли (ko‘plik) qo‘shiladi: рабо́тать → рабо́тал, рабо́тала, рабо́тали.', 'Xuddi shunday: чита́ть → чита́л, де́лать → де́лал, смотре́ть → смотре́л, жить → жил. Что ты де́лал вчера́? = Kecha nima qilding?'],
          table: [{ a: 'рабо́тать', b: 'рабо́тал / рабо́тала / рабо́тали' }, { a: 'смотре́ть', b: 'смотре́л / смотре́ла / смотре́ли' }, { a: 'жить', b: 'жил / жила́ / жи́ли' }] },
      ],
      cards: [["рабо'тал", 'ishladi (erkak)'], ["рабо'тала", 'ishladi (ayol)'], ["рабо'тали", 'ishladik, ishladilar'], ["Что ты де'лал вчера'?", 'Kecha nima qilding?'], ["Я чита'л.", 'O‘qidim (erkak).'], ["смотре'ть", 'ko‘rmoq, tomosha qilmoq'], ['фильм', 'film'], ["Я смотре'ла фильм.", 'Film ko‘rdim (ayol).'], ["Она' гото'вила у'жин.", 'U kechki ovqat tayyorladi.'], ["Я жил в Ташке'нте.", 'Toshkentda yashaganman (erkak).'], ["Мы говори'ли по-ру'сски.", 'Biz ruscha gaplashdik.']],
      sentences: [["Вчера' я рабо'тал.", ["Вчера'", 'я', "рабо'тал."], 'Kecha ishladim (erkak).'], ["Вчера' я смотре'ла фильм.", ["Вчера'", 'я', "смотре'ла", 'фильм.'], 'Kecha film ko‘rdim (ayol).']],
      dialog: [['A', "Что ты де'лал вчера'?", 'Kecha nima qilding?'], ['B', "Я рабо'тал, пото'м чита'л. А ты?", 'Ishladim, keyin o‘qidim. Sen-chi?'], ['A', "Я смотре'ла фильм. Мы говори'ли по-ру'сски!", 'Film ko‘rdim. Biz ruscha gaplashdik!'], ['B', "О'чень хорошо'!", 'Juda yaxshi!']],
      writing: [['Ruscha «Kecha nima qilding?» deb yozing', "Что ты де'лал вчера'?"], ['Ruscha «Film ko‘rdim» deb yozing (ayol)', "Я смотре'ла фильм"], ['Ruscha «Biz ishladik» deb yozing', "Мы рабо'тали"]],
    }),
    mk({
      id: 'ru.u10l3', titleUz: 'Hikoya: kechagi kunim', canDoUz: 'kechagi kuningiz haqida 4–5 gapli qisqa hikoya ayta va o‘qib tushuna olasiz',
      blocks: [
        { title: 'Hikoyani bog‘lash', body: ['снача́ла (avval) → пото́м (keyin) → ве́чером (kechqurun). Bu so‘zlar hikoyani tartibli qiladi.', 'ходи́ть — piyoda borish, е́здить — transportda: Я ходи́л в магази́н (do‘konga bordim). Я е́здил на рабо́ту на метро́ (ishga metroda bordim).'] },
      ],
      cards: [["снача'ла", 'avval'], ["за'втракал", 'nonushta qildi (erkak)'], ["обе'дала", 'tushlik qildi (ayol)'], ["Я ходи'л в магази'н.", 'Do‘konga bordim (erkak).'], ["Я ходи'ла в магази'н.", 'Do‘konga bordim (ayol).'], ["Я е'здил на рабо'ту на метро'.", 'Ishga metroda bordim (erkak).'], ["отдыха'л", 'dam oldi (erkak)'], ["Я спал.", 'Uxladim (erkak).'], ["Как прошёл день?", 'Kun qanday o‘tdi?'], ["Хорошо', спаси'бо.", 'Yaxshi, rahmat.']],
      sentences: [["Снача'ла я за'втракал, пото'м рабо'тал.", ["Снача'ла", 'я', "за'втракал,", "пото'м", "рабо'тал."], 'Avval nonushta qildim, keyin ishladim.'], ["Ве'чером я отдыха'л.", ["Ве'чером", 'я', "отдыха'л."], 'Kechqurun dam oldim.']],
      dialog: [['A', 'Как прошёл день?', 'Kuning qanday o‘tdi?'], ['B', "Хорошо'. Снача'ла я е'здил на рабо'ту на метро'.", 'Yaxshi. Avval ishga metroda bordim.'], ['A', "А пото'м?", 'Keyin-chi?'], ['B', "Пото'м я ходи'л в магази'н. Ве'чером я отдыха'л.", 'Keyin do‘konga bordim. Kechqurun dam oldim.']],
      passages: [["Вчера' я рабо'тала. Снача'ла я за'втракала, пото'м е'здила на рабо'ту на метро'. Ве'чером я гото'вила у'жин и смотре'ла фильм.", 'Kecha ishladim. Avval nonushta qildim, keyin ishga metroda bordim. Kechqurun kechki ovqat tayyorladim va film ko‘rdim.', 'Kechqurun u nima qildi?', ['Ovqat tayyorladi va film ko‘rdi', 'Do‘konga bordi', 'Ishladi', 'Uxladi'], 0]],
      writing: [['Ruscha «Do‘konga bordim» deb yozing (erkak)', "Я ходи'л в магази'н"], ['Ruscha «Avval nonushta qildim, keyin ishladim» deb yozing (erkak)', "Снача'ла я за'втракал, пото'м рабо'тал"]],
    }),
  ],
};
