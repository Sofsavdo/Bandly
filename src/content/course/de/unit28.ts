import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT28: LangModule = {
  id: 'de.u28', titleUz: '27-unit: Ish joyi va ish kuni', descUz: 'Qurilish, ombor, zavod, ustaxona, oshxona — har qanday ish joyida kerak bo‘ladigan so‘zlar: ish joyi, smena, xavfsizlik va boshliq ko‘rsatmalari.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u28l1', titleUz: 'Ish joyi: qayerda ishlaysiz?', canDoUz: 'ish joyingizni (qurilish, ombor, zavod, ustaxona, oshxona) nemischa aytib bera olasiz',
      blocks: [
        { title: 'Ish joylari', body: ['Nemis tilida ish joyi nomi bilan oldko‘shimcha ishlatiladi: «auf der Baustelle» (qurilishda), «in der Werkstatt» (ustaxonada), «im Lager» (omborda), «in der Fabrik» (zavodda), «im Büro» (ofisda), «in der Küche» (oshxonada). Qaysi oldko‘shimcha kerakligini hozircha tayyor ibora sifatida yodlang.', 'Savol: «Wo arbeiten Sie?» (Qayerda ishlaysiz?). Javob: «Ich arbeite auf der Baustelle.» Kasblar: der Maurer (g‘isht teruvchi), der Elektriker (elektrik), der Mechaniker (mexanik), der Lagerarbeiter (ombor ishchisi) — ayol shakli -in bilan: die Elektrikerin.'],
          table: [{ a: 'die Baustelle', b: 'qurilish maydoni' }, { a: 'die Werkstatt', b: 'ustaxona' }, { a: 'das Lager', b: 'ombor' }, { a: 'die Fabrik', b: 'zavod' }, { a: 'das Büro', b: 'ofis' }] },
      ],
      cards: [['die Baustelle', 'qurilish maydoni'], ['die Werkstatt', 'ustaxona'], ['das Lager', 'ombor'], ['die Fabrik', 'zavod'], ['das Büro', 'ofis'], ['der Maurer', 'g‘isht teruvchi'], ['der Elektriker', 'elektrik'], ['der Mechaniker', 'mexanik'], ['Ich arbeite auf der Baustelle.', 'Men qurilishda ishlayman.'], ['Ich arbeite in der Werkstatt.', 'Men ustaxonada ishlayman.'], ['Er arbeitet im Lager.', 'U omborda ishlaydi.'], ['Sie arbeitet in der Fabrik.', 'U (ayol) zavodda ishlaydi.']],
      sentences: [['Ich arbeite auf der Baustelle.', ['Ich', 'arbeite', 'auf', 'der', 'Baustelle.'], 'Men qurilishda ishlayman.'], ['Er arbeitet im Lager.', ['Er', 'arbeitet', 'im', 'Lager.'], 'U omborda ishlaydi.'], ['Sie arbeitet in der Fabrik.', ['Sie', 'arbeitet', 'in', 'der', 'Fabrik.'], 'U (ayol) zavodda ishlaydi.']],
      dialog: [['A', 'Wo arbeiten Sie?', 'Qayerda ishlaysiz?'], ['B', 'Ich arbeite in der Fabrik. Und Sie?', 'Men zavodda ishlayman. O‘zingiz-chi?'], ['A', 'Ich bin Maurer. Ich arbeite auf der Baustelle.', 'Men g‘isht teruvchiman. Qurilishda ishlayman.'], ['B', 'Mein Bruder ist Mechaniker. Er arbeitet in der Werkstatt.', 'Akam mexanik. U ustaxonada ishlaydi.']],
      writing: [['Nemischa «Men qurilishda ishlayman» deb yozing', 'Ich arbeite auf der Baustelle'], ['Nemischa «U omborda ishlaydi» deb yozing', 'Er arbeitet im Lager']],
    }),
    mk({
      id: 'de.u28l2', titleUz: 'Smena va ish jadvali', canDoUz: 'ish vaqti, smena va tanaffus haqida savol bera olasiz va javob ayta olasiz',
      blocks: [
        { title: 'Smena (Schicht)', body: ['Ko‘p ishlarda smenalar bor: die Frühschicht (ertalabki), die Spätschicht (kechki), die Nachtschicht (tungi). die Pause = tanaffus; der Feierabend = ish kuni tugashi (ish tugagach «Feierabend!» deyiladi).', 'Savollar: «Wann beginnt die Schicht?» (Smena qachon boshlanadi?), «Wann ist Pause?» (Tanaffus qachon?), «Wann haben Sie Feierabend?» (Ish qachon tugaydi?).'],
          table: [{ a: 'die Frühschicht', b: 'ertalabki smena' }, { a: 'die Spätschicht', b: 'kechki smena' }, { a: 'die Nachtschicht', b: 'tungi smena' }, { a: 'der Feierabend', b: 'ish kuni tugashi' }] },
      ],
      cards: [['die Schicht', 'smena'], ['die Frühschicht', 'ertalabki smena'], ['die Spätschicht', 'kechki smena'], ['die Nachtschicht', 'tungi smena'], ['die Pause', 'tanaffus'], ['der Feierabend', 'ish kuni tugashi'], ['Ich arbeite in der Frühschicht.', 'Men ertalabki smenada ishlayman.'], ['Die Schicht beginnt um sechs Uhr.', 'Smena soat oltida boshlanadi.'], ['Ich habe um zehn Uhr Pause.', 'Soat o‘nda tanaffusim bor.'], ['Wann beginnt die Schicht?', 'Smena qachon boshlanadi?'], ['Wann haben Sie Feierabend?', 'Ish qachon tugaydi?']],
      sentences: [['Ich arbeite in der Frühschicht.', ['Ich', 'arbeite', 'in', 'der', 'Frühschicht.'], 'Men ertalabki smenada ishlayman.'], ['Die Schicht beginnt um sechs Uhr.', ['Die', 'Schicht', 'beginnt', 'um', 'sechs', 'Uhr.'], 'Smena soat oltida boshlanadi.'], ['Wann haben Sie Feierabend?', ['Wann', 'haben', 'Sie', 'Feierabend?'], 'Ish qachon tugaydi?']],
      dialog: [['A', 'Wann beginnt die Schicht?', 'Smena qachon boshlanadi?'], ['B', 'Die Schicht beginnt um sechs Uhr. Ich arbeite in der Frühschicht.', 'Smena soat oltida boshlanadi. Men ertalabki smenada ishlayman.'], ['A', 'Haben Sie um zehn Uhr Pause?', 'Soat o‘nda tanaffusingiz bormi?'], ['B', 'Ja. Und um zwei Uhr habe ich Feierabend.', 'Ha. Soat ikkida esa ish tugaydi.']],
      writing: [['Nemischa «Smena qachon boshlanadi?» deb yozing', 'Wann beginnt die Schicht'], ['Nemischa «Men ertalabki smenada ishlayman» deb yozing', 'Ich arbeite in der Frühschicht']],
    }),
    mk({
      id: 'de.u28l3', titleUz: 'Xavfsizlik va boshliq ko‘rsatmalari', canDoUz: 'xavfsizlik belgilarini va boshliqning oddiy ko‘rsatmalarini tushuna olasiz',
      blocks: [
        { title: 'Xavfsizlik (Sicherheit)', body: ['Ish joyida eng muhim so‘zlar: «Vorsicht!» (Ehtiyot bo‘ling!), «gefährlich» (xavfli), «verboten» (taqiqlangan), «der Helm» (kaska), «die Handschuhe» (qo‘lqop, ko‘plik), «das Werkzeug» (asbob-uskuna). Boshliq buyruq shaklida gapiradi: «Tragen Sie den Helm!» (Kaskani kiying!) — buyruqni oldingi unitda o‘rgandingiz.', 'Siz so‘rashingiz mumkin: «Ich brauche Handschuhe» (Menga qo‘lqop kerak), «Wo ist das Werkzeug?» (Asbob-uskuna qayerda?), «Ich verstehe das nicht» (Men buni tushunmadim).'],
          table: [{ a: 'Vorsicht!', b: 'Ehtiyot bo‘ling!' }, { a: 'gefährlich', b: 'xavfli' }, { a: 'der Helm', b: 'kaska' }, { a: 'das Werkzeug', b: 'asbob-uskuna' }] },
      ],
      cards: [['die Sicherheit', 'xavfsizlik'], ['Vorsicht!', 'Ehtiyot bo‘ling!'], ['gefährlich', 'xavfli'], ['verboten', 'taqiqlangan'], ['der Helm', 'kaska'], ['die Handschuhe', 'qo‘lqop'], ['das Werkzeug', 'asbob-uskuna'], ['Tragen Sie den Helm!', 'Kaskani kiying!'], ['Das ist gefährlich.', 'Bu xavfli.'], ['Ich brauche Handschuhe.', 'Menga qo‘lqop kerak.'], ['Wo ist das Werkzeug?', 'Asbob-uskuna qayerda?']],
      sentences: [['Tragen Sie den Helm!', ['Tragen', 'Sie', 'den', 'Helm!'], 'Kaskani kiying!'], ['Das ist gefährlich.', ['Das', 'ist', 'gefährlich.'], 'Bu xavfli.'], ['Wo ist das Werkzeug?', ['Wo', 'ist', 'das', 'Werkzeug?'], 'Asbob-uskuna qayerda?']],
      dialog: [['A', 'Vorsicht! Das ist gefährlich. Tragen Sie den Helm!', 'Ehtiyot bo‘ling! Bu xavfli. Kaskani kiying!'], ['B', 'Ja, gern. Ich brauche auch Handschuhe.', 'Xo‘p. Menga qo‘lqop ham kerak.'], ['A', 'Die Handschuhe sind dort.', 'Qo‘lqoplar u yerda.'], ['B', 'Danke. Und wo ist das Werkzeug?', 'Rahmat. Asbob-uskuna qayerda?']],
      writing: [['Nemischa «Kaskani kiying!» deb yozing', 'Tragen Sie den Helm'], ['Nemischa «Menga qo‘lqop kerak» deb yozing', 'Ich brauche Handschuhe']],
    }),
  ],
};
