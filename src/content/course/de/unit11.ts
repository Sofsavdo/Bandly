import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT11: LangModule = {
  id: 'de.u11', titleUz: '11-unit: Ko‘plik', descUz: 'Otlarning ko‘plik shakli: 5 ta asosiy qolip va ularni xotirada qoldirish usuli.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u11l1', titleUz: 'Ko‘plik 1: -e, -n va -en', canDoUz: 'eng ko‘p uchraydigan otlarning ko‘plik shaklini (-e, -n, -en) ayta olasiz',
      blocks: [
        { title: 'Nemis tilida ko‘plik: 5 qolip', body: ['O‘zbek tilida ko‘plik doim «-lar». Nemis tilida ko‘plik 5 xil yasaladi: -e, -(e)n, -er, o‘zgarmaydi, -s. Ko‘pincha unli ä, ö, ü ga o‘zgaradi (Umlaut): Stuhl → Stühle.', 'Eng muhim qoida: ko‘plikda artikl har doim «die» — otning jinsi (der/die/das) qanday bo‘lishidan qat‘i nazar. Ko‘plikni otning o‘zi bilan birga yodlang: «der Tisch, die Tische».'],
          table: [{ a: 'der Tisch → die Tische', b: '-e (stollar)' }, { a: 'der Stuhl → die Stühle', b: '-e + Umlaut (stullar)' }, { a: 'die Frau → die Frauen', b: '-en (ayollar)' }, { a: 'die Lampe → die Lampen', b: '-n (chiroqlar)' }] },
        { title: 'Qaysi qolip qaysi otda?', body: ['Ayol jinsdagi otlarning ko‘pchiligi -n yoki -en oladi (die Lampe → die Lampen, die Frau → die Frauen). Erkak jinsdagilar ko‘pincha -e oladi (der Tisch → die Tische). Qoida mutlaq emas — shuning uchun ko‘plik shaklini yodlab boring.'] },
      ],
      cards: [['die Tische', 'stollar (der Tisch)'], ['die Stühle', 'stullar (der Stuhl)'], ['die Tage', 'kunlar (der Tag)'], ['die Lampen', 'chiroqlar (die Lampe)'], ['die Frauen', 'ayollar (die Frau)'], ['die Stunden', 'soatlar (die Stunde)'], ['die Schwestern', 'opa-singillar (die Schwester)'], ['die Betten', 'karavotlar (das Bett)'], ['die Türen', 'eshiklar (die Tür)'], ['die Ärzte', 'shifokorlar (der Arzt)'], ['die Beine', 'oyoqlar (das Bein)'], ['die Zimmer', 'xonalar (das Zimmer: o‘zgarmaydi)']],
      sentences: [['Ich habe zwei Tische.', ['Ich', 'habe', 'zwei', 'Tische.'], 'Menda ikkita stol bor.'], ['Das sind die Stühle.', ['Das', 'sind', 'die', 'Stühle.'], 'Bular stullar.'], ['Wir haben drei Lampen.', ['Wir', 'haben', 'drei', 'Lampen.'], 'Bizda uchta chiroq bor.']],
      dialog: [['A', 'Wie viele Zimmer hat die Wohnung?', 'Kvartirada nechta xona bor?'], ['B', 'Die Wohnung hat drei Zimmer.', 'Kvartirada uchta xona bor.'], ['A', 'Gibt es Betten?', 'Karavotlar bormi?'], ['B', 'Ja, es gibt zwei Betten.', 'Ha, ikkita karavot bor.']],
      writing: [['Nemischa «Menda ikkita stol bor» deb yozing', 'Ich habe zwei Tische'], ['Nemischa «Bular stullar» deb yozing', 'Das sind die Stühle']],
    }),
    mk({
      id: 'de.u11l2', titleUz: 'Ko‘plik 2: -er, Umlaut va -s', canDoUz: 'Umlautli va -er, -s bilan tugaydigan ko‘plik shakllarini ayta olasiz',
      blocks: [
        { title: '-er va Umlaut', body: ['O‘rta jins otlar ko‘pincha -er oladi va unli o‘zgaradi: das Buch → die Bücher, das Haus → die Häuser, das Kind → die Kinder. Erkak jinsda: der Mann → die Männer, der Bruder → die Brüder (faqat Umlaut, qo‘shimcha yo‘q).'] },
        { title: 'Chet so‘zlar: -s', body: ['Xorijdan kirgan so‘zlar -s oladi: das Auto → die Autos, das Handy → die Handys, das Hotel → die Hotels. Ular o‘qilganda ko‘plik «-s» alohida eshitiladi.'],
          table: [{ a: 'das Buch → die Bücher', b: 'kitoblar' }, { a: 'das Haus → die Häuser', b: 'uylar' }, { a: 'der Bruder → die Brüder', b: 'aka-ukalar' }, { a: 'das Auto → die Autos', b: 'mashinalar' }] },
      ],
      cards: [['die Bücher', 'kitoblar (das Buch)'], ['die Häuser', 'uylar (das Haus)'], ['die Männer', 'erkaklar (der Mann)'], ['die Brüder', 'aka-ukalar (der Bruder)'], ['die Töchter', 'qizlar (die Tochter)'], ['die Söhne', 'o‘g‘illar (der Sohn)'], ['die Äpfel', 'olmalar (der Apfel)'], ['die Hände', 'qo‘llar (die Hand)'], ['die Autos', 'mashinalar (das Auto)'], ['die Handys', 'telefonlar (das Handy)'], ['die Hotels', 'mehmonxonalar (das Hotel)'], ['die Eltern', 'ota-ona (faqat ko‘plik)']],
      sentences: [['Ich habe zwei Bücher.', ['Ich', 'habe', 'zwei', 'Bücher.'], 'Menda ikkita kitob bor.'], ['Das sind meine Brüder.', ['Das', 'sind', 'meine', 'Brüder.'], 'Bular mening aka-ukalarim.'], ['Ich habe zwei Söhne und eine Tochter.', ['Ich', 'habe', 'zwei', 'Söhne', 'und', 'eine', 'Tochter.'], 'Mening ikkita o‘g‘lim va bitta qizim bor.']],
      dialog: [['A', 'Haben Sie Kinder?', 'Farzandingiz bormi?'], ['B', 'Ja, ich habe zwei Söhne und eine Tochter.', 'Ha, ikkita o‘g‘lim va bitta qizim bor.'], ['A', 'Das ist schön! Und wie viele Brüder haben Sie?', 'Bu chiroyli! Nechta aka-ukangiz bor?'], ['B', 'Ich habe zwei Brüder.', 'Mening ikkita aka-ukam bor.']],
      writing: [['Nemischa «Menda ikkita kitob bor» deb yozing', 'Ich habe zwei Bücher'], ['Nemischa «Bular mening aka-ukalarim» deb yozing', 'Das sind meine Brüder']],
    }),
    mk({
      id: 'de.u11l3', titleUz: 'Ko‘plikda gapirish: Das sind …', canDoUz: 'ko‘plikdagi narsalarni «Das sind …» va «Wie viele …?» bilan ayta va so‘ray olasiz',
      blocks: [
        { title: 'ist → sind, mein → meine', body: ['Birlikda «Das ist mein Bruder», ko‘plikda «Das sind meine Brüder»: fe’l «ist» → «sind», «mein» → «meine». «Er ist» → «Sie sind» (ular).', '«viele» = ko‘p (ko‘plik bilan): Ich habe viele Bücher. Savol: Wie viele Bücher haben Sie? Javob: Ich habe zwei Bücher.'],
          table: [{ a: 'Das ist mein Freund.', b: 'Bu mening do‘stim.' }, { a: 'Das sind meine Freunde.', b: 'Bular mening do‘stlarim.' }, { a: 'Wie viele Bücher haben Sie?', b: 'Nechta kitobingiz bor?' }] },
      ],
      cards: [['sind', 'bo‘lmoq (ular/biz/siz): sind'], ['viele', 'ko‘p (ko‘plik bilan)'], ['Das sind meine Freunde.', 'Bular mening do‘stlarim.'], ['Das sind meine Kinder.', 'Bular mening bolalarim.'], ['Das sind meine Eltern.', 'Bu mening ota-onam.'], ['Wie viele Bücher haben Sie?', 'Nechta kitobingiz bor?'], ['Ich habe viele Bücher.', 'Mening ko‘p kitoblarim bor.'], ['Hier sind die Schlüssel.', 'Mana kalitlar.'], ['Wo sind die Kinder?', 'Bolalar qayerda?'], ['Sie sind im Park.', 'Ular parkda.']],
      sentences: [['Das sind meine Freunde.', ['Das', 'sind', 'meine', 'Freunde.'], 'Bular mening do‘stlarim.'], ['Wo sind die Kinder?', ['Wo', 'sind', 'die', 'Kinder?'], 'Bolalar qayerda?'], ['Sie sind im Park.', ['Sie', 'sind', 'im', 'Park.'], 'Ular parkda.']],
      dialog: [['A', 'Wo sind die Kinder?', 'Bolalar qayerda?'], ['B', 'Sie sind im Park.', 'Ular parkda.'], ['A', 'Das sind meine Kinder. Und das sind meine Eltern.', 'Bular mening bolalarim. Bu mening ota-onam.'], ['B', 'Freut mich!', 'Tanishganimdan xursandman!']],
      writing: [['Nemischa «Bolalar qayerda?» deb yozing', 'Wo sind die Kinder'], ['Nemischa «Mening ko‘p kitoblarim bor» deb yozing', 'Ich habe viele Bücher']],
    }),
  ],
};
