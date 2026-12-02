import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT6: LangModule = {
  id: 'ru.u6', titleUz: '6-unit: Shahar va yo‘l', descUz: 'Shahardagi joylarni toping, yo‘l so‘rang va tushuning, transportda boring.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u6l1', titleUz: 'Shahardagi joylar', canDoUz: 'shahardagi asosiy joylarni nomlay olasiz va qayerdaligini so‘ray olasiz',
      blocks: [
        { title: 'Где здесь …?', body: ['Извини́те, где здесь апте́ка? = Kechirasiz, bu yerda dorixona qayerda? Notanish odamga murojaat har doim Извини́те bilan boshlanadi.', 'Javobda: ря́дом (yonida, yaqin joyda), далеко́ (uzoq), бли́зко (yaqin), вот там (ana u yerda).'] },
      ],
      cards: [["Извини'те!", 'Kechirasiz!'], ["у'лица", 'ko‘cha'], ['банк', 'bank'], ["апте'ка", 'dorixona'], ["больни'ца", 'kasalxona'], ["остано'вка", 'bekat'], ["вокза'л", 'vokzal'], ["ры'нок", 'bozor'], ['здесь', 'bu yerda'], ["Где здесь апте'ка?", 'Bu yerda dorixona qayerda?'], ["ря'дом", 'yonida, yaqinda'], ["далеко'", 'uzoq'], ["бли'зко", 'yaqin']],
      sentences: [["Банк ря'дом.", ['Банк', "ря'дом."], 'Bank yaqinda.'], ["Ры'нок далеко'?", ["Ры'нок", "далеко'?"], 'Bozor uzoqmi?']],
      dialog: [['A', "Извини'те, где здесь апте'ка?", 'Kechirasiz, bu yerda dorixona qayerda?'], ['B', "Апте'ка ря'дом. Вот там.", 'Dorixona yaqinda. Ana u yerda.'], ['A', "А банк?", 'Bank-chi?'], ['B', "Банк далеко'.", 'Bank uzoqda.'], ['A', "Спаси'бо!", 'Rahmat!']],
      writing: [['Ruscha «Dorixona qayerda?» deb yozing', "Где апте'ка?"], ['Ruscha «Kechirasiz» deb yozing', "Извини'те"]],
    }),
    mk({
      id: 'ru.u6l2', titleUz: 'Yo‘l so‘rash: напра́во, нале́во, пря́мо', canDoUz: 'yo‘l so‘ray olasiz va oddiy ko‘rsatmani (to‘g‘riga, o‘ngga, chapga) tushunasiz',
      blocks: [
        { title: 'Yo‘nalishlar', body: ['Как пройти́ к метро́? = Metroga qanday borsa bo‘ladi? (piyoda). Javoblar buyruq shaklida: Иди́те пря́мо (to‘g‘ri yuring), Поверни́те напра́во (o‘ngga buriling).'],
          table: [{ a: 'пря́мо', b: 'to‘g‘riga' }, { a: 'напра́во', b: 'o‘ngga' }, { a: 'нале́во', b: 'chapga' }, { a: 'пото́м', b: 'keyin' }] },
      ],
      cards: [["пря'мо", 'to‘g‘riga'], ["напра'во", 'o‘ngga'], ["нале'во", 'chapga'], ["пото'м", 'keyin'], ["Иди'те пря'мо.", 'To‘g‘ri yuring.'], ["Поверни'те напра'во.", 'O‘ngga buriling.'], ["Как пройти' к метро'?", 'Metroga qanday borsa bo‘ladi?'], ["Э'то далеко'?", 'Bu uzoqmi?'], ["Нет, бли'зко.", 'Yo‘q, yaqin.'], ["пять мину'т", 'besh daqiqa']],
      sentences: [["Иди'те пря'мо, пото'м напра'во.", ["Иди'те", "пря'мо,", "пото'м", "напра'во."], 'To‘g‘ri yuring, keyin o‘ngga.'], ["Поверни'те нале'во.", ["Поверни'те", "нале'во."], 'Chapga buriling.']],
      dialog: [['A', "Извини'те, как пройти' к метро'?", 'Kechirasiz, metroga qanday borsa bo‘ladi?'], ['B', "Иди'те пря'мо, пото'м поверни'те нале'во.", 'To‘g‘ri yuring, keyin chapga buriling.'], ['A', "Э'то далеко'?", 'Uzoqmi?'], ['B', "Нет, бли'зко. Пять мину'т.", 'Yo‘q, yaqin. Besh daqiqa.'], ['A', "Спаси'бо!", 'Rahmat!']],
      writing: [['Ruscha «To‘g‘ri yuring» deb yozing', "Иди'те пря'мо"], ['Ruscha «Chapga buriling» deb yozing', "Поверни'те нале'во"]],
    }),
    mk({
      id: 'ru.u6l3', titleUz: 'Transport', canDoUz: 'qanday transportda borishingizni ayta olasiz va chipta so‘ray olasiz',
      blocks: [
        { title: 'на + transport', body: ['на авто́бусе (avtobusda), на метро́, на такси́ (метро va такси o‘zgarmaydi). е́хать — transportda bormoq: я е́ду, ты е́дешь. Куда́ ты е́дешь? = Qayerga ketyapsan?', 'Я е́ду на рабо́ту = Ishga ketyapman; Я е́ду домо́й = Uyga ketyapman.'] },
      ],
      cards: [["авто'бус", 'avtobus'], ["такси'", 'taksi'], ["по'езд", 'poyezd'], ['самолёт', 'samolyot'], ["на авто'бусе", 'avtobusda'], ["на метро'", 'metroda'], ["е'хать", 'bormoq (transportda)'], ["Куда' ты е'дешь?", 'Qayerga ketyapsan?'], ["Я е'ду на рабо'ту.", 'Men ishga ketyapman.'], ["Я е'ду домо'й.", 'Men uyga ketyapman.'], ["биле'т", 'chipta'], ["Оди'н биле'т, пожа'луйста.", 'Bitta chipta, iltimos.']],
      sentences: [["Я е'ду на рабо'ту на метро'.", ['Я', "е'ду", 'на', "рабо'ту", 'на', "метро'."], 'Men ishga metroda ketyapman.'], ["Оди'н биле'т, пожа'луйста.", ["Оди'н", "биле'т,", "пожа'луйста."], 'Bitta chipta, iltimos.']],
      dialog: [['A', "Куда' ты е'дешь?", 'Qayerga ketyapsan?'], ['B', "Я е'ду на рабо'ту.", 'Ishga ketyapman.'], ['A', "На авто'бусе?", 'Avtobusdami?'], ['B', "Нет, на метро'. Э'то бли'зко.", 'Yo‘q, metroda. Bu yaqin.']],
      writing: [['Ruscha «Men ishga ketyapman» deb yozing', "Я е'ду на рабо'ту"], ['Ruscha «Bitta chipta, iltimos» deb yozing', "Оди'н биле'т, пожа'луйста"]],
    }),
  ],
};
