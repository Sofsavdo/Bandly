import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT47: LangModule = {
  id: 'ru.u47', titleUz: '46-unit: Sabab, qarama-qarshilik va natija', descUz: 'так как, поэ́тому, из-за; хотя́, несмотря́ на; так …, что.',
  lessons: [
    mk({
      id: 'ru.u47l1', titleUz: 'Sabab: так как, поэ́тому, из-за', canDoUz: 'sabab va oqibatni bog‘lab ayta olasiz',
      blocks: [{ title: 'Sabab so‘zlari', body: ['так как = “…gani uchun” (gap boshida ham keladi): Так как шёл дождь, мы оста́лись до́ма. поэ́тому = “shuning uchun”: Я заболе́л, поэ́тому не пришёл.', 'из-за + qaratqich = “… tufayli” (salbiy sabab): Рейс отмени́ли из-за пого́ды.'] }],
      cards: [["так как", 'chunki, …gani uchun'], ["шёл дождь", 'yomg‘ir yog‘di'], ["оста'лись", 'qoldik'], ["до'ма", 'uyda'], ["Так как шёл дождь, мы оста'лись до'ма.", 'Yomg‘ir yog‘gani uchun uyda qoldik.'], ["поэ'тому", 'shuning uchun'], ["заболе'л", 'kasal bo‘lib qoldim (erkak)'], ["Я заболе'л, поэ'тому не пришёл.", 'Kasal bo‘lib qoldim, shuning uchun kelmadim.'], ["из-за", '… tufayli'], ["пого'ды", 'ob-havo (qaratqich)'], ["рейс", 'reys'], ["отмени'ли", 'bekor qilishdi'], ["Рейс отмени'ли из-за пого'ды.", 'Reys ob-havo tufayli bekor qilindi.']],
      sentences: [["Я заболе'л, поэ'тому не пришёл.", ["Я", "заболе'л,", "поэ'тому", "не", "пришёл."], 'Kasal bo‘lib qoldim, shuning uchun kelmadim.'], ["Рейс отмени'ли из-за пого'ды.", ["Рейс", "отмени'ли", "из-за", "пого'ды."], 'Reys ob-havo tufayli bekor qilindi.']],
      dialog: [['A', "Почему' ты не пришёл?", 'Nega kelmading?'], ['B', "Я заболе'л, поэ'тому не пришёл.", 'Kasal bo‘lib qoldim, shuning uchun kelmadim.'], ['A', "А рейс?", 'Reys-chi?'], ['B', "Рейс отмени'ли из-за пого'ды.", 'Reys ob-havo tufayli bekor qilindi.']],
      writing: [['Ruscha «Kasal bo‘lib qoldim shuning uchun kelmadim» deb yozing', "Я заболе'л, поэ'тому не пришёл"], ['Ruscha «Reys ob-havo tufayli bekor qilindi» deb yozing', "Рейс отмени'ли из-за пого'ды"]],
    }),
    mk({
      id: 'ru.u47l2', titleUz: 'Qaramay: хотя́, несмотря́ на', canDoUz: 'kutilmagan natijani ayta olasiz',
      blocks: [{ title: 'хотя́ / несмотря́ на / всё равно́', body: ['хотя́ = “garchi …sa ham”: Хотя́ бы́ло хо́лодно, мы пошли́ гуля́ть. несмотря́ на + tushum = “…ga qaramay”: Несмотря́ на дождь, он пришёл.', 'всё равно́ = “baribir”: Я уста́л, но всё равно́ рабо́таю.'] }],
      cards: [["хотя'", 'garchi'], ["хо'лодно", 'sovuq'], ["пошли'", 'bordik'], ["гуля'ть", 'sayr qilmoq'], ["Хотя' бы'ло хо'лодно, мы пошли' гуля'ть.", 'Sovuq bo‘lsa ham sayrga chiqdik.'], ["несмотря' на", '… ga qaramay'], ["Несмотря' на дождь, он пришёл.", 'Yomg‘irga qaramay u keldi.'], ["ма'ло", 'kam'], ["Он мно'го рабо'тает, но ма'ло получа'ет.", 'U ko‘p ishlaydi, lekin kam oladi.'], ["всё равно'", 'baribir'], ["уста'л", 'charchadim (erkak)'], ["Я уста'л, но всё равно' рабо'таю.", 'Charchadim, lekin baribir ishlayapman.'], ["Ты уста'л?", 'Charchadingmi?']],
      sentences: [["Несмотря' на дождь, он пришёл.", ["Несмотря'", "на", "дождь,", "он", "пришёл."], 'Yomg‘irga qaramay u keldi.'], ["Я уста'л, но всё равно' рабо'таю.", ["Я", "уста'л,", "но", "всё", "равно'", "рабо'таю."], 'Charchadim, lekin baribir ishlayapman.']],
      dialog: [['A', "Вчера' бы'ло хо'лодно.", 'Kecha sovuq edi.'], ['B', "Да, но мы всё равно' пошли' гуля'ть.", 'Ha, lekin baribir sayrga chiqdik.'], ['A', "Ты уста'л?", 'Charchadingmi?'], ['B', "Я уста'л, но всё равно' рабо'таю.", 'Charchadim, lekin baribir ishlayapman.']],
      writing: [['Ruscha «Yomg‘irga qaramay u keldi» deb yozing', "Несмотря' на дождь, он пришёл"], ['Ruscha «Charchadim lekin baribir ishlayapman» deb yozing', "Я уста'л, но всё равно' рабо'таю"]],
    }),
    mk({
      id: 'ru.u47l3', titleUz: 'Natija: так …, что', canDoUz: 'sabab va uning natijasini bitta gapda ayta olasiz',
      blocks: [{ title: 'так … что / в результа́те', body: ['так + sifat/ravish + что = “shunchalik …ki”: Я так уста́л, что сра́зу усну́л — Shunchalik charchadimki, darhol uxlab qoldim.', 'Xulosa: в результа́те — natijada: В результа́те мы всё сде́лали.'] }],
      cards: [["так", 'shunday, shunchalik'], ["сра'зу", 'darhol'], ["усну'л", 'uxlab qoldim (erkak)'], ["Я так уста'л, что сра'зу усну'л.", 'Shunchalik charchadimki, darhol uxlab qoldim.'], ["жа'рко", 'issiq'], ["вы'шли", 'chiqdik'], ["Бы'ло так жа'рко, что мы не вы'шли.", 'Shunchalik issiq ediki, chiqmadik.'], ["в результа'те", 'natijada'], ["сде'лали", 'qildik'], ["В результа'те мы всё сде'лали.", 'Natijada hammasini qildik.'], ["Почему' ты не позвони'л?", 'Nega qo‘ng‘iroq qilmading?']],
      sentences: [["Я так уста'л, что сра'зу усну'л.", ["Я", "так", "уста'л,", "что", "сра'зу", "усну'л."], 'Shunchalik charchadimki, darhol uxlab qoldim.'], ["В результа'те мы всё сде'лали.", ["В", "результа'те", "мы", "всё", "сде'лали."], 'Natijada hammasini qildik.']],
      dialog: [['A', "Почему' ты не позвони'л?", 'Nega qo‘ng‘iroq qilmading?'], ['B', "Я так уста'л, что сра'зу усну'л.", 'Shunchalik charchadimki, darhol uxlab qoldim.'], ['A', "А рабо'та?", 'Ish-chi?'], ['B', "В результа'те мы всё сде'лали.", 'Natijada hammasini qildik.']],
      writing: [['Ruscha «Shunchalik charchadimki darhol uxlab qoldim» deb yozing', "Я так уста'л, что сра'зу усну'л"], ['Ruscha «Natijada hammasini qildik» deb yozing', "В результа'те мы всё сде'лали"]],
    }),
  ],
};
