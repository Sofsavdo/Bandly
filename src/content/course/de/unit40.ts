import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT40: LangModule = {
  id: 'de.u40', titleUz: '39-unit: Maktab va o‘qish', descUz: 'Kurs, imtihon, xato, daftar, darslik; o‘rganish fe’llari va eslab qolish.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u40l1', titleUz: 'Schule und Kurs', canDoUz: 'maktab va kurs so‘zlarini ishlata olasiz',
      blocks: [{ title: 'Maktab so‘zlari', body: ['der Schüler (o‘quvchi), die Klasse, das Heft (daftar), das Lehrbuch (darslik), die Prüfung (imtihon), der Fehler (xato), die Antwort (javob), der Unterricht (dars), die Hausaufgabe (uy vazifasi).', 'Misol: Ich habe morgen eine Prüfung. Das ist ein Fehler.'] }],
      cards: [['der Schüler', 'o‘quvchi'], ['die Klasse', 'sinf'], ['das Heft', 'daftar'], ['das Lehrbuch', 'darslik'], ['die Prüfung', 'imtihon'], ['der Fehler', 'xato'], ['die Antwort', 'javob'], ['der Unterricht', 'dars'], ['die Hausaufgabe', 'uy vazifasi'], ['Ich habe morgen eine Prüfung.', 'Ertaga imtihonim bor.'], ['Das ist ein Fehler.', 'Bu xato.'], ['Wo ist mein Lehrbuch?', 'Darsligim qayerda?']],
      sentences: [['Ich habe morgen eine Prüfung.', ['Ich', 'habe', 'morgen', 'eine', 'Prüfung.'], 'Ertaga imtihonim bor.'], ['Das ist ein Fehler.', ['Das', 'ist', 'ein', 'Fehler.'], 'Bu xato.']],
      dialog: [['A', 'Haben Sie morgen eine Prüfung?', 'Ertaga imtihoningiz bormi?'], ['B', 'Ja, am Morgen.', 'Ha, ertalab.'], ['A', 'Wo ist Ihr Lehrbuch?', 'Darsligingiz qayerda?'], ['B', 'Hier ist es.', 'Mana u.']],
      writing: [['Nemischa «Ertaga imtihonim bor» deb yozing', 'Ich habe morgen eine Prüfung'], ['Nemischa «Bu xato» deb yozing', 'Das ist ein Fehler']],
    }),
    mk({
      id: 'de.u40l2', titleUz: 'Lernen und Vergessen', canDoUz: 'o‘rganish haqida gapira olasiz: Ich lerne Wörter, Ich wiederhole, Ich habe es vergessen',
      blocks: [{ title: 'O‘rganish fe’llari', body: ['lernen (o‘rganmoq), wiederholen (takrorlamoq), vergessen (unutmoq), sich erinnern (eslamoq), üben (mashq qilmoq), das Wort (so‘z). Perfekt: Ich habe es vergessen.', 'Qolip: Ich lerne Wörter. Ich übe jeden Tag. Ich habe das Wort vergessen.'] }],
      cards: [['vergessen', 'unutmoq'], ['üben', 'mashq qilmoq'], ['das Wort', 'so‘z'], ['jeden Tag', 'har kuni'], ['Ich lerne Wörter.', 'So‘zlarni o‘rganyapman.'], ['Ich übe jeden Tag.', 'Men har kuni mashq qilaman.'], ['Ich wiederhole die Lektion.', 'Darsni takrorlayman.'], ['Ich habe das Wort vergessen.', 'So‘zni unutdim.']],
      sentences: [['Ich lerne Wörter.', ['Ich', 'lerne', 'Wörter.'], 'So‘zlarni o‘rganyapman.'], ['Ich übe jeden Tag.', ['Ich', 'übe', 'jeden', 'Tag.'], 'Men har kuni mashq qilaman.']],
      dialog: [['A', 'Was machen Sie?', 'Siz nima qilyapsiz?'], ['B', 'Ich lerne Wörter.', 'So‘zlarni o‘rganyapman.'], ['A', 'Und ich übe jeden Tag.', 'Men esa har kuni mashq qilaman.'], ['B', 'Das ist gut.', 'Bu yaxshi.']],
      writing: [['Nemischa «So‘zlarni o‘rganyapman» deb yozing', 'Ich lerne Wörter'], ['Nemischa «Men har kuni mashq qilaman» deb yozing', 'Ich übe jeden Tag']],
    }),
    mk({
      id: 'de.u40l3', titleUz: 'Lesen, schreiben, hören', canDoUz: 'o‘qish, yozish va tinglash haqida gapira olasiz',
      blocks: [{ title: 'To‘rt ko‘nikma', body: ['lesen (o‘qimoq), schreiben (yozmoq), hören (tinglamoq), sprechen (gapirmoq): ich lese, ich schreibe, ich höre, ich spreche. Die Übung (mashq), der Text (matn).', 'Qolip: Ich lese einen Text. Ich schreibe einen Brief. Ich höre Musik.'] }],
      cards: [['die Übung', 'mashq'], ['der Text', 'matn'], ['der Brief', 'xat'], ['Ich lese einen Text.', 'Matn o‘qiyapman.'], ['Ich schreibe einen Brief.', 'Xat yozyapman.'], ['Ich höre Musik.', 'Musiqa tinglayapman.'], ['Das ist eine gute Übung.', 'Bu yaxshi mashq.'], ['Das Lesen ist leicht.', 'O‘qish oson.']],
      sentences: [['Ich lese einen Text.', ['Ich', 'lese', 'einen', 'Text.'], 'Matn o‘qiyapman.'], ['Ich schreibe einen Brief.', ['Ich', 'schreibe', 'einen', 'Brief.'], 'Xat yozyapman.']],
      dialog: [['A', 'Was machen Sie?', 'Siz nima qilyapsiz?'], ['B', 'Ich schreibe einen Brief.', 'Xat yozyapman.'], ['A', 'Und ich höre Musik.', 'Men esa musiqa tinglayapman.'], ['B', 'Schön.', 'Yaxshi.']],
      writing: [['Nemischa «Matn o‘qiyapman» deb yozing', 'Ich lese einen Text'], ['Nemischa «Xat yozyapman» deb yozing', 'Ich schreibe einen Brief']],
    }),
  ],
};
