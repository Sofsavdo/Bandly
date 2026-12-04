import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT54: LangModule = {
  id: 'ru.u54', titleUz: '54-unit: Ravishdosh: де́лая, сде́лав', descUz: 'Ikki harakatni bitta gapda bog‘lash: bir vaqtda (де́лая) va ketma-ket (сде́лав).',
  lessons: [
    mk({
      id: 'ru.u54l1', titleUz: 'Bir vaqtda: чита́я, слу́шая', canDoUz: 'bir vaqtda bajarilgan ikki harakatni ayta olasiz',
      blocks: [{ title: 'Tugallanmagan harakat: -я / -а', body: ['Tugallanmagan fe’l + -я/-а = “…ib, …a turib”: чита́ть → чита́я, слу́шать → слу́шая. Чита́я кни́гу, я пил чай — Kitob o‘qib, choy ichdim.', 'Ega ikkala harakatda bir xil bo‘lishi kerak.'] }],
      cards: [["чита'я", 'o‘qib, o‘qiy turib'], ["Чита'я кни'гу, я пил чай.", 'Kitob o‘qib, choy ichdim.'], ["пил", 'ichdi (erkak)'], ["слу'шая", 'tinglab'], ["Слу'шая му'зыку, я рабо'таю.", 'Musiqa tinglab ishlayman.'], ["му'зыку", 'musiqani'], ["улыба'ясь", 'jilmayib'], ["Она' говори'ла, улыба'ясь.", 'U jilmayib gapirdi.'], ["говори'ла", 'gapirdi (ayol)'], ["возвраща'ясь", 'qaytayotib'], ["Возвраща'ясь домо'й, я зашёл в магази'н.", 'Uyga qaytayotib do‘konga kirdim.'], ["зашёл", 'kirib o‘tdi (erkak)'], ["Как ты у'чишь слова'?", 'So‘zlarni qanday o‘rganasan?'], ["Я учу' слова', слу'шая пе'сни.", 'Qo‘shiq tinglab so‘z o‘rganaman.'], ["пе'сни", 'qo‘shiqlar']],
      sentences: [["Чита'я кни'гу, я пил чай.", ["Чита'я", "кни'гу,", "я", "пил", "чай."], 'Kitob o‘qib, choy ichdim.'], ["Слу'шая му'зыку, я рабо'таю.", ["Слу'шая", "му'зыку,", "я", "рабо'таю."], 'Musiqa tinglab ishlayman.']],
      dialog: [['A', "Как ты у'чишь слова'?", 'So‘zlarni qanday o‘rganasan?'], ['B', "Я учу' слова', слу'шая пе'сни.", 'Qo‘shiq tinglab so‘z o‘rganaman.'], ['A', "А вчера' что ты де'лал?", 'Kecha nima qilding?'], ['B', "Возвраща'ясь домо'й, я зашёл в магази'н.", 'Uyga qaytayotib do‘konga kirdim.']],
      writing: [['Ruscha «Musiqa tinglab ishlayman» deb yozing', "Слу'шая му'зыку, я рабо'таю"], ['Ruscha «Kitob o‘qib, choy ichdim» deb yozing', "Чита'я кни'гу, я пил чай"]],
    }),
    mk({
      id: 'ru.u54l2', titleUz: 'Ketma-ket: сде́лав, зако́нчив', canDoUz: 'bir harakat tugagach ikkinchisi bo‘lganini ayta olasiz',
      blocks: [{ title: 'Tugallangan harakat: -в / -вшись', body: ['Tugallangan fe’l + -в = “…gach, …ib bo‘lib”: сде́лать → сде́лав, зако́нчить → зако́нчив. Зако́нчив рабо́ту, я пошёл домо́й — Ishni tugatib, uyga ketdim.', '-ся fe’llarda -вшись: верну́ться → верну́вшись.'] }],
      cards: [["сде'лав", 'qilib bo‘lib'], ["Сде'лав уро'ки, он пошёл гуля'ть.", 'Darslarini qilib bo‘lib, sayrga chiqdi.'], ["уро'ки", 'darslar, uy vazifasi'], ["зако'нчив", 'tugatib'], ["Зако'нчив рабо'ту, я пошёл домо'й.", 'Ishni tugatib, uyga ketdim.'], ["получи'в", 'olib'], ["Получи'в зарпла'ту, я отпра'вил де'ньги семье'.", 'Maoshni olib, oilamga pul yubordim.'], ["отпра'вил", 'yubordi'], ["семье'", 'oilaga'], ["верну'вшись", 'qaytib kelib'], ["Верну'вшись домо'й, я сра'зу позвони'л ма'ме.", 'Uyga qaytib, darhol onamga qo‘ng‘iroq qildim.'], ["Что ты сде'лал с зарпла'той?", 'Maoshni nima qilding?'], ["зарпла'той", 'maosh bilan']],
      sentences: [["Зако'нчив рабо'ту, я пошёл домо'й.", ["Зако'нчив", "рабо'ту,", "я", "пошёл", "домо'й."], 'Ishni tugatib, uyga ketdim.'], ["Получи'в зарпла'ту, я отпра'вил де'ньги семье'.", ["Получи'в", "зарпла'ту,", "я", "отпра'вил", "де'ньги", "семье'."], 'Maoshni olib, oilamga pul yubordim.']],
      dialog: [['A', "Что ты сде'лал с зарпла'той?", 'Maoshni nima qilding?'], ['B', "Получи'в зарпла'ту, я отпра'вил де'ньги семье'.", 'Maoshni olib, oilamga pul yubordim.'], ['A', "А пото'м?", 'Keyin-chi?'], ['B', "Верну'вшись домо'й, я сра'зу позвони'л ма'ме.", 'Uyga qaytib, darhol onamga qo‘ng‘iroq qildim.']],
      writing: [['Ruscha «Ishni tugatib, uyga ketdim» deb yozing', "Зако'нчив рабо'ту, я пошёл домо'й"], ['Ruscha «Maoshni olib, oilamga pul yubordim» deb yozing', "Получи'в зарпла'ту, я отпра'вил де'ньги семье'"]],
    }),
    mk({
      id: 'ru.u54l3', titleUz: 'Inkor: не зная, не сказа́в', canDoUz: 'biror narsani qilmasdan boshqa ish qilganini ayta olasiz',
      blocks: [{ title: 'не + ravishdosh', body: ['не зна́я — bilmasdan, не сказа́в — aytmasdan: Он ушёл, не сказа́в ни сло́ва — U bir og‘iz so‘z aytmasdan ketdi.', 'Maslahat: Не чита́я догово́р, не подпи́сывайте его́ — Shartnomani o‘qimasdan imzolamang.'] }],
      cards: [["не зна'я", 'bilmasdan'], ["Не зна'я языка', тру'дно найти' рабо'ту.", 'Til bilmasdan ish topish qiyin.'], ["найти'", 'topmoq'], ["не сказа'в", 'aytmasdan'], ["ушёл", 'ketdi (erkak)'], ["ни сло'ва", 'bir og‘iz ham so‘z'], ["Он ушёл, не сказа'в ни сло'ва.", 'U bir og‘iz so‘z aytmasdan ketdi.'], ["догово'р", 'shartnoma'], ["подпи'сывайте", 'imzolang'], ["Не чита'я догово'р, не подпи'сывайте его'.", 'Shartnomani o‘qimasdan imzolamang.'], ["Мне да'ли догово'р.", 'Menga shartnoma berishdi.'], ["Почему' он ушёл?", 'Nega u ketdi?']],
      sentences: [["Он ушёл, не сказа'в ни сло'ва.", ["Он", "ушёл,", "не", "сказа'в", "ни", "сло'ва."], 'U bir og‘iz so‘z aytmasdan ketdi.'], ["Не зна'я языка', тру'дно найти' рабо'ту.", ["Не", "зна'я", "языка',", "тру'дно", "найти'", "рабо'ту."], 'Til bilmasdan ish topish qiyin.']],
      dialog: [['A', "Почему' он ушёл?", 'Nega u ketdi?'], ['B', "Не зна'ю. Он ушёл, не сказа'в ни сло'ва.", 'Bilmayman. U bir og‘iz so‘z aytmasdan ketdi.'], ['A', "Мне да'ли догово'р.", 'Menga shartnoma berishdi.'], ['B', "Не чита'я догово'р, не подпи'сывайте его'.", 'Shartnomani o‘qimasdan imzolamang.']],
      writing: [['Ruscha «U bir og‘iz so‘z aytmasdan ketdi» deb yozing', "Он ушёл, не сказа'в ни сло'ва"], ['Ruscha «Til bilmasdan ish topish qiyin» deb yozing', "Не зна'я языка', тру'дно найти' рабо'ту"]],
    }),
  ],
};
