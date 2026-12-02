import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT15: LangModule = {
  id: 'de.u15', titleUz: '15-unit: Oylar, sana va ob-havo', descUz: 'Oylar, tug‘ilgan kun, sanani aytish, fasllar va ob-havo.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u15l1', titleUz: 'Oylar va fasllar', canDoUz: '12 oyni va 4 faslni ayta olasiz',
      blocks: [
        { title: 'Oylar — der (erkak jins)', body: ['Barcha oylar va fasllar «der»: der Januar, der Februar … der Dezember; der Frühling, der Sommer, der Herbst, der Winter. «…da» uchun «im»: im Mai (may oyida), im Sommer (yozda).', 'Yodlash uchun: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember — o‘zbekcha nomlarga juda o‘xshash.'],
          table: [{ a: 'im Januar', b: 'yanvarda' }, { a: 'im Sommer', b: 'yozda' }, { a: 'im Winter', b: 'qishda' }, { a: 'Im Juli ist es heiß.', b: 'Iyulda issiq.' }] },
      ],
      cards: [['der Januar', 'yanvar'], ['der Februar', 'fevral'], ['der März', 'mart'], ['der April', 'aprel'], ['der Mai', 'may'], ['der Juni', 'iyun'], ['der Juli', 'iyul'], ['der August', 'avgust'], ['der September', 'sentabr'], ['der Oktober', 'oktabr'], ['der November', 'noyabr'], ['der Dezember', 'dekabr'], ['der Monat', 'oy (vaqt birligi)']],
      sentences: [['Im Januar ist es kalt.', ['Im', 'Januar', 'ist', 'es', 'kalt.'], 'Yanvarda sovuq.'], ['Im Juli ist es heiß.', ['Im', 'Juli', 'ist', 'es', 'heiß.'], 'Iyulda issiq.'], ['Der Mai ist schön.', ['Der', 'Mai', 'ist', 'schön.'], 'May go‘zal.']],
      dialog: [['A', 'Welcher Monat ist heute?', 'Hozir qaysi oy?'], ['B', 'Heute ist es Dezember.', 'Hozir dekabr.'], ['A', 'Im Dezember ist es kalt.', 'Dekabrda sovuq.'], ['B', 'Ja, sehr kalt!', 'Ha, juda sovuq!']],
      writing: [['Nemischa «Iyulda issiq» deb yozing', 'Im Juli ist es heiß'], ['Nemischa «Yanvarda sovuq» deb yozing', 'Im Januar ist es kalt']],
    }),
    mk({
      id: 'de.u15l2', titleUz: 'Sana va tug‘ilgan kun', canDoUz: 'sanani aytib bera va tug‘ilgan kuningizni ayta olasiz',
      blocks: [
        { title: 'Tartib sonlar (sana)', body: ['Sana tartib son bilan aytiladi: der erste Mai (1-may), der zweite Mai (2-may), der dritte Mai (3-may), der vierte … Ko‘p tartib sonlar -te bilan tugaydi (4–19), 20 dan boshlab -ste (der zwanzigste). «am» + -en: Mein Geburtstag ist am fünften Juni (tug‘ilgan kunim 5-iyunda).', 'Tabriklash: «Alles Gute zum Geburtstag!» (Tug‘ilgan kuningiz bilan!). Savol: «Wann haben Sie Geburtstag?».'],
          table: [{ a: 'der erste Mai', b: '1-may' }, { a: 'der dritte Mai', b: '3-may' }, { a: 'am fünften Juni', b: '5-iyunda' }] },
      ],
      cards: [['der Geburtstag', 'tug‘ilgan kun'], ['das Datum', 'sana'], ['Wann haben Sie Geburtstag?', 'Tug‘ilgan kuningiz qachon?'], ['Mein Geburtstag ist im Mai.', 'Mening tug‘ilgan kunim mayda.'], ['Welches Datum ist heute?', 'Bugun nechanchi?'], ['Heute ist der erste Mai.', 'Bugun 1-may.'], ['Heute ist der zweite Mai.', 'Bugun 2-may.'], ['Heute ist der dritte Mai.', 'Bugun 3-may.'], ['Mein Geburtstag ist am fünften Juni.', 'Mening tug‘ilgan kunim 5-iyunda.'], ['Alles Gute zum Geburtstag!', 'Tug‘ilgan kuningiz bilan!']],
      sentences: [['Heute ist der erste Mai.', ['Heute', 'ist', 'der', 'erste', 'Mai.'], 'Bugun 1-may.'], ['Mein Geburtstag ist im Mai.', ['Mein', 'Geburtstag', 'ist', 'im', 'Mai.'], 'Mening tug‘ilgan kunim mayda.'], ['Wann haben Sie Geburtstag?', ['Wann', 'haben', 'Sie', 'Geburtstag?'], 'Tug‘ilgan kuningiz qachon?']],
      dialog: [['A', 'Wann haben Sie Geburtstag?', 'Tug‘ilgan kuningiz qachon?'], ['B', 'Mein Geburtstag ist am fünften Juni.', 'Mening tug‘ilgan kunim 5-iyunda.'], ['A', 'Welches Datum ist heute?', 'Bugun nechanchi?'], ['B', 'Heute ist der erste Mai.', 'Bugun 1-may.'], ['A', 'Alles Gute zum Geburtstag!', 'Tug‘ilgan kuningiz bilan!']],
      writing: [['Nemischa «Bugun 3-may» deb yozing', 'Heute ist der dritte Mai'], ['Nemischa «Tug‘ilgan kuningiz qachon?» deb yozing', 'Wann haben Sie Geburtstag']],
    }),
    mk({
      id: 'de.u15l3', titleUz: 'Ob-havo', canDoUz: 'ob-havoni tasvirlay va ob-havo haqida so‘ray olasiz',
      blocks: [
        { title: 'Es regnet, es schneit', body: ['Ob-havo gaplarida «es» (u) ishlatiladi, u hech narsaga ishora qilmaydi: Es regnet (yomg‘ir yog‘yapti), Es schneit (qor yog‘yapti), Die Sonne scheint (quyosh charaqlayapti), Es ist kalt / warm / heiß.', 'Savol: Wie ist das Wetter? (Ob-havo qanday?). Fasl: Im Winter ist es kalt. Im Sommer ist es heiß.'],
          table: [{ a: 'Es regnet.', b: 'Yomg‘ir yog‘yapti.' }, { a: 'Es schneit.', b: 'Qor yog‘yapti.' }, { a: 'Die Sonne scheint.', b: 'Quyosh charaqlayapti.' }, { a: 'Wie ist das Wetter?', b: 'Ob-havo qanday?' }] },
      ],
      cards: [['das Wetter', 'ob-havo'], ['der Frühling', 'bahor'], ['der Sommer', 'yoz'], ['der Herbst', 'kuz'], ['der Winter', 'qish'], ['der Regen', 'yomg‘ir'], ['der Schnee', 'qor'], ['der Wind', 'shamol'], ['Wie ist das Wetter?', 'Ob-havo qanday?'], ['Es regnet.', 'Yomg‘ir yog‘yapti.'], ['Es schneit.', 'Qor yog‘yapti.'], ['Die Sonne scheint.', 'Quyosh charaqlayapti.']],
      sentences: [['Es regnet.', ['Es', 'regnet.'], 'Yomg‘ir yog‘yapti.'], ['Im Winter ist es kalt.', ['Im', 'Winter', 'ist', 'es', 'kalt.'], 'Qishda sovuq.'], ['Die Sonne scheint.', ['Die', 'Sonne', 'scheint.'], 'Quyosh charaqlayapti.']],
      dialog: [['A', 'Wie ist das Wetter?', 'Ob-havo qanday?'], ['B', 'Es regnet. Es ist kalt.', 'Yomg‘ir yog‘yapti. Sovuq.'], ['A', 'Im Sommer ist es heiß. Die Sonne scheint.', 'Yozda issiq. Quyosh charaqlaydi.'], ['B', 'Der Sommer ist schön!', 'Yoz go‘zal!']],
      writing: [['Nemischa «Yomg‘ir yog‘yapti» deb yozing', 'Es regnet'], ['Nemischa «Ob-havo qanday?» deb yozing', 'Wie ist das Wetter']],
    }),
  ],
};
