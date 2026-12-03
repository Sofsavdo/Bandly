import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT45: LangModule = {
  id: 'de.u45', titleUz: '44-unit: obwohl, trotzdem, damit, um … zu', descUz: 'Qarama-qarshilik va maqsadni bog‘lovchilar bilan ifodalash.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u45l1', titleUz: 'obwohl — …sa ham', canDoUz: 'qarama-qarshilikni «obwohl» bilan ayta olasiz',
      blocks: [{ title: 'obwohl', body: ['obwohl — …ga qaramay, …sa ham. Fe’l gap OXIRIGA o‘tadi: Ich gehe zur Arbeit, obwohl ich krank bin — Kasal bo‘lsam ham ishga boraman.', 'Obwohl es regnet, gehen wir spazieren — Yomg‘ir yog‘ayotganiga qaramay, sayr qilamiz.'] }],
      cards: [['obwohl', '…sa ham, …ga qaramay'], ['obwohl ich krank bin', 'kasal bo‘lsam ham'], ['Ich gehe zur Arbeit, obwohl ich krank bin.', 'Kasal bo‘lsam ham ishga boraman.'], ['es regnet', 'yomg‘ir yog‘yapti'], ['spazieren gehen', 'sayr qilmoq'], ['Obwohl es regnet, gehen wir spazieren.', 'Yomg‘ir yog‘ayotgan bo‘lsa ham, sayr qilamiz.'], ['müde', 'charchagan'], ['obwohl ich müde bin', 'charchagan bo‘lsam ham'], ['lerne', 'o‘qiyman, o‘rganaman'], ['Ich lerne, obwohl ich müde bin.', 'Charchagan bo‘lsam ham, o‘qiyman.'], ['wirklich', 'rostdan ham'], ['zu Hause bleiben', 'uyda qolmoq']],
      sentences: [['Ich gehe zur Arbeit, obwohl ich krank bin.', ['Ich', 'gehe', 'zur', 'Arbeit,', 'obwohl', 'ich', 'krank', 'bin.'], 'Kasal bo‘lsam ham ishga boraman.'], ['Ich lerne, obwohl ich müde bin.', ['Ich', 'lerne,', 'obwohl', 'ich', 'müde', 'bin.'], 'Charchagan bo‘lsam ham, o‘qiyman.']],
      dialog: [['A', 'Bist du krank?', 'Kasalmisan?'], ['B', 'Ja, aber ich gehe zur Arbeit, obwohl ich krank bin.', 'Ha, lekin kasal bo‘lsam ham ishga boraman.'], ['A', 'Wirklich? Du solltest zu Hause bleiben.', 'Rostdanmi? Uyda qolganing ma’qul.'], ['B', 'Ich weiß.', 'Bilaman.']],
      writing: [['Nemischa «Kasal bo‘lsam ham ishga boraman» deb yozing', 'Ich gehe zur Arbeit, obwohl ich krank bin'], ['Nemischa «Charchagan bo‘lsam ham, o‘qiyman» deb yozing', 'Ich lerne, obwohl ich müde bin']],
    }),
    mk({
      id: 'de.u45l2', titleUz: 'trotzdem — baribir', canDoUz: 'ikki gapni «trotzdem» va «deshalb» bilan bog‘lay olasiz',
      blocks: [{ title: 'trotzdem va deshalb', body: ['trotzdem — baribir; undan keyin fe’l KELADI (2-o‘rin): Es ist kalt. Trotzdem gehe ich schwimmen — Sovuq. Baribir suzishga boraman.', 'deshalb — shuning uchun: Ich habe kein Auto. Deshalb fahre ich mit dem Bus.'] }],
      cards: [['trotzdem', 'baribir'], ['deshalb', 'shuning uchun'], ['Es ist kalt.', 'Sovuq.'], ['Trotzdem gehe ich schwimmen.', 'Baribir suzishga boraman.'], ['schwimmen', 'suzmoq'], ['Ich habe kein Auto.', 'Mashinam yo‘q.'], ['Deshalb fahre ich mit dem Bus.', 'Shuning uchun avtobusda yuraman.'], ['teuer', 'qimmat'], ['Trotzdem kaufe ich es.', 'Baribir uni sotib olaman.'], ['die Wohnung', 'kvartira'], ['klein', 'kichik']],
      sentences: [['Es ist kalt. Trotzdem gehe ich schwimmen.', ['Es', 'ist', 'kalt.', 'Trotzdem', 'gehe', 'ich', 'schwimmen.'], 'Sovuq. Baribir suzishga boraman.'], ['Ich habe kein Auto. Deshalb fahre ich mit dem Bus.', ['Ich', 'habe', 'kein', 'Auto.', 'Deshalb', 'fahre', 'ich', 'mit', 'dem', 'Bus.'], 'Mashinam yo‘q. Shuning uchun avtobusda yuraman.']],
      dialog: [['A', 'Die Wohnung ist klein und teuer.', 'Kvartira kichik va qimmat.'], ['B', 'Und?', 'Xo‘sh?'], ['A', 'Sie ist schön. Trotzdem kaufe ich sie nicht.', 'U chiroyli. Baribir uni sotib olmayman.'], ['B', 'Das verstehe ich.', 'Buni tushunaman.']],
      writing: [['Nemischa «Baribir suzishga boraman» deb yozing', 'Trotzdem gehe ich schwimmen'], ['Nemischa «Shuning uchun avtobusda yuraman» deb yozing', 'Deshalb fahre ich mit dem Bus']],
    }),
    mk({
      id: 'de.u45l3', titleUz: 'damit va um … zu — maqsad', canDoUz: 'harakat maqsadini ayta olasiz',
      blocks: [{ title: 'Maqsad', body: ['um … zu + infinitiv (egasi bir xil): Ich lerne Deutsch, um in Deutschland zu arbeiten — Germaniyada ishlash uchun nemis tilini o‘rganyapman.', 'damit (egasi har xil): Ich spreche langsam, damit du mich verstehst — Meni tushunishing uchun sekin gapiryapman.'] }],
      cards: [['um … zu', '… uchun (maqsad)'], ['damit', '…sin deb, … uchun'], ['in Deutschland', 'Germaniyada'], ['zu arbeiten', 'ishlash uchun'], ['Ich lerne Deutsch, um in Deutschland zu arbeiten.', 'Germaniyada ishlash uchun nemis tilini o‘rganyapman.'], ['langsam', 'sekin'], ['damit du mich verstehst', 'meni tushunishing uchun'], ['Ich spreche langsam, damit du mich verstehst.', 'Meni tushunishing uchun sekin gapiryapman.'], ['sparen', 'tejamoq'], ['Ich spare Geld, um ein Auto zu kaufen.', 'Mashina olish uchun pul yig‘yapman.'], ['das Ziel', 'maqsad']],
      sentences: [['Ich lerne Deutsch, um in Deutschland zu arbeiten.', ['Ich', 'lerne', 'Deutsch,', 'um', 'in', 'Deutschland', 'zu', 'arbeiten.'], 'Germaniyada ishlash uchun nemis tilini o‘rganyapman.'], ['Ich spreche langsam, damit du mich verstehst.', ['Ich', 'spreche', 'langsam,', 'damit', 'du', 'mich', 'verstehst.'], 'Meni tushunishing uchun sekin gapiryapman.']],
      dialog: [['A', 'Warum lernen Sie Deutsch?', 'Nega nemis tilini o‘rganyapsiz?'], ['B', 'Ich lerne Deutsch, um in Deutschland zu arbeiten.', 'Germaniyada ishlash uchun nemis tilini o‘rganyapman.'], ['A', 'Und warum sparen Sie Geld?', 'Nega pul yig‘yapsiz?'], ['B', 'Ich spare Geld, um ein Auto zu kaufen.', 'Mashina olish uchun pul yig‘yapman.']],
      writing: [['Nemischa «Germaniyada ishlash uchun nemis tilini o‘rganyapman» deb yozing', 'Ich lerne Deutsch, um in Deutschland zu arbeiten'], ['Nemischa «Meni tushunishing uchun sekin gapiryapman» deb yozing', 'Ich spreche langsam, damit du mich verstehst']],
    }),
  ],
};
