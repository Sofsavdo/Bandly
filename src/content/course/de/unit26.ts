import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT26: LangModule = {
  id: 'de.u26', titleUz: '26-unit: Buyruq, o‘zlik fe’llari va taklif', descUz: 'Xushmuomala buyruq (Kommen Sie!), sich bilan fe’llar va taklifga rozilik yoki rad javobi.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u26l1', titleUz: 'Imperativ: Kommen Sie! Komm!', canDoUz: 'rasmiy va norasmiy buyruq/iltimos shaklida gapira olasiz',
      blocks: [
        { title: 'Rasmiy: Fe’l + Sie', body: ['Rasmiy buyruq (siz): fe’l BIRINCHI, keyin «Sie»: Kommen Sie bitte! Warten Sie hier! Sprechen Sie langsam! Nehmen Sie Platz! (Joylashing.)', 'Norasmiy (sen): ildiz shakli, «du» yo‘q: Komm! Warte! Mach das! Ba’zi fe’llarda unli o‘zgaradi: helfen → Hilf mir! «sein» → Sei ruhig! (tinch bo‘l).'],
          table: [{ a: 'Kommen Sie bitte!', b: 'Iltimos, keling!' }, { a: 'Warten Sie hier!', b: 'Shu yerda kuting!' }, { a: 'Komm!', b: 'Kel!' }, { a: 'Hilf mir!', b: 'Menga yordam ber!' }] },
      ],
      cards: [['Kommen Sie bitte!', 'Iltimos, keling!'], ['Warten Sie hier!', 'Shu yerda kuting!'], ['Sprechen Sie langsam!', 'Sekin gapiring!'], ['Nehmen Sie Platz!', 'Joylashing!'], ['der Platz', 'joy; maydon'], ['Komm!', 'Kel!'], ['Warte!', 'Kut!'], ['Hilf mir!', 'Menga yordam ber!'], ['Gehen Sie geradeaus!', 'To‘g‘ri boring!'], ['Rufen Sie einen Arzt!', 'Shifokorni chaqiring!']],
      sentences: [['Kommen Sie bitte!', ['Kommen', 'Sie', 'bitte!'], 'Iltimos, keling!'], ['Warten Sie hier!', ['Warten', 'Sie', 'hier!'], 'Shu yerda kuting!'], ['Hilf mir!', ['Hilf', 'mir!'], 'Menga yordam ber!']],
      dialog: [['A', 'Kommen Sie bitte! Nehmen Sie Platz!', 'Iltimos, keling! Joylashing!'], ['B', 'Danke. Sprechen Sie langsam!', 'Rahmat. Sekin gapiring!'], ['A', 'Ja, gern. Warten Sie hier!', 'Ha, albatta. Shu yerda kuting!'], ['B', 'Rufen Sie bitte einen Arzt!', 'Iltimos, shifokorni chaqiring!']],
      writing: [['Nemischa «Sekin gapiring!» deb yozing', 'Sprechen Sie langsam'], ['Nemischa «Shu yerda kuting!» deb yozing', 'Warten Sie hier']],
    }),
    mk({
      id: 'de.u26l2', titleUz: 'O‘zlik fe’llari: sich freuen, sich fühlen', canDoUz: 'o‘zlik olmoshli fe’llarni (Ich freue mich, Ich fühle mich krank) ishlata olasiz',
      blocks: [
        { title: 'sich = o‘zini', body: ['Ba’zi fe’llar o‘zlik olmoshi bilan keladi: ich → mich, du → dich, er/sie → sich, wir → uns, ihr → euch, sie/Sie → sich. Ich freue mich (xursandman). Ich fühle mich krank (o‘zimni kasal his qilyapman). Ich setze mich (o‘tiraman).', 'Predlogli: sich freuen auf (kutib xursand bo‘lmoq: Ich freue mich auf das Wochenende), sich interessieren für (qiziqmoq: Ich interessiere mich für Sport). Ajraladigan: sich anmelden → Ich melde mich an.'],
          table: [{ a: 'Ich freue mich.', b: 'Men xursandman.' }, { a: 'Ich fühle mich krank.', b: 'O‘zimni kasal his qilyapman.' }, { a: 'Ich interessiere mich für Sport.', b: 'Men sport bilan qiziqaman.' }] },
      ],
      cards: [['sich freuen', 'xursand bo‘lmoq'], ['sich fühlen', 'o‘zini his qilmoq'], ['sich setzen', 'o‘tirmoq (o‘tirib olmoq)'], ['sich interessieren', 'qiziqmoq'], ['sich anmelden', 'ro‘yxatdan o‘tmoq'], ['Ich freue mich.', 'Men xursandman.'], ['Ich fühle mich krank.', 'O‘zimni kasal his qilyapman.'], ['Ich setze mich.', 'Men o‘tiraman.'], ['Ich interessiere mich für Sport.', 'Men sport bilan qiziqaman.'], ['Ich freue mich auf das Wochenende.', 'Men dam olish kunlarini orziqib kutyapman.'], ['Ich melde mich an.', 'Men ro‘yxatdan o‘taman.']],
      sentences: [['Ich freue mich.', ['Ich', 'freue', 'mich.'], 'Men xursandman.'], ['Ich fühle mich krank.', ['Ich', 'fühle', 'mich', 'krank.'], 'O‘zimni kasal his qilyapman.'], ['Ich interessiere mich für Sport.', ['Ich', 'interessiere', 'mich', 'für', 'Sport.'], 'Men sport bilan qiziqaman.']],
      dialog: [['A', 'Wie fühlen Sie sich?', 'O‘zingizni qanday his qilyapsiz?'], ['B', 'Ich fühle mich krank. Ich setze mich.', 'O‘zimni kasal his qilyapman. Men o‘tiraman.'], ['A', 'Ich freue mich auf das Wochenende.', 'Men dam olish kunlarini orziqib kutyapman.'], ['B', 'Ich interessiere mich für Sport.', 'Men sport bilan qiziqaman.']],
      writing: [['Nemischa «Men xursandman» deb yozing', 'Ich freue mich'], ['Nemischa «O‘zimni kasal his qilyapman» deb yozing', 'Ich fühle mich krank']],
    }),
    mk({
      id: 'de.u26l3', titleUz: 'Taklif, rozilik va rad javobi', canDoUz: 'taklif qila, qabul qila va xushmuomalalik bilan rad etib javob bera olasiz',
      blocks: [
        { title: 'Taklif va javob', body: ['Taklif: «Ich lade dich zur Party ein» (seni ziyofatga taklif qilaman; einladen — ajraladigan). «Kommst du?» Qabul: «Ich komme gern!» yoki «Gern!». Rad: «Leider kann ich nicht» (afsuski, kela olmayman) + sabab: «Ich habe leider keine Zeit.»', 'Rahmat: «Vielen Dank für die Einladung!» (Taklif uchun katta rahmat). Quvonch: «Ich freue mich auf dich!» (Seni ko‘rishni orziqib kutyapman).'] },
      ],
      cards: [['die Einladung', 'taklif'], ['die Party', 'ziyofat'], ['einladen', 'taklif qilmoq'], ['leider', 'afsuski'], ['gern', 'mamnuniyat bilan'], ['Ich lade dich zur Party ein.', 'Men seni ziyofatga taklif qilaman.'], ['Kommst du?', 'Kelasanmi?'], ['Ich komme gern.', 'Mamnuniyat bilan kelaman.'], ['Leider kann ich nicht.', 'Afsuski, kela olmayman.'], ['Ich habe leider keine Zeit.', 'Afsuski, vaqtim yo‘q.'], ['Vielen Dank für die Einladung!', 'Taklif uchun katta rahmat!'], ['Schade!', 'Afsus!']],
      sentences: [['Ich lade dich zur Party ein.', ['Ich', 'lade', 'dich', 'zur', 'Party', 'ein.'], 'Men seni ziyofatga taklif qilaman.'], ['Leider kann ich nicht.', ['Leider', 'kann', 'ich', 'nicht.'], 'Afsuski, kela olmayman.'], ['Vielen Dank für die Einladung!', ['Vielen', 'Dank', 'für', 'die', 'Einladung!'], 'Taklif uchun katta rahmat!']],
      dialog: [['A', 'Ich lade dich zur Party ein. Kommst du?', 'Men seni ziyofatga taklif qilaman. Kelasanmi?'], ['B', 'Vielen Dank für die Einladung! Leider kann ich nicht.', 'Taklif uchun katta rahmat! Afsuski, kela olmayman.'], ['A', 'Schade! Hast du keine Zeit?', 'Afsus! Vaqting yo‘qmi?'], ['B', 'Ich habe leider keine Zeit.', 'Afsuski, vaqtim yo‘q.']],
      writing: [['Nemischa «Afsuski, kela olmayman» deb yozing', 'Leider kann ich nicht'], ['Nemischa «Taklif uchun katta rahmat!» deb yozing', 'Vielen Dank für die Einladung']],
    }),
  ],
};
