import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT41: LangModule = {
  id: 'de.u41', titleUz: '40-unit: O‘tgan zamon hikoyada (Präteritum)', descUz: 'war, hatte, ging, kam, sagte: yozma hikoya va xatlarda o‘tgan zamon.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u41l1', titleUz: 'war und hatte', canDoUz: 'o‘tgan voqeani «war» va «hatte» bilan ayta olasiz',
      blocks: [{ title: 'Präteritum: sein va haben', body: ['sein → ich war, du warst, er/sie war, wir waren, ihr wart, sie/Sie waren. haben → ich hatte, du hattest, er hatte, wir hatten.', 'Og‘zaki nutqda ham «war» va «hatte» Perfekt o‘rniga ishlatiladi: Ich war gestern krank (Kecha kasal edim). Ich hatte keine Zeit (Vaqtim yo‘q edi).'] }],
      cards: [['ich war', 'men edim'], ['du warst', 'sen eding'], ['wir waren', 'biz edik'], ['ich hatte', 'menda bor edi'], ['wir hatten', 'bizda bor edi'], ['gestern', 'kecha'], ['krank', 'kasal'], ['keine Zeit', 'vaqt yo‘q'], ['Ich war gestern krank.', 'Kecha kasal edim.'], ['Ich hatte keine Zeit.', 'Vaqtim yo‘q edi.'], ['Wo warst du?', 'Qayerda eding?'], ['Wir waren zu Hause.', 'Biz uyda edik.'], ['Hattest du Fieber?', 'Isitmang bormidi?']],
      sentences: [['Ich war gestern krank.', ['Ich', 'war', 'gestern', 'krank.'], 'Kecha kasal edim.'], ['Wir hatten keine Zeit.', ['Wir', 'hatten', 'keine', 'Zeit.'], 'Vaqtimiz yo‘q edi.']],
      dialog: [['A', 'Wo warst du gestern?', 'Kecha qayerda eding?'], ['B', 'Ich war krank. Wir waren zu Hause.', 'Kasal edim. Biz uyda edik.'], ['A', 'Hattest du Fieber?', 'Isitmang bormidi?'], ['B', 'Ja, ich hatte Fieber.', 'Ha, isitmam bor edi.']],
      writing: [['Nemischa «Kecha kasal edim» deb yozing', 'Ich war gestern krank'], ['Nemischa «Vaqtim yo‘q edi» deb yozing', 'Ich hatte keine Zeit']],
    }),
    mk({
      id: 'de.u41l2', titleUz: 'ging, kam, sah', canDoUz: 'kuchli fe’llarning Präteritum shaklini taniy olasiz',
      blocks: [{ title: 'Kuchli fe’llar', body: ['gehen → ging, kommen → kam, sehen → sah, fahren → fuhr, finden → fand, sprechen → sprach, essen → aß.', 'Shaxs: ich ging, du gingst, er ging, wir gingen. Misol: Am Morgen ging ich zur Arbeit (Ertalab ishga bordim).'] }],
      cards: [['ging', 'bordi, bordim'], ['kam', 'keldi, keldim'], ['sah', 'ko‘rdi, ko‘rdim'], ['fuhr', '(transportda) bordi'], ['fand', 'topdi'], ['sprach', 'gapirdi'], ['gingen', 'bordik, bordilar'], ['am Morgen', 'ertalab'], ['am Abend', 'kechqurun'], ['Ich ging zur Arbeit.', 'Ishga bordim.'], ['Er kam spät nach Hause.', 'U uyga kech keldi.'], ['Wir fuhren mit dem Bus.', 'Biz avtobusda bordik.'], ['fuhren', '(transportda) bordik']],
      sentences: [['Am Morgen ging ich zur Arbeit.', ['Am', 'Morgen', 'ging', 'ich', 'zur', 'Arbeit.'], 'Ertalab ishga bordim.'], ['Er kam spät nach Hause.', ['Er', 'kam', 'spät', 'nach', 'Hause.'], 'U uyga kech keldi.']],
      dialog: [['A', 'Wie war der Tag?', 'Kun qanday o‘tdi?'], ['B', 'Am Morgen ging ich zur Arbeit.', 'Ertalab ishga bordim.'], ['A', 'Und am Abend?', 'Kechqurun-chi?'], ['B', 'Am Abend fuhren wir mit dem Bus in die Stadt.', 'Kechqurun avtobusda shaharga bordik.']],
      writing: [['Nemischa «Ishga bordim» deb yozing', 'Ich ging zur Arbeit'], ['Nemischa «U uyga kech keldi» deb yozing', 'Er kam spät nach Hause']],
    }),
    mk({
      id: 'de.u41l3', titleUz: 'Hikoya qilish: dann, danach, plötzlich', canDoUz: 'bir voqeani ketma-ket hikoya qila olasiz',
      blocks: [{ title: 'Hikoya so‘zlari', body: ['zuerst — avval, dann — keyin, danach — shundan keyin, plötzlich — birdan, am Ende — oxirida.', 'Kuchsiz fe’llar: machen → machte, sagen → sagte, arbeiten → arbeitete, wohnen → wohnte. Zuerst machte ich Kaffee, dann ...'] }],
      cards: [['zuerst', 'avval'], ['dann', 'keyin'], ['danach', 'shundan keyin'], ['plötzlich', 'birdan'], ['am Ende', 'oxirida'], ['machte', 'qildi, qildim'], ['sagte', 'dedi'], ['wohnte', 'yashadi, yashardim'], ['arbeitete', 'ishladi, ishlardim'], ['Zuerst machte ich Kaffee.', 'Avval qahva qildim.'], ['Plötzlich kam mein Chef.', 'Birdan xo‘jayinim keldi.'], ['Er sagte nichts.', 'U hech narsa demadi.'], ['früher', 'avval, ilgari'], ['Was war los?', 'Nima bo‘ldi?']],
      sentences: [['Zuerst machte ich Kaffee.', ['Zuerst', 'machte', 'ich', 'Kaffee.'], 'Avval qahva qildim.'], ['Früher wohnte ich in Taschkent.', ['Früher', 'wohnte', 'ich', 'in', 'Taschkent.'], 'Avval Toshkentda yashardim.']],
      dialog: [['A', 'Was war los?', 'Nima bo‘ldi?'], ['B', 'Zuerst machte ich Kaffee. Dann ging ich zur Arbeit.', 'Avval qahva qildim. Keyin ishga bordim.'], ['A', 'Und dann?', 'Keyin-chi?'], ['B', 'Plötzlich kam mein Chef. Er sagte nichts.', 'Birdan xo‘jayinim keldi. U hech narsa demadi.']],
      writing: [['Nemischa «Avval qahva qildim» deb yozing', 'Zuerst machte ich Kaffee'], ['Nemischa «Birdan xo‘jayinim keldi» deb yozing', 'Plötzlich kam mein Chef']],
    }),
  ],
};
