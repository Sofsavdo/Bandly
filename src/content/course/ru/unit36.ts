import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT36: LangModule = {
  id: 'ru.u36', titleUz: '42-unit: Sayohat: chegara, aeroport, bagaj', descUz: 'Pasport nazorati, viza, aeroportda ro‘yxatdan o‘tish, reys va yo‘qolgan bagaj bilan bog‘liq asosiy gaplar.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u36l1', titleUz: 'Chegarada: pasport va viza', canDoUz: 'chegara nazoratida savollarga javob bera olasiz: Ваш па́спорт, пожа́луйста. Кака́я цель прие́зда?',
      blocks: [
        { title: 'Chegarada nima so‘raladi', body: ['Ваш па́спорт, пожа́луйста. (Pasportingiz, iltimos.) Кака́я цель прие́зда? (Kelish maqsadi?) Javob: рабо́та (ish), тури́зм (sayohat), к друзья́м (do‘stlarnikiga).', 'Hujjat so‘zlari: ви́за (viza), грани́ца (chegara), бага́ж (bagaj). У меня́ есть ви́за. Э́то мой бага́ж.'] },
      ],
      cards: [["ви'за", 'viza'], ["грани'ца", 'chegara'], ["бага'ж", 'bagaj'], ["цель", 'maqsad'], ["Ваш па'спорт, пожа'луйста.", 'Pasportingiz, iltimos.'], ["Кака'я цель прие'зда?", 'Kelish maqsadingiz qanday?'], ["У меня' есть ви'за.", 'Mening vizam bor.'], ["Э'то мой бага'ж.", 'Bu mening bagajim.'], ["Цель прие'зда - рабо'та.", 'Kelish maqsadi — ish.']],
      sentences: [["Ваш па'спорт, пожа'луйста.", ['Ваш', "па'спорт,", "пожа'луйста."], 'Pasportingiz, iltimos.'], ["У меня' есть ви'за.", ['У', "меня'", 'есть', "ви'за."], 'Mening vizam bor.']],
      dialog: [['A', "Ваш па'спорт, пожа'луйста.", 'Pasportingiz, iltimos.'], ['B', "Вот па'спорт. У меня' есть ви'за.", 'Mana pasport. Mening vizam bor.'], ['A', "Кака'я цель прие'зда?", 'Kelish maqsadingiz qanday?'], ['B', "Цель прие'зда — рабо'та. Э'то мой бага'ж.", 'Kelish maqsadi — ish. Bu mening bagajim.']],
      writing: [['Ruscha «Pasportingiz, iltimos» deb yozing', "Ваш па'спорт, пожа'луйста"], ['Ruscha «Mening vizam bor» deb yozing', "У меня' есть ви'за"], ['Ruscha «Bu mening bagajim» deb yozing', "Э'то мой бага'ж"]],
    }),
    mk({
      id: 'ru.u36l2', titleUz: 'Aeroportda: ro‘yxatdan o‘tish, reys', canDoUz: 'aeroportda kerakli savollarni berasiz: Где регистра́ция? Како́й вы́ход? Рейс опа́здывает?',
      blocks: [
        { title: 'Aeroport', body: ['регистра́ция — ro‘yxatdan o‘tish, поса́дка — samolyotga chiqish, вы́ход — chiqish eshigi (gate), рейс — reys.', 'Savollar: Где регистра́ция на рейс? Како́й вы́ход? Поса́дка в де́вять часо́в. Рейс опа́здывает. Agar bagajni yo‘qotsangiz: Я потеря́л бага́ж.'] },
      ],
      cards: [["аэропо'рт", 'aeroport'], ["рейс", 'reys'], ["регистра'ция", 'ro‘yxatdan o‘tish'], ["поса'дка", 'samolyotga chiqish'], ["Где регистра'ция?", 'Ro‘yxatdan o‘tish qayerda?'], ["Како'й вы'ход?", 'Qaysi chiqish eshigi?'], ["Поса'дка в де'вять часо'в.", 'Samolyotga chiqish soat to‘qqizda.'], ["Рейс опа'здывает.", 'Reys kechikyapti.'], ["Я потеря'л бага'ж.", 'Men bagajimni yo‘qotdim.']],
      sentences: [["Где регистра'ция на рейс?", ['Где', "регистра'ция", 'на', "рейс?"], 'Reysga ro‘yxatdan o‘tish qayerda?'], ["Поса'дка в де'вять часо'в.", ["Поса'дка", 'в', "де'вять", "часо'в."], 'Samolyotga chiqish soat to‘qqizda.']],
      dialog: [['A', "Скажи'те, пожа'луйста, где регистра'ция?", 'Ayting-chi, iltimos, ro‘yxatdan o‘tish qayerda?'], ['B', "Там, напра'во. Како'й у вас рейс?", 'U yerda, o‘ngda. Qaysi reysingiz bor?'], ['A', "Рейс сто двена'дцать. Он опа'здывает?", '112-reys. U kechikyaptimi?'], ['B', "Нет. Поса'дка в де'вять часо'в.", 'Yo‘q. Samolyotga chiqish soat to‘qqizda.']],
      writing: [['Ruscha «Ro‘yxatdan o‘tish qayerda?» deb yozing', "Где регистра'ция"], ['Ruscha «Reys kechikyapti» deb yozing', "Рейс опа'здывает"], ['Ruscha «Men bagajimni yo‘qotdim» deb yozing', "Я потеря'л бага'ж"]],
    }),
    mk({
      id: 'ru.u36l3', titleUz: 'Bojxona: shaxsiy buyumlar, dori', canDoUz: 'bojxonada oddiy savolga javob bera olasiz: Э́то мои́ ли́чные ве́щи. У меня́ есть лека́рство',
      blocks: [
        { title: 'Bojxona', body: ['ве́щи — buyumlar, ли́чные ве́щи — shaxsiy buyumlar. деклара́ция — deklaratsiya. Aniq ayting: Э́то мои́ ли́чные ве́щи. У меня́ нет ничего́ опа́сного. (Menda xavfli narsa yo‘q.)', 'Dori bo‘lsa ayting: У меня́ есть лека́рство. Hujjatingizni (рецепт) ko‘rsating.'] },
      ],
      cards: [["ве'щи", 'buyumlar'], ["ли'чные ве'щи", 'shaxsiy buyumlar'], ["деклара'ция", 'deklaratsiya'], ["опа'сного", 'xavfli (narsa)'], ["Э'то мои' ли'чные ве'щи.", 'Bu mening shaxsiy buyumlarim.'], ["Мне нужна' деклара'ция.", 'Menga deklaratsiya kerak.'], ["У меня' нет ничего' опа'сного.", 'Menda xavfli narsa yo‘q.'], ["У меня' есть лека'рство.", 'Menda dori bor.']],
      sentences: [["Э'то мои' ли'чные ве'щи.", ["Э'то", "мои'", "ли'чные", "ве'щи."], 'Bu mening shaxsiy buyumlarim.'], ["У меня' нет ничего' опа'сного.", ['У', "меня'", 'нет', "ничего'", "опа'сного."], 'Menda xavfli narsa yo‘q.']],
      dialog: [['A', "У вас есть бага'ж?", 'Bagajingiz bormi?'], ['B', "Да. Э'то мои' ли'чные ве'щи. У меня' нет ничего' опа'сного.", 'Ha. Bu mening shaxsiy buyumlarim. Menda xavfli narsa yo‘q.'], ['A', "А э'то?", 'Bu-chi?'], ['B', "Э'то лека'рство. Вот реце'пт.", 'Bu dori. Mana retsept.']],
      writing: [['Ruscha «Bu mening shaxsiy buyumlarim» deb yozing', "Э'то мои' ли'чные ве'щи"], ['Ruscha «Menga deklaratsiya kerak» deb yozing', "Мне нужна' деклара'ция"], ['Ruscha «Menda dori bor» deb yozing', "У меня' есть лека'рство"]],
    }),
  ],
};
