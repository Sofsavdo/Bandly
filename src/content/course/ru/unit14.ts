import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT14: LangModule = {
  id: 'ru.u14', titleUz: '14-unit: Kimga? Yoqadi, kerak, mumkin', descUz: 'Telefonda gaplashing, «kimga?» kelishigini o‘rganing (ма́ме, бра́ту), nima yoqishini va nima mumkinligini ayting.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u14l1', titleUz: 'Telefon: кому́? — ма́ме, бра́ту', canDoUz: 'kimga qo‘ng‘iroq qilayotganingiz va yozayotganingizni ayta olasiz; telefonda qisqa gaplasha olasiz',
      blocks: [
        { title: 'Jo‘nalish kelishigi (kimga?)', body: ['«Kimga?» (кому́?) savoliga: erkak jinsi -у / -ю (брат → бра́ту, друг → дру́гу), ayol jinsi -е (ма́ма → ма́ме).', 'Olmoshlar: мне (menga), тебе́ (senga), ему́ (unga, erkak), ей (unga, ayol), нам (bizga), вам (sizga), им (ularga). Siz ularni yoshda (Мне 20 лет) allaqachon ishlatgansiz!'],
          table: [{ a: 'брат → бра́ту', b: 'akamga' }, { a: 'друг → дру́гу', b: 'do‘stimga' }, { a: 'ма́ма → ма́ме', b: 'oyimga' }] },
      ],
      cards: [["звони'ть", 'qo‘ng‘iroq qilmoq'], ["Я звоню' ма'ме.", 'Oyimga qo‘ng‘iroq qilyapman.'], ["бра'ту", 'akamga'], ["дру'гу", 'do‘stimga'], ['нам', 'bizga'], ['им', 'ularga'], ["Позвони' мне!", 'Menga qo‘ng‘iroq qil!'], ["Напиши' мне.", 'Menga yoz.'], ["сообще'ние", 'xabar'], ["Я написа'л сообще'ние дру'гу.", 'Do‘stimga xabar yozdim.'], ["Алло'!", 'Allo!']],
      sentences: [["Я звоню' бра'ту.", ['Я', "звоню'", "бра'ту."], 'Akamga qo‘ng‘iroq qilyapman.'], ["Позвони' нам за'втра.", ["Позвони'", 'нам', "за'втра."], 'Bizga ertaga qo‘ng‘iroq qil.']],
      dialog: [['A', "Алло'! Приве'т! Э'то А'нна.", 'Allo! Salom! Bu Anna.'], ['B', "Приве'т! Как дела'?", 'Salom! Ishlaring qalay?'], ['A', "Хорошо'. Позвони' мне ве'чером.", 'Yaxshi. Kechqurun menga qo‘ng‘iroq qil.'], ['B', "Хорошо', я позвоню'. И напишу' сообще'ние.", 'Yaxshi, qo‘ng‘iroq qilaman. Xabar ham yozaman.']],
      writing: [['Ruscha «Oyimga qo‘ng‘iroq qilyapman» deb yozing', "Я звоню' ма'ме"], ['Ruscha «Menga qo‘ng‘iroq qil!» deb yozing', "Позвони' мне!"], ['Ruscha «akamga» deb yozing (брат → ?)', "бра'ту"]],
    }),
    mk({
      id: 'ru.u14l2', titleUz: 'Yoqadi: мне нра́вится', canDoUz: 'nima yoqishini va yoqmasligini ayta olasiz, boshqalardan so‘ray olasiz',
      blocks: [
        { title: 'Мне нра́вится = menga yoqadi', body: ['So‘zma-so‘z: «menga yoqyapti» — xuddi o‘zbekchadagidek! Kimga — jo‘nalish kelishigida: Мне нра́вится, Тебе́ нра́вится?, Ему́ нра́вится.', 'Yoqqan narsa ko‘plikda bo‘lsa — нра́вятся: Мне нра́вятся фи́льмы. «Menga ham» — Мне то́же.'] },
      ],
      cards: [["му'зыка", 'musiqa'], ["Мне нра'вится му'зыка.", 'Menga musiqa yoqadi.'], ["Тебе' нра'вится Москва'?", 'Senga Moskva yoqadimi?'], ["футбо'л", 'futbol'], ["Ему' нра'вится футбо'л.", 'Unga futbol yoqadi.'], ["фи'льмы", 'filmlar'], ["Мне нра'вятся фи'льмы.", 'Menga filmlar yoqadi.'], ["Что тебе' нра'вится?", 'Senga nima yoqadi?'], ["Мне о'чень нра'вится!", 'Menga juda yoqadi!'], ["Мне то'же.", 'Menga ham.'], ["Мне не нра'вится.", 'Menga yoqmaydi.']],
      sentences: [["Ей нра'вится му'зыка.", ['Ей', "нра'вится", "му'зыка."], 'Unga (qizga) musiqa yoqadi.'], ["Нам нра'вится Москва'.", ['Нам', "нра'вится", "Москва'."], 'Bizga Moskva yoqadi.']],
      dialog: [['A', "Что тебе' нра'вится?", 'Senga nima yoqadi?'], ['B', "Мне нра'вится му'зыка и футбо'л. А тебе'?", 'Menga musiqa va futbol yoqadi. Senga-chi?'], ['A', "Мне нра'вятся фи'льмы.", 'Menga filmlar yoqadi.'], ['B', "Мне то'же!", 'Menga ham!']],
      writing: [['Ruscha «Menga musiqa yoqadi» deb yozing', "Мне нра'вится му'зыка"], ['Ruscha «Menga filmlar yoqadi» deb yozing (ko‘plik!)', "Мне нра'вятся фи'льмы"], ['Ruscha «Menga ham» deb yozing', "Мне то'же"]],
    }),
    mk({
      id: 'ru.u14l3', titleUz: 'Kerak, mumkin, mumkin emas: на́до, мо́жно, нельзя́', canDoUz: 'ruxsat so‘ray olasiz, nima kerakligini va nima taqiqlanganini tushunasiz',
      blocks: [
        { title: 'Kimga kerak — jo‘nalish kelishigida', body: ['Мне на́до рабо́тать = Ishlashim kerak (so‘zma-so‘z: «menga ishlash kerak»). на́до va ну́жно bir xil ma’noda.', 'мо́жно = mumkin (ruxsat): Мо́жно войти́? — Kirsa bo‘ladimi? нельзя́ = mumkin emas: Здесь нельзя́ кури́ть. Ketish vaqti: Мне пора́ = Ketishim kerak.'] },
      ],
      cards: [["на'до", 'kerak'], ["Мне на'до рабо'тать.", 'Ishlashim kerak.'], ["Мо'жно войти'?", 'Kirsa bo‘ladimi?'], ["коне'чно", 'albatta'], ["сесть", 'o‘tirmoq'], ["Здесь мо'жно сесть?", 'Shu yerga o‘tirsa bo‘ladimi?'], ["нельзя'", 'mumkin emas'], ["кури'ть", 'chekmoq'], ["Здесь нельзя' кури'ть.", 'Bu yerda chekish mumkin emas.'], ["Мне пора'.", 'Ketishim kerak (vaqt bo‘ldi).']],
      sentences: [["Мне на'до рабо'тать.", ['Мне', "на'до", "рабо'тать."], 'Ishlashim kerak.'], ["Здесь нельзя' кури'ть.", ['Здесь', "нельзя'", "кури'ть."], 'Bu yerda chekish mumkin emas.']],
      dialog: [['A', "Мо'жно войти'?", 'Kirsa bo‘ladimi?'], ['B', "Да, коне'чно.", 'Ha, albatta.'], ['A', "Здесь мо'жно сесть?", 'Shu yerga o‘tirsa bo‘ladimi?'], ['B', "Да. Но здесь нельзя' кури'ть.", 'Ha. Lekin bu yerda chekish mumkin emas.'], ['A', "Хорошо'. Извини'те, мне пора'.", 'Yaxshi. Kechirasiz, ketishim kerak.']],
      writing: [['Ruscha «Kirsa bo‘ladimi?» deb yozing', "Мо'жно войти'?"], ['Ruscha «Bu yerda chekish mumkin emas» deb yozing', "Здесь нельзя' кури'ть"]],
    }),
  ],
};
