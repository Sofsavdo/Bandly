import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT44: LangModule = {
  id: 'de.u44', titleUz: '43-unit: Shart mayli (Konjunktiv II)', descUz: 'würde, hätte, wäre, könnte: muloyim iltimos, istak va maslahat.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u44l1', titleUz: 'Könnten Sie …? — muloyim iltimos', canDoUz: 'rasmiy vaziyatda juda muloyim iltimos qila olasiz',
      blocks: [{ title: 'Muloyim shakl', body: ['Könnten Sie mir helfen? — Menga yordam bera olarmidingiz? Würden Sie bitte … — …sangiz.', 'Ich hätte gern einen Kaffee — Bir qahva olsam bo‘larmidi. Wäre es möglich, …? — …ning iloji bormi?'] }],
      cards: [['Könnten Sie mir helfen?', 'Menga yordam bera olarmidingiz?'], ['würden Sie bitte', 'iltimos …sangiz'], ['Würden Sie bitte langsamer sprechen?', 'Sekinroq gapirsangiz?'], ['Ich hätte gern', '… olsam bo‘larmidi'], ['Ich hätte gern einen Termin.', 'Qabulga yozilsam bo‘larmidi.'], ['Wäre es möglich?', 'Iloji bormikan?'], ['möglich', 'mumkin'], ['langsamer', 'sekinroq'], ['das Formular', 'blanka, ariza'], ['ausfüllen', 'to‘ldirmoq'], ['Könnten Sie das Formular ausfüllen?', 'Blankani to‘ldira olarmidingiz?']],
      sentences: [['Könnten Sie mir helfen?', ['Könnten', 'Sie', 'mir', 'helfen?'], 'Menga yordam bera olarmidingiz?'], ['Ich hätte gern einen Termin.', ['Ich', 'hätte', 'gern', 'einen', 'Termin.'], 'Qabulga yozilsam bo‘larmidi.']],
      dialog: [['A', 'Guten Tag. Ich hätte gern einen Termin.', 'Assalomu alaykum. Qabulga yozilsam bo‘larmidi.'], ['B', 'Gern. Könnten Sie das Formular ausfüllen?', 'Albatta. Blankani to‘ldira olarmidingiz?'], ['A', 'Würden Sie bitte langsamer sprechen?', 'Sekinroq gapirsangiz?'], ['B', 'Natürlich. Wäre es möglich, morgen zu kommen?', 'Albatta. Ertaga kelishning iloji bormi?']],
      writing: [['Nemischa «Menga yordam bera olarmidingiz» deb yozing', 'Könnten Sie mir helfen'], ['Nemischa «Qabulga yozilsam bo‘larmidi» deb yozing', 'Ich hätte gern einen Termin']],
    }),
    mk({
      id: 'de.u44l2', titleUz: 'Wenn ich … hätte — istak', canDoUz: 'orzu va istaklaringizni ayta olasiz',
      blocks: [{ title: 'Real bo‘lmagan shart', body: ['Wenn ich mehr Geld hätte, würde ich ein Auto kaufen — Pulim ko‘proq bo‘lganda, mashina olardim.', 'Wenn ich Zeit hätte, würde ich mehr lernen. Ich wäre gern Ärztin — Shifokor bo‘lishni xohlardim.'] }],
      cards: [['wenn ich … hätte', '…im bo‘lganda'], ['würde … kaufen', 'sotib olardim'], ['mehr Geld', 'ko‘proq pul'], ['Wenn ich mehr Geld hätte, würde ich ein Auto kaufen.', 'Pulim ko‘proq bo‘lganda, mashina olardim.'], ['Wenn ich Zeit hätte, würde ich mehr lernen.', 'Vaqtim bo‘lganda, ko‘proq o‘qirdim.'], ['Ich wäre gern Ärztin.', 'Shifokor bo‘lishni xohlardim.'], ['die Ärztin', 'shifokor (ayol)'], ['reisen', 'sayohat qilmoq'], ['Ich würde gern reisen.', 'Sayohat qilishni xohlardim.'], ['der Traum', 'orzu'], ['mein Traum', 'mening orzuim'], ['dein Traum', 'sening orzuing']],
      sentences: [['Wenn ich Zeit hätte, würde ich mehr lernen.', ['Wenn', 'ich', 'Zeit', 'hätte,', 'würde', 'ich', 'mehr', 'lernen.'], 'Vaqtim bo‘lganda, ko‘proq o‘qirdim.'], ['Ich würde gern reisen.', ['Ich', 'würde', 'gern', 'reisen.'], 'Sayohat qilishni xohlardim.']],
      dialog: [['A', 'Was ist dein Traum?', 'Orzuing nima?'], ['B', 'Ich wäre gern Ärztin.', 'Shifokor bo‘lishni xohlardim.'], ['A', 'Und mit mehr Geld?', 'Ko‘proq pul bilan-chi?'], ['B', 'Wenn ich mehr Geld hätte, würde ich ein Auto kaufen.', 'Pulim ko‘proq bo‘lganda, mashina olardim.']],
      writing: [['Nemischa «Sayohat qilishni xohlardim» deb yozing', 'Ich würde gern reisen'], ['Nemischa «Shifokor bo‘lishni xohlardim» deb yozing', 'Ich wäre gern Ärztin']],
    }),
    mk({
      id: 'de.u44l3', titleUz: 'An deiner Stelle … — maslahat', canDoUz: 'do‘stingizga maslahat bera olasiz',
      blocks: [{ title: 'Maslahat berish', body: ['An deiner Stelle würde ich … — Sening o‘rningda men … Du solltest … — …ishing kerak edi / …ganing ma’qul.', 'Es wäre besser, wenn … — …sa yaxshiroq bo‘lardi.'] }],
      cards: [['an deiner Stelle', 'sening o‘rningda'], ['An deiner Stelle würde ich zum Arzt gehen.', 'Sening o‘rningda shifokorga borardim.'], ['du solltest', '…ganing ma’qul'], ['Du solltest mehr schlafen.', 'Ko‘proq uxlaganing ma’qul.'], ['besser', 'yaxshiroq'], ['Es wäre besser.', 'Yaxshiroq bo‘lardi.'], ['der Rat', 'maslahat'], ['müde', 'charchagan'], ['der Stress', 'stress, zo‘riqish'], ['eine Pause machen', 'tanaffus qilmoq'], ['Du solltest eine Pause machen.', 'Tanaffus qilganing ma’qul.']],
      sentences: [['Du solltest mehr schlafen.', ['Du', 'solltest', 'mehr', 'schlafen.'], 'Ko‘proq uxlaganing ma’qul.'], ['An deiner Stelle würde ich zum Arzt gehen.', ['An', 'deiner', 'Stelle', 'würde', 'ich', 'zum', 'Arzt', 'gehen.'], 'Sening o‘rningda shifokorga borardim.']],
      dialog: [['A', 'Ich bin so müde. Ich habe viel Stress.', 'Juda charchadim. Stressim ko‘p.'], ['B', 'Du solltest eine Pause machen.', 'Tanaffus qilganing ma’qul.'], ['A', 'Mein Kopf tut auch weh.', 'Boshim ham og‘riyapti.'], ['B', 'An deiner Stelle würde ich zum Arzt gehen.', 'Sening o‘rningda shifokorga borardim.']],
      writing: [['Nemischa «Ko‘proq uxlaganing ma’qul» deb yozing', 'Du solltest mehr schlafen'], ['Nemischa «Tanaffus qilganing ma’qul» deb yozing', 'Du solltest eine Pause machen']],
    }),
  ],
};
