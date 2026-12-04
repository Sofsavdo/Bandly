import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT55: LangModule = {
  id: 'ru.u55', titleUz: '55-unit: Sifatdosh: рабо́тающий, сде́ланный', descUz: 'Sifatdoshlar kitob va rasmiy matnda: kim nima qilyapti va nima qilingan.',
  lessons: [
    mk({
      id: 'ru.u55l1', titleUz: 'Faol sifatdosh: рабо́тающий', canDoUz: 'harakat qilayotgan shaxsni sifatdosh bilan tushuna olasiz',
      blocks: [{ title: '-ущий / -ющий / -ащий / -ящий', body: ['Hozirgi zamon faol sifatdoshi = кото́рый + fe’l: рабо́тающий челове́к = челове́к, кото́рый рабо́тает (ishlayotgan odam).', 'Rasmiy matnda ko‘p: иностра́нцы, рабо́тающие в Росси́и — Rossiyada ishlayotgan chet elliklar.'] }],
      cards: [["рабо'тающий", 'ishlayotgan'], ["рабо'тающие", 'ishlayotgan (ko‘plik)'], ["иностра'нцы, рабо'тающие в Росси'и", 'Rossiyada ishlayotgan chet elliklar'], ["в Росси'и", 'Rossiyada'], ["живу'щий", 'yashayotgan'], ["Челове'к, живу'щий ря'дом, помо'г мне.", 'Yonimda yashaydigan odam menga yordam berdi.'], ["ря'дом", 'yonida'], ["помо'г", 'yordam berdi'], ["говоря'щий", 'gapiradigan'], ["Нам ну'жен сотру'дник, говоря'щий по-ру'сски.", 'Bizga ruscha gapiradigan xodim kerak.'], ["сотру'дник", 'xodim'], ["по-ру'сски", 'ruscha'], ["Кто вам помо'г?", 'Sizga kim yordam berdi?']],
      sentences: [["Челове'к, живу'щий ря'дом, помо'г мне.", ["Челове'к,", "живу'щий", "ря'дом,", "помо'г", "мне."], 'Yonimda yashaydigan odam menga yordam berdi.'], ["Нам ну'жен сотру'дник, говоря'щий по-ру'сски.", ["Нам", "ну'жен", "сотру'дник,", "говоря'щий", "по-ру'сски."], 'Bizga ruscha gapiradigan xodim kerak.']],
      dialog: [['A', "Кто вам помо'г?", 'Sizga kim yordam berdi?'], ['B', "Челове'к, живу'щий ря'дом, помо'г мне.", 'Yonimda yashaydigan odam menga yordam berdi.'], ['A', "Нам ну'жен сотру'дник, говоря'щий по-ру'сски.", 'Bizga ruscha gapiradigan xodim kerak.'], ['B', "Я говорю' по-ру'сски.", 'Men ruscha gapiraman.']],
      writing: [['Ruscha «Bizga ruscha gapiradigan xodim kerak» deb yozing', "Нам ну'жен сотру'дник, говоря'щий по-ру'сски"], ['Ruscha «ishlayotgan» deb yozing', "рабо'тающий"]],
    }),
    mk({
      id: 'ru.u55l2', titleUz: 'Majhul sifatdosh: сде́ланный', canDoUz: 'qilingan narsani sifatdosh bilan ifodalay olasiz',
      blocks: [{ title: '-нный / -тый', body: ['O‘tgan zamon majhul sifatdoshi: сде́лать → сде́ланный (qilingan), откры́ть → откры́тый (ochilgan), подписа́ть → подпи́санный (imzolangan).', 'Qisqa shakl: Догово́р подпи́сан — Shartnoma imzolangan. Магази́н закры́т — Do‘kon yopiq.'] }],
      cards: [["сде'ланный", 'qilingan'], ["подпи'санный", 'imzolangan'], ["подпи'санный догово'р", 'imzolangan shartnoma'], ["Догово'р подпи'сан.", 'Shartnoma imzolangan.'], ["опла'чен", 'to‘langan'], ["Счёт уже' опла'чен.", 'Hisob allaqachon to‘langan.'], ["счёт", 'hisob'], ["отремонти'рованная маши'на", 'ta’mirlangan mashina'], ["Отремонти'рованная маши'на стои'т во дворе'.", 'Ta’mirlangan mashina hovlida turibdi.'], ["во дворе'", 'hovlida'], ["Всё гото'во?", 'Hammasi tayyormi?'], ["Да, догово'р подпи'сан, счёт опла'чен.", 'Ha, shartnoma imzolangan, hisob to‘langan.']],
      sentences: [["Догово'р подпи'сан.", ["Догово'р", "подпи'сан."], 'Shartnoma imzolangan.'], ["Счёт уже' опла'чен.", ["Счёт", "уже'", "опла'чен."], 'Hisob allaqachon to‘langan.']],
      dialog: [['A', "Всё гото'во?", 'Hammasi tayyormi?'], ['B', "Да, догово'р подпи'сан, счёт опла'чен.", 'Ha, shartnoma imzolangan, hisob to‘langan.'], ['A', "А маши'на?", 'Mashina-chi?'], ['B', "Отремонти'рованная маши'на стои'т во дворе'.", 'Ta’mirlangan mashina hovlida turibdi.']],
      writing: [['Ruscha «Shartnoma imzolangan» deb yozing', "Догово'р подпи'сан"], ['Ruscha «Hisob allaqachon to‘langan» deb yozing', "Счёт уже' опла'чен"]],
    }),
    mk({
      id: 'ru.u55l3', titleUz: 'Majhul fe’l: строится, бы́ло решено́', canDoUz: 'rasmiy xabardagi majhul gaplarni tushuna olasiz',
      blocks: [{ title: 'Rasmiy majhul', body: ['-ся bilan jarayon: Здесь строится но́вая шко́ла — Bu yerda yangi maktab qurilmoqda.', 'Qisqa sifatdosh bilan natija: Бы́ло решено́ перенести́ собра́ние — Yig‘ilishni ko‘chirishga qaror qilindi.'] }],
      cards: [["стро'ится", 'qurilmoqda'], ["шко'ла", 'maktab'], ["Здесь стро'ится но'вая шко'ла.", 'Bu yerda yangi maktab qurilmoqda.'], ["решено'", 'qaror qilindi'], ["бы'ло решено'", 'qaror qilingan edi'], ["перенести'", 'ko‘chirmoq'], ["собра'ние", 'yig‘ilish (umumiy)'], ["Бы'ло решено' перенести' собра'ние.", 'Yig‘ilishni ko‘chirishga qaror qilindi.'], ["прово'дится", 'o‘tkazilmoqda'], ["Ремо'нт прово'дится но'чью.", 'Ta’mir kechasi o‘tkaziladi.'], ["Что там стро'ится?", 'U yerda nima qurilyapti?'], ["А собра'ние?", 'Yig‘ilish-chi?']],
      sentences: [["Здесь стро'ится но'вая шко'ла.", ["Здесь", "стро'ится", "но'вая", "шко'ла."], 'Bu yerda yangi maktab qurilmoqda.'], ["Бы'ло решено' перенести' собра'ние.", ["Бы'ло", "решено'", "перенести'", "собра'ние."], 'Yig‘ilishni ko‘chirishga qaror qilindi.']],
      dialog: [['A', "Что там стро'ится?", 'U yerda nima qurilyapti?'], ['B', "Здесь стро'ится но'вая шко'ла.", 'Bu yerda yangi maktab qurilmoqda.'], ['A', "А собра'ние?", 'Yig‘ilish-chi?'], ['B', "Бы'ло решено' перенести' собра'ние.", 'Yig‘ilishni ko‘chirishga qaror qilindi.']],
      writing: [['Ruscha «Bu yerda yangi maktab qurilmoqda» deb yozing', "Здесь стро'ится но'вая шко'ла"], ['Ruscha «Yig‘ilishni ko‘chirishga qaror qilindi» deb yozing', "Бы'ло решено' перенести' собра'ние"]],
    }),
  ],
};
