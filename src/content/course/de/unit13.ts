import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT13: LangModule = {
  id: 'de.u13', titleUz: '13-unit: Sifatlar va ranglar', descUz: 'Narsa va odamni tasvirlash: sifatlar, ranglar, «sehr» va «aber».', level: 'A1',
  lessons: [
    mk({
      id: 'de.u13l1', titleUz: 'Sifatlar: issiq, sovuq, yangi, tez', canDoUz: 'narsalarni oddiy sifatlar bilan tasvirlay olasiz (Das Wasser ist kalt)',
      blocks: [
        { title: 'Sifat «ist» dan keyin o‘zgarmaydi', body: ['Gapda «ist/sind» dan keyin sifat o‘zgarmay turadi: Das Haus ist groß. Die Wohnung ist groß. Die Häuser sind groß. Bu A1 uchun eng oson va eng ko‘p kerak bo‘ladigan shakl.', '«sehr» = juda: sehr gut (juda yaxshi), sehr kalt (juda sovuq). «zu» = ortiqcha: zu heiß (juda issiq, chidab bo‘lmas darajada).'],
          table: [{ a: 'Das Wasser ist kalt.', b: 'Suv sovuq.' }, { a: 'Der Kaffee ist heiß.', b: 'Kofe issiq.' }, { a: 'Der Bus ist schnell.', b: 'Avtobus tez.' }, { a: 'sehr gut', b: 'juda yaxshi' }] },
      ],
      cards: [['gut', 'yaxshi'], ['neu', 'yangi'], ['jung', 'yosh'], ['kalt', 'sovuq'], ['warm', 'iliq'], ['heiß', 'issiq (qaynoq)'], ['schnell', 'tez'], ['langsam', 'sekin'], ['richtig', 'to‘g‘ri'], ['falsch', 'noto‘g‘ri'], ['sehr', 'juda'], ['Das Wasser ist kalt.', 'Suv sovuq.'], ['Der Kaffee ist heiß.', 'Kofe issiq.']],
      sentences: [['Das Wasser ist kalt.', ['Das', 'Wasser', 'ist', 'kalt.'], 'Suv sovuq.'], ['Der Kaffee ist sehr heiß.', ['Der', 'Kaffee', 'ist', 'sehr', 'heiß.'], 'Kofe juda issiq.'], ['Das Auto ist neu.', ['Das', 'Auto', 'ist', 'neu.'], 'Mashina yangi.']],
      dialog: [['A', 'Ist das Wasser kalt?', 'Suv sovuqmi?'], ['B', 'Ja, das Wasser ist sehr kalt.', 'Ha, suv juda sovuq.'], ['A', 'Und der Kaffee?', 'Kofe-chi?'], ['B', 'Der Kaffee ist heiß.', 'Kofe issiq.']],
      writing: [['Nemischa «Suv sovuq» deb yozing', 'Das Wasser ist kalt'], ['Nemischa «Mashina yangi» deb yozing', 'Das Auto ist neu']],
    }),
    mk({
      id: 'de.u13l2', titleUz: 'Ranglar', canDoUz: 'ranglarni atay va narsaning rangini so‘ray olasiz',
      blocks: [
        { title: 'Ranglar', body: ['rot (qizil), blau (ko‘k), grün (yashil), gelb (sariq), schwarz (qora), weiß (oq), braun (jigarrang), grau (kulrang). Ranglar sifat, shuning uchun «ist» dan keyin o‘zgarmaydi: Das Auto ist rot.', 'Savol: Welche Farbe hat das Auto? (Mashina qanday rangda?). Javob: Das Auto ist rot. «Farbe» = rang (die Farbe).'],
          table: [{ a: 'Welche Farbe hat das Auto?', b: 'Mashina qanday rangda?' }, { a: 'Das Auto ist rot.', b: 'Mashina qizil.' }, { a: 'Der Apfel ist grün.', b: 'Olma yashil.' }] },
      ],
      cards: [['die Farbe', 'rang'], ['rot', 'qizil'], ['blau', 'ko‘k'], ['grün', 'yashil'], ['gelb', 'sariq'], ['schwarz', 'qora'], ['weiß', 'oq'], ['braun', 'jigarrang'], ['grau', 'kulrang'], ['Welche Farbe hat das Auto?', 'Mashina qanday rangda?'], ['Das Auto ist rot.', 'Mashina qizil.'], ['Der Apfel ist grün.', 'Olma yashil.']],
      sentences: [['Das Auto ist rot.', ['Das', 'Auto', 'ist', 'rot.'], 'Mashina qizil.'], ['Der Apfel ist grün.', ['Der', 'Apfel', 'ist', 'grün.'], 'Olma yashil.'], ['Die Tür ist braun.', ['Die', 'Tür', 'ist', 'braun.'], 'Eshik jigarrang.']],
      dialog: [['A', 'Welche Farbe hat das Auto?', 'Mashina qanday rangda?'], ['B', 'Das Auto ist schwarz.', 'Mashina qora.'], ['A', 'Und das Haus?', 'Uy-chi?'], ['B', 'Das Haus ist weiß.', 'Uy oq.']],
      writing: [['Nemischa «Olma yashil» deb yozing', 'Der Apfel ist grün'], ['Nemischa «Mashina qanday rangda?» deb yozing', 'Welche Farbe hat das Auto']],
    }),
    mk({
      id: 'de.u13l3', titleUz: 'Odamni tasvirlash', canDoUz: 'odamning xarakteri va holatini (do‘stona, charchagan, och) ayta olasiz',
      blocks: [
        { title: 'Odam va holat', body: ['nett (yoqimli), freundlich (xushmuomala), lustig (quvnoq), fleißig (mehnatkash), hungrig (och), durstig (chanqagan), glücklich (baxtli), traurig (xafa). Hammasi «ist» dan keyin o‘zgarmaydi: Er ist nett. Sie ist freundlich.', '«und» = va; «aber» = lekin: Er ist klein, aber nett. Mening akam kichik, lekin yoqimli.'],
          table: [{ a: 'Er ist nett.', b: 'U (erkak) yoqimli.' }, { a: 'Sie ist freundlich.', b: 'U (ayol) xushmuomala.' }, { a: 'Ich bin hungrig.', b: 'Men ochman.' }, { a: 'Er ist klein, aber nett.', b: 'U kichik, lekin yoqimli.' }] },
      ],
      cards: [['nett', 'yoqimli; yaxshi'], ['freundlich', 'xushmuomala'], ['lustig', 'quvnoq'], ['fleißig', 'mehnatkash'], ['hungrig', 'och'], ['durstig', 'chanqagan'], ['glücklich', 'baxtli'], ['traurig', 'xafa'], ['aber', 'lekin'], ['Er ist nett.', 'U (erkak) yoqimli.'], ['Sie ist freundlich.', 'U (ayol) xushmuomala.'], ['Ich bin hungrig.', 'Men ochman.'], ['Er ist klein, aber nett.', 'U kichik, lekin yoqimli.']],
      sentences: [['Er ist nett.', ['Er', 'ist', 'nett.'], 'U (erkak) yoqimli.'], ['Ich bin hungrig und durstig.', ['Ich', 'bin', 'hungrig', 'und', 'durstig.'], 'Men ochman va chanqaganman.'], ['Er ist klein, aber nett.', ['Er', 'ist', 'klein,', 'aber', 'nett.'], 'U kichik, lekin yoqimli.']],
      dialog: [['A', 'Wie ist dein Bruder?', 'Akang qanday odam?'], ['B', 'Er ist klein, aber sehr nett.', 'U kichik, lekin juda yoqimli.'], ['A', 'Und deine Schwester?', 'Opang-chi?'], ['B', 'Sie ist fleißig und freundlich.', 'U mehnatkash va xushmuomala.']],
      writing: [['Nemischa «Men ochman» deb yozing', 'Ich bin hungrig'], ['Nemischa «U (erkak) yoqimli» deb yozing', 'Er ist nett']],
    }),
  ],
};
