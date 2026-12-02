import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT8: LangModule = {
  id: 'de.u8', titleUz: '8-unit: Shahar va yo‘l', descUz: 'Shahardagi joylar, yo‘l so‘rash va ko‘rsatish, transport.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u8l1', titleUz: 'Shahardagi joylar', canDoUz: 'shahardagi asosiy joylarni atay va ular qayerdaligini so‘ray olasiz',
      blocks: [
        { title: 'Joyni so‘rash', body: ['Eng foydali gap: «Entschuldigung, wo ist der Bahnhof?» (Kechirasiz, vokzal qayerda?). Har doim avval «Entschuldigung» deng — bu xushmuomalalik belgisi.', 'Joy nomlarini artikli bilan yodlang: der Bahnhof, die Apotheke, das Krankenhaus, die Post, der Supermarkt.'] },
      ],
      cards: [['der Bahnhof', 'vokzal'], ['die Apotheke', 'dorixona'], ['das Krankenhaus', 'kasalxona'], ['die Post', 'pochta'], ['der Supermarkt', 'supermarket'], ['der Park', 'park'], ['die Haltestelle', 'bekat'], ['der Flughafen', 'aeroport'], ['Wo ist der Bahnhof?', 'Vokzal qayerda?'], ['Wo ist die Apotheke?', 'Dorixona qayerda?'], ['Wo ist das Krankenhaus?', 'Kasalxona qayerda?'], ['Entschuldigung, wo ist die Post?', 'Kechirasiz, pochta qayerda?']],
      sentences: [['Wo ist der Bahnhof?', ['Wo', 'ist', 'der', 'Bahnhof?'], 'Vokzal qayerda?'], ['Wo ist die Apotheke?', ['Wo', 'ist', 'die', 'Apotheke?'], 'Dorixona qayerda?'], ['Wo ist der Supermarkt?', ['Wo', 'ist', 'der', 'Supermarkt?'], 'Supermarket qayerda?']],
      dialog: [['A', 'Entschuldigung, wo ist die Post?', 'Kechirasiz, pochta qayerda?'], ['B', 'Die Post ist dort.', 'Pochta u yerda.'], ['A', 'Und wo ist der Bahnhof?', 'Vokzal-chi?'], ['B', 'Der Bahnhof ist hier.', 'Vokzal bu yerda.'], ['A', 'Danke!', 'Rahmat!']],
      writing: [['Nemischa «Dorixona qayerda?» deb yozing', 'Wo ist die Apotheke'], ['Nemischa «Vokzal qayerda?» deb yozing', 'Wo ist der Bahnhof']],
    }),
    mk({
      id: 'de.u8l2', titleUz: 'Yo‘l ko‘rsatish', canDoUz: 'yo‘l so‘rashga javob tushuna va oddiy yo‘l ko‘rsata olasiz',
      blocks: [
        { title: 'Yo‘nalishlar', body: ['links = chapga; rechts = o‘ngga; geradeaus = to‘g‘ri. Buyruq (rasmiy): «Gehen Sie links!» — fe’l birinchi, keyin Sie.', 'nah = yaqin; weit = uzoq. «Ist es weit?» (Uzoqmi?) — «Nein, es ist nah.» (Yo‘q, yaqin).'],
          table: [{ a: 'Gehen Sie geradeaus.', b: 'To‘g‘riga boring.' }, { a: 'Gehen Sie links.', b: 'Chapga boring.' }, { a: 'Gehen Sie rechts.', b: 'O‘ngga boring.' }] },
      ],
      cards: [['dann', 'keyin; so‘ng'], ['links', 'chapga; chapda'], ['rechts', 'o‘ngga; o‘ngda'], ['geradeaus', 'to‘g‘ri'], ['nah', 'yaqin'], ['weit', 'uzoq'], ['Gehen Sie geradeaus.', 'To‘g‘riga boring.'], ['Gehen Sie links.', 'Chapga boring.'], ['Gehen Sie rechts.', 'O‘ngga boring.'], ['Ist es weit?', 'Uzoqmi?'], ['Nein, es ist nah.', 'Yo‘q, yaqin.'], ['Dort ist die Post.', 'Pochta u yerda.']],
      sentences: [['Gehen Sie geradeaus.', ['Gehen', 'Sie', 'geradeaus.'], 'To‘g‘riga boring.'], ['Gehen Sie links.', ['Gehen', 'Sie', 'links.'], 'Chapga boring.'], ['Nein, es ist nah.', ['Nein,', 'es', 'ist', 'nah.'], 'Yo‘q, yaqin.']],
      dialog: [['A', 'Entschuldigung, wo ist der Bahnhof?', 'Kechirasiz, vokzal qayerda?'], ['B', 'Gehen Sie geradeaus. Dann gehen Sie rechts.', 'To‘g‘riga boring. Keyin o‘ngga boring.'], ['A', 'Ist es weit?', 'Uzoqmi?'], ['B', 'Nein, es ist nah.', 'Yo‘q, yaqin.'], ['A', 'Danke!', 'Rahmat!']],
      writing: [['Nemischa «Chapga boring» deb yozing', 'Gehen Sie links'], ['Nemischa «Uzoqmi?» deb yozing', 'Ist es weit']],
    }),
    mk({
      id: 'de.u8l3', titleUz: 'Transport va chipta', canDoUz: 'qaysi transportda yurishingizni ayta va chipta so‘ray olasiz',
      blocks: [
        { title: 'Transport', body: ['mit = …bilan: Ich fahre mit dem Bus (men avtobusda boraman). mit dem Bus / mit dem Zug / mit dem Auto / mit dem Fahrrad (velosiped). Piyoda: zu Fuß — «Ich gehe zu Fuß».', 'Chipta so‘rash: «Eine Fahrkarte, bitte» (Bitta chipta, iltimos). U-Bahn = metro; S-Bahn = shahar elektrichkasi.'],
          table: [{ a: 'Ich fahre mit dem Bus.', b: 'Men avtobusda boraman.' }, { a: 'Ich fahre mit dem Zug.', b: 'Men poyezdda boraman.' }, { a: 'Ich gehe zu Fuß.', b: 'Men piyoda ketyapman.' }] },
      ],
      cards: [['der Bus', 'avtobus'], ['die U-Bahn', 'metro'], ['der Zug', 'poyezd'], ['das Auto', 'mashina'], ['das Fahrrad', 'velosiped'], ['die Fahrkarte', 'chipta'], ['zu Fuß', 'piyoda'], ['Eine Fahrkarte, bitte.', 'Bitta chipta, iltimos.'], ['Ich fahre mit dem Bus.', 'Men avtobusda boraman.'], ['Ich fahre mit dem Zug.', 'Men poyezdda boraman.'], ['Ich gehe zu Fuß.', 'Men piyoda ketyapman.'], ['Gute Fahrt!', 'Yo‘lingiz bexatar bo‘lsin!']],
      sentences: [['Ich fahre mit dem Bus.', ['Ich', 'fahre', 'mit', 'dem', 'Bus.'], 'Men avtobusda boraman.'], ['Eine Fahrkarte, bitte.', ['Eine', 'Fahrkarte,', 'bitte.'], 'Bitta chipta, iltimos.'], ['Ich gehe zu Fuß.', ['Ich', 'gehe', 'zu', 'Fuß.'], 'Men piyoda ketyapman.']],
      dialog: [['A', 'Guten Tag! Eine Fahrkarte, bitte.', 'Xayrli kun! Bitta chipta, iltimos.'], ['B', 'Bitte. Das kostet zwei Euro.', 'Marhamat. Bu ikki evro.'], ['A', 'Danke! Ich fahre mit dem Bus.', 'Rahmat! Men avtobusda boraman.'], ['B', 'Gute Fahrt!', 'Yo‘lingiz bexatar bo‘lsin!']],
      writing: [['Nemischa «Bitta chipta, iltimos» deb yozing', 'Eine Fahrkarte, bitte'], ['Nemischa «Men avtobusda boraman» deb yozing', 'Ich fahre mit dem Bus']],
    }),
  ],
};
