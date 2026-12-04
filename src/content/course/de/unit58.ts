import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT58: LangModule = {
  id: 'de.u58', titleUz: '57-unit: O‘zlashtirma gap: Konjunktiv I', descUz: 'Er sagt, er sei krank; yangiliklar tili (laut, angeblich); Konjunktiv II bilan almashtirish.', level: 'B2',
  lessons: [
    mk({
      id: 'de.u58l1', titleUz: 'Er sagt, er sei krank', canDoUz: 'boshqa odamning gapini rasmiy shaklda yetkaza olasiz',
      blocks: [{ title: 'Konjunktiv I', body: ['Asosan 3-shaxs birlikda: er sei (sein), er habe (haben), er komme (kommen). Er sagt, er sei krank — U kasal ekanini aytyapti.', 'laut + Dativ/Genitiv = “… ga ko‘ra”: Laut Polizei sei niemand verletzt.'] }],
      cards: [['sei', 'ekan (sein)'], ['Er sagt, er sei krank.', 'U kasal ekanini aytyapti.'], ['habe', 'bor ekan (haben)'], ['Sie sagt, sie habe keine Zeit.', 'U vaqti yo‘qligini aytyapti.'], ['komme', 'kelarkan (kommen)'], ['Der Chef sagt, er komme später.', 'Xo‘jayin keyinroq kelishini aytyapti.'], ['die indirekte Rede', 'o‘zlashtirma gap'], ['laut', '… ga ko‘ra'], ['niemand', 'hech kim'], ['verletzt', 'jarohatlangan'], ['Laut Polizei sei niemand verletzt.', 'Politsiyaga ko‘ra hech kim jarohatlanmagan.'], ['Wo ist der Chef?', 'Xo‘jayin qayerda?'], ['Und die Kollegin?', 'Hamkasb (ayol)-chi?']],
      sentences: [['Er sagt, er sei krank.', ['Er', 'sagt,', 'er', 'sei', 'krank.'], 'U kasal ekanini aytyapti.'], ['Sie sagt, sie habe keine Zeit.', ['Sie', 'sagt,', 'sie', 'habe', 'keine', 'Zeit.'], 'U vaqti yo‘qligini aytyapti.']],
      dialog: [['A', 'Wo ist der Chef?', 'Xo‘jayin qayerda?'], ['B', 'Der Chef sagt, er komme später.', 'Xo‘jayin keyinroq kelishini aytyapti.'], ['A', 'Und die Kollegin?', 'Hamkasb-chi?'], ['B', 'Sie sagt, sie habe keine Zeit.', 'U vaqti yo‘qligini aytyapti.']],
      writing: [['Nemischa «U kasal ekanini aytyapti» deb yozing', 'Er sagt, er sei krank'], ['Nemischa «U vaqti yo‘qligini aytyapti» deb yozing', 'Sie sagt, sie habe keine Zeit']],
    }),
    mk({
      id: 'de.u58l2', titleUz: 'Yangiliklar tili', canDoUz: 'radio va gazetadagi o‘zlashtirma xabarni tushuna olasiz',
      blocks: [{ title: 'Nachrichten', body: ['Jurnalist boshqaning gapini Konjunktiv I bilan beradi va o‘zi javobgar emasligini ko‘rsatadi: Die Zeitung berichtet, die Preise seien gestiegen.', 'angeblich — go‘yoki (ishonchsiz xabar): Angeblich gibt es bald mehr Geld.'] }],
      cards: [['die Nachrichten', 'yangiliklar'], ['berichten', 'xabar bermoq'], ['die Zeitung', 'gazeta'], ['seien', 'ekan (ko‘plik)'], ['gestiegen', 'oshgan'], ['Die Zeitung berichtet, die Preise seien gestiegen.', 'Gazeta narxlar oshganini xabar qilyapti.'], ['der Minister', 'vazir'], ['werde', '… ar ekan (werden)'], ['Der Minister erklärte, man werde das Problem lösen.', 'Vazir muammo hal qilinishini bildirdi.'], ['angeblich', 'go‘yoki'], ['Angeblich gibt es bald mehr Geld.', 'Go‘yoki tez orada ko‘proq pul bo‘larmish.'], ['Hast du die Nachrichten gehört?', 'Yangiliklarni eshitdingmi?'], ['Und was sagt der Minister?', 'Vazir nima deyapti?']],
      sentences: [['Die Zeitung berichtet, die Preise seien gestiegen.', ['Die', 'Zeitung', 'berichtet,', 'die', 'Preise', 'seien', 'gestiegen.'], 'Gazeta narxlar oshganini xabar qilyapti.'], ['Angeblich gibt es bald mehr Geld.', ['Angeblich', 'gibt', 'es', 'bald', 'mehr', 'Geld.'], 'Go‘yoki tez orada ko‘proq pul bo‘larmish.']],
      dialog: [['A', 'Hast du die Nachrichten gehört?', 'Yangiliklarni eshitdingmi?'], ['B', 'Ja. Die Zeitung berichtet, die Preise seien gestiegen.', 'Ha. Gazeta narxlar oshganini xabar qilyapti.'], ['A', 'Und was sagt der Minister?', 'Vazir nima deyapti?'], ['B', 'Der Minister erklärte, man werde das Problem lösen.', 'Vazir muammo hal qilinishini bildirdi.']],
      writing: [['Nemischa «Narxlar oshgan ekan» deb yozing', 'Die Preise seien gestiegen'], ['Nemischa «Go‘yoki tez orada ko‘proq pul bo‘larmish» deb yozing', 'Angeblich gibt es bald mehr Geld']],
    }),
    mk({
      id: 'de.u58l3', titleUz: 'ob, würde, hätten', canDoUz: 'savol va so‘zlashuvdagi o‘zlashtirma gapni yetkaza olasiz',
      blocks: [{ title: 'Konjunktiv II o‘rnida', body: ['Konjunktiv I indikativ bilan bir xil bo‘lsa (sie haben), Konjunktiv II olinadi: Sie sagen, sie hätten kein Geld. So‘zlashuvda würde ko‘p: Er meinte, er würde morgen kommen.', 'Ha/yo‘q savol — ob: Sie fragte, ob ich Zeit hätte. So‘z bilan savol: Er wollte wissen, wann der Kurs beginne.'] }],
      cards: [['hätten', 'bor ekan (ko‘plik)'], ['Sie sagen, sie hätten kein Geld.', 'Ular pullari yo‘qligini aytishyapti.'], ['würde', '… ar edi'], ['meinte', 'aytdi, nazarda tutdi'], ['Er meinte, er würde morgen kommen.', 'U ertaga kelishini aytdi.'], ['ob', '…mi (yo‘qmi)'], ['fragte', 'so‘radi'], ['Sie fragte, ob ich Zeit hätte.', 'U vaqtim bor-yo‘qligini so‘radi.'], ['beginne', 'boshlanarkan'], ['Er wollte wissen, wann der Kurs beginne.', 'U kurs qachon boshlanishini bilmoqchi edi.'], ['Was hat sie gefragt?', 'U nima so‘radi?'], ['Und dein Bruder?', 'Akang-chi?']],
      sentences: [['Sie fragte, ob ich Zeit hätte.', ['Sie', 'fragte,', 'ob', 'ich', 'Zeit', 'hätte.'], 'U vaqtim bor-yo‘qligini so‘radi.'], ['Er meinte, er würde morgen kommen.', ['Er', 'meinte,', 'er', 'würde', 'morgen', 'kommen.'], 'U ertaga kelishini aytdi.']],
      dialog: [['A', 'Was hat sie gefragt?', 'U nima so‘radi?'], ['B', 'Sie fragte, ob ich Zeit hätte.', 'U vaqtim bor-yo‘qligini so‘radi.'], ['A', 'Und dein Bruder?', 'Akang-chi?'], ['B', 'Er meinte, er würde morgen kommen.', 'U ertaga kelishini aytdi.']],
      writing: [['Nemischa «U vaqtim bor-yo‘qligini so‘radi» deb yozing', 'Sie fragte, ob ich Zeit hätte'], ['Nemischa «U ertaga kelishini aytdi» deb yozing', 'Er meinte, er würde morgen kommen']],
    }),
  ],
};
