import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT20: LangModule = {
  id: 'de.u20', titleUz: '20-unit: O‘tgan zamon (Perfekt) 2', descUz: 'sein bilan Perfekt, kuchli fe’llar va sayohat haqida hikoya: Ich bin gefahren, Ich habe gegessen.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u20l1', titleUz: 'sein + Partizip II: harakat fe’llari', canDoUz: 'borish, kelish, uchish kabi harakat fe’llarini o‘tgan zamonda «sein» bilan ayta olasiz',
      blocks: [
        { title: 'Harakat va holat o‘zgarishi: sein', body: ['Harakat (gehen, kommen, fahren, fliegen) va holat o‘zgarishini (aufstehen, bleiben) bildiruvchi fe’llar Perfekt’ni «haben» bilan emas, «sein» bilan yasaydi: Ich bin nach Hause gegangen.', '«sein» o‘zgarishi: ich bin, du bist, er/sie ist, wir sind, ihr seid, sie/Sie sind. Partizip II ko‘pincha -en bilan tugaydi (kuchli fe’llar): gehen → gegangen, kommen → gekommen, fahren → gefahren, fliegen → geflogen, bleiben → geblieben. Ularni yodlab borish kerak.'],
          table: [{ a: 'gehen → gegangen', b: 'ketmoq, bormoq' }, { a: 'kommen → gekommen', b: 'kelmoq' }, { a: 'fahren → gefahren', b: 'minib/yurib bormoq' }, { a: 'fliegen → geflogen', b: 'uchmoq' }, { a: 'bleiben → geblieben', b: 'qolmoq' }] },
      ],
      cards: [['gegangen', 'ketildi (gehen)'], ['gekommen', 'kelindi (kommen)'], ['gefahren', 'borildi (fahren)'], ['geflogen', 'uchildi (fliegen)'], ['geblieben', 'qolindi (bleiben)'], ['wohin', 'qayerga'], ['Ich bin nach Hause gegangen.', 'Men uyga ketdim.'], ['Ich bin gestern gekommen.', 'Men kecha keldim.'], ['Ich bin mit dem Bus gefahren.', 'Men avtobusda bordim.'], ['Wir sind nach Berlin geflogen.', 'Biz Berlinga uchib bordik.'], ['Ich bin zu Hause geblieben.', 'Men uyda qoldim.'], ['Wohin sind Sie gefahren?', 'Qayerga bordingiz?']],
      sentences: [['Ich bin nach Hause gegangen.', ['Ich', 'bin', 'nach', 'Hause', 'gegangen.'], 'Men uyga ketdim.'], ['Wir sind nach Berlin geflogen.', ['Wir', 'sind', 'nach', 'Berlin', 'geflogen.'], 'Biz Berlinga uchib bordik.'], ['Ich bin zu Hause geblieben.', ['Ich', 'bin', 'zu', 'Hause', 'geblieben.'], 'Men uyda qoldim.']],
      dialog: [['A', 'Wohin sind Sie gefahren?', 'Qayerga bordingiz?'], ['B', 'Ich bin nach Berlin gefahren. Ich bin mit dem Zug gefahren.', 'Men Berlinga bordim. Poyezdda bordim.'], ['A', 'Sind Sie gestern gekommen?', 'Kecha keldingizmi?'], ['B', 'Ja, ich bin gestern gekommen.', 'Ha, kecha keldim.']],
      writing: [['Nemischa «Men uyga ketdim» deb yozing', 'Ich bin nach Hause gegangen'], ['Nemischa «Men avtobusda bordim» deb yozing', 'Ich bin mit dem Bus gefahren']],
    }),
    mk({
      id: 'de.u20l2', titleUz: 'Kuchli fe’llar: gegessen, getrunken, gesehen', canDoUz: 'eng ko‘p uchraydigan kuchli fe’llarning o‘tgan zamonini ayta olasiz',
      blocks: [
        { title: 'Kuchli (nomuntazam) fe’llar', body: ['Bu fe’llar «haben» bilan keladi, lekin Partizip II si -en bilan tugaydi va ko‘pincha unli o‘zgaradi. Ularni ro‘yxat bilan yodlang: essen → gegessen, trinken → getrunken, sehen → gesehen, sprechen → gesprochen, schreiben → geschrieben, lesen → gelesen, nehmen → genommen, schlafen → geschlafen.'],
          table: [{ a: 'Ich habe Suppe gegessen.', b: 'Men sho‘rva yedim.' }, { a: 'Ich habe Kaffee getrunken.', b: 'Men kofe ichdim.' }, { a: 'Ich habe einen Film gesehen.', b: 'Men film ko‘rdim.' }, { a: 'Ich habe gut geschlafen.', b: 'Men yaxshi uxladim.' }] },
      ],
      cards: [['gegessen', 'yeyildi (essen)'], ['getrunken', 'ichildi (trinken)'], ['gesehen', 'ko‘rildi (sehen)'], ['gesprochen', 'gapirildi (sprechen)'], ['geschrieben', 'yozildi (schreiben)'], ['gelesen', 'o‘qildi (lesen)'], ['geschlafen', 'uxlandi (schlafen)'], ['der Film', 'film'], ['Ich habe Suppe gegessen.', 'Men sho‘rva yedim.'], ['Ich habe Kaffee getrunken.', 'Men kofe ichdim.'], ['Ich habe einen Film gesehen.', 'Men film ko‘rdim.'], ['Ich habe eine E-Mail geschrieben.', 'Men e-mail yozdim.']],
      sentences: [['Ich habe Suppe gegessen.', ['Ich', 'habe', 'Suppe', 'gegessen.'], 'Men sho‘rva yedim.'], ['Ich habe einen Film gesehen.', ['Ich', 'habe', 'einen', 'Film', 'gesehen.'], 'Men film ko‘rdim.'], ['Ich habe gut geschlafen.', ['Ich', 'habe', 'gut', 'geschlafen.'], 'Men yaxshi uxladim.']],
      dialog: [['A', 'Was haben Sie gestern gemacht?', 'Kecha nima qildingiz?'], ['B', 'Ich habe einen Film gesehen. Ich habe Suppe gegessen.', 'Men film ko‘rdim. Men sho‘rva yedim.'], ['A', 'Haben Sie gut geschlafen?', 'Yaxshi uxladingizmi?'], ['B', 'Ja, ich habe sehr gut geschlafen.', 'Ha, juda yaxshi uxladim.']],
      writing: [['Nemischa «Men film ko‘rdim» deb yozing', 'Ich habe einen Film gesehen'], ['Nemischa «Men e-mail yozdim» deb yozing', 'Ich habe eine E-Mail geschrieben']],
    }),
    mk({
      id: 'de.u20l3', titleUz: 'Sayohat: Wie war die Reise?', canDoUz: 'sayohat yoki dam olish haqida qisqa hikoya qila va «war» bilan baho bera olasiz',
      blocks: [
        { title: 'war = edi (sein ning o‘tgan zamoni)', body: ['«sein» va «haben» uchun nutqda Perfekt emas, oddiy o‘tgan zamon (Präteritum) ishlatiladi: ich war (men edim), er/sie war, wir waren; ich hatte (menda bor edi).', 'Savol: «Wie war die Reise?» (Sayohat qanday o‘tdi?). Javob: «Die Reise war sehr schön» (Sayohat juda yoqimli edi). «Das Wetter war gut» (ob-havo yaxshi edi).'],
          table: [{ a: 'Es war schön.', b: 'Bu yoqimli edi.' }, { a: 'Ich war in Berlin.', b: 'Men Berlinda edim.' }, { a: 'Wie war das Wetter?', b: 'Ob-havo qanday edi?' }] },
      ],
      cards: [['die Reise', 'sayohat'], ['der Urlaub', 'ta’til'], ['war', 'edi'], ['im Urlaub', 'ta’tilda'], ['Wie war die Reise?', 'Sayohat qanday o‘tdi?'], ['Die Reise war sehr schön.', 'Sayohat juda yoqimli edi.'], ['Das Wetter war gut.', 'Ob-havo yaxshi edi.'], ['Ich war in Berlin.', 'Men Berlinda edim.'], ['Ich bin im Urlaub nach Berlin gefahren.', 'Men ta’tilda Berlinga bordim.'], ['Es war schön.', 'Bu yoqimli edi.']],
      sentences: [['Wie war die Reise?', ['Wie', 'war', 'die', 'Reise?'], 'Sayohat qanday o‘tdi?'], ['Das Wetter war gut.', ['Das', 'Wetter', 'war', 'gut.'], 'Ob-havo yaxshi edi.'], ['Ich war in Berlin.', ['Ich', 'war', 'in', 'Berlin.'], 'Men Berlinda edim.']],
      dialog: [['A', 'Wie war der Urlaub?', 'Ta’til qanday o‘tdi?'], ['B', 'Der Urlaub war sehr schön. Ich bin nach Berlin gefahren.', 'Ta’til juda yoqimli o‘tdi. Men Berlinga bordim.'], ['A', 'Und das Wetter?', 'Ob-havo-chi?'], ['B', 'Das Wetter war gut. Es war warm.', 'Ob-havo yaxshi edi. Iliq edi.']],
      writing: [['Nemischa «Sayohat qanday o‘tdi?» deb yozing', 'Wie war die Reise'], ['Nemischa «Ob-havo yaxshi edi» deb yozing', 'Das Wetter war gut']],
    }),
  ],
};
