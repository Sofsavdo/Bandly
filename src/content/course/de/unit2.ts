import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT2: LangModule = {
  id: 'de.u2', titleUz: '2-unit: Raqamlar', descUz: 'Raqamlarni sanash, yoshingizni va telefon raqamingizni nemischa aytish.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u2l1', titleUz: 'Raqamlar 0 dan 10 gacha', canDoUz: '0 dan 10 gacha sanay va bu raqamlarni eshitib tushuna olasiz',
      blocks: [
        { title: 'Birinchi o‘nlik', body: ['null 0, eins 1, zwei 2, drei 3, vier 4, fünf 5, sechs 6, sieben 7, acht 8, neun 9, zehn 10. «drei»ni oldin bilgansiz.', 'Diqqat: zwei = tsvay; sechs = zeks; sieben = ziben; acht = axt (ch = x, chunki «a» dan keyin).'],
          table: [{ a: 'eins', b: 'ayns (1)' }, { a: 'zwei', b: 'tsvay (2)' }, { a: 'sechs', b: 'zeks (6)' }, { a: 'sieben', b: 'ziben (7)' }] },
      ],
      cards: [['null', 'nol'], ['eins', 'bir'], ['zwei', 'ikki'], ['vier', 'to‘rt'], ['fünf', 'besh'], ['sechs', 'olti'], ['sieben', 'yetti'], ['acht', 'sakkiz'], ['neun', 'to‘qqiz'], ['zehn', 'o‘n'], ['Freunde', 'do‘stlar (Freund → Freunde: ko‘plik -e)']],
      sentences: [['Ich habe zwei Freunde.', ['Ich', 'habe', 'zwei', 'Freunde.'], 'Mening ikkita do‘stim bor.'], ['Ich habe zehn Freunde.', ['Ich', 'habe', 'zehn', 'Freunde.'], 'Mening o‘nta do‘stim bor.']],
      dialog: [['A', 'Hallo! Ich habe drei Freunde.', 'Salom! Mening uchta do‘stim bor.'], ['B', 'Ich habe zwei Freunde.', 'Mening ikkita do‘stim bor.'], ['A', 'Ich habe sieben Freunde.', 'Mening yettita do‘stim bor.']],
      writing: [['Nemischa «besh» deb yozing', 'fünf'], ['Nemischa «Mening ikkita do‘stim bor» deb yozing', 'Ich habe zwei Freunde']],
    }),
    mk({
      id: 'de.u2l2', titleUz: 'Raqamlar 11 dan 100 gacha', canDoUz: '100 gacha sanay va yigirmadan keyingi raqamlarni yig‘a olasiz',
      blocks: [
        { title: '13–19: -zehn', body: ['dreizehn 13, vierzehn 14, fünfzehn 15 … (birlik + zehn). Istisno: elf 11, zwölf 12, sechzehn 16 (sechs → sech), siebzehn 17 (sieben → siebzehn).'] },
        { title: '21 dan keyin: avval birlik!', body: ['Nemis tilida avval birlik, so‘ng o‘nlik: 21 = einundzwanzig (bir-va-yigirma), 35 = fünfunddreißig. Telefon raqamini aytganda ham shu qoida.', 'O‘nliklar: zwanzig 20, dreißig 30 (ß!), vierzig 40, fünfzig 50, achtzig 80, hundert 100.'],
          table: [{ a: 'zwanzig', b: '20' }, { a: 'einundzwanzig', b: '21' }, { a: 'dreißig', b: '30' }, { a: 'fünfundvierzig', b: '45' }] },
      ],
      cards: [['elf', 'o‘n bir'], ['zwölf', 'o‘n ikki'], ['fünfzehn', 'o‘n besh'], ['zwanzig', 'yigirma'], ['einundzwanzig', 'yigirma bir'], ['dreißig', 'o‘ttiz'], ['vierzig', 'qirq'], ['fünfzig', 'ellik'], ['achtzig', 'sakson'], ['hundert', 'yuz']],
      sentences: [['Ich habe zwanzig Freunde.', ['Ich', 'habe', 'zwanzig', 'Freunde.'], 'Mening yigirmata do‘stim bor.']],
      dialog: [['A', 'Ich habe fünfzehn Freunde.', 'Mening o‘n beshta do‘stim bor.'], ['B', 'Ich habe zwanzig Freunde.', 'Mening yigirmata do‘stim bor.'], ['A', 'Ich habe hundert Freunde.', 'Mening yuzta do‘stim bor.']],
      writing: [['Nemischa «yigirma» deb yozing', 'zwanzig'], ['Nemischa «o‘ttiz» deb yozing (ß bilan)', 'dreißig']],
    }),
    mk({
      id: 'de.u2l3', titleUz: 'Yosh va telefon raqami', canDoUz: 'yoshingizni ayta va telefon raqamini so‘ray olasiz',
      blocks: [
        { title: 'Yosh: «Jahre alt»', body: ['Nemischa yosh «yil eski» deb aytiladi: Ich bin 25 Jahre alt (men 25 yoshdaman). Rasmiy so‘roq: Wie alt sind Sie? (Necha yoshdasiz?). Norasmiy: Wie alt bist du?', 'Shaxsiy yoshni so‘rash katta yoshdagilarga noqulay bo‘lishi mumkin; bolalar va tengdoshlar bilan oddiy.'] },
        { title: 'Telefon raqami', body: ['Raqamlar bittadan o‘qiladi: 0176 = null eins sieben sechs. «zwei» telefonda ba’zan «zwo» deyiladi (3 bilan adashmaslik uchun) — bu odatiy.'] },
      ],
      cards: [['alt', 'yoshda; keksa'], ['Wie alt sind Sie?', 'Necha yoshdasiz? (rasmiy)'], ['Wie alt bist du?', 'Necha yoshdasan? (norasmiy)'], ['Ich bin zwanzig Jahre alt.', 'Men yigirma yoshdaman.'], ['Ich bin dreißig Jahre alt.', 'Men o‘ttiz yoshdaman.'], ['Telefonnummer', 'telefon raqami'], ['Wie ist Ihre Telefonnummer?', 'Telefon raqamingiz qanday? (rasmiy)'], ['Meine Telefonnummer ist null eins sieben sechs.', 'Mening telefon raqamim 0176.']],
      sentences: [['Ich bin zwanzig Jahre alt.', ['Ich', 'bin', 'zwanzig', 'Jahre', 'alt.'], 'Men yigirma yoshdaman.'], ['Meine Telefonnummer ist null eins sieben sechs.', ['Meine', 'Telefonnummer', 'ist', 'null', 'eins', 'sieben', 'sechs.'], 'Mening telefon raqamim 0176.']],
      dialog: [['A', 'Wie alt sind Sie?', 'Necha yoshdasiz?'], ['B', 'Ich bin dreißig Jahre alt. Und Sie?', 'Men o‘ttiz yoshdaman. O‘zingiz-chi?'], ['A', 'Ich bin zwanzig Jahre alt.', 'Men yigirma yoshdaman.'], ['A', 'Wie ist Ihre Telefonnummer?', 'Telefon raqamingiz qanday?'], ['B', 'Meine Telefonnummer ist null eins sieben sechs.', 'Telefon raqamim 0176.']],
      writing: [['Nemischa «Men yigirma yoshdaman» deb yozing', 'Ich bin zwanzig Jahre alt'], ['Nemischa «Necha yoshdasiz?» (rasmiy) deb yozing', 'Wie alt sind Sie']],
    }),
  ],
};
