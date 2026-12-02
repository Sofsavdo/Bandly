import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT40: LangModule = {
  id: 'ru.u40', titleUz: '19-unit: Shahar joylari va ko‘cha', descUz: 'Kutubxona, universitet, stadion, bozor; «куда?» (в/на + -у); ko‘chadagi belgilar: svetofor, chorraha, o‘tish joyi.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u40l1', titleUz: 'Shahardagi joylar 2', canDoUz: 'shahardagi ko‘proq joylarni nomlay olasiz va qayerdaligini ayta olasiz',
      blocks: [{ title: 'Joylar', body: ['библиоте́ка (kutubxona), университе́т, музе́й, теа́тр, кинотеа́тр, стадио́н, мече́ть (masjid), пло́щадь (maydon), мост, база́р, бассе́йн.', '«Где?»: в библиоте́ке, в музе́е, на стадио́не, на база́ре, на пло́щади — oxiri -е.'] }],
      cards: [["библиоте'ка", 'kutubxona'], ["университе'т", 'universitet'], ["музе'й", 'muzey'], ["теа'тр", 'teatr'], ["кинотеа'тр", 'kinoteatr'], ["стадио'н", 'stadion'], ["мече'ть", 'masjid'], ["пло'щадь", 'maydon'], ["мост", 'ko‘prik'], ["база'р", 'bozor'], ["бассе'йн", 'basseyn'], ["парк", 'bog‘, park']],
      sentences: [["Библиоте'ка далеко'.", ["Библиоте'ка", "далеко'."], 'Kutubxona uzoqda.'], ["Стадио'н ря'дом.", ["Стадио'н", "ря'дом."], 'Stadion yaqinda.']],
      dialog: [['A', "Где музе'й?", 'Muzey qayerda?'], ['B', "Музе'й ря'дом.", 'Muzey yaqinda.'], ['A', "А мече'ть?", 'Masjid-chi?'], ['B', "Мече'ть далеко'.", 'Masjid uzoqda.']],
      writing: [['Ruscha «Kutubxona uzoqda» deb yozing', "Библиоте'ка далеко'"], ['Ruscha «Stadion yaqinda» deb yozing', "Стадио'н ря'дом"]],
    }),
    mk({
      id: 'ru.u40l2', titleUz: 'Куда́? Я иду́ в…', canDoUz: 'qayerga ketayotganingizni ayta olasiz: Я иду́ в библиоте́ку, на база́р, на стадио́н',
      blocks: [{ title: 'Qayerga? — -у', body: ['«Куда́?» (qayerga?) savolida ayol jinsidagi so‘z -у ga o‘tadi: библиоте́ка → в библиоте́ку, шко́ла → в шко́лу, апте́ка → в апте́ку. Erkak jins o‘zgarmaydi: в парк, на стадио́н, на база́р, в музе́й.', 'Qaysi «в», qaysi «на»: на + база́р, стадио́н, по́чту, заво́д, рабо́ту; в + qolgan ko‘pchilik joylar.'] }],
      cards: [["в библиоте'ку", 'kutubxonaga'], ["в шко'лу", 'maktabga'], ["в парк", 'bog‘ga'], ["на стадио'н", 'stadionga'], ["на база'р", 'bozorga'], ["в музе'й", 'muzeyga'], ["на по'чту", 'pochtaga'], ["на заво'д", 'zavodga'], ["на рабо'ту", 'ishga'], ["Я иду' в парк.", 'Men bog‘ga ketyapman.'], ["Мы идём на база'р.", 'Biz bozorga ketyapmiz.'], ["Куда' вы идёте?", 'Qayerga ketyapsiz?']],
      sentences: [["Я иду' в библиоте'ку.", ["Я", "иду'", "в", "библиоте'ку."], 'Men kutubxonaga ketyapman.'], ["Мы идём на стадио'н.", ["Мы", "идём", "на", "стадио'н."], 'Biz stadionga ketyapmiz.']],
      dialog: [['A', "Куда' вы идёте?", 'Qayerga ketyapsiz?'], ['B', "Я иду' на база'р.", 'Men bozorga ketyapman.'], ['A', "А вы?", 'Siz-chi?'], ['B', "Я иду' в библиоте'ку.", 'Men kutubxonaga ketyapman.']],
      writing: [['Ruscha «Men kutubxonaga ketyapman» deb yozing', "Я иду' в библиоте'ку"], ['Ruscha «Biz stadionga ketyapmiz» deb yozing', "Мы идём на стадио'н"]],
    }),
    mk({
      id: 'ru.u40l3', titleUz: 'Ko‘cha belgilari', canDoUz: 'ko‘chada yo‘nalish so‘zlarini tushunasiz: svetofor, chorraha, o‘tish joyi',
      blocks: [{ title: 'Ko‘cha', body: ['светофо́р (svetofor), перекрёсток (chorraha), перехо́д (o‘tish joyi), тротуа́р (yo‘lak), поворо́т (burilish), тупи́к, дорога́, ма́шина ✓.', '«На светофо́ре напра́во» — svetoforda o‘ngga. «Че́рез перекрёсток» — chorrahadan o‘tib.'] }],
      cards: [["светофо'р", 'svetofor'], ["перекрёсток", 'chorraha'], ["перехо'д", 'o‘tish joyi'], ["тротуа'р", 'yo‘lak'], ["поворо'т", 'burilish'], ["тупи'к", 'berk ko‘cha'], ["доро'га", 'yo‘l'], ["на светофо'ре", 'svetoforda'], ["че'рез перекрёсток", 'chorrahadan o‘tib'], ["Здесь перехо'д.", 'Bu yerda o‘tish joyi.'], ["Поворо'т напра'во.", 'O‘ngga burilish.'], ["Доро'га далеко'.", 'Yo‘l uzoq.']],
      sentences: [["Здесь перехо'д.", ["Здесь", "перехо'д."], 'Bu yerda o‘tish joyi.'], ["На светофо'ре нале'во.", ["На", "светофо'ре", "нале'во."], 'Svetoforda chapga.']],
      dialog: [['A', "Где перехо'д?", 'O‘tish joyi qayerda?'], ['B', "Перехо'д там, на светофо'ре.", 'O‘tish joyi o‘sha yerda, svetoforda.'], ['A', "А апте'ка?", 'Dorixona-chi?'], ['B', "Апте'ка че'рез перекрёсток.", 'Dorixona chorrahadan o‘tib.']],
      writing: [['Ruscha «Bu yerda o‘tish joyi» deb yozing', "Здесь перехо'д"], ['Ruscha «Svetoforda chapga» deb yozing', "На светофо'ре нале'во"]],
    }),
  ],
};
