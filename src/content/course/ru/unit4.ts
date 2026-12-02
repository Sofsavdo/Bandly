import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT4: LangModule = {
  id: 'ru.u4', titleUz: '4-unit: Ovqat va xarid', descUz: 'Nima yoqishini ayting, kafeda buyurtma bering, do‘konda narxini so‘rang.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u4l1', titleUz: 'Ovqat: Я люблю́…', canDoUz: 'ovqat va ichimliklarni nomlay olasiz, nimani yoqtirish-yoqtirmasligingizni ayta olasiz',
      blocks: [
        { title: 'Я люблю́ = yaxshi ko‘raman', body: ['Я люблю́ чай = Men choyni yaxshi ko‘raman. Вы лю́бите ко́фе? = Qahvani yaxshi ko‘rasizmi? Inkor: Я не люблю́ …', 'Grammatika: ayol jinsidagi so‘z -а bilan tugasa, «nimani?» savolida -у bo‘ladi: ры́ба → Я люблю́ ры́бу. Erkak va o‘rta jinsdagi narsalar o‘zgarmaydi: Я люблю́ чай, Я люблю́ мя́со. Bu — tushum kelishigi, rus tilining eng ko‘p ishlatiladigan qoidasi.'],
          table: [{ a: 'ры́ба → ры́бу', b: 'baliqni' }, { a: 'вода́ → во́ду', b: 'suvni' }, { a: 'чай, мя́со', b: 'o‘zgarmaydi' }] },
      ],
      cards: [["ко'фе", 'qahva'], ["мя'со", 'go‘sht'], ["ры'ба", 'baliq'], ['рис', 'guruch'], ['суп', 'sho‘rva'], ["сала'т", 'salat'], ["я'блоко", 'olma'], ['сыр', 'pishloq'], ["Я люблю' чай.", 'Men choyni yaxshi ko‘raman.'], ["Вы лю'бите ко'фе?", 'Qahvani yaxshi ko‘rasizmi?'], ["Я не люблю' ры'бу.", 'Men baliqni yoqtirmayman.'], ["во'ду", 'suvni']],
      sentences: [["Я люблю' мя'со и рис.", ['Я', "люблю'", "мя'со", 'и', 'рис.'], 'Men go‘sht va guruchni yaxshi ko‘raman.'], ["Я не люблю' ко'фе.", ['Я', 'не', "люблю'", "ко'фе."], 'Men qahvani yoqtirmayman.']],
      dialog: [['A', "Вы лю'бите ко'фе?", 'Qahvani yaxshi ko‘rasizmi?'], ['B', "Нет. Я люблю' чай.", 'Yo‘q. Men choyni yaxshi ko‘raman.'], ['A', "А ры'бу?", 'Baliq-chi?'], ['B', "Я не люблю' ры'бу. Я люблю' мя'со и суп.", 'Baliqni yoqtirmayman. Go‘sht va sho‘rvani yaxshi ko‘raman.']],
      writing: [['Ruscha «Men choyni yaxshi ko‘raman» deb yozing', "Я люблю' чай"], ['Ruscha «Men baliqni yoqtirmayman» deb yozing (рыба → ?)', "Я не люблю' ры'бу", 'ры́ба «nimani?» savolida -у bilan: ры́бу']],
    }),
    mk({
      id: 'ru.u4l2', titleUz: 'Kafeda: buyurtma berish', canDoUz: 'kafeda menyu so‘ray, buyurtma bera va hisobni so‘ray olasiz',
      blocks: [
        { title: 'Muloyim buyurtma', body: ['Да́йте, пожа́луйста, … = … bering, iltimos — eng oddiy va muloyim usul. Я хочу́ … = … xohlayman. Ofitsiant so‘raydi: Что вы хоти́те? (Nima xohlaysiz?)', 'с = bilan, без = …siz. Ular so‘z oxirini o‘zgartiradi: с молоко́м (sut bilan), без са́хара (shakarsiz). Hozircha tayyor ibora sifatida yodlang.'],
          table: [{ a: 'Мо́жно меню́?', b: 'Menyuni bersangiz?' }, { a: 'Счёт, пожа́луйста.', b: 'Hisobni bering, iltimos.' }, { a: 'И всё.', b: 'Shu, xolos.' }] },
      ],
      cards: [["хочу'", 'xohlayman'], ["Я хочу' ко'фе.", 'Men qahva xohlayman.'], ["Что вы хоти'те?", 'Nima xohlaysiz?'], ["Да'йте, пожа'луйста, чай.", 'Choy bering, iltimos.'], ["меню'", 'menyu'], ["Мо'жно меню'?", 'Menyuni bersangiz?'], ["с молоко'м", 'sut bilan'], ["без са'хара", 'shakarsiz'], ['ещё', 'yana'], ['И всё.', 'Shu, xolos.'], ["Счёт, пожа'луйста.", 'Hisobni bering, iltimos.']],
      sentences: [["Я хочу' чай без са'хара.", ['Я', "хочу'", 'чай', 'без', "са'хара."], 'Men shakarsiz choy xohlayman.'], ["Мо'жно меню'?", ["Мо'жно", "меню'?"], 'Menyuni bersangiz?']],
      dialog: [['A', "Здра'вствуйте! Что вы хоти'те?", 'Assalomu alaykum! Nima xohlaysiz?'], ['B', "Да'йте, пожа'луйста, ко'фе с молоко'м.", 'Sutli qahva bering, iltimos.'], ['A', 'Ещё что?', 'Yana nima?'], ['B', "Сала'т. И всё.", 'Salat. Shu, xolos.'], ['A', "Хорошо'.", 'Yaxshi.'], ['B', "Счёт, пожа'луйста.", 'Hisobni bering, iltimos.']],
      writing: [['Ruscha «Men qahva xohlayman» deb yozing', "Я хочу' ко'фе"], ['Ruscha «Hisobni bering, iltimos» deb yozing', "Счёт, пожа'луйста"]],
    }),
    mk({
      id: 'ru.u4l3', titleUz: 'Do‘konda: Ско́лько сто́ит?', canDoUz: 'do‘konda narxni so‘ray, qimmat yoki arzonligini ayta va xarid qila olasiz',
      blocks: [
        { title: 'Narx', body: ['Ско́лько сто́ит? = Qancha turadi? Javob: сто рубле́й (100 rubl), ты́сяча сум (ming so‘m).', 'Yoshdagi kabi qoida: 1 рубль, 2–4 рубля́, 5 va undan ko‘p — рубле́й. Я возьму́ э́то = Buni olaman.'],
          table: [{ a: 'до́рого', b: 'qimmat' }, { a: 'дёшево', b: 'arzon' }, { a: 'Я возьму́ э́то.', b: 'Buni olaman.' }] },
      ],
      cards: [["Ско'лько сто'ит?", 'Qancha turadi?'], ['рубль', 'rubl'], ["рубле'й", 'rubl (5 va undan ko‘p)'], ['сум', 'so‘m'], ['сто', 'yuz (100)'], ["пятьсо'т", 'besh yuz (500)'], ["ты'сяча", 'ming (1000)'], ["до'рого", 'qimmat'], ['дёшево', 'arzon'], ["Э'то до'рого.", 'Bu qimmat.'], ["Я возьму' э'то.", 'Buni olaman.'], ["магази'н", 'do‘kon']],
      sentences: [["Ско'лько сто'ит хлеб?", ["Ско'лько", "сто'ит", 'хлеб?'], 'Non qancha turadi?'], ["Сок сто'ит сто рубле'й.", ['Сок', "сто'ит", 'сто', "рубле'й."], 'Sharbat yuz rubl turadi.']],
      dialog: [['A', "Ско'лько сто'ит хлеб?", 'Non qancha turadi?'], ['B', "Сто рубле'й.", 'Yuz rubl.'], ['A', "А сыр?", 'Pishloq-chi?'], ['B', "Пятьсо'т рубле'й.", 'Besh yuz rubl.'], ['A', "Э'то до'рого! А я'блоко?", 'Bu qimmat! Olma-chi?'], ['B', "Я'блоко — дёшево.", 'Olma arzon.'], ['A', "Хорошо'. Я возьму' э'то.", 'Yaxshi. Buni olaman.']],
      writing: [['Ruscha «Qancha turadi?» deb yozing', "Ско'лько сто'ит?"], ['Ruscha «Bu qimmat» deb yozing', "Э'то до'рого"]],
    }),
  ],
};
