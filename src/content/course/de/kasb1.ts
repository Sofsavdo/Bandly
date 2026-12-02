import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const KASB_PFLEGE: LangModule = {
  id: 'de.k1', titleUz: 'Kasb: hamshiralik va parvarish', descUz: 'Ixtiyoriy modul. Kasalxona va parvarish sohasidagi asosiy so‘zlar: bo‘lim, smena topshirish, bemor bilan gaplashish.', level: 'A2', optional: true,
  lessons: [
    mk({
      id: 'de.k1l1', titleUz: 'Kasalxona va parvarish bo‘limi', canDoUz: 'kasalxona bo‘limi, bemor va xodimlarni nemischa atay olasiz',
      blocks: [
        { title: 'Parvarish (Pflege) sohasi', body: ['die Pflege = parvarish (kasal parvarishi). die Pflegekraft = parvarish xodimi (erkak ham, ayol ham); der Pfleger / die Krankenschwester = hamshira (erkak / ayol); der Patient / die Patientin = bemor. die Station = bo‘lim (kasalxonada). das Krankenhaus ni bilasiz.', 'Qayerda ishlashingizni aytish: «Ich arbeite in der Pflege» (men parvarishda ishlayman), «Ich arbeite auf der Station» (bo‘limda ishlayman).'],
          table: [{ a: 'der Patient / die Patientin', b: 'bemor (erkak / ayol)' }, { a: 'der Pfleger / die Krankenschwester', b: 'hamshira (erkak / ayol)' }, { a: 'die Station', b: 'bo‘lim' }] },
      ],
      cards: [['die Pflege', 'parvarish'], ['der Patient', 'bemor (erkak)'], ['die Patientin', 'bemor (ayol)'], ['der Pfleger', 'hamshira (erkak)'], ['die Krankenschwester', 'hamshira (ayol)'], ['die Station', 'bo‘lim (kasalxonada)'], ['Ich arbeite in der Pflege.', 'Men parvarish sohasida ishlayman.'], ['Ich arbeite auf der Station.', 'Men bo‘limda ishlayman.'], ['Der Patient braucht Hilfe.', 'Bemorga yordam kerak.'], ['Die Patientin hat Schmerzen.', 'Bemorda (ayol) og‘riq bor.'], ['sofort', 'darhol']],
      sentences: [['Ich arbeite in der Pflege.', ['Ich', 'arbeite', 'in', 'der', 'Pflege.'], 'Men parvarish sohasida ishlayman.'], ['Der Patient braucht Hilfe.', ['Der', 'Patient', 'braucht', 'Hilfe.'], 'Bemorga yordam kerak.'], ['Die Patientin hat Schmerzen.', ['Die', 'Patientin', 'hat', 'Schmerzen.'], 'Bemorda og‘riq bor.']],
      dialog: [['A', 'Wo arbeiten Sie?', 'Qayerda ishlaysiz?'], ['B', 'Ich arbeite im Krankenhaus auf der Station. Ich arbeite in der Pflege.', 'Men kasalxonada bo‘limda ishlayman. Parvarish sohasida ishlayman.'], ['A', 'Der Patient braucht Hilfe.', 'Bemorga yordam kerak.'], ['B', 'Ich komme sofort.', 'Men darhol kelaman.']],
      writing: [['Nemischa «Men parvarish sohasida ishlayman» deb yozing', 'Ich arbeite in der Pflege'], ['Nemischa «Bemorga yordam kerak» deb yozing', 'Der Patient braucht Hilfe']],
    }),
    mk({
      id: 'de.k1l2', titleUz: 'Smena va ish jadvali', canDoUz: 'smena, ish vaqti va dam olish haqida gapira olasiz',
      blocks: [
        { title: 'Smena (Schicht)', body: ['die Schicht = smena. die Frühschicht (ertalabki smena, taxminan 6–14 soat), die Spätschicht (kechki smena, taxminan 14–22), die Nachtschicht (tungi smena). der Dienst = xizmat. die Pause = tanaffus. die Übergabe = smena topshirish (bemorlar haqida ma’lumot berish).', 'Gaplar: «Ich arbeite in der Frühschicht» (men ertalabki smenada ishlayman), «Die Schicht beginnt um sechs Uhr» (smena soat oltida boshlanadi), «Ich habe um zehn Uhr Pause» (soat o‘nda tanaffusim bor).'],
          table: [{ a: 'die Frühschicht', b: 'ertalabki smena' }, { a: 'die Spätschicht', b: 'kechki smena' }, { a: 'die Nachtschicht', b: 'tungi smena' }] },
      ],
      cards: [['die Schicht', 'smena'], ['die Frühschicht', 'ertalabki smena'], ['die Spätschicht', 'kechki smena'], ['die Nachtschicht', 'tungi smena'], ['die Pause', 'tanaffus'], ['die Übergabe', 'smena topshirish'], ['Ich arbeite in der Frühschicht.', 'Men ertalabki smenada ishlayman.'], ['Die Schicht beginnt um sechs Uhr.', 'Smena soat oltida boshlanadi.'], ['Ich habe um zehn Uhr Pause.', 'Soat o‘nda tanaffusim bor.'], ['Wann beginnt die Schicht?', 'Smena qachon boshlanadi?']],
      sentences: [['Ich arbeite in der Frühschicht.', ['Ich', 'arbeite', 'in', 'der', 'Frühschicht.'], 'Men ertalabki smenada ishlayman.'], ['Die Schicht beginnt um sechs Uhr.', ['Die', 'Schicht', 'beginnt', 'um', 'sechs', 'Uhr.'], 'Smena soat oltida boshlanadi.'], ['Wann beginnt die Schicht?', ['Wann', 'beginnt', 'die', 'Schicht?'], 'Smena qachon boshlanadi?']],
      dialog: [['A', 'Wann beginnt die Schicht?', 'Smena qachon boshlanadi?'], ['B', 'Die Schicht beginnt um sechs Uhr. Ich arbeite in der Frühschicht.', 'Smena soat oltida boshlanadi. Men ertalabki smenada ishlayman.'], ['A', 'Haben Sie um zehn Uhr Pause?', 'Soat o‘nda tanaffusingiz bormi?'], ['B', 'Ja. Danach kommt die Übergabe.', 'Ha. Undan keyin smena topshirish bo‘ladi.']],
      writing: [['Nemischa «Smena qachon boshlanadi?» deb yozing', 'Wann beginnt die Schicht'], ['Nemischa «Men ertalabki smenada ishlayman» deb yozing', 'Ich arbeite in der Frühschicht']],
    }),
    mk({
      id: 'de.k1l3', titleUz: 'Bemor bilan gaplashish', canDoUz: 'bemorga oddiy savol berib, yordam taklif qila olasiz',
      blocks: [
        { title: 'Bemorga murojaat', body: ['Doim «Sie» (rasmiy) va xushmuomala: «Haben Sie Schmerzen?» (Og‘riq bormi?), «Brauchen Sie Hilfe?» (Yordam kerakmi?), «Möchten Sie etwas trinken?» (Biror narsa ichmoqchimisiz?), «Ich messe Ihre Temperatur» (Haroratingizni o‘lchayman — messen), «Ich bringe Ihnen das Medikament» (Sizga dorini olib kelaman — bringen).', 'Tinchlantirish: «Keine Angst» (Qo‘rqmang), «Einen Moment, bitte» (Bir lahza), «Ich helfe Ihnen» (Men sizga yordam beraman).'],
          table: [{ a: 'Haben Sie Schmerzen?', b: 'Og‘riq bormi?' }, { a: 'Ich messe Ihre Temperatur.', b: 'Haroratingizni o‘lchayman.' }, { a: 'Ich bringe Ihnen das Medikament.', b: 'Sizga dorini olib kelaman.' }] },
      ],
      cards: [['die Temperatur', 'harorat'], ['messen', 'o‘lchamoq'], ['bringen', 'olib kelmoq'], ['sofort', 'darhol'], ['Brauchen Sie Hilfe?', 'Yordam kerakmi?'], ['Möchten Sie etwas trinken?', 'Biror narsa ichmoqchimisiz?'], ['Ich messe Ihre Temperatur.', 'Haroratingizni o‘lchayman.'], ['Ich bringe Ihnen das Medikament.', 'Sizga dorini olib kelaman.'], ['Ich helfe Ihnen.', 'Men sizga yordam beraman.'], ['Keine Angst.', 'Qo‘rqmang.']],
      sentences: [['Brauchen Sie Hilfe?', ['Brauchen', 'Sie', 'Hilfe?'], 'Yordam kerakmi?'], ['Ich messe Ihre Temperatur.', ['Ich', 'messe', 'Ihre', 'Temperatur.'], 'Haroratingizni o‘lchayman.'], ['Ich helfe Ihnen.', ['Ich', 'helfe', 'Ihnen.'], 'Men sizga yordam beraman.']],
      dialog: [['A', 'Guten Morgen! Haben Sie Schmerzen?', 'Xayrli tong! Og‘riq bormi?'], ['B', 'Ja, ich habe Kopfschmerzen.', 'Ha, boshim og‘riyapti.'], ['A', 'Ich messe Ihre Temperatur. Keine Angst.', 'Haroratingizni o‘lchayman. Qo‘rqmang.'], ['B', 'Danke. Ich brauche Hilfe.', 'Rahmat. Menga yordam kerak.'], ['A', 'Ich bringe Ihnen das Medikament. Ich helfe Ihnen.', 'Sizga dorini olib kelaman. Men sizga yordam beraman.']],
      writing: [['Nemischa «Yordam kerakmi?» (rasmiy) deb yozing', 'Brauchen Sie Hilfe'], ['Nemischa «Men sizga yordam beraman» deb yozing', 'Ich helfe Ihnen']],
    }),
  ],
};
