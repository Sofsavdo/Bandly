import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT17: LangModule = {
  id: 'de.u17', titleUz: '17-unit: Telefon, harflab aytish va xat', descUz: 'Ismni harflab aytish, telefonda gaplashish, e-mail va xat yozish iboralari.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u17l1', titleUz: 'Alifbo nomlari va ismni harflab aytish', canDoUz: 'ismingiz va familiyangizni harflab ayta va shaxsiy ma‘lumot so‘ray olasiz',
      blocks: [
        { title: 'Nemis alifbosi (harf nomlari)', body: ['Telefonda yoki idorada ismingizni harflab aytishingiz kerak bo‘ladi. Harflarning nemischa nomlari o‘zbekchadan farq qiladi. Eng ko‘p chalkashadiganlari: J = yot, V = fau, W = ve, Y = üpsilon, Z = tset, Q = ku, C = tse. Qo‘shimcha harflar: Ä = «ä-Umlaut», Ö = «ö-Umlaut», Ü = «ü-Umlaut», ß = «Eszett» (es-tset).'],
          table: [{ a: 'A B C D E F G', b: 'ah, be, tse, de, eh, ef, ge' }, { a: 'H I J K L M N', b: 'ha, ih, yot, ka, el, em, en' }, { a: 'O P Q R S T U', b: 'oh, pe, ku, er, es, te, uh' }, { a: 'V W X Y Z', b: 'fau, ve, iks, üpsilon, tset' }] },
        { title: 'Ism va familiya', body: ['der Vorname = ism (oldingi ism); der Nachname = familiya. Savol: «Wie ist Ihr Nachname?» (Familiyangiz qanday?). Harflab so‘rash: «Wie schreibt man das?» (Bu qanday yoziladi?) yoki «Bitte buchstabieren Sie.» (Iltimos, harflab ayting).'] },
      ],
      cards: [['der Buchstabe', 'harf'], ['der Vorname', 'ism'], ['der Nachname', 'familiya'], ['buchstabieren', 'harflab aytmoq'], ['Wie schreibt man das?', 'Bu qanday yoziladi?'], ['Bitte buchstabieren Sie.', 'Iltimos, harflab ayting.'], ['Wie ist Ihr Nachname?', 'Familiyangiz qanday?'], ['Wie ist Ihr Vorname?', 'Ismingiz qanday?'], ['Mein Vorname ist Anna.', 'Mening ismim Anna.'], ['Mein Nachname ist Müller.', 'Mening familiyam Müller.']],
      sentences: [['Mein Vorname ist Anna.', ['Mein', 'Vorname', 'ist', 'Anna.'], 'Mening ismim Anna.'], ['Wie ist Ihr Nachname?', ['Wie', 'ist', 'Ihr', 'Nachname?'], 'Familiyangiz qanday?'], ['Bitte buchstabieren Sie.', ['Bitte', 'buchstabieren', 'Sie.'], 'Iltimos, harflab ayting.']],
      dialog: [['A', 'Guten Tag! Wie ist Ihr Vorname?', 'Xayrli kun! Ismingiz qanday?'], ['B', 'Mein Vorname ist Anna.', 'Mening ismim Anna.'], ['A', 'Und Ihr Nachname?', 'Familiyangiz-chi?'], ['B', 'Mein Nachname ist Müller.', 'Mening familiyam Müller.'], ['A', 'Bitte buchstabieren Sie.', 'Iltimos, harflab ayting.']],
      writing: [['Nemischa «Familiyangiz qanday?» deb yozing', 'Wie ist Ihr Nachname'], ['Nemischa «Iltimos, harflab ayting» deb yozing', 'Bitte buchstabieren Sie']],
    }),
    mk({
      id: 'de.u17l2', titleUz: 'Telefonda gaplashish', canDoUz: 'telefonda o‘zingizni tanishtira, kerakli odamni so‘ray va keyinroq qo‘ng‘iroq qilishni ayta olasiz',
      blocks: [
        { title: 'Telefon iboralari', body: ['Telefonda o‘zingizni «Hier ist Max» deb tanishtirasiz (bu yerda Maks) — «Ich bin Max» demaydi. Kerakli odamni so‘rash: «Kann ich bitte Frau Müller sprechen?» Kutdirish: «Einen Moment, bitte». Xayrlashish: «Auf Wiederhören!» (telefonda «Auf Wiedersehen» o‘rniga).', '«Ich rufe später an» = keyinroq qo‘ng‘iroq qilaman (anrufen — ajraladigan fe’l: «an» gap oxirida).'] },
      ],
      cards: [['der Moment', 'lahza'], ['später', 'keyinroq'], ['besetzt', 'band'], ['Hier ist Max.', 'Bu yerda Maks (telefonda).'], ['Mit wem spreche ich?', 'Kim bilan gaplashyapman?'], ['Kann ich bitte Frau Müller sprechen?', 'Iltimos, Müller xonim bilan gaplashsam bo‘ladimi?'], ['Einen Moment, bitte.', 'Bir lahza, iltimos.'], ['Sie ist nicht da.', 'U (ayol) yo‘q.'], ['Ich rufe später an.', 'Men keyinroq qo‘ng‘iroq qilaman.'], ['Die Nummer ist besetzt.', 'Raqam band.'], ['Auf Wiederhören!', 'Xayr! (telefonda)']],
      sentences: [['Hier ist Max.', ['Hier', 'ist', 'Max.'], 'Bu yerda Maks.'], ['Einen Moment, bitte.', ['Einen', 'Moment,', 'bitte.'], 'Bir lahza, iltimos.'], ['Ich rufe später an.', ['Ich', 'rufe', 'später', 'an.'], 'Men keyinroq qo‘ng‘iroq qilaman.']],
      dialog: [['A', 'Hier ist Max. Kann ich bitte Frau Müller sprechen?', 'Bu yerda Maks. Iltimos, Müller xonim bilan gaplashsam bo‘ladimi?'], ['B', 'Einen Moment, bitte. Sie ist nicht da.', 'Bir lahza, iltimos. U yo‘q.'], ['A', 'Ich rufe später an. Auf Wiederhören!', 'Men keyinroq qo‘ng‘iroq qilaman. Xayr!'], ['B', 'Auf Wiederhören!', 'Xayr!']],
      writing: [['Nemischa «Bir lahza, iltimos» deb yozing', 'Einen Moment, bitte'], ['Nemischa «Men keyinroq qo‘ng‘iroq qilaman» deb yozing', 'Ich rufe später an']],
    }),
    mk({
      id: 'de.u17l3', titleUz: 'E-mail va xat', canDoUz: 'e-mail manzilini ayta va qisqa xatni to‘g‘ri salomlashuv va xayrlashuv bilan yoza olasiz',
      blocks: [
        { title: 'E-mail manzilini aytish', body: ['@ = «at» (et), . = «Punkt», - = «Bindestrich», _ = «Unterstrich». Masalan, anna.mueller@mail.de «anna Punkt mueller at mail Punkt de» deb aytiladi. Savol: «Wie ist Ihre E-Mail-Adresse?»'] },
        { title: 'Xat: salomlashuv va xayrlashuv', body: ['Do‘stga: «Liebe Anna,» (erkakka: «Lieber Max,») … «Viele Grüße». Rasmiy xat: «Sehr geehrte Frau Müller,» (erkakka: «Sehr geehrter Herr Müller,») … «Mit freundlichen Grüßen». Rahmat: «Vielen Dank für Ihre Nachricht» (xabaringiz uchun katta rahmat).'],
          table: [{ a: 'Liebe Anna, … Viele Grüße', b: 'norasmiy xat' }, { a: 'Sehr geehrte Frau Müller, … Mit freundlichen Grüßen', b: 'rasmiy xat' }] },
      ],
      cards: [['die E-Mail', 'e-mail'], ['die Adresse', 'manzil'], ['die Nachricht', 'xabar'], ['schicken', 'jo‘natmoq'], ['Wie ist Ihre E-Mail-Adresse?', 'E-mail manzilingiz qanday?'], ['Ich schicke eine E-Mail.', 'Men e-mail jo‘nataman.'], ['Liebe Anna,', 'Aziz Anna, (norasmiy xat boshi)'], ['Viele Grüße', 'Hurmat bilan (norasmiy xat oxiri)'], ['Sehr geehrte Frau Müller,', 'Hurmatli Müller xonim, (rasmiy)'], ['Mit freundlichen Grüßen', 'Hurmat bilan (rasmiy xat oxiri)'], ['Vielen Dank für Ihre Nachricht.', 'Xabaringiz uchun katta rahmat.']],
      sentences: [['Ich schicke eine E-Mail.', ['Ich', 'schicke', 'eine', 'E-Mail.'], 'Men e-mail jo‘nataman.'], ['Wie ist Ihre E-Mail-Adresse?', ['Wie', 'ist', 'Ihre', 'E-Mail-Adresse?'], 'E-mail manzilingiz qanday?'], ['Vielen Dank für Ihre Nachricht.', ['Vielen', 'Dank', 'für', 'Ihre', 'Nachricht.'], 'Xabaringiz uchun katta rahmat.']],
      dialog: [['A', 'Wie ist Ihre E-Mail-Adresse?', 'E-mail manzilingiz qanday?'], ['B', 'Bitte buchstabieren Sie.', 'Iltimos, harflab ayting.'], ['A', 'Ich schicke eine Nachricht.', 'Men xabar jo‘nataman.'], ['B', 'Vielen Dank für Ihre Nachricht.', 'Xabaringiz uchun katta rahmat.']],
      writing: [['Nemischa «Men e-mail jo‘nataman» deb yozing', 'Ich schicke eine E-Mail'], ['Nemischa «E-mail manzilingiz qanday?» deb yozing', 'Wie ist Ihre E-Mail-Adresse']],
    }),
  ],
};
