import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT31: LangModule = {
  id: 'ru.u31', titleUz: '39-unit: Tartib sonlar va sanalar', descUz: 'Birinchi, ikkinchi, uchinchi…; oylar va sana: «Какое сегодня число?», «Я родился пятого апреля».', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u31l1', titleUz: 'Первый, второй, третий…', canDoUz: 'tartib sonlarni ayta olasiz (первый, второй … десятый) va «qaysi qavat?» deb so‘ray olasiz',
      blocks: [
        { title: 'Tartib son — sifat kabi o‘zgaradi', body: ['пе́рвый (1-chi), второ́й (2-chi), тре́тий (3-chi), четвёртый (4-chi), пя́тый (5-chi), шесто́й (6-chi), седьмо́й (7-chi), восьмо́й (8-chi), девя́тый (9-chi), деся́тый (10-chi).', 'Ular sifat kabi jinsga moslashadi: пе́рвый день, пе́рвая неде́ля, пе́рвое ма́я. «Qayerda?» da: на тре́тьем этаже́ (uchinchi qavatda). Savol: На како́м этаже́?'],
          table: [{ a: 'пе́рвый день', b: 'birinchi kun', c: 'он' }, { a: 'пе́рвая неде́ля', b: 'birinchi hafta', c: 'она́' }, { a: 'пе́рвое ма́я', b: '1-may', c: 'оно́' }] },
      ],
      cards: [["пе'рвый", '1-chi'], ["второ'й", '2-chi'], ["тре'тий", '3-chi'], ["четвёртый", '4-chi'], ["пя'тый", '5-chi'], ["шесто'й", '6-chi'], ["седьмо'й", '7-chi'], ["восьмо'й", '8-chi'], ["девя'тый", '9-chi'], ["деся'тый", '10-chi'], ["Э'то мой пе'рвый день на рабо'те.", 'Bu ishdagi mening birinchi kunim.'], ["На како'м этаже' вы живёте?", 'Siz nechanchi qavatda yashaysiz?'], ["Я живу' на тре'тьем этаже'.", 'Men uchinchi qavatda yashayman.']],
      sentences: [["Э'то мой пе'рвый день.", ["Э'то", 'мой', "пе'рвый", 'день.'], 'Bu mening birinchi kunim.'], ["Я живу' на тре'тьем этаже'.", ['Я', "живу'", 'на', "тре'тьем", "этаже'."], 'Men uchinchi qavatda yashayman.']],
      dialog: [['A', "На како'м этаже' вы живёте?", 'Siz nechanchi qavatda yashaysiz?'], ['B', "Я живу' на тре'тьем этаже'. А вы?", 'Men uchinchi qavatda yashayman. Siz-chi?'], ['A', "Я на пе'рвом. Э'то мой пе'рвый день здесь.", 'Men birinchisida. Bu yerda mening birinchi kunim.'], ['B', "Прия'тно!", 'Xursandman!']],
      writing: [['Ruscha «Men uchinchi qavatda yashayman» deb yozing', "Я живу' на тре'тьем этаже'"], ['Ruscha «Siz nechanchi qavatda yashaysiz?» deb yozing', "На како'м этаже' вы живёте"], ['Ruscha «birinchi kun» deb yozing', "пе'рвый день"]],
    }),
    mk({
      id: 'ru.u31l2', titleUz: 'Oylar: января, февраля, марта…', canDoUz: 'oylarni sana uchun to‘g‘ri shaklda (…ning) ayta olasiz: пя́того ма́я, второ́го апре́ля',
      blocks: [
        { title: 'Sanada oy -a/-я bilan keladi', body: ['Sanani aytganda oy nomi qaratqich shaklida bo‘ladi: пя́тое ма́я (5-may), пе́рвое сентября́ (1-sentabr). Quyidagilarni yodlab oling: января́, февраля́, ма́рта, апре́ля, ма́я, ию́ня, ию́ля, а́вгуста, сентября́, октября́, ноября́, декабря́.', 'Sana «Qachon?» savoliga javob bo‘lsa, tartib son ham -ого bilan tugaydi: Я родился́ пя́того апре́ля. (Men 5-aprelda tug‘ilganman.)'] },
      ],
      cards: [["января'", 'yanvar (sanada)'], ["февраля'", 'fevral'], ["ма'рта", 'mart'], ["апре'ля", 'aprel'], ["ма'я", 'may'], ["ию'ня", 'iyun'], ["ию'ля", 'iyul'], ["а'вгуста", 'avgust'], ["сентября'", 'sentabr'], ["октября'", 'oktabr'], ["ноября'", 'noyabr'], ["декабря'", 'dekabr'], ["пя'тое ма'я", '5-may'], ["пе'рвое сентября'", '1-sentabr'], ["пя'того апре'ля", '5-aprelda']],
      sentences: [["Сего'дня пя'тое ма'я.", ['Сего\'дня', "пя'тое", "ма'я."], 'Bugun 5-may.'], ["Я родился' пя'того апре'ля.", ['Я', "родился'", "пя'того", "апре'ля."], 'Men 5-aprelda tug‘ilganman.']],
      dialog: [['A', "Когда' ваш день рожде'ния?", 'Tug‘ilgan kuningiz qachon?'], ['B', "Мой день рожде'ния — пе'рвое сентября'.", 'Mening tug‘ilgan kunim — 1-sentabr.'], ['A', "А я родила'сь пя'того апре'ля.", 'Men esa 5-aprelda tug‘ilganman.'], ['B', "О, ско'ро!", 'Oh, yaqinda!']],
      writing: [['Ruscha «Bugun 5-may» deb yozing', "Сего'дня пя'тое ма'я"], ['Ruscha «Mening tug‘ilgan kunim — 1-sentabr» deb yozing', "Мой день рожде'ния - пе'рвое сентября'"], ['Ruscha «oktabr» (sanada) deb yozing', "октября'"]],
    }),
    mk({
      id: 'ru.u31l3', titleUz: 'Какое сегодня число?', canDoUz: 'sanani so‘ray olasiz va aytasiz: Како́е сего́дня число́? — Сего́дня два́дцать пе́рвое декабря́',
      blocks: [
        { title: 'Sana: ikki xonali tartib son', body: ['Како́е сего́дня число́? — Сего́дня ... Ikki xonali sanada faqat oxirgi son tartib bo‘ladi: два́дцать пе́рвое (21-chi), два́дцать пя́тое (25-chi); 20 va 30 — два́дцатое, три́дцатое.', '«Qachon?» da oxiri -ого: пе́рвого, второ́го, тре́тьего, пя́того, два́дцатого. Ish shartnomasi, viza va chipta sanalari uchun bu juda muhim.'] },
      ],
      cards: [["число'", 'son; sana'], ["два'дцатое", '20-chi (sana)'], ["два'дцать пе'рвое", '21-chi (sana)'], ["три'дцатое", '30-chi (sana)'], ["Како'е сего'дня число'?", 'Bugun nechanchi sana?'], ["Сего'дня два'дцать пе'рвое декабря'.", 'Bugun 21-dekabr.'], ["Мой о'тпуск - пе'рвого ию'ля.", 'Mening ta’tilim — 1-iyulda.'], ["Приём - пя'того ма'рта.", 'Qabul — 5-martda.']],
      sentences: [["Како'е сего'дня число'?", ["Како'е", "сего'дня", "число'?"], 'Bugun nechanchi sana?'], ["Сего'дня два'дцать пе'рвое декабря'.", ["Сего'дня", "два'дцать", "пе'рвое", "декабря'."], 'Bugun 21-dekabr.']],
      dialog: [['A', "Скажи'те, како'е сего'дня число'?", 'Ayting-chi, bugun nechanchi sana?'], ['B', "Сего'дня два'дцать пе'рвое декабря'.", 'Bugun 21-dekabr.'], ['A', "А когда' мой приём?", 'Mening qabulim qachon?'], ['B', "Пя'того ма'рта, в пять часо'в.", '5-martda, soat beshda.']],
      writing: [['Ruscha «Bugun nechanchi sana?» deb yozing', "Како'е сего'дня число'"], ['Ruscha «Bugun 21-dekabr» deb yozing', "Сего'дня два'дцать пе'рвое декабря'"], ['Ruscha «5-martda» deb yozing', "пя'того ма'рта"]],
    }),
  ],
};
