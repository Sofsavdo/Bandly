import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT22: LangModule = {
  id: 'de.u22', titleUz: '22-unit: Dativ', descUz: 'Kimga? nimaga?: dem, der, mir, dir va Dativ talab qiladigan fe’l va predloglar.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u22l1', titleUz: 'Dativ: dem, der, den', canDoUz: 'ish kimga qaratilganini (yordam berdim, berdim, rahmat dedim) Dativ bilan ayta olasiz',
      blocks: [
        { title: 'Kimga? — Dativ', body: ['«Kimga?» savoliga javob Dativ’da: Ich gebe dem Kind ein Buch (bolaga kitob beraman). Artikllar: der → dem; die → der; das → dem; ko‘plik die → den (+ otga -n qo‘shiladi: den Kindern).', 'Ba’zi fe’llar doim Dativ bilan: helfen (yordam bermoq), danken (rahmat aytmoq), gehören (tegishli bo‘lmoq): Ich helfe dem Mann. Ich danke der Frau. Das Buch gehört dem Lehrer.'],
          table: [{ a: 'der Mann → dem Mann', b: 'Ich helfe dem Mann.' }, { a: 'die Frau → der Frau', b: 'Ich danke der Frau.' }, { a: 'das Kind → dem Kind', b: 'Ich gebe dem Kind ein Buch.' }, { a: 'die Kinder → den Kindern', b: 'Ich helfe den Kindern.' }] },
      ],
      cards: [['dem', 'der/das-ot (Dativ)'], ['danken', 'rahmat aytmoq'], ['geben', 'bermoq'], ['gehören', 'tegishli bo‘lmoq'], ['Ich helfe dem Mann.', 'Men erkakka yordam beraman.'], ['Ich danke der Frau.', 'Men ayolga rahmat aytaman.'], ['Ich gebe dem Kind ein Buch.', 'Men bolaga kitob beraman.'], ['Das Buch gehört dem Lehrer.', 'Kitob o‘qituvchiga tegishli.'], ['Das Buch gehört der Lehrerin.', 'Kitob o‘qituvchiga (ayol) tegishli.'], ['Ich helfe den Kindern.', 'Men bolalarga yordam beraman.']],
      sentences: [['Ich helfe dem Mann.', ['Ich', 'helfe', 'dem', 'Mann.'], 'Men erkakka yordam beraman.'], ['Ich gebe dem Kind ein Buch.', ['Ich', 'gebe', 'dem', 'Kind', 'ein', 'Buch.'], 'Men bolaga kitob beraman.'], ['Das Buch gehört der Lehrerin.', ['Das', 'Buch', 'gehört', 'der', 'Lehrerin.'], 'Kitob o‘qituvchiga tegishli.']],
      dialog: [['A', 'Wem gehört das Buch?', 'Kitob kimniki?'], ['B', 'Das Buch gehört dem Lehrer.', 'Kitob o‘qituvchiniki.'], ['A', 'Ich gebe dem Lehrer das Buch.', 'Men kitobni o‘qituvchiga beraman.'], ['B', 'Gut. Ich helfe den Kindern.', 'Yaxshi. Men bolalarga yordam beraman.']],
      writing: [['Nemischa «Men bolaga kitob beraman» deb yozing', 'Ich gebe dem Kind ein Buch'], ['Nemischa «Men erkakka yordam beraman» deb yozing', 'Ich helfe dem Mann']],
    }),
    mk({
      id: 'de.u22l2', titleUz: 'Dativ olmoshlari: mir, dir, ihm, ihr', canDoUz: 'olmoshlarni Dativ’da (menga, senga, unga) to‘g‘ri ishlata olasiz',
      blocks: [
        { title: 'Olmosh Dativ’da', body: ['ich → mir, du → dir, er → ihm, sie → ihr, es → ihm, wir → uns, ihr → euch, sie → ihnen, Sie → Ihnen. «Menga yordam bering» = Helfen Sie mir. «Bu menga tegishli» = Das gehört mir. «Bu menga yoqadi» = Das gefällt mir (gefallen — doim Dativ).', 'Fikr aytish: Das schmeckt mir (menga mazali), Das schmeckt mir nicht (menga yoqmaydi — ta’m). «Wie geht es dir?» — «dir» ham Dativ!'],
          table: [{ a: 'ich → mir', b: 'menga' }, { a: 'du → dir', b: 'senga' }, { a: 'er → ihm', b: 'unga (erkak)' }, { a: 'sie → ihr', b: 'unga (ayol)' }] },
      ],
      cards: [['Gib es mir!', 'Buni menga ber!'], ['Ich gebe es dir.', 'Men buni senga beraman.'], ['ihm', 'unga (erkak)'], ['Ich gebe es ihr.', 'Men buni unga (ayolga) beraman.'], ['gefallen', 'yoqmoq'], ['Zeigen Sie mir das Buch!', 'Menga kitobni ko‘rsating!'], ['Das gehört mir.', 'Bu menga tegishli.'], ['Das gefällt mir.', 'Bu menga yoqadi.'], ['Das schmeckt mir nicht.', 'Bu menga yoqmaydi (ta’mi).'], ['Ich gebe ihm das Buch.', 'Men unga kitob beraman.'], ['Ich zeige dir die Stadt.', 'Men senga shaharni ko‘rsataman.'], ['Ich danke Ihnen.', 'Sizga rahmat aytaman.'], ['das Essen', 'ovqat']],
      sentences: [['Das gefällt mir.', ['Das', 'gefällt', 'mir.'], 'Bu menga yoqadi.'], ['Ich gebe ihm das Buch.', ['Ich', 'gebe', 'ihm', 'das', 'Buch.'], 'Men unga kitob beraman.'], ['Ich danke Ihnen.', ['Ich', 'danke', 'Ihnen.'], 'Sizga rahmat aytaman.']],
      dialog: [['A', 'Gefällt dir die Stadt?', 'Shahar senga yoqdimi?'], ['B', 'Ja, das gefällt mir. Das Essen schmeckt mir gut.', 'Ha, bu menga yoqdi. Ovqat menga mazali.'], ['A', 'Ich zeige dir die Stadt. Ich gebe dir auch das Buch.', 'Men senga shaharni ko‘rsataman. Kitobni ham senga beraman.'], ['B', 'Danke! Das gefällt mir.', 'Rahmat! Bu menga yoqadi.']],
      writing: [['Nemischa «Bu menga yoqadi» deb yozing', 'Das gefällt mir'], ['Nemischa «Sizga rahmat aytaman» deb yozing', 'Ich danke Ihnen']],
    }),
    mk({
      id: 'de.u22l3', titleUz: 'Dativ predloglari: mit, bei, von, zu, nach, aus, seit', canDoUz: 'mit, bei, von, zu, nach, aus, seit bilan tayyor iboralar tuza olasiz',
      blocks: [
        { title: 'Doim Dativ talab qiladigan predloglar', body: ['mit (bilan), bei (yonida; …da), von (…dan; …ning), zu (…ga), nach (…dan keyin; …ga), aus (…dan), seit (…dan beri). Ulardan keyin otning artikli Dativ: mit dem Bruder, bei der Mutter, von dem Kind, zu dem Arzt.', 'Qisqartmalar: zu dem → zum; zu der → zur; bei dem → beim; von dem → vom; in dem → im.'],
          table: [{ a: 'mit meinem Bruder', b: 'akam bilan' }, { a: 'bei meinen Eltern', b: 'ota-onamnikida' }, { a: 'von meiner Mutter', b: 'onamdan' }, { a: 'seit einem Jahr', b: 'bir yildan beri' }] },
      ],
      cards: [['das Essen', 'ovqat; ovqatlanish'], ['Ich fahre mit meinem Bruder.', 'Men akam bilan boraman.'], ['Ich wohne bei meinen Eltern.', 'Men ota-onamnikida yashayman.'], ['Das Geschenk ist von meiner Mutter.', 'Sovg‘a onamdan.'], ['Ich arbeite seit einem Jahr hier.', 'Men bu yerda bir yildan beri ishlayman.'], ['Nach dem Essen gehe ich nach Hause.', 'Ovqatdan keyin uyga ketaman.'], ['Ich komme aus dem Haus.', 'Men uydan chiqyapman.'], ['Ich gehe zum Arzt.', 'Men shifokorga ketyapman.'], ['Ich bin beim Arzt.', 'Men shifokorning yonidaman.']],
      sentences: [['Ich fahre mit meinem Bruder.', ['Ich', 'fahre', 'mit', 'meinem', 'Bruder.'], 'Men akam bilan boraman.'], ['Ich wohne bei meinen Eltern.', ['Ich', 'wohne', 'bei', 'meinen', 'Eltern.'], 'Men ota-onamnikida yashayman.'], ['Ich arbeite seit einem Jahr hier.', ['Ich', 'arbeite', 'seit', 'einem', 'Jahr', 'hier.'], 'Men bu yerda bir yildan beri ishlayman.']],
      dialog: [['A', 'Wo wohnen Sie?', 'Qayerda yashaysiz?'], ['B', 'Ich wohne bei meinen Eltern. Ich arbeite seit einem Jahr hier.', 'Men ota-onamnikida yashayman. Bu yerda bir yildan beri ishlayman.'], ['A', 'Fahren Sie mit dem Bus?', 'Avtobusda borasizmi?'], ['B', 'Nein, ich fahre mit meinem Bruder. Nach dem Essen gehe ich nach Hause.', 'Yo‘q, akam bilan boraman. Ovqatdan keyin uyga ketaman.']],
      writing: [['Nemischa «Men akam bilan boraman» deb yozing', 'Ich fahre mit meinem Bruder'], ['Nemischa «Men shifokorga ketyapman» deb yozing', 'Ich gehe zum Arzt']],
    }),
  ],
};
