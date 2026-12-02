import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT18: LangModule = {
  id: 'ru.u18', titleUz: '18-unit: Ob-havo va fasllar', descUz: 'Ob-havo haqida gapiring, fasl va oylarni ayting, havoga qarab kiyim tanlang.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u18l1', titleUz: 'Ob-havo', canDoUz: 'bugungi va ertangi ob-havoni so‘ray va ayta olasiz',
      blocks: [
        { title: 'Ega kerak emas', body: ['Хо́лодно = (havo) sovuq — rus tilida «u» yoki «havo» so‘zi kerak emas. Тепло́ (iliq), жа́рко (issiq). Kelasi zamon: За́втра бу́дет тепло́.', 'Yomg‘ir va qor «yuradi»: Идёт дождь (yomg‘ir yog‘yapti), Идёт снег (qor yog‘yapti). Harorat: плюс два́дцать, ми́нус пять.'] },
      ],
      cards: [["пого'да", 'ob-havo'], ["Кака'я сего'дня пого'да?", 'Bugun ob-havo qanday?'], ["тепло'", 'iliq'], ["хо'лодно", 'sovuq'], ["жа'рко", 'issiq'], ["Сего'дня хо'лодно.", 'Bugun sovuq.'], ['дождь', 'yomg‘ir'], ['Идёт дождь.', 'Yomg‘ir yog‘yapti.'], ['снег', 'qor'], ['Идёт снег.', 'Qor yog‘yapti.'], ["со'лнце", 'quyosh'], ["ве'тер", 'shamol']],
      sentences: [["Сего'дня жа'рко.", ["Сего'дня", "жа'рко."], 'Bugun issiq.'], ["За'втра бу'дет тепло'.", ["За'втра", "бу'дет", "тепло'."], 'Ertaga iliq bo‘ladi.']],
      dialog: [['A', "Кака'я сего'дня пого'да?", 'Bugun ob-havo qanday?'], ['B', "Сего'дня хо'лодно. Идёт снег.", 'Bugun sovuq. Qor yog‘yapti.'], ['A', "А за'втра?", 'Ertaga-chi?'], ['B', "За'втра бу'дет тепло'.", 'Ertaga iliq bo‘ladi.']],
      writing: [['Ruscha «Bugun sovuq» deb yozing', "Сего'дня хо'лодно"], ['Ruscha «Yomg‘ir yog‘yapti» deb yozing', 'Идёт дождь']],
    }),
    mk({
      id: 'ru.u18l2', titleUz: 'Fasllar va oylar', canDoUz: 'fasl va oylarni ayta olasiz, qaysi faslni yoqtirishingizni tushuntira olasiz',
      blocks: [
        { title: 'Fasllar va oylar', body: ['«Qishda» — зимо́й, «bahorda» — весно́й, «yozda» — ле́том, «kuzda» — о́сенью. «Yanvarda» — в январе́, «iyulda» — в ию́ле (в + -е).', 'Oylar (kichik harf bilan): янва́рь, февра́ль, март, апре́ль, май, ию́нь, ию́ль, а́вгуст, сентя́брь, октя́брь, ноя́брь, дека́брь.'],
          table: [{ a: 'зима́ → зимо́й', b: 'qish → qishda' }, { a: 'весна́ → весно́й', b: 'bahor → bahorda' }, { a: 'ле́то → ле́том', b: 'yoz → yozda' }, { a: 'о́сень → о́сенью', b: 'kuz → kuzda' }] },
      ],
      cards: [["зима'", 'qish'], ["весна'", 'bahor'], ["ле'то", 'yoz'], ["о'сень", 'kuz'], ["зимо'й", 'qishda'], ["ле'том", 'yozda'], ["янва'рь", 'yanvar'], ["ию'ль", 'iyul'], ["в январе'", 'yanvarda'], ["в ию'ле", 'iyulda'], ["Я люблю' ле'то.", 'Men yozni yaxshi ko‘raman.'], ["Я не люблю' зи'му.", 'Men qishni yoqtirmayman.'], ["Ле'том в Ташке'нте жа'рко.", 'Yozda Toshkentda issiq.']],
      sentences: [["Зимо'й хо'лодно.", ["Зимо'й", "хо'лодно."], 'Qishda sovuq.'], ["В январе' идёт снег.", ['В', "январе'", 'идёт', 'снег.'], 'Yanvarda qor yog‘adi.']],
      dialog: [['A', "Я люблю' ле'то. А ты?", 'Men yozni yaxshi ko‘raman. Sen-chi?'], ['B', "Я то'же. Я не люблю' зи'му: зимо'й хо'лодно.", 'Men ham. Qishni yoqtirmayman: qishda sovuq.'], ['A', "Ле'том в Ташке'нте жа'рко!", 'Yozda Toshkentda issiq!'], ['B', "Да, в ию'ле о'чень жа'рко.", 'Ha, iyulda juda issiq.']],
      writing: [['Ruscha «Men yozni yaxshi ko‘raman» deb yozing', "Я люблю' ле'то"], ['Ruscha «yanvarda» deb yozing', "в январе'"]],
    }),
    mk({
      id: 'ru.u18l3', titleUz: 'Kiyim va ob-havo', canDoUz: 'kiyimlarni nomlay olasiz va havoga qarab nima kiyishni maslahat bera olasiz',
      blocks: [
        { title: 'Maslahat berish (buyruq)', body: ['Do‘stga: Наде́нь ку́ртку! (Kurtka kiy!), Возьми́ зо́нтик! (Soyabon ol!). Rasmiy: Наде́ньте, Возьми́те.', 'Tushum kelishigi yana ishlaydi: ку́ртка → наде́нь ку́ртку (ayol jinsi -у).'] },
      ],
      cards: [["оде'жда", 'kiyim'], ["ку'ртка", 'kurtka'], ["пальто'", 'palto'], ["ша'пка", 'shapka, telpak'], ["футбо'лка", 'futbolka'], ["брю'ки", 'shim'], ["пла'тье", 'ko‘ylak (ayollar)'], ["зо'нтик", 'soyabon'], ["Наде'нь ку'ртку!", 'Kurtka kiy!'], ["Возьми' зо'нтик!", 'Soyabon ol!'], ["на у'лице", 'ko‘chada, tashqarida']],
      sentences: [["На у'лице хо'лодно.", ['На', "у'лице", "хо'лодно."], 'Tashqarida sovuq.'], ["Возьми' зо'нтик, идёт дождь.", ["Возьми'", "зо'нтик,", 'идёт', 'дождь.'], 'Soyabon ol, yomg‘ir yog‘yapti.']],
      dialog: [['A', "На у'лице хо'лодно?", 'Tashqarida sovuqmi?'], ['B', "Да, о'чень. Наде'нь ку'ртку!", 'Ha, juda. Kurtka kiy!'], ['A', 'А дождь идёт?', 'Yomg‘ir yog‘yaptimi?'], ['B', "Да. Возьми' зо'нтик!", 'Ha. Soyabon ol!']],
      writing: [['Ruscha «Soyabon ol!» deb yozing', "Возьми' зо'нтик!"], ['Ruscha «Kurtka kiy!» deb yozing (ку́ртка → ?)', "Наде'нь ку'ртку!"]],
    }),
  ],
};
