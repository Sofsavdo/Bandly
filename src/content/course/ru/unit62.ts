import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT62: LangModule = {
  id: 'ru.u62', titleUz: '62-unit: Jamiyat va yangiliklar (B2)', descUz: 'Demografiya, narxlar oshishi va ekologiya: sabab, natija va fikr.',
  lessons: [
    mk({
      id: 'ru.u62l1', titleUz: 'Mehnat migratsiyasi va demografiya', canDoUz: 'jamiyatdagi o‘zgarishni sabab va natijasi bilan tushuntira olasiz',
      blocks: [{ title: 'Демогра́фия', body: ['рожда́емость — tug‘ilish darajasi, населе́ние — aholi, не хвата́ет рабо́тников — ishchilar yetishmaydi.', 'Рожда́емость па́дает, поэ́тому в стране́ не хвата́ет рабо́тников — Tug‘ilish kamaymoqda, shuning uchun mamlakatda ishchilar yetishmaydi.'] }],
      cards: [["тепе'рь", 'endi'], ["рожда'емость", 'tug‘ilish darajasi'], ["па'дает", 'pasaymoqda'], ["Рожда'емость па'дает.", 'Tug‘ilish darajasi pasaymoqda.'], ["населе'ние", 'aholi'], ["Населе'ние стари'т.", 'Aholi qarimoqda.'], ["стари'т", 'qarimoqda'], ["не хвата'ет", 'yetishmaydi'], ["рабо'тников", 'ishchilar (qaratqich)'], ["В стране' не хвата'ет рабо'тников.", 'Mamlakatda ishchilar yetishmaydi.'], ["в стране'", 'mamlakatda'], ["мигра'нты", 'migrantlar'], ["Поэ'тому нужны' мигра'нты.", 'Shuning uchun migrantlar kerak.']],
      sentences: [["Рожда'емость па'дает.", ["Рожда'емость", "па'дает."], 'Tug‘ilish darajasi pasaymoqda.'], ["В стране' не хвата'ет рабо'тников.", ["В", "стране'", "не", "хвата'ет", "рабо'тников."], 'Mamlakatda ishchilar yetishmaydi.']],
      dialog: [['A', "Почему' в стране' не хвата'ет рабо'тников?", 'Nega mamlakatda ishchilar yetishmaydi?'], ['B', "Рожда'емость па'дает, и населе'ние стари'т.", 'Tug‘ilish pasaymoqda va aholi qarimoqda.'], ['A', "И что тепе'рь?", 'Endi nima bo‘ladi?'], ['B', "Поэ'тому нужны' мигра'нты.", 'Shuning uchun migrantlar kerak.']],
      writing: [['Ruscha «Tug‘ilish darajasi pasaymoqda» deb yozing', "Рожда'емость па'дает"], ['Ruscha «Mamlakatda ishchilar yetishmaydi» deb yozing', "В стране' не хвата'ет рабо'тников"]],
    }),
    mk({
      id: 'ru.u62l2', titleUz: 'Narxlar va hayot', canDoUz: 'iqtisodiy yangilikni o‘z hayotingizga bog‘lab gapira olasiz',
      blocks: [{ title: 'Инфля́ция', body: ['Це́ны расту́т — Narxlar oshmoqda. Жизнь дорожа́ет — Hayot qimmatlashmoqda. Приходи́тся эконо́мить — Tejashga majburmiz.', 'Аре́нда подорожа́ла на де́сять проце́нтов — Ijara o‘n foizga qimmatladi.'] }],
      cards: [["расту'т", 'oshmoqda'], ["Це'ны расту'т.", 'Narxlar oshmoqda.'], ["дорожа'ет", 'qimmatlashmoqda'], ["Жизнь дорожа'ет.", 'Hayot qimmatlashmoqda.'], ["эконо'мить", 'tejamoq'], ["Прихо'дится эконо'мить.", 'Tejashga majburmiz.'], ["аре'нда", 'ijara'], ["подорожа'ла", 'qimmatladi'], ["на де'сять проце'нтов", 'o‘n foizga'], ["Аре'нда подорожа'ла на де'сять проце'нтов.", 'Ijara o‘n foizga qimmatladi.'], ["Как сейча'с жизнь?", 'Hozir hayot qanday?']],
      sentences: [["Це'ны расту'т.", ["Це'ны", "расту'т."], 'Narxlar oshmoqda.'], ["Прихо'дится эконо'мить.", ["Прихо'дится", "эконо'мить."], 'Tejashga majburmiz.']],
      dialog: [['A', "Как сейча'с жизнь?", 'Hozir hayot qanday?'], ['B', "Це'ны расту'т, жизнь дорожа'ет.", 'Narxlar oshmoqda, hayot qimmatlashmoqda.'], ['A', "А аре'нда?", 'Ijara-chi?'], ['B', "Аре'нда подорожа'ла на де'сять проце'нтов. Прихо'дится эконо'мить.", 'Ijara o‘n foizga qimmatladi. Tejashga majburmiz.']],
      writing: [['Ruscha «Narxlar oshmoqda» deb yozing', "Це'ны расту'т"], ['Ruscha «Tejashga majburmiz» deb yozing', "Прихо'дится эконо'мить"]],
    }),
    mk({
      id: 'ru.u62l3', titleUz: 'Ekologiya', canDoUz: 'ekologik muammo va kundalik yechimlarni ayta olasiz',
      blocks: [{ title: 'Эколо́гия', body: ['загрязне́ние — ifloslanish, му́сор — chiqindi, сортирова́ть му́сор — chiqindini saralamoq, пла́стик — plastik.', 'Ка́ждый мо́жет помо́чь приро́де — Har kim tabiatga yordam bera oladi.'] }],
      cards: [["Пра'вильно.", 'To‘g‘ri.'], ["эколо'гия", 'ekologiya'], ["загрязне'ние", 'ifloslanish'], ["Загрязне'ние э'то серьёзная пробле'ма.", 'Ifloslanish — jiddiy muammo.'], ["серьёзная", 'jiddiy (ayol)'], ["му'сор", 'chiqindi'], ["сортирова'ть", 'saralamoq'], ["На'до сортирова'ть му'сор.", 'Chiqindini saralash kerak.'], ["пла'стик", 'plastik'], ["Ну'жно ме'ньше испо'льзовать пла'стик.", 'Plastikni kamroq ishlatish kerak.'], ["ме'ньше", 'kamroq'], ["испо'льзовать", 'ishlatmoq'], ["Ка'ждый мо'жет помо'чь приро'де.", 'Har kim tabiatga yordam bera oladi.'], ["приро'де", 'tabiatga']],
      sentences: [["На'до сортирова'ть му'сор.", ["На'до", "сортирова'ть", "му'сор."], 'Chiqindini saralash kerak.'], ["Ка'ждый мо'жет помо'чь приро'де.", ["Ка'ждый", "мо'жет", "помо'чь", "приро'де."], 'Har kim tabiatga yordam bera oladi.']],
      dialog: [['A', "Загрязне'ние э'то серьёзная пробле'ма.", 'Ifloslanish — jiddiy muammo.'], ['B', "Да. На'до сортирова'ть му'сор.", 'Ha. Chiqindini saralash kerak.'], ['A', "И ну'жно ме'ньше испо'льзовать пла'стик.", 'Plastikni ham kamroq ishlatish kerak.'], ['B', "Пра'вильно. Ка'ждый мо'жет помо'чь приро'де.", 'To‘g‘ri. Har kim tabiatga yordam bera oladi.']],
      writing: [['Ruscha «Chiqindini saralash kerak» deb yozing', "На'до сортирова'ть му'сор"], ['Ruscha «Har kim tabiatga yordam bera oladi» deb yozing', "Ка'ждый мо'жет помо'чь приро'де"]],
    }),
  ],
};
