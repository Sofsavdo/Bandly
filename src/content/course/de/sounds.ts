import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// Nemis tovushlari: o'qishni yodlash emas, qoidalarni so'zlar orqali o'rganish. Har darsda «Qanday o'qiladi?» savollari o'qilish qoidalarini mustahkamlaydi.
export const SOUNDS: LangModule = {
  id: 'de.sound', titleUz: 'Nemis tovushlari va o‘qish', descUz: 'Nemis yozuvi lotin yozuvi: o‘qishni 3 dars ichida o‘rganasiz. Hammasi tanish so‘zlar orqali.',
  lessons: [
    mk({
      id: 'de.s1', titleUz: 'Salomlashish va birinchi tovushlar', canDoUz: 'salomlasha, rahmat ayta va xayrlasha olasiz; nemischa so‘zni o‘qish qoidasining 70% ini bilasiz', minutes: 8,
      blocks: [
        { title: 'Nemis tili o‘qilishi o‘zbekchaga yaqin', body: ['Nemis yozuvi lotin harflarida: o‘zbek lotin yozuvini bilsangiz, ko‘p harflar bir xil o‘qiladi (a, e, i, o, u, b, d, f, k, l, m, n, p, t).', 'Farqli joylari oz: avval 3 ta eng muhim qoidani yodlang:'],
          table: [{ a: 'w → v', b: 'Wasser = vasser (suv)' }, { a: 'z → ts', b: 'Zeit = tsayt (vaqt)' }, { a: 'ei → ay, ie → i', b: 'Eis = ays (muzqaymoq), Bier = bir' }] },
        { title: 'Hurmat bilan salomlashish', body: ['Guten Morgen — ertalab; Guten Tag — kunduzi; Guten Abend — kechqurun. «Hallo» — norasmiy salom. Rasmiy joyda (ish, idora) «Guten Tag» deyiladi.', 'Nemis tilida barcha otlar (narsa nomlari) KATTA harf bilan yoziladi: Wasser, Haus, Buch. Boshqa so‘zlar (gap boshidan tashqari) kichik harf bilan.'] },
      ],
      cards: [['Hallo', 'salom (norasmiy)'], ['Guten Morgen', 'xayrli tong'], ['Guten Tag', 'xayrli kun, assalomu alaykum'], ['Guten Abend', 'xayrli kech'], ['Gute Nacht', 'xayrli tun'], ['Tschüss', 'xayr (norasmiy)', 'tsch = ch'], ['Auf Wiedersehen', 'ko‘rishguncha (rasmiy)'], ['Danke', 'rahmat'], ['Bitte', 'marhamat; iltimos'], ['Ja', 'ha'], ['Nein', 'yo‘q', 'ei = ay']],
      sentences: [['Guten Morgen!', ['Guten', 'Morgen!'], 'Xayrli tong!'], ['Danke, bitte!', ['Danke,', 'bitte!'], 'Rahmat, marhamat!']],
      dialog: [['A', 'Guten Tag!', 'Xayrli kun!'], ['B', 'Guten Tag!', 'Xayrli kun!'], ['A', 'Danke!', 'Rahmat!'], ['B', 'Bitte! Auf Wiedersehen!', 'Marhamat! Ko‘rishguncha!']],
      writing: [['Nemischa «rahmat» deb yozing', 'Danke'], ['Nemischa «xayrli kun» deb yozing', 'Guten Tag']],
    }),
    mk({
      id: 'de.s2', titleUz: 'ä, ö, ü, ß va ch, sch', canDoUz: 'nemis tiliga xos harflarni (ä ö ü ß) va ch, sch birikmalarini to‘g‘ri o‘qiy olasiz', minutes: 9,
      blocks: [
        { title: 'Umlaut: ä ö ü', body: ['ä ≈ «e» (Mädchen — qiz bola). ö — lablarni «o» ga yumaloq qilib «e» deb ayting (schön — chiroyli). ü — lablarni «u» ga yumaloq qilib «i» deb ayting (müde — charchagan). Eshitib takrorlang: audio buni eng yaxshi o‘rgatadi.', 'ß = qattiq «s» (Straße — ko‘cha). Telefonda ä ö ü ß tugmalari javob maydonida bor.'],
          table: [{ a: 'ä', b: 'Mädchen = medhen' }, { a: 'ö', b: 'schön = shön' }, { a: 'ü', b: 'müde = müde' }, { a: 'ß', b: 'Straße = shtrase' }] },
        { title: 'ch va sch', body: ['sch = «sh» (Schule — maktab). ch ikki xil: a, o, u, au dan keyin «x» ga o‘xshash (Buch — kitob); boshqa joyda yumshoq «h» (ich — men).', 'Shuningdek so‘z boshida st = «sht», sp = «shp» (Straße, sprechen).'],
          table: [{ a: 'sch → sh', b: 'Schule = shule' }, { a: 'ch (a,o,u dan keyin) → x', b: 'Buch = bux' }, { a: 'ch (boshqa) → h', b: 'ich = ih' }] },
      ],
      cards: [['Mädchen', 'qiz bola'], ['schön', 'chiroyli'], ['müde', 'charchagan'], ['Straße', 'ko‘cha'], ['Schule', 'maktab'], ['Buch', 'kitob'], ['ich', 'men'], ['Küche', 'oshxona'], ['bin', '(ich bin) men … man; bo‘laman'], ['ist', '(das ist) … dir; …dir'], ['das', 'bu; shu']],
      sentences: [['Ich bin müde.', ['Ich', 'bin', 'müde.'], 'Men charchadim.'], ['Das ist schön.', ['Das', 'ist', 'schön.'], 'Bu chiroyli.']],
      dialog: [['A', 'Guten Tag!', 'Xayrli kun!'], ['B', 'Guten Tag!', 'Xayrli kun!'], ['A', 'Ich bin müde.', 'Men charchadim.'], ['B', 'Das ist schön.', 'Bu chiroyli.']],
      writing: [['Nemischa «kitob» deb yozing (katta harf bilan)', 'Buch'], ['Nemischa «maktab» deb yozing', 'Schule']],
    }),
    mk({
      id: 'de.s3', titleUz: 'z, w, v, j, s, ei, ie, eu', canDoUz: 'nemis so‘zlaridagi eng ko‘p uchraydigan tovush qoidalari bo‘yicha so‘zni o‘qiy olasiz', minutes: 9,
      blocks: [
        { title: 'Eng ko‘p uchraydigan qoidalar', body: ['Bu harflar o‘zbek yoki ingliz o‘qilishidan farq qiladi — shuning uchun ularni alohida mashq qilamiz:'],
          table: [{ a: 'w → v', b: 'Wasser = vasser' }, { a: 'z → ts', b: 'Zimmer = tsimmer' }, { a: 'j → y', b: 'Jahr = yar' }, { a: 's (unlidan oldin) → z', b: 'Sonne = zone' }, { a: 'ei → ay', b: 'drei = dray' }, { a: 'eu, äu → oy', b: 'Freund = froynd, neu = noy' }, { a: 'ie → uzun i', b: 'Bier = bir' }, { a: 'v → f (ko‘pincha)', b: 'Vater = fater' }] },
        { title: 'Ei va ie — adashmang', body: ['EI = ay (Eis, drei, Zeit). IE = uzun i (Bier, Sie, die). Eslab qolish: «E» ni oldin ko‘rsangiz — ay; «I» ni oldin ko‘rsangiz — i.'] },
      ],
      cards: [['Wasser', 'suv'], ['Vater', 'ota'], ['Zimmer', 'xona'], ['Jahr', 'yil'], ['Sonne', 'quyosh'], ['Eis', 'muzqaymoq; muz'], ['drei', 'uch'], ['Freund', 'do‘st'], ['Haus', 'uy'], ['Zeit', 'vaqt'], ['mein', 'mening'], ['habe', '(ich habe) menda bor']],
      sentences: [['Das ist mein Haus.', ['Das', 'ist', 'mein', 'Haus.'], 'Bu mening uyim.'], ['Ich habe Zeit.', ['Ich', 'habe', 'Zeit.'], 'Menda vaqt bor.']],
      dialog: [['A', 'Hallo! Das ist mein Freund.', 'Salom! Bu mening do‘stim.'], ['B', 'Guten Tag!', 'Xayrli kun!'], ['A', 'Danke!', 'Rahmat!'], ['B', 'Bitte!', 'Marhamat!']],
      writing: [['Nemischa «uy» deb yozing', 'Haus'], ['Nemischa «do‘st» deb yozing', 'Freund']],
    }),
  ],
};
