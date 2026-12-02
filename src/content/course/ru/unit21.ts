import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT21: LangModule = {
  id: 'ru.u21', titleUz: '11-unit: Raqamlar 11–1000 va pul', descUz: 'Yosh, narx va telefon uchun kerakli katta sonlar: 11 dan 1000 gacha, rubl va so‘m bilan hisob-kitob.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u21l1', titleUz: '11 dan 20 gacha', canDoUz: '11 dan 20 gacha sanay olasiz va yoshingizni ayta olasiz (Мне два́дцать лет)',
      blocks: [
        { title: '11–19: oxiri -надцать', body: ['11 dan 19 gacha hammasi bitta qolipda: son + «-надцать» (so‘zma-so‘z «…ning ustiga o‘n»). оди́ннадцать (11), двена́дцать (12), трина́дцать (13) … девятна́дцать (19). 20 — два́дцать.', 'Urg‘u ko‘pincha «-на́дцать» ga tushadi (трина́дцать), faqat оди́ннадцать va четы́рнадцать da boshqacha — ularni eshitib yodlang.'],
          table: [{ a: 'оди́ннадцать', b: '11' }, { a: 'двена́дцать', b: '12' }, { a: 'пятна́дцать', b: '15' }, { a: 'два́дцать', b: '20' }] },
      ],
      cards: [["оди'ннадцать", 'o‘n bir (11)'], ["двена'дцать", 'o‘n ikki (12)'], ["трина'дцать", 'o‘n uch (13)'], ["четы'рнадцать", 'o‘n to‘rt (14)'], ["пятна'дцать", 'o‘n besh (15)'], ["шестна'дцать", 'o‘n olti (16)'], ["семна'дцать", 'o‘n yetti (17)'], ["восемна'дцать", 'o‘n sakkiz (18)'], ["девятна'дцать", 'o‘n to‘qqiz (19)'], ["два'дцать", 'yigirma (20)'], ["Мне два'дцать лет.", 'Men yigirma yoshdaman.'], ["Ей семна'дцать лет.", 'U (ayol) o‘n yetti yoshda.']],
      sentences: [["Мне пятна'дцать лет.", ['Мне', "пятна'дцать", 'лет.'], 'Men o‘n besh yoshdaman.'], ["Ей двена'дцать лет.", ['Ей', "двена'дцать", 'лет.'], 'U (ayol) o‘n ikki yoshda.']],
      dialog: [['A', "Ско'лько вам лет?", 'Necha yoshdasiz?'], ['B', "Мне два'дцать лет. А вам?", 'Men yigirma yoshdaman. Sizga-chi?'], ['A', "Мне девятна'дцать лет.", 'Menga o‘n to‘qqiz yosh.'], ['B', "Хорошо'!", 'Yaxshi!']],
      writing: [['Ruscha «Men yigirma yoshdaman» deb yozing', "Мне два'дцать лет"], ['Ruscha «o‘n besh» deb yozing', "пятна'дцать"], ['Ruscha «U (ayol) o‘n ikki yoshda» deb yozing', "Ей двена'дцать лет"]],
    }),
    mk({
      id: 'ru.u21l2', titleUz: '30 dan 1000 gacha', canDoUz: 'o‘nliklar va yuzliklarni ayta olasiz; 25, 42, 150 kabi murakkab sonlarni tuza olasiz',
      blocks: [
        { title: 'Murakkab sonlar: bog‘lovchisiz', body: ['O‘nliklar: три́дцать (30), со́рок (40), пятьдеся́т (50), шестьдеся́т (60), се́мьдесят (70), во́семьдесят (80), девяно́сто (90). Yuzliklar: сто (100), две́сти (200), три́ста (300).', 'Murakkab son — katta qismdan kichigiga, «va» so‘zisiz: два́дцать пять (25), со́рок два (42), сто пятьдеся́т (150).', 'Yosh: 1 bilan tugasa — год (три́дцать оди́н год), 2–4 bilan — го́да (три́дцать три го́да), qolgan hammasida — лет.'],
          table: [{ a: 'два́дцать пять', b: '25' }, { a: 'со́рок два', b: '42' }, { a: 'сто пятьдеся́т', b: '150' }] },
      ],
      cards: [["три'дцать", 'o‘ttiz (30)'], ["со'рок", 'qirq (40)'], ["пятьдеся'т", 'ellik (50)'], ["шестьдеся'т", 'oltmish (60)'], ["се'мьдесят", 'yetmish (70)'], ["во'семьдесят", 'sakson (80)'], ["девяно'сто", 'to‘qson (90)'], ["две'сти", 'ikki yuz (200)'], ["три'ста", 'uch yuz (300)'], ["два'дцать пять", 'yigirma besh (25)'], ["сто пятьдеся'т", 'bir yuz ellik (150)'], ['год', 'yil; yosh (1 bilan)'], ["Мне три'дцать оди'н год.", 'Men o‘ttiz bir yoshdaman.'], ["Ему' со'рок три го'да.", 'U (erkak) qirq uch yoshda.']],
      sentences: [["Мне три'дцать оди'н год.", ['Мне', "три'дцать", "оди'н", 'год.'], 'Men o‘ttiz bir yoshdaman.'], ["Ему' со'рок пять лет.", ['Ему\'', "со'рок", 'пять', 'лет.'], 'U (erkak) qirq besh yoshda.']],
      dialog: [['A', "Ско'лько сто'ит хлеб?", 'Non qancha turadi?'], ['B', "Со'рок рубле'й.", 'Qirq rubl.'], ['A', "А сок?", 'Sharbat-chi?'], ['B', "Сто пятьдеся'т рубле'й.", 'Bir yuz ellik rubl.'], ['A', "Э'то до'рого!", 'Bu qimmat!']],
      writing: [['Ruscha «yigirma besh» deb yozing', "два'дцать пять"], ['Ruscha «Men o‘ttiz bir yoshdaman» deb yozing', "Мне три'дцать оди'н год"], ['Ruscha «bir yuz ellik» deb yozing', "сто пятьдеся'т"]],
    }),
    mk({
      id: 'ru.u21l3', titleUz: 'Kassada: narx, naqd pul, karta', canDoUz: 'kassada narxni so‘ray olasiz, qanday to‘lashni ayta olasiz va qaytimni tushunasiz',
      blocks: [
        { title: 'Pul va son: rubl va so‘m', body: ['«рубль» sondan keyin o‘zgaradi: 1 → рубль (21 рубль), 2–4 → рубля́ (22 рубля́), 5–20 → рубле́й (25 рубле́й). «Сум» (so‘m) esa o‘zgarmaydi: сто сум, пятьсо́т сум.', 'Ming: ты́сяча (1000), две ты́сячи (2000), пять ты́сяч (5000). Kassir odatda so‘raydi: «Ка́рта и́ли нали́чные?» (Karta yoki naqd?).'] },
      ],
      cards: [["ка'сса", 'kassa'], ['чек', 'chek'], ["сда'ча", 'qaytim'], ["нали'чные", 'naqd pul'], ["ка'рта", 'bank kartasi'], ["и'ли", 'yoki'], ['вот', 'mana'], ["две ты'сячи", 'ikki ming (2000)'], ["пять ты'сяч", 'besh ming (5000)'], ["Ско'лько с меня'?", 'Qancha to‘layman?'], ["Ка'рта и'ли нали'чные?", 'Karta yoki naqd?'], ["Вот сда'ча и чек.", 'Mana qaytim va chek.']],
      sentences: [["Хлеб сто'ит со'рок рубле'й.", ['Хлеб', "сто'ит", "со'рок", "рубле'й."], 'Non qirq rubl turadi.'], ["Вот две ты'сячи сум.", ['Вот', 'две', "ты'сячи", 'сум.'], 'Mana ikki ming so‘m.']],
      dialog: [['A', "Ско'лько с меня'?", 'Qancha to‘layman?'], ['B', "Две'сти пятьдеся'т рубле'й. Ка'рта и'ли нали'чные?", 'Ikki yuz ellik rubl. Karta yoki naqd?'], ['A', "Нали'чные. Вот пятьсо'т.", 'Naqd. Mana besh yuz.'], ['B', "Вот сда'ча и чек.", 'Mana qaytim va chek.'], ['A', "Спаси'бо!", 'Rahmat!']],
      writing: [['Ruscha «Qancha to‘layman?» deb yozing', "Ско'лько с меня'"], ['Ruscha «Karta yoki naqd?» deb yozing', "Ка'рта и'ли нали'чные"], ['Ruscha «Mana qaytim va chek» deb yozing', "Вот сда'ча и чек"]],
    }),
  ],
};
