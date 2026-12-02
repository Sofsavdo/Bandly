import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// Ixtiyoriy kasb moduli: qurilish va ustaxona. Asosiy kursdan (A1–A2) keyin ochiladi; boshqa kasb modullariga bog‘liq emas.
export const KASB_BAU: LangModule = {
  id: 'de.k2', titleUz: 'Kasb: qurilish va ustaxona', descUz: 'Ixtiyoriy modul. Qurilishchi, elektrik, mexanik va ustalar uchun: asbob-uskuna, ish turlari, muddat va o‘lchamlar.', level: 'A2', optional: true,
  lessons: [
    mk({
      id: 'de.k2l1', titleUz: 'Asbob-uskuna va material', canDoUz: 'ish joyida kerakli asbobni so‘ray olasiz va uning qayerdaligini so‘rab bila olasiz',
      blocks: [
        { title: 'Asboblar — artikli bilan yodlang', body: ['Qurilish va ustaxonada eng ko‘p kerak bo‘ladigan so‘zlar: der Hammer (bolg‘a), die Säge (arra), die Leiter (narvon), die Schraube (vint), der Nagel (mix), das Holz (yog‘och), die Farbe (bo‘yoq), das Kabel (kabel).', 'Asbob so‘rash: «Ich brauche einen Hammer» (Menga bolg‘a kerak). Joyini so‘rash: «Wo ist die Leiter?» (Narvon qayerda?). Buzilgan narsa haqida: «Das Kabel ist kaputt» (Kabel buzilgan).'],
          table: [{ a: 'der Hammer', b: 'bolg‘a' }, { a: 'die Säge', b: 'arra' }, { a: 'die Leiter', b: 'narvon' }, { a: 'das Kabel', b: 'kabel' }] },
      ],
      cards: [['der Hammer', 'bolg‘a'], ['die Säge', 'arra'], ['die Leiter', 'narvon'], ['die Schraube', 'vint'], ['der Nagel', 'mix'], ['das Holz', 'yog‘och'], ['die Farbe', 'bo‘yoq'], ['das Kabel', 'kabel'], ['Ich brauche einen Hammer.', 'Menga bolg‘a kerak.'], ['Wo ist die Leiter?', 'Narvon qayerda?'], ['Das Kabel ist kaputt.', 'Kabel buzilgan.']],
      sentences: [['Ich brauche einen Hammer.', ['Ich', 'brauche', 'einen', 'Hammer.'], 'Menga bolg‘a kerak.'], ['Wo ist die Leiter?', ['Wo', 'ist', 'die', 'Leiter?'], 'Narvon qayerda?'], ['Das Kabel ist kaputt.', ['Das', 'Kabel', 'ist', 'kaputt.'], 'Kabel buzilgan.']],
      dialog: [['A', 'Ich brauche einen Hammer und eine Säge.', 'Menga bolg‘a va arra kerak.'], ['B', 'Der Hammer ist dort. Die Säge ist im Lager.', 'Bolg‘a u yerda. Arra omborda.'], ['A', 'Wo ist die Leiter?', 'Narvon qayerda?'], ['B', 'Die Leiter ist auf der Baustelle.', 'Narvon qurilish maydonida.']],
      writing: [['Nemischa «Menga bolg‘a kerak» deb yozing', 'Ich brauche einen Hammer'], ['Nemischa «Narvon qayerda?» deb yozing', 'Wo ist die Leiter']],
    }),
    mk({
      id: 'de.k2l2', titleUz: 'Nima ish qilasiz?', canDoUz: 'qurish, ta’mirlash, bo‘yash va o‘lchash kabi ish turlarini nemischa ayta olasiz',
      blocks: [
        { title: 'Ish fe’llari', body: ['Qurilish va ta’mirlashda ko‘p ishlatiladigan fe’llar: bauen (qurmoq), reparieren (ta’mirlamoq), streichen (bo‘yamoq, surtmoq), messen (o‘lchamoq), schneiden (kesmoq), montieren (o‘rnatmoq). Hozirgi zamonda: ich baue, ich repariere, er streicht, ich messe, sie schneidet, wir montieren.', 'Eslatma: er/sie shaklida ba’zi fe’llar o‘zgaradi: streichen → er streicht. «müssen» bilan fe’l oxirda infinitivda turadi: «Ich muss das Kabel reparieren» (Men kabelni ta’mirlashim kerak).'],
          table: [{ a: 'ich baue', b: 'men quraman' }, { a: 'ich repariere', b: 'men ta’mirlayman' }, { a: 'er streicht', b: 'u bo‘yaydi' }, { a: 'wir montieren', b: 'biz o‘rnatamiz' }] },
      ],
      cards: [['die Wand', 'devor'], ['Ich baue ein Haus.', 'Men uy quryapman.'], ['Ich repariere das Auto.', 'Men mashinani ta’mirlayman.'], ['Er streicht die Wand.', 'U devorni bo‘yaydi.'], ['Ich streiche die Wand.', 'Men devorni bo‘yayman.'], ['Ich messe die Wand.', 'Men devorni o‘lchayman.'], ['Sie schneidet das Holz.', 'U (ayol) yog‘ochni kesadi.'], ['Wir montieren das Kabel.', 'Biz kabelni o‘rnatamiz.'], ['Ich muss das Kabel reparieren.', 'Men kabelni ta’mirlashim kerak.'], ['Was machen Sie heute?', 'Bugun nima ish qilasiz?']],
      sentences: [['Er streicht die Wand.', ['Er', 'streicht', 'die', 'Wand.'], 'U devorni bo‘yaydi.'], ['Wir montieren das Kabel.', ['Wir', 'montieren', 'das', 'Kabel.'], 'Biz kabelni o‘rnatamiz.'], ['Ich muss das Kabel reparieren.', ['Ich', 'muss', 'das', 'Kabel', 'reparieren.'], 'Men kabelni ta’mirlashim kerak.']],
      dialog: [['A', 'Was machen Sie heute?', 'Bugun nima ish qilasiz?'], ['B', 'Ich repariere das Auto. Und Sie?', 'Men mashinani ta’mirlayman. O‘zingiz-chi?'], ['A', 'Ich streiche die Wand. Dann messe ich das Holz.', 'Men devorni bo‘yayman. Keyin yog‘ochni o‘lchayman.'], ['B', 'Gut. Danach montieren wir das Kabel.', 'Yaxshi. Undan keyin kabelni o‘rnatamiz.']],
      writing: [['Nemischa «Men uy quryapman» deb yozing', 'Ich baue ein Haus'], ['Nemischa «Biz kabelni o‘rnatamiz» deb yozing', 'Wir montieren das Kabel']],
    }),
    mk({
      id: 'de.k2l3', titleUz: 'O‘lcham, muddat va boshliq', canDoUz: 'ish qachon tugashini, necha kun davom etishini va o‘lchamlarni ayta olasiz',
      blocks: [
        { title: 'Muddat va o‘lcham', body: ['Muddat: «Wann sind Sie fertig?» (Qachon tugatasiz?), «Ich bin heute fertig» (Bugun tugataman), «Wie lange dauert das?» (Bu qancha davom etadi?), «Das dauert zwei Tage» (Bu ikki kun davom etadi).', 'O‘lcham: der Meter (metr), lang (uzun), hoch (baland). «Die Wand ist drei Meter lang und zwei Meter hoch.» Boshliq mamnun bo‘lsa: «Der Chef ist zufrieden.»'],
          table: [{ a: 'fertig', b: 'tayyor; tugagan' }, { a: 'lang / hoch', b: 'uzun / baland' }, { a: 'der Meter', b: 'metr' }, { a: 'zufrieden', b: 'mamnun' }] },
      ],
      cards: [['der Meter', 'metr'], ['zufrieden', 'mamnun'], ['Ich bin heute fertig.', 'Bugun tugataman.'], ['Das dauert zwei Tage.', 'Bu ikki kun davom etadi.'], ['Die Wand ist drei Meter lang.', 'Devor uch metr uzunlikda.'], ['Die Wand ist zwei Meter hoch.', 'Devor ikki metr balandlikda.'], ['Der Chef ist zufrieden.', 'Boshliq mamnun.'], ['Wann sind Sie fertig?', 'Qachon tugatasiz?'], ['Wie lange dauert das?', 'Bu qancha davom etadi?'], ['Wie lang ist die Wand?', 'Devor qancha uzunlikda?']],
      sentences: [['Das dauert zwei Tage.', ['Das', 'dauert', 'zwei', 'Tage.'], 'Bu ikki kun davom etadi.'], ['Die Wand ist drei Meter lang.', ['Die', 'Wand', 'ist', 'drei', 'Meter', 'lang.'], 'Devor uch metr uzunlikda.'], ['Der Chef ist zufrieden.', ['Der', 'Chef', 'ist', 'zufrieden.'], 'Boshliq mamnun.']],
      dialog: [['A', 'Wann sind Sie fertig?', 'Qachon tugatasiz?'], ['B', 'Das dauert zwei Tage.', 'Bu ikki kun davom etadi.'], ['A', 'Wie lang ist die Wand?', 'Devor qancha uzunlikda?'], ['B', 'Die Wand ist drei Meter lang und zwei Meter hoch. Der Chef ist zufrieden.', 'Devor uch metr uzunlikda va ikki metr balandlikda. Boshliq mamnun.']],
      writing: [['Nemischa «Bu ikki kun davom etadi» deb yozing', 'Das dauert zwei Tage'], ['Nemischa «Qachon tugatasiz?» deb yozing', 'Wann sind Sie fertig']],
    }),
  ],
};
