import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT30: LangModule = {
  id: 'de.u30', titleUz: '29-unit: Idoralar va hujjatlar', descUz: 'Ro‘yxatdan o‘tish, anketa to‘ldirish, bank hisobi va sug‘urta — Germaniyada hayot uchun zarur.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u30l1', titleUz: 'Ro‘yxatdan o‘tish (Anmeldung)', canDoUz: 'idorada yashash joyingizni ro‘yxatdan o‘tkazishni so‘ray olasiz',
      blocks: [
        { title: 'Idorada', body: ['das Amt = idora (davlat). Germaniyada yangi manzilga ko‘chgach, ro‘yxatdan o‘tish shart: die Anmeldung. Kerak: der Ausweis (shaxsiy hujjat) va der Mietvertrag (ijara shartnomasi).', 'Foydali gaplar: «Ich möchte mich anmelden» (Ro‘yxatdan o‘tmoqchiman). «Ich brauche einen Termin» (Menga qabul vaqti kerak). «Ich habe meinen Ausweis dabei» (Hujjatim yonimda).'],
          table: [{ a: 'das Amt', b: 'idora' }, { a: 'die Anmeldung', b: 'ro‘yxatdan o‘tish' }, { a: 'der Ausweis', b: 'shaxsiy hujjat' }, { a: 'der Termin', b: 'qabul vaqti' }] },
      ],
      cards: [['das Amt', 'idora'], ['die Anmeldung', 'ro‘yxatdan o‘tish'], ['der Ausweis', 'shaxsiy hujjat'], ['der Mietvertrag', 'ijara shartnomasi'], ['der Termin', 'qabul vaqti'], ['Ich möchte mich anmelden.', 'Men ro‘yxatdan o‘tmoqchiman.'], ['Ich brauche einen Termin.', 'Menga qabul vaqti kerak.'], ['Ich habe meinen Ausweis dabei.', 'Hujjatim yonimda.'], ['Hier ist mein Mietvertrag.', 'Mana mening ijara shartnomam.'], ['Bringen Sie Ihren Ausweis mit.', 'Hujjatingizni olib keling.']],
      sentences: [['Ich möchte mich anmelden.', ['Ich', 'möchte', 'mich', 'anmelden.'], 'Men ro‘yxatdan o‘tmoqchiman.'], ['Ich brauche einen Termin.', ['Ich', 'brauche', 'einen', 'Termin.'], 'Menga qabul vaqti kerak.'], ['Ich habe meinen Ausweis dabei.', ['Ich', 'habe', 'meinen', 'Ausweis', 'dabei.'], 'Hujjatim yonimda.']],
      dialog: [['A', 'Guten Tag! Ich möchte mich anmelden.', 'Xayrli kun! Men ro‘yxatdan o‘tmoqchiman.'], ['B', 'Haben Sie einen Termin?', 'Sizda qabul vaqti bormi?'], ['A', 'Nein, ich brauche einen Termin.', 'Yo‘q, menga qabul vaqti kerak.'], ['B', 'Morgen um neun Uhr. Bringen Sie Ihren Ausweis und den Mietvertrag mit.', 'Ertaga soat to‘qqizda. Hujjatingiz va ijara shartnomangizni olib keling.']],
      writing: [['Nemischa «Men ro‘yxatdan o‘tmoqchiman» deb yozing', 'Ich möchte mich anmelden'], ['Nemischa «Menga qabul vaqti kerak» deb yozing', 'Ich brauche einen Termin']],
    }),
    mk({
      id: 'de.u30l2', titleUz: 'Anketani to‘ldirish', canDoUz: 'oddiy anketani to‘ldira olasiz va xodimdan so‘ray olasiz',
      blocks: [
        { title: 'Anketa (Formular)', body: ['das Formular = anketa. ausfüllen = to‘ldirmoq; unterschreiben = imzolamoq. die Unterschrift = imzo. Anketadagi maydonlar: der Name, der Vorname (ism), der Nachname (familiya), das Geburtsdatum (tug‘ilgan sana), die Adresse, die Staatsangehörigkeit (fuqarolik).', 'Savol: «Können Sie mir helfen?» (Menga yordam bera olasizmi?). «Wo muss ich unterschreiben?» (Qayerga imzo qo‘yishim kerak?). Javob: «Hier unten.» (Mana bu yerda, pastda.)'],
          table: [{ a: 'das Formular ausfüllen', b: 'anketani to‘ldirmoq' }, { a: 'die Unterschrift', b: 'imzo' }, { a: 'der Nachname', b: 'familiya' }, { a: 'das Geburtsdatum', b: 'tug‘ilgan sana' }] },
      ],
      cards: [['das Formular', 'anketa'], ['ausfüllen', 'to‘ldirmoq'], ['unterschreiben', 'imzolamoq'], ['die Unterschrift', 'imzo'], ['der Vorname', 'ism'], ['der Nachname', 'familiya'], ['das Geburtsdatum', 'tug‘ilgan sana'], ['die Staatsangehörigkeit', 'fuqarolik'], ['Können Sie mir helfen?', 'Menga yordam bera olasizmi?'], ['Wo muss ich unterschreiben?', 'Qayerga imzo qo‘yishim kerak?'], ['Ich fülle das Formular aus.', 'Men anketani to‘ldiryapman.'], ['Natürlich!', 'Albatta!'], ['Mein Nachname ist Karimova.', 'Mening familiyam Karimova.'], ['Bitte unterschreiben Sie unten.', 'Iltimos, pastda imzo qo‘ying.']],
      sentences: [['Ich fülle das Formular aus.', ['Ich', 'fülle', 'das', 'Formular', 'aus.'], 'Men anketani to‘ldiryapman.'], ['Können Sie mir helfen?', ['Können', 'Sie', 'mir', 'helfen?'], 'Menga yordam bera olasizmi?'], ['Wo muss ich unterschreiben?', ['Wo', 'muss', 'ich', 'unterschreiben?'], 'Qayerga imzo qo‘yishim kerak?']],
      dialog: [['A', 'Können Sie mir helfen? Ich fülle das Formular aus.', 'Menga yordam bera olasizmi? Men anketani to‘ldiryapman.'], ['B', 'Natürlich. Wie ist Ihr Vorname und Ihr Nachname?', 'Albatta. Ismingiz va familiyangiz nima?'], ['A', 'Mein Vorname ist Anna und mein Nachname ist Karimova.', 'Mening ismim Anna, familiyam Karimova.'], ['B', 'Danke. Wo ist Ihr Geburtsdatum? Bitte unterschreiben Sie hier unten.', 'Rahmat. Tug‘ilgan sanangiz qani? Iltimos, mana bu yerda pastda imzo qo‘ying.']],
      writing: [['Nemischa «Men anketani to‘ldiryapman» deb yozing', 'Ich fülle das Formular aus'], ['Nemischa «Qayerga imzo qo‘yishim kerak?» deb yozing', 'Wo muss ich unterschreiben']],
    }),
    mk({
      id: 'de.u30l3', titleUz: 'Bank hisobi va sug‘urta', canDoUz: 'bank hisobi ochish va sug‘urta haqida oddiy savollar bera olasiz',
      blocks: [
        { title: 'Bank va sug‘urta', body: ['das Konto = hisob raqam. Konto eröffnen = hisob ochmoq. die Bank = bank; die Karte = karta. die Krankenversicherung = tibbiy sug‘urta (Germaniyada majburiy!). die Versicherung = sug‘urta umuman.', 'Gaplar: «Ich möchte ein Konto eröffnen» (Hisob ochmoqchiman). «Ich habe eine Krankenversicherung» (Tibbiy sug‘urtam bor). «Wie viel kostet das Konto?» (Hisob qancha turadi?).'],
          table: [{ a: 'das Konto', b: 'bank hisobi' }, { a: 'die Krankenversicherung', b: 'tibbiy sug‘urta' }, { a: 'eröffnen', b: 'ochmoq' }] },
      ],
      cards: [['das Konto', 'bank hisobi'], ['eröffnen', 'ochmoq'], ['die Versicherung', 'sug‘urta'], ['die Krankenversicherung', 'tibbiy sug‘urta'], ['Ich möchte ein Konto eröffnen.', 'Men hisob ochmoqchiman.'], ['Ich habe eine Krankenversicherung.', 'Tibbiy sug‘urtam bor.'], ['Wie viel kostet das Konto?', 'Hisob qancha turadi?'], ['Brauche ich eine Karte?', 'Menga karta kerakmi?'], ['Sie bekommen eine Karte.', 'Siz karta olasiz.']],
      sentences: [['Ich möchte ein Konto eröffnen.', ['Ich', 'möchte', 'ein', 'Konto', 'eröffnen.'], 'Men hisob ochmoqchiman.'], ['Ich habe eine Krankenversicherung.', ['Ich', 'habe', 'eine', 'Krankenversicherung.'], 'Tibbiy sug‘urtam bor.'], ['Wie viel kostet das Konto?', ['Wie', 'viel', 'kostet', 'das', 'Konto?'], 'Hisob qancha turadi?']],
      dialog: [['A', 'Guten Tag! Ich möchte ein Konto eröffnen.', 'Xayrli kun! Men hisob ochmoqchiman.'], ['B', 'Gern. Haben Sie Ihren Ausweis dabei?', 'Marhamat. Hujjatingiz yoningizdami?'], ['A', 'Ja, hier ist mein Ausweis. Wie viel kostet das Konto?', 'Ha, mana hujjatim. Hisob qancha turadi?'], ['B', 'Das Konto kostet vier Euro im Monat. Sie bekommen auch eine Karte.', 'Hisob oyiga to‘rt yevro turadi. Karta ham olasiz.']],
      writing: [['Nemischa «Men hisob ochmoqchiman» deb yozing', 'Ich möchte ein Konto eröffnen'], ['Nemischa «Tibbiy sug‘urtam bor» deb yozing', 'Ich habe eine Krankenversicherung']],
    }),
  ],
};
