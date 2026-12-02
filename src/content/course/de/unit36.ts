import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT36: LangModule = {
  id: 'de.u36', titleUz: '36-unit: Yo‘lda: transport, chipta, aeroport', descUz: 'Straßenbahn, U-Bahn, Verspätung, umsteigen; chipta sotib olish; aeroport va yo‘qolgan bagaj.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u36l1', titleUz: 'Straßenbahn, U-Bahn, Verspätung', canDoUz: 'shahar transportida savol bera olasiz: Wo muss ich umsteigen? Der Zug hat Verspätung',
      blocks: [
        { title: 'Transport so‘zlari', body: ['die Straßenbahn (tramvay), die U-Bahn (metro), der Fahrplan (jadval), die Verspätung (kechikish), umsteigen (boshqasiga o‘tmoq). Der Zug hat Verspätung. = Poyezd kechikyapti.', 'Savollar: Wo muss ich umsteigen? Welches Gleis? Wann fährt der nächste Zug? Germaniyada kechikish tez-tez bo‘ladi, shuning uchun ilovada Fahrplan ni tekshiring.'] },
      ],
      cards: [['die Straßenbahn', 'tramvay'], ['die U-Bahn', 'metro'], ['der Fahrplan', 'harakat jadvali'], ['die Verspätung', 'kechikish'], ['umsteigen', 'boshqa transportga o‘tmoq'], ['Wo muss ich umsteigen?', 'Qayerda o‘tishim kerak?'], ['Welches Gleis?', 'Qaysi yo‘lak (platforma)?'], ['Der Zug hat Verspätung.', 'Poyezd kechikyapti.'], ['Wann fährt der nächste Zug?', 'Keyingi poyezd qachon jo‘naydi?']],
      sentences: [['Der Zug hat Verspätung.', ['Der', 'Zug', 'hat', 'Verspätung.'], 'Poyezd kechikyapti.'], ['Wo muss ich umsteigen?', ['Wo', 'muss', 'ich', 'umsteigen?'], 'Qayerda o‘tishim kerak?']],
      dialog: [['A', 'Entschuldigung, wann fährt der nächste Zug?', 'Kechirasiz, keyingi poyezd qachon jo‘naydi?'], ['B', 'Der Zug hat Verspätung. Er fährt um zehn Uhr.', 'Poyezd kechikyapti. U soat o‘nda jo‘naydi.'], ['A', 'Welches Gleis?', 'Qaysi platforma?'], ['B', 'Gleis drei. Dann müssen Sie umsteigen.', '3-platforma. Keyin o‘tishingiz kerak.']],
      writing: [['Nemischa «Poyezd kechikyapti» deb yozing', 'Der Zug hat Verspätung'], ['Nemischa «Qayerda o‘tishim kerak?» deb yozing', 'Wo muss ich umsteigen'], ['Nemischa «Qaysi platforma?» deb yozing', 'Welches Gleis']],
    }),
    mk({
      id: 'de.u36l2', titleUz: 'Fahrkarte kaufen', canDoUz: 'chipta sotib ola olasiz: Einmal nach Berlin, bitte. Einfach oder hin und zurück? Was kostet die Fahrkarte?',
      blocks: [
        { title: 'Chipta olish', body: ['Einmal nach Berlin, bitte. = Berlinga bitta chipta, iltimos. einfach — bir tomonga, hin und zurück — borish-qaytish. Was kostet die Fahrkarte? der Automat — chipta avtomati; to‘lov: mit Karte oder bar (naqd).', 'Gibt es einen Rabatt? = Chegirma bormi? (talabalar, bolalar, 49 Euro-chipta kabi)'] },
      ],
      cards: [['einfach', 'bir tomonga'], ['hin und zurück', 'borish-qaytish'], ['der Automat', 'avtomat'], ['der Rabatt', 'chegirma'], ['bar', 'naqd'], ['Einmal nach Berlin, bitte.', 'Berlinga bitta chipta, iltimos.'], ['Einfach oder hin und zurück?', 'Bir tomonga yoki borish-qaytish?'], ['Was kostet die Fahrkarte?', 'Chipta qancha turadi?'], ['Gibt es einen Rabatt?', 'Chegirma bormi?']],
      sentences: [['Einmal nach Berlin, bitte.', ['Einmal', 'nach', 'Berlin,', 'bitte.'], 'Berlinga bitta chipta, iltimos.'], ['Gibt es einen Rabatt?', ['Gibt', 'es', 'einen', 'Rabatt?'], 'Chegirma bormi?']],
      dialog: [['A', 'Guten Tag. Einmal nach Berlin, bitte.', 'Xayrli kun. Berlinga bitta chipta, iltimos.'], ['B', 'Einfach oder hin und zurück?', 'Bir tomonga yoki borish-qaytish?'], ['A', 'Hin und zurück. Was kostet die Fahrkarte?', 'Borish-qaytish. Chipta qancha turadi?'], ['B', 'Zwanzig Euro. Bar oder mit Karte?', 'Yigirma yevro. Naqdmi yoki karta bilan?']],
      writing: [['Nemischa «Berlinga bitta chipta, iltimos» deb yozing', 'Einmal nach Berlin, bitte'], ['Nemischa «Chipta qancha turadi?» deb yozing', 'Was kostet die Fahrkarte'], ['Nemischa «Chegirma bormi?» deb yozing', 'Gibt es einen Rabatt']],
    }),
    mk({
      id: 'de.u36l3', titleUz: 'Am Flughafen: Koffer, Flug', canDoUz: 'aeroportda aniq ayta olasiz: Mein Koffer ist weg, Der Flug hat Verspätung, Wo ist der Ausgang?',
      blocks: [
        { title: 'Aeroport', body: ['der Flug (reys), der Koffer (chamadon), das Gepäck (bagaj), die Ankunft (kelish), weg (yo‘q bo‘lgan). Der Flug hat Verspätung. = Reys kechikyapti. Mein Koffer ist weg. = Chamadonim yo‘qoldi.', 'Chamadon yo‘qolsa, Gepäckschalter (bagaj xizmati) ga boring: raqam va ismingizni ayting.'] },
      ],
      cards: [['der Flug', 'reys (parvoz)'], ['der Koffer', 'chamadon'], ['das Gepäck', 'bagaj'], ['die Ankunft', 'kelish'], ['weg', 'yo‘q (yo‘qolgan)'], ['Mein Koffer ist weg.', 'Chamadonim yo‘qoldi.'], ['Der Flug hat Verspätung.', 'Reys kechikyapti.'], ['Wo ist der Ausgang?', 'Chiqish qayerda?'], ['Wo ist mein Gepäck?', 'Mening bagajim qayerda?']],
      sentences: [['Mein Koffer ist weg.', ['Mein', 'Koffer', 'ist', 'weg.'], 'Chamadonim yo‘qoldi.'], ['Wo ist mein Gepäck?', ['Wo', 'ist', 'mein', 'Gepäck?'], 'Mening bagajim qayerda?']],
      dialog: [['A', 'Entschuldigung. Mein Koffer ist weg.', 'Kechirasiz. Chamadonim yo‘qoldi.'], ['B', 'Wie heißen Sie?', 'Ismingiz nima?'], ['A', 'Ich heiße Karimova. Wo ist mein Gepäck?', 'Mening ismim Karimova. Mening bagajim qayerda?'], ['B', 'Warten Sie bitte. Der Flug hat Verspätung.', 'Iltimos, kuting. Reys kechikyapti.']],
      writing: [['Nemischa «Chamadonim yo‘qoldi» deb yozing', 'Mein Koffer ist weg'], ['Nemischa «Reys kechikyapti» deb yozing', 'Der Flug hat Verspätung'], ['Nemischa «Chiqish qayerda?» deb yozing', 'Wo ist der Ausgang']],
    }),
  ],
};
