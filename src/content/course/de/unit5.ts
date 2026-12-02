import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT5: LangModule = {
  id: 'de.u5', titleUz: '5-unit: Vaqt va hafta kunlari', descUz: 'Soatni aytish, hafta kunlari va uchrashuv kelishish.', level: 'A1',
  lessons: [
    mk({
      id: 'de.u5l1', titleUz: 'Soat necha?', canDoUz: 'soatni so‘ray va aytib bera olasiz (to‘liq soat, yarim, chorak)',
      blocks: [
        { title: 'To‘liq soat va so‘roq', body: ['Soat necha? = Wie spät ist es? Javob: Es ist drei Uhr (soat uch). «Uhr» = soat. Bir soat: Es ist ein Uhr (ein Uhr — «eins» emas!).', 'Soat kelishuvi: «um acht Uhr» = soat sakkizda.'] },
        { title: 'Diqqat: halb — yarim OLDINGI soat', body: ['Nemis tilida 3:30 «yarim to‘rt» deyiladi: halb vier (to‘rtga yarim qoldi). Ya’ni halb + KEYINGI soat. Bu eng ko‘p xato qilinadigan joy.', 'Chorak: Viertel nach fünf = 5:15 (beshdan chorak o‘tdi); Viertel vor sechs = 5:45 (oltigacha chorak qoldi).'],
          table: [{ a: 'Es ist drei Uhr.', b: '3:00' }, { a: 'Es ist halb vier.', b: '3:30 (yarim to‘rt)' }, { a: 'Es ist Viertel nach fünf.', b: '5:15' }, { a: 'Es ist Viertel vor sechs.', b: '5:45' }] },
      ],
      cards: [['die Uhr', 'soat (vaqt va soat asbobi)'], ['Wie spät ist es?', 'Soat necha?'], ['Es ist ein Uhr.', 'Soat bir.'], ['Es ist drei Uhr.', 'Soat uch.'], ['Es ist halb vier.', 'Soat uch yarim (yarim to‘rt).'], ['Es ist Viertel nach fünf.', 'Soat besh chorak (5:15).'], ['Es ist Viertel vor sechs.', 'Soat olti bo‘lishiga chorak qoldi (5:45).'], ['halb', 'yarim'], ['Viertel', 'chorak'], ['nach', '…dan keyin'], ['vor', '…dan oldin'], ['Entschuldigung!', 'Kechirasiz!']],
      sentences: [['Es ist drei Uhr.', ['Es', 'ist', 'drei', 'Uhr.'], 'Soat uch.'], ['Es ist halb vier.', ['Es', 'ist', 'halb', 'vier.'], 'Soat uch yarim.'], ['Es ist Viertel vor sechs.', ['Es', 'ist', 'Viertel', 'vor', 'sechs.'], 'Soat 5:45.']],
      dialog: [['A', 'Entschuldigung! Wie spät ist es?', 'Kechirasiz! Soat necha?'], ['B', 'Es ist halb vier.', 'Soat uch yarim.'], ['A', 'Danke!', 'Rahmat!'], ['B', 'Bitte!', 'Marhamat!']],
      writing: [['Nemischa «Soat uch» deb yozing', 'Es ist drei Uhr'], ['Nemischa «Soat necha?» deb yozing', 'Wie spät ist es']],
    }),
    mk({
      id: 'de.u5l2', titleUz: 'Hafta kunlari', canDoUz: 'hafta kunlarini ayta va bugun, ertaga qaysi kun ekanini ayta olasiz',
      blocks: [
        { title: 'Hafta kunlari — der (erkak jins)', body: ['Barcha hafta kunlari «der»: der Montag, der Dienstag, der Mittwoch, der Donnerstag, der Freitag, der Samstag, der Sonntag. Ular KATTA harf bilan yoziladi.', '«am Montag» = dushanba kuni (am = an + dem). Bu tayyor shaklni yodlang: am Montag, am Freitag.'] },
        { title: 'heute va morgen', body: ['heute = bugun. morgen (kichik harf) = ertaga; Morgen (katta harf, der Morgen) = ertalab. Yozuvda katta-kichik harf ma’noni ajratadi.'] },
      ],
      cards: [['der Montag', 'dushanba'], ['der Dienstag', 'seshanba'], ['der Mittwoch', 'chorshanba'], ['der Donnerstag', 'payshanba'], ['der Freitag', 'juma'], ['der Samstag', 'shanba'], ['der Sonntag', 'yakshanba'], ['heute', 'bugun'], ['morgen', 'ertaga'], ['am Montag', 'dushanba kuni'], ['Welcher Tag ist heute?', 'Bugun qaysi kun?'], ['Heute ist Montag.', 'Bugun dushanba.']],
      sentences: [['Heute ist Montag.', ['Heute', 'ist', 'Montag.'], 'Bugun dushanba.'], ['Morgen ist Dienstag.', ['Morgen', 'ist', 'Dienstag.'], 'Ertaga seshanba.'], ['Am Montag habe ich Zeit.', ['Am', 'Montag', 'habe', 'ich', 'Zeit.'], 'Dushanba kuni vaqtim bor.']],
      dialog: [['A', 'Welcher Tag ist heute?', 'Bugun qaysi kun?'], ['B', 'Heute ist Freitag.', 'Bugun juma.'], ['A', 'Und morgen?', 'Ertaga-chi?'], ['B', 'Morgen ist Samstag.', 'Ertaga shanba.'], ['A', 'Am Samstag habe ich Zeit.', 'Shanba kuni vaqtim bor.']],
      writing: [['Nemischa «Bugun juma» deb yozing', 'Heute ist Freitag'], ['Nemischa «Ertaga shanba» deb yozing', 'Morgen ist Samstag']],
    }),
    mk({
      id: 'de.u5l3', titleUz: 'Kun qismlari va uchrashuv', canDoUz: 'kun qismlarini ayta va uchrashuv vaqtini kelisha olasiz',
      blocks: [
        { title: 'Kun qismlari', body: ['der Morgen (ertalab), der Mittag (tush), der Nachmittag (tushdan keyin), der Abend (kechqurun), die Nacht (tun). «am Morgen», «am Abend» — ertalab, kechqurun. Istisno: «in der Nacht» (tunda).'] },
        { title: 'Uchrashuv kelishish', body: ['Wann haben Sie Zeit? = Qachon vaqtingiz bor? Javob: «Am Montag um acht Uhr». Qabul/uchrashuv = der Termin (shifokor, idora, ish suhbati). «Ich habe einen Termin» deyiladi (einen — der-ot).', 'Xayrlashishda: «Bis Montag!» (dushanbagacha), «Bis morgen!» (ertagacha).'],
          table: [{ a: 'Wann haben Sie Zeit?', b: 'Qachon vaqtingiz bor?' }, { a: 'Um acht Uhr.', b: 'Soat sakkizda.' }, { a: 'Bis morgen!', b: 'Ertagacha!' }] },
      ],
      cards: [['der Morgen', 'ertalab'], ['der Mittag', 'tush (kun o‘rtasi)'], ['der Nachmittag', 'tushdan keyin'], ['der Abend', 'kechqurun'], ['die Nacht', 'tun'], ['der Termin', 'uchrashuv; qabul vaqti'], ['wann', 'qachon'], ['Wann haben Sie Zeit?', 'Qachon vaqtingiz bor?'], ['Ich habe einen Termin.', 'Mening uchrashuvim bor.'], ['Um acht Uhr.', 'Soat sakkizda.'], ['Bis morgen!', 'Ertagacha!'], ['Heute Abend habe ich Zeit.', 'Bugun kechqurun vaqtim bor.']],
      sentences: [['Ich habe einen Termin.', ['Ich', 'habe', 'einen', 'Termin.'], 'Mening uchrashuvim bor.'], ['Wann haben Sie Zeit?', ['Wann', 'haben', 'Sie', 'Zeit?'], 'Qachon vaqtingiz bor?'], ['Um acht Uhr.', ['Um', 'acht', 'Uhr.'], 'Soat sakkizda.']],
      dialog: [['A', 'Wann haben Sie Zeit?', 'Qachon vaqtingiz bor?'], ['B', 'Am Montag um acht Uhr.', 'Dushanba kuni soat sakkizda.'], ['A', 'Gut, danke! Bis Montag!', 'Yaxshi, rahmat! Dushanbagacha!'], ['B', 'Bis morgen!', 'Ertagacha!']],
      writing: [['Nemischa «Mening uchrashuvim bor» deb yozing', 'Ich habe einen Termin'], ['Nemischa «Ertagacha!» deb yozing', 'Bis morgen']],
    }),
  ],
};
