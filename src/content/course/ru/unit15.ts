import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT15: LangModule = {
  id: 'ru.u15', titleUz: '15-unit: Tasvirlash va qiyoslash', descUz: 'Odamni tasvirlang (tashqi ko‘rinish, xarakter), narsalarni qiyoslang: бо́льше, лу́чше, са́мый.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u15l1', titleUz: 'Tashqi ko‘rinish', canDoUz: 'odamning tashqi ko‘rinishini sodda gaplar bilan tasvirlay olasiz',
      blocks: [
        { title: 'Qanday odam?', body: ['Sifat otning jinsiga moslashadi: он высо́кий, она́ высо́кая; он молодо́й, она́ молода́я. Ko‘plik: высо́кие, молоды́е.', 'Soch va ko‘z: У него́ тёмные во́лосы = Uning sochi qora (so‘zma-so‘z: «unda qora sochlar»). У неё голубы́е глаза́ = Uning ko‘zlari moviy.'],
          table: [{ a: 'высо́кий / невысо́кий', b: 'baland / past bo‘yli' }, { a: 'молодо́й / пожило́й', b: 'yosh / keksa' }, { a: 'краси́вый', b: 'chiroyli' }] },
      ],
      cards: [["высо'кий", 'baland bo‘yli'], ["невысо'кий", 'past bo‘yli'], ["молодо'й", 'yosh'], ["пожило'й", 'keksa'], ["краси'вый", 'chiroyli (erkak)'], ["краси'вая", 'chiroyli (ayol)'], ["во'лосы", 'soch'], ["глаза'", 'ko‘zlar'], ["тёмные во'лосы", 'qora soch'], ["У него' тёмные во'лосы.", 'Uning sochi qora.'], ["У неё голубы'е глаза'.", 'Uning ko‘zlari moviy.'], ["Он высо'кий и молодо'й.", 'U baland bo‘yli va yosh.'], ["Как вы'глядит твой брат?", 'Akang qanday ko‘rinishda?']],
      sentences: [["Моя' сестра' краси'вая.", ["Моя'", "сестра'", "краси'вая."], 'Opam chiroyli.'], ["Мой оте'ц невысо'кий.", ['Мой', "оте'ц", "невысо'кий."], 'Otam past bo‘yli.']],
      dialog: [['A', "Как вы'глядит твой брат?", 'Akang qanday ko‘rinishda?'], ['B', "Он высо'кий и молодо'й. У него' тёмные во'лосы.", 'U baland bo‘yli va yosh. Sochi qora.'], ['A', "А сестра'?", 'Opang-chi?'], ['B', "Она' краси'вая. У неё голубы'е глаза'.", 'U chiroyli. Ko‘zlari moviy.']],
      writing: [['Ruscha «Uning sochi qora» deb yozing (erkak haqida)', "У него' тёмные во'лосы"], ['Ruscha «Opam chiroyli» deb yozing', "Моя' сестра' краси'вая"]],
    }),
    mk({
      id: 'ru.u15l2', titleUz: 'Xarakter', canDoUz: 'odamning xarakterini tasvirlay olasiz va o‘zingiz haqingizda ayta olasiz',
      blocks: [
        { title: 'Qanday inson?', body: ['до́брый (mehribon), весёлый (quvnoq), у́мный (aqlli), споко́йный (xotirjam), серьёзный (jiddiy). Ayol uchun -ая: до́брая, весёлая, у́мная.', 'Ayolni tasvirlaganda «-ая» qo‘yishni unutmang: Она́ у́мная — to‘g‘ri, «Она́ у́мный» — xato.'] },
      ],
      cards: [["до'брый", 'mehribon'], ["до'брая", 'mehribon (ayol)'], ['весёлый', 'quvnoq'], ["у'мный", 'aqlli'], ["у'мная", 'aqlli (ayol)'], ["споко'йный", 'xotirjam'], ['серьёзный', 'jiddiy'], ["Како'й он?", 'U qanday odam?'], ["Кака'я она'?", 'U (ayol) qanday odam?'], ["Он до'брый и весёлый.", 'U mehribon va quvnoq.'], ["Она' у'мная и споко'йная.", 'U aqlli va xotirjam.']],
      sentences: [["Мой друг серьёзный.", ['Мой', 'друг', 'серьёзный.'], 'Do‘stim jiddiy.'], ["Моя' ма'ма до'брая.", ["Моя'", "ма'ма", "до'брая."], 'Oyim mehribon.']],
      dialog: [['A', "Како'й твой друг?", 'Do‘sting qanday odam?'], ['B', "Он до'брый и весёлый.", 'U mehribon va quvnoq.'], ['A', "А сестра'?", 'Opang-chi?'], ['B', "Она' у'мная и споко'йная.", 'U aqlli va xotirjam.']],
      writing: [['Ruscha «Oyim mehribon» deb yozing (ayol!)', "Моя' ма'ма до'брая"], ['Ruscha «U aqlli va xotirjam» deb yozing (ayol haqida)', "Она' у'мная и споко'йная"]],
    }),
    mk({
      id: 'ru.u15l3', titleUz: 'Qiyoslash: бо́льше, лу́чше, са́мый', canDoUz: 'ikki narsani qiyoslay olasiz va eng yaxshisini ayta olasiz',
      blocks: [
        { title: 'Qiyosiy daraja', body: ['Ko‘p sifatlarda -ее: интере́сный → интере́снее (qiziqroq), бы́стрый → быстре́е (tezroq). Qiyoslash: Москва́ бо́льше, чем Ташке́нт = Moskva Toshkentdan kattaroq (чем = …dan).', 'Yodlash kerak bo‘lganlari: хоро́ший → лу́чше (yaxshiroq), плохо́й → ху́же (yomonroq), большо́й → бо́льше, ма́ленький → ме́ньше. Eng: са́мый + sifat: са́мый большо́й го́род (eng katta shahar).'],
          table: [{ a: 'лу́чше / ху́же', b: 'yaxshiroq / yomonroq' }, { a: 'бо́льше / ме́ньше', b: 'kattaroq, ko‘proq / kichikroq, kamroq' }, { a: 'са́мый …', b: 'eng …' }] },
      ],
      cards: [["лу'чше", 'yaxshiroq'], ["ху'же", 'yomonroq'], ["бо'льше", 'kattaroq; ko‘proq'], ["ме'ньше", 'kichikroq; kamroq'], ['чем', '…dan (qiyoslashda)'], ["Москва' бо'льше, чем Ташке'нт.", 'Moskva Toshkentdan kattaroq.'], ["го'род", 'shahar'], ["са'мый большо'й го'род", 'eng katta shahar'], ["интере'снее", 'qiziqroq'], ["Чай лу'чше, чем ко'фе.", 'Choy qahvadan yaxshiroq.'], ["Э'то са'мый лу'чший день!", 'Bu eng yaxshi kun!'], ["и'ли", 'yoki'], ["в Росси'и", 'Rossiyada']],
      sentences: [["Чай лу'чше, чем ко'фе.", ['Чай', "лу'чше,", 'чем', "ко'фе."], 'Choy qahvadan yaxshiroq.'], ["Мой дом ме'ньше, чем твой.", ['Мой', 'дом', "ме'ньше,", 'чем', 'твой.'], 'Mening uyim seninkidan kichikroq.']],
      dialog: [['A', "Что лу'чше: чай и'ли ко'фе?", 'Nima yaxshiroq: choymi yoki qahvami?'], ['B', "Для меня' чай лу'чше, чем ко'фе.", 'Men uchun choy qahvadan yaxshiroq.'], ['A', "А Москва' бо'льше, чем Ташке'нт?", 'Moskva Toshkentdan kattami?'], ['B', "Да. Москва' — са'мый большо'й го'род в Росси'и.", 'Ha. Moskva — Rossiyadagi eng katta shahar.']],
      writing: [['Ruscha «Choy qahvadan yaxshiroq» deb yozing', "Чай лу'чше, чем ко'фе"], ['Ruscha «eng katta shahar» deb yozing', "са'мый большо'й го'род"]],
    }),
  ],
};
