import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT59: LangModule = {
  id: 'de.u59', titleUz: '58-unit: Ish hayoti (B2)', descUz: 'Motivatsion xat, maosh bo‘yicha muzokara va jamoadagi nizoni hal qilish.', level: 'B2',
  lessons: [
    mk({
      id: 'de.u59l1', titleUz: 'Motivatsion xat', canDoUz: 'ishga ariza xatining asosiy iboralarini yoza olasiz',
      blocks: [{ title: 'Das Anschreiben', body: ['Boshlanishi: Sehr geehrte Damen und Herren. Maqsad: Hiermit bewerbe ich mich um die Stelle als … Tajriba: Ich verfüge über drei Jahre Berufserfahrung.', 'Yakun: Über eine Einladung zum Vorstellungsgespräch freue ich mich sehr. Mit freundlichen Grüßen.'] }],
      cards: [['das Anschreiben', 'motivatsion xat'], ['Sehr geehrte Damen und Herren', 'Hurmatli xonimlar va janoblar'], ['hiermit', 'shu bilan'], ['sich bewerben um', '… ga ariza bermoq'], ['die Stelle', 'lavozim, ish o‘rni'], ['Hiermit bewerbe ich mich um die Stelle.', 'Shu bilan ushbu lavozimga ariza beraman.'], ['verfügen über', '… ga ega bo‘lmoq'], ['die Berufserfahrung', 'kasbiy tajriba'], ['Ich verfüge über drei Jahre Berufserfahrung.', 'Uch yillik ish tajribam bor.'], ['das Vorstellungsgespräch', 'ish suhbati'], ['Über eine Einladung zum Vorstellungsgespräch freue ich mich sehr.', 'Suhbatga taklif qilsangiz, juda xursand bo‘laman.'], ['Mit freundlichen Grüßen', 'Hurmat bilan'], ['Wie beginnt man ein Anschreiben?', 'Motivatsion xat qanday boshlanadi?']],
      sentences: [['Hiermit bewerbe ich mich um die Stelle.', ['Hiermit', 'bewerbe', 'ich', 'mich', 'um', 'die', 'Stelle.'], 'Shu bilan ushbu lavozimga ariza beraman.'], ['Ich verfüge über drei Jahre Berufserfahrung.', ['Ich', 'verfüge', 'über', 'drei', 'Jahre', 'Berufserfahrung.'], 'Uch yillik ish tajribam bor.']],
      dialog: [['A', 'Wie beginnt man ein Anschreiben?', 'Motivatsion xat qanday boshlanadi?'], ['B', 'Sehr geehrte Damen und Herren. Hiermit bewerbe ich mich um die Stelle.', 'Hurmatli xonimlar va janoblar. Shu bilan ushbu lavozimga ariza beraman.'], ['A', 'Und dann?', 'Keyin-chi?'], ['B', 'Ich verfüge über drei Jahre Berufserfahrung.', 'Uch yillik ish tajribam bor.']],
      writing: [['Nemischa «Hurmat bilan» deb yozing', 'Mit freundlichen Grüßen'], ['Nemischa «Uch yillik ish tajribam bor» deb yozing', 'Ich verfüge über drei Jahre Berufserfahrung']],
    }),
    mk({
      id: 'de.u59l2', titleUz: 'Maosh bo‘yicha muzokara', canDoUz: 'maosh oshirishni asoslab so‘ray olasiz',
      blocks: [{ title: 'Das Gehalt', body: ['Was ist Ihre Gehaltsvorstellung? — Qancha maosh kutyapsiz? Ich stelle mir dreitausend Euro brutto vor.', 'Ich möchte über eine Gehaltserhöhung sprechen. Dalil: Meine Leistung ist gestiegen. Rozilik: Das finde ich angemessen.'] }],
      cards: [['das Gehalt', 'maosh'], ['die Gehaltsvorstellung', 'kutilayotgan maosh'], ['Was ist Ihre Gehaltsvorstellung?', 'Qancha maosh kutyapsiz?'], ['brutto', 'soliqlar ushlanmasdan (brutto)'], ['Ich stelle mir dreitausend Euro brutto vor.', 'Brutto uch ming yevro deb o‘ylayman.'], ['die Gehaltserhöhung', 'maosh oshishi'], ['Ich möchte über eine Gehaltserhöhung sprechen.', 'Maosh oshirish haqida gaplashmoqchiman.'], ['die Leistung', 'ish natijasi'], ['Meine Leistung ist gestiegen.', 'Ish natijam oshdi.'], ['angemessen', 'munosib'], ['Das finde ich angemessen.', 'Buni munosib deb bilaman.'], ['verhandeln', 'muzokara qilmoq']],
      sentences: [['Ich möchte über eine Gehaltserhöhung sprechen.', ['Ich', 'möchte', 'über', 'eine', 'Gehaltserhöhung', 'sprechen.'], 'Maosh oshirish haqida gaplashmoqchiman.'], ['Das finde ich angemessen.', ['Das', 'finde', 'ich', 'angemessen.'], 'Buni munosib deb bilaman.']],
      dialog: [['A', 'Ich möchte über eine Gehaltserhöhung sprechen.', 'Maosh oshirish haqida gaplashmoqchiman.'], ['B', 'Warum?', 'Nega?'], ['A', 'Meine Leistung ist gestiegen.', 'Ish natijam oshdi.'], ['B', 'Gut, das finde ich angemessen.', 'Yaxshi, buni munosib deb bilaman.']],
      writing: [['Nemischa «Maosh oshirish haqida gaplashmoqchiman» deb yozing', 'Ich möchte über eine Gehaltserhöhung sprechen'], ['Nemischa «Buni munosib deb bilaman» deb yozing', 'Das finde ich angemessen']],
    }),
    mk({
      id: 'de.u59l3', titleUz: 'Jamoadagi nizo', canDoUz: 'muammoni muloyim aytib, birgalikda yechim taklif qila olasiz',
      blocks: [{ title: 'Konflikt lösen', body: ['Muloyim boshlash: Ich möchte mich nicht beschweren, aber … Muammo: Die Aufgaben sind ungleich verteilt.', 'Yechim: Das sollten wir klären. Lassen Sie uns gemeinsam eine Lösung finden.'] }],
      cards: [['der Konflikt', 'nizo'], ['das Missverständnis', 'tushunmovchilik'], ['Das war ein Missverständnis.', 'Bu tushunmovchilik edi.'], ['sich beschweren', 'shikoyat qilmoq'], ['die Aufgabe', 'vazifa'], ['ungleich', 'notekis'], ['verteilt', 'taqsimlangan'], ['Ich möchte mich nicht beschweren, aber die Aufgaben sind ungleich verteilt.', 'Shikoyat qilmoqchi emasman, lekin vazifalar notekis taqsimlangan.'], ['klären', 'aniqlashtirmoq'], ['Das sollten wir klären.', 'Buni aniqlashtirib olishimiz kerak.'], ['gemeinsam', 'birgalikda'], ['Lassen Sie uns gemeinsam eine Lösung finden.', 'Keling, birgalikda yechim topaylik.'], ['Vielleicht war es nur ein Missverständnis.', 'Balki bu shunchaki tushunmovchilikdir.']],
      sentences: [['Das war ein Missverständnis.', ['Das', 'war', 'ein', 'Missverständnis.'], 'Bu tushunmovchilik edi.'], ['Lassen Sie uns gemeinsam eine Lösung finden.', ['Lassen', 'Sie', 'uns', 'gemeinsam', 'eine', 'Lösung', 'finden.'], 'Keling, birgalikda yechim topaylik.']],
      dialog: [['A', 'Ich möchte mich nicht beschweren, aber die Aufgaben sind ungleich verteilt.', 'Shikoyat qilmoqchi emasman, lekin vazifalar notekis taqsimlangan.'], ['B', 'Das sollten wir klären.', 'Buni aniqlashtirib olishimiz kerak.'], ['A', 'Vielleicht war es nur ein Missverständnis.', 'Balki bu shunchaki tushunmovchilikdir.'], ['B', 'Lassen Sie uns gemeinsam eine Lösung finden.', 'Keling, birgalikda yechim topaylik.']],
      writing: [['Nemischa «Bu tushunmovchilik edi» deb yozing', 'Das war ein Missverständnis'], ['Nemischa «Buni aniqlashtirib olishimiz kerak» deb yozing', 'Das sollten wir klären']],
    }),
  ],
};
