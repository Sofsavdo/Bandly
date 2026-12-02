import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT37: LangModule = {
  id: 'de.u37', titleUz: '37-unit: Bank va pochta', descUz: 'Hisob ochish, pul yechish, o‘tkazma, karta muammosi; paket va xat jo‘natish.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u37l1', titleUz: 'Konto eröffnen, Geld abheben', canDoUz: 'bankda hisob ochishni va pul yechishni so‘ray olasiz: Ich möchte ein Konto eröffnen',
      blocks: [
        { title: 'Bankda', body: ['die Bank (bank), das Konto (hisob), abheben (pul yechmoq), einzahlen (pul qo‘ymoq), die Gebühr (to‘lov, komissiya). Germaniyada ishlash va ijara uchun hisob raqami (Konto) kerak bo‘ladi.', 'Ibora: Ich möchte ein Konto eröffnen. Ich möchte Geld abheben. Was kostet das Konto? Pasport (Ausweis) va yashash manzili kerak bo‘ladi.'] },
      ],
      cards: [['die Bank', 'bank'], ['abheben', 'pul yechmoq'], ['einzahlen', 'pul qo‘ymoq'], ['die Gebühr', 'komissiya, to‘lov'], ['Ich möchte ein Konto eröffnen.', 'Men hisob ochmoqchiman.'], ['Ich möchte Geld abheben.', 'Men pul yechmoqchiman.'], ['Was kostet das Konto?', 'Hisob qancha turadi?'], ['Brauche ich einen Ausweis?', 'Menga pasport kerakmi?']],
      sentences: [['Ich möchte ein Konto eröffnen.', ['Ich', 'möchte', 'ein', 'Konto', 'eröffnen.'], 'Men hisob ochmoqchiman.'], ['Ich möchte Geld abheben.', ['Ich', 'möchte', 'Geld', 'abheben.'], 'Men pul yechmoqchiman.']],
      dialog: [['A', 'Guten Tag. Ich möchte ein Konto eröffnen.', 'Xayrli kun. Men hisob ochmoqchiman.'], ['B', 'Gern. Haben Sie einen Ausweis?', 'Marhamat. Pasportingiz bormi?'], ['A', 'Ja. Was kostet das Konto?', 'Ha. Hisob qancha turadi?'], ['B', 'Die Gebühr ist klein.', 'Komissiya kichik.']],
      writing: [['Nemischa «Men hisob ochmoqchiman» deb yozing', 'Ich möchte ein Konto eröffnen'], ['Nemischa «Men pul yechmoqchiman» deb yozing', 'Ich möchte Geld abheben'], ['Nemischa «Hisob qancha turadi?» deb yozing', 'Was kostet das Konto']],
    }),
    mk({
      id: 'de.u37l2', titleUz: 'Überweisung und Bankkarte', canDoUz: 'o‘tkazma va karta muammosini ayta olasiz: Meine Karte ist gesperrt, Ich möchte Geld überweisen',
      blocks: [
        { title: 'O‘tkazma va karta', body: ['überweisen (o‘tkazmoq), die Überweisung (o‘tkazma), die IBAN (hisob raqami), die Karte (karta), gesperrt (bloklangan). Ish haqi odatda o‘tkazma bilan keladi.', 'Muammo: Meine Karte funktioniert nicht. Meine Karte ist gesperrt. Murojaat: Können Sie mir helfen?'] },
      ],
      cards: [['überweisen', 'o‘tkazmoq'], ['die Überweisung', 'o‘tkazma'], ['die IBAN', 'hisob raqami (IBAN)'], ['gesperrt', 'bloklangan'], ['Ich möchte Geld überweisen.', 'Men pul o‘tkazmoqchiman.'], ['Wie ist Ihre IBAN?', 'IBAN raqamingiz qanday?'], ['Meine Karte funktioniert nicht.', 'Kartam ishlamayapti.'], ['Meine Karte ist gesperrt.', 'Kartam bloklangan.']],
      sentences: [['Ich möchte Geld überweisen.', ['Ich', 'möchte', 'Geld', 'überweisen.'], 'Men pul o‘tkazmoqchiman.'], ['Meine Karte ist gesperrt.', ['Meine', 'Karte', 'ist', 'gesperrt.'], 'Kartam bloklangan.']],
      dialog: [['A', 'Entschuldigung. Meine Karte ist gesperrt.', 'Kechirasiz. Kartam bloklangan.'], ['B', 'Können Sie bitte Ihren Ausweis zeigen?', 'Iltimos, pasportingizni ko‘rsata olasizmi?'], ['A', 'Hier. Ich möchte auch Geld überweisen.', 'Mana. Men pul ham o‘tkazmoqchiman.'], ['B', 'Wie ist Ihre IBAN?', 'IBAN raqamingiz qanday?']],
      writing: [['Nemischa «Men pul o‘tkazmoqchiman» deb yozing', 'Ich möchte Geld überweisen'], ['Nemischa «Kartam bloklangan» deb yozing', 'Meine Karte ist gesperrt'], ['Nemischa «Kartam ishlamayapti» deb yozing', 'Meine Karte funktioniert nicht']],
    }),
    mk({
      id: 'de.u37l3', titleUz: 'Auf der Post: Paket und Brief', canDoUz: 'pochtada ayta olasiz: Ich möchte ein Paket abholen, Ich möchte einen Brief schicken, Wie lange dauert das?',
      blocks: [
        { title: 'Pochtada', body: ['das Paket (posilka), der Brief (xat), die Briefmarke (marka), abholen (olib ketmoq). Posilka uyda bo‘lmasangiz pochtaga qoldiriladi: Ich möchte ein Paket abholen. Hujjat (Ausweis) so‘raladi.', 'Savollar: Ich möchte einen Brief schicken. Wie lange dauert das? (Qancha vaqt oladi?) Was kostet das?'] },
      ],
      cards: [['das Paket', 'posilka'], ['der Brief', 'xat'], ['die Briefmarke', 'marka'], ['abholen', 'olib ketmoq'], ['dauern', 'davom etmoq'], ['Ich möchte ein Paket abholen.', 'Men posilkamni olib ketmoqchiman.'], ['Ich möchte einen Brief schicken.', 'Men xat jo‘natmoqchiman.'], ['Wie lange dauert das?', 'Bu qancha vaqt oladi?'], ['Haben Sie einen Ausweis?', 'Pasportingiz bormi?']],
      sentences: [['Ich möchte ein Paket abholen.', ['Ich', 'möchte', 'ein', 'Paket', 'abholen.'], 'Men posilkamni olib ketmoqchiman.'], ['Wie lange dauert das?', ['Wie', 'lange', 'dauert', 'das?'], 'Bu qancha vaqt oladi?']],
      dialog: [['A', 'Guten Tag. Ich möchte ein Paket abholen.', 'Xayrli kun. Men posilkamni olib ketmoqchiman.'], ['B', 'Haben Sie einen Ausweis?', 'Pasportingiz bormi?'], ['A', 'Ja, hier. Ich möchte auch einen Brief schicken.', 'Ha, mana. Men xat ham jo‘natmoqchiman.'], ['B', 'Das dauert zwei Tage.', 'Bu ikki kun oladi.']],
      writing: [['Nemischa «Men posilkamni olib ketmoqchiman» deb yozing', 'Ich möchte ein Paket abholen'], ['Nemischa «Men xat jo‘natmoqchiman» deb yozing', 'Ich möchte einen Brief schicken'], ['Nemischa «Bu qancha vaqt oladi?» deb yozing', 'Wie lange dauert das']],
    }),
  ],
};
