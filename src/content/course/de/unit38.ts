import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT38: LangModule = {
  id: 'de.u38', titleUz: '37-unit: Tabiat va hayvonlar', descUz: 'Hayvonlar, daraxt, daryo, tog‘; tabiat haqida oddiy gaplar va «Wo?/Wohin?».', level: 'A2',
  lessons: [
    mk({
      id: 'de.u38l1', titleUz: 'Tiere', canDoUz: 'hayvonlarni nomlay olasiz: Ich habe einen Hund',
      blocks: [{ title: 'Hayvonlar', body: ['der Vogel (qush), das Pferd (ot), die Kuh (sigir), das Schaf (qo‘y), die Ziege (echki), das Huhn (tovuq), der Fisch (baliq), die Maus, der Bär, der Wolf.', 'Qolip: Ich habe einen Hund. (Mening itim bor.) Eslang: der Hund → einen Hund (Akkusativ).'] }],
      cards: [['der Vogel', 'qush'], ['das Pferd', 'ot'], ['die Kuh', 'sigir'], ['das Schaf', 'qo‘y'], ['die Ziege', 'echki'], ['das Huhn', 'tovuq'], ['der Fisch', 'baliq'], ['die Maus', 'sichqon'], ['der Bär', 'ayiq'], ['der Wolf', 'bo‘ri'], ['Ich habe einen Hund.', 'Mening itim bor.'], ['Die Kuh steht auf dem Feld.', 'Sigir dalada turibdi.']],
      sentences: [['Ich habe einen Hund.', ['Ich', 'habe', 'einen', 'Hund.'], 'Mening itim bor.'], ['Der Vogel sitzt auf dem Stuhl.', ['Der', 'Vogel', 'sitzt', 'auf', 'dem', 'Stuhl.'], 'Qush stulda o‘tiribdi.']],
      dialog: [['A', 'Haben Sie einen Hund?', 'Itingiz bormi?'], ['B', 'Ja, und eine Katze.', 'Ha, va mushuk ham.'], ['A', 'Und ein Pferd?', 'Ot-chi?'], ['B', 'Nein, aber einen Vogel.', 'Yo‘q, lekin qush bor.']],
      writing: [['Nemischa «Mening itim bor» deb yozing', 'Ich habe einen Hund'], ['Nemischa «Qush stulda o‘tiribdi» deb yozing', 'Der Vogel sitzt auf dem Stuhl']],
    }),
    mk({
      id: 'de.u38l2', titleUz: 'Natur', canDoUz: 'tabiat ob’ektlarini nomlay olasiz: der Baum, der Fluss, der Berg, der Wald',
      blocks: [{ title: 'Tabiat', body: ['der Baum (daraxt), die Blume (gul), der Fluss (daryo), der Berg (tog‘), der Wald (o‘rmon), das Feld (dala), der See (ko‘l), der Himmel (osmon), der Mond (oy), der Stern (yulduz).', 'Wo? — Dativ: im Wald (o‘rmonda), am Fluss (daryo bo‘yida), auf dem Berg (tog‘da).'] }],
      cards: [['der Baum', 'daraxt'], ['die Blume', 'gul'], ['der Fluss', 'daryo'], ['der Berg', 'tog‘'], ['der Wald', 'o‘rmon'], ['das Feld', 'dala'], ['der See', 'ko‘l'], ['der Himmel', 'osmon'], ['der Mond', 'oy'], ['der Stern', 'yulduz'], ['im Wald', 'o‘rmonda'], ['am Fluss', 'daryo bo‘yida']],
      sentences: [['Wir sind im Wald.', ['Wir', 'sind', 'im', 'Wald.'], 'Biz o‘rmondamiz.'], ['Das Haus liegt am Fluss.', ['Das', 'Haus', 'liegt', 'am', 'Fluss.'], 'Uy daryo bo‘yida joylashgan.']],
      dialog: [['A', 'Wo wohnen Sie?', 'Siz qayerda yashaysiz?'], ['B', 'Wir wohnen am Fluss.', 'Biz daryo bo‘yida yashaymiz.'], ['A', 'Gibt es einen Wald?', 'O‘rmon bormi?'], ['B', 'Ja, und der Berg ist weit.', 'Ha, tog‘ esa uzoqda.']],
      writing: [['Nemischa «Biz o‘rmondamiz» deb yozing', 'Wir sind im Wald'], ['Nemischa «Uy daryo bo‘yida joylashgan» deb yozing', 'Das Haus liegt am Fluss']],
    }),
    mk({
      id: 'de.u38l3', titleUz: 'Garten und Bauernhof', canDoUz: 'ferma ishlarini ayta olasiz: Ich gieße die Blumen, Ich füttere die Katze',
      blocks: [{ title: 'Ferma fe’llari', body: ['pflanzen (ekmoq), gießen (sug‘ormoq), ernten (hosil yig‘moq), füttern (boqmoq), wachsen (o‘smoq). Misol: Ich gieße die Blumen. Ich füttere die Katze.', 'Ko‘plik: die Blumen, die Bäume (umlaut), die Tiere.'] }],
      cards: [['pflanzen', 'ekmoq'], ['gießen', 'sug‘ormoq'], ['ernten', 'hosil yig‘moq'], ['füttern', 'boqmoq'], ['wachsen', 'o‘smoq'], ['die Bäume', 'daraxtlar'], ['die Tiere', 'hayvonlar'], ['Ich gieße die Blumen.', 'Gullarni sug‘oraman.'], ['Ich füttere die Katze.', 'Mushukni boqaman.'], ['Wir pflanzen Bäume.', 'Biz daraxt ekamiz.'], ['Im Sommer ernten wir Äpfel.', 'Yozda biz olma yig‘amiz.']],
      sentences: [['Ich gieße die Blumen.', ['Ich', 'gieße', 'die', 'Blumen.'], 'Gullarni sug‘oraman.'], ['Wir pflanzen Bäume.', ['Wir', 'pflanzen', 'Bäume.'], 'Biz daraxt ekamiz.']],
      dialog: [['A', 'Was machen Sie?', 'Siz nima qilyapsiz?'], ['B', 'Ich gieße die Blumen.', 'Gullarni sug‘oryapman.'], ['A', 'Und ich füttere die Katze.', 'Men esa mushukni boqyapman.'], ['B', 'Gut.', 'Yaxshi.']],
      writing: [['Nemischa «Gullarni sug‘oraman» deb yozing', 'Ich gieße die Blumen'], ['Nemischa «Biz daraxt ekamiz» deb yozing', 'Wir pflanzen Bäume']],
    }),
  ],
};
