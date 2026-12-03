import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT47: LangModule = {
  id: 'de.u47', titleUz: '46-unit: Qaratqich (Genitiv) va wegen, während', descUz: 'des Mannes, der Frau; wegen, während, trotz — sabab va vaqt.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u47l1', titleUz: 'des / der — kimning?', canDoUz: 'tegishlilikni Genitiv bilan ayta olasiz',
      blocks: [{ title: 'Genitiv', body: ['Erkak va o‘rta rod: des + ot + -(e)s: das Auto des Chefs — xo‘jayinning mashinasi. Ayol rodi va ko‘plik: der: die Tasche der Frau — ayolning sumkasi.', 'Og‘zaki nutqda ko‘pincha von + Dativ: das Auto von meinem Chef.'] }],
      cards: [['des Chefs', 'xo‘jayinning'], ['das Auto des Chefs', 'xo‘jayinning mashinasi'], ['der Frau', 'ayolning'], ['die Tasche', 'sumka'], ['die Tasche der Frau', 'ayolning sumkasi'], ['des Kindes', 'bolaning'], ['der Name des Kindes', 'bolaning ismi'], ['die Adresse', 'manzil'], ['die Adresse der Firma', 'firmaning manzili'], ['Wessen Tasche ist das?', 'Bu kimning sumkasi?'], ['wessen', 'kimning']],
      sentences: [['Das ist das Auto des Chefs.', ['Das', 'ist', 'das', 'Auto', 'des', 'Chefs.'], 'Bu xo‘jayinning mashinasi.'], ['Wie ist die Adresse der Firma?', ['Wie', 'ist', 'die', 'Adresse', 'der', 'Firma?'], 'Firmaning manzili qanday?']],
      dialog: [['A', 'Wessen Tasche ist das?', 'Bu kimning sumkasi?'], ['B', 'Das ist die Tasche der Frau dort.', 'Bu u yerdagi ayolning sumkasi.'], ['A', 'Und das Auto?', 'Mashina-chi?'], ['B', 'Das ist das Auto des Chefs.', 'Bu xo‘jayinning mashinasi.']],
      writing: [['Nemischa «Bu kimning sumkasi» deb yozing', 'Wessen Tasche ist das'], ['Nemischa «Bu xo‘jayinning mashinasi» deb yozing', 'Das ist das Auto des Chefs']],
    }),
    mk({
      id: 'de.u47l2', titleUz: 'wegen — sababli', canDoUz: 'sababni «wegen» bilan qisqa ayta olasiz',
      blocks: [{ title: 'wegen + Genitiv', body: ['wegen — …tufayli, …sababli: wegen des Wetters — ob-havo sababli, wegen der Krankheit — kasallik sababli.', 'Rasmiy xabarlarda ko‘p: Der Zug fällt wegen eines Streiks aus — Ish tashlash sababli poyezd qatnamaydi.'] }],
      cards: [['wegen', '…sababli'], ['des Wetters', 'ob-havoning'], ['wegen des Wetters', 'ob-havo sababli'], ['die Krankheit', 'kasallik'], ['wegen der Krankheit', 'kasallik sababli'], ['der Streik', 'ish tashlash'], ['eines Streiks', 'ish tashlashning'], ['fällt aus', 'bekor bo‘ladi'], ['Der Zug fällt wegen eines Streiks aus.', 'Ish tashlash sababli poyezd qatnamaydi.'], ['der Zug', 'poyezd'], ['Wegen des Wetters bleiben wir zu Hause.', 'Ob-havo sababli uyda qolamiz.']],
      sentences: [['Wegen des Wetters bleiben wir zu Hause.', ['Wegen', 'des', 'Wetters', 'bleiben', 'wir', 'zu', 'Hause.'], 'Ob-havo sababli uyda qolamiz.'], ['Der Zug fällt wegen eines Streiks aus.', ['Der', 'Zug', 'fällt', 'wegen', 'eines', 'Streiks', 'aus.'], 'Ish tashlash sababli poyezd qatnamaydi.']],
      dialog: [['A', 'Warum kommt der Zug nicht?', 'Nega poyezd kelmayapti?'], ['B', 'Der Zug fällt wegen eines Streiks aus.', 'Ish tashlash sababli poyezd qatnamaydi.'], ['A', 'Und morgen?', 'Ertaga-chi?'], ['B', 'Ich weiß es nicht. Wegen des Wetters bleiben wir zu Hause.', 'Bilmayman. Ob-havo sababli uyda qolamiz.']],
      writing: [['Nemischa «Ob-havo sababli uyda qolamiz» deb yozing', 'Wegen des Wetters bleiben wir zu Hause'], ['Nemischa «kasallik sababli» deb yozing', 'wegen der Krankheit']],
    }),
    mk({
      id: 'de.u47l3', titleUz: 'während, trotz — vaqt va qarshilik', canDoUz: '«paytida» va «…ga qaramay» ni ayta olasiz',
      blocks: [{ title: 'während va trotz', body: ['während + Genitiv — … paytida: während der Arbeit — ish paytida, während des Urlaubs — ta’til paytida.', 'trotz + Genitiv — …ga qaramay: trotz des Regens — yomg‘irga qaramay.'] }],
      cards: [['während', '… paytida'], ['während der Arbeit', 'ish paytida'], ['während des Urlaubs', 'ta’til paytida'], ['trotz', '…ga qaramay'], ['des Regens', 'yomg‘irning'], ['trotz des Regens', 'yomg‘irga qaramay'], ['das Handy', 'mobil telefon'], ['benutzen', 'foydalanmoq'], ['Während der Arbeit darf man das Handy nicht benutzen.', 'Ish paytida telefondan foydalanish mumkin emas.'], ['Trotz des Regens gehen wir spazieren.', 'Yomg‘irga qaramay sayr qilamiz.'], ['man', 'kishi (umumiy shaxs)']],
      sentences: [['Während der Arbeit darf man das Handy nicht benutzen.', ['Während', 'der', 'Arbeit', 'darf', 'man', 'das', 'Handy', 'nicht', 'benutzen.'], 'Ish paytida telefondan foydalanish mumkin emas.'], ['Trotz des Regens gehen wir spazieren.', ['Trotz', 'des', 'Regens', 'gehen', 'wir', 'spazieren.'], 'Yomg‘irga qaramay sayr qilamiz.']],
      dialog: [['A', 'Darf ich während der Arbeit das Handy benutzen?', 'Ish paytida telefondan foydalansam bo‘ladimi?'], ['B', 'Nein, während der Arbeit darf man das Handy nicht benutzen.', 'Yo‘q, ish paytida telefondan foydalanish mumkin emas.'], ['A', 'Und während der Pause?', 'Tanaffus paytida-chi?'], ['B', 'Ja, das ist kein Problem.', 'Ha, bu muammo emas.']],
      writing: [['Nemischa «Yomg‘irga qaramay sayr qilamiz» deb yozing', 'Trotz des Regens gehen wir spazieren'], ['Nemischa «ish paytida» deb yozing', 'während der Arbeit']],
    }),
  ],
};
