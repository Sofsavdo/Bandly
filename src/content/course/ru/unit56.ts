import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT56: LangModule = {
  id: 'ru.u56', titleUz: '56-unit: Murakkab bog‘lovchilar', descUz: 'несмотря́ на то что, в то вре́мя как, благодаря́ тому́ что, для того́ что́бы, е́сли бы не.',
  lessons: [
    mk({
      id: 'ru.u56l1', titleUz: 'несмотря́ на то что; в то вре́мя как', canDoUz: 'qarama-qarshi holatlarni bitta gapda bog‘lay olasiz',
      blocks: [{ title: 'Qarama-qarshilik', body: ['несмотря́ на то что = “…ga qaramay”: Несмотря́ на то что бы́ло по́здно, он пришёл — Kech bo‘lishiga qaramay u keldi.', 'в то вре́мя как = “…sa, … esa”: Я рабо́таю, в то вре́мя как брат у́чится — Men ishlayman, akam esa o‘qiydi.'] }],
      cards: [["несмотря' на то что", '…ga qaramay'], ["по'здно", 'kech'], ["Несмотря' на то что бы'ло по'здно, он пришёл.", 'Kech bo‘lishiga qaramay u keldi.'], ["в то вре'мя как", '…sa, … esa'], ["у'чится", 'o‘qiydi'], ["Я рабо'таю, в то вре'мя как брат у'чится.", 'Men ishlayman, akam esa o‘qiydi.'], ["хотя' и", 'garchi … bo‘lsa ham'], ["Хотя' рабо'та тру'дная, она' мне нра'вится.", 'Ish qiyin bo‘lsa ham, menga yoqadi.'], ["тру'дная", 'qiyin (ayol)'], ["нра'вится", 'yoqadi'], ["Он пришёл вчера'?", 'U kecha keldimi?'], ["Как тебе' но'вая рабо'та?", 'Yangi ish senga qanday?']],
      sentences: [["Несмотря' на то что бы'ло по'здно, он пришёл.", ["Несмотря'", "на", "то", "что", "бы'ло", "по'здно,", "он", "пришёл."], 'Kech bo‘lishiga qaramay u keldi.'], ["Я рабо'таю, в то вре'мя как брат у'чится.", ["Я", "рабо'таю,", "в", "то", "вре'мя", "как", "брат", "у'чится."], 'Men ishlayman, akam esa o‘qiydi.']],
      dialog: [['A', "Он пришёл вчера'?", 'U kecha keldimi?'], ['B', "Да. Несмотря' на то что бы'ло по'здно, он пришёл.", 'Ha. Kech bo‘lishiga qaramay u keldi.'], ['A', "Как тебе' но'вая рабо'та?", 'Yangi ish senga qanday?'], ['B', "Хотя' рабо'та тру'дная, она' мне нра'вится.", 'Ish qiyin bo‘lsa ham, menga yoqadi.']],
      writing: [['Ruscha «Kech bo‘lishiga qaramay u keldi» deb yozing', "Несмотря' на то что бы'ло по'здно, он пришёл"], ['Ruscha «Ish qiyin bo‘lsa ham, menga yoqadi» deb yozing', "Хотя' рабо'та тру'дная, она' мне нра'вится"]],
    }),
    mk({
      id: 'ru.u56l2', titleUz: 'благодаря́ тому́ что; из-за того́ что', canDoUz: 'ijobiy va salbiy sababni farqlab ayta olasiz',
      blocks: [{ title: 'Sabab', body: ['благодаря́ (ijobiy) = “… sharofati bilan”: Благодаря́ тому́ что я учи́л ру́сский, я нашёл рабо́ту.', 'из-за (salbiy) = “… tufayli”: Из-за того́ что шёл снег, по́езд опозда́л — Qor yoqqani tufayli poyezd kechikdi.'] }],
      cards: [["благодаря'", '… sharofati bilan'], ["благодаря' тому' что", '…gani sharofati bilan'], ["нашёл", 'topdi (erkak)'], ["Благодаря' тому' что я учи'л ру'сский, я нашёл рабо'ту.", 'Rus tilini o‘rgangan sharofati bilan ish topdim.'], ["учи'л", 'o‘rgandi (erkak)'], ["из-за того' что", '…gani tufayli'], ["шёл снег", 'qor yog‘di'], ["опозда'л", 'kechikdi'], ["Из-за того' что шёл снег, по'езд опозда'л.", 'Qor yoqqani tufayli poyezd kechikdi.'], ["по'езд", 'poyezd'], ["Как ты нашёл рабо'ту?", 'Ishni qanday topding?'], ["Почему' по'езд опозда'л?", 'Poyezd nega kechikdi?']],
      sentences: [["Из-за того' что шёл снег, по'езд опозда'л.", ["Из-за", "того'", "что", "шёл", "снег,", "по'езд", "опозда'л."], 'Qor yoqqani tufayli poyezd kechikdi.'], ["Благодаря' тому' что я учи'л ру'сский, я нашёл рабо'ту.", ["Благодаря'", "тому'", "что", "я", "учи'л", "ру'сский,", "я", "нашёл", "рабо'ту."], 'Rus tilini o‘rgangan sharofati bilan ish topdim.']],
      dialog: [['A', "Как ты нашёл рабо'ту?", 'Ishni qanday topding?'], ['B', "Благодаря' тому' что я учи'л ру'сский, я нашёл рабо'ту.", 'Rus tilini o‘rgangan sharofati bilan ish topdim.'], ['A', "Почему' по'езд опозда'л?", 'Poyezd nega kechikdi?'], ['B', "Из-за того' что шёл снег, по'езд опозда'л.", 'Qor yoqqani tufayli poyezd kechikdi.']],
      writing: [['Ruscha «Qor yoqqani tufayli poyezd kechikdi» deb yozing', "Из-за того' что шёл снег, по'езд опозда'л"], ['Ruscha «Ishni qanday topding» deb yozing', "Как ты нашёл рабо'ту"]],
    }),
    mk({
      id: 'ru.u56l3', titleUz: 'для того́ что́бы; е́сли бы не', canDoUz: 'maqsad va “… bo‘lmaganida” degan shartni ayta olasiz',
      blocks: [{ title: 'Maqsad va shart', body: ['для того́ что́бы = “… uchun” (rasmiyroq): Для того́ что́бы получи́ть па́тент, ну́жно сдать экза́мен.', 'е́сли бы не = “… bo‘lmaganida”: Е́сли бы не ты, я бы не успе́л — Sen bo‘lmaganingda ulgurmasdim.'] }],
      cards: [["для того' что'бы", '… uchun'], ["получи'ть", 'olmoq'], ["экза'мен", 'imtihon'], ["Для того' что'бы получи'ть па'тент, ну'жно сдать экза'мен.", 'Patent olish uchun imtihon topshirish kerak.'], ["е'сли бы не", '… bo‘lmaganida'], ["успе'л", 'ulgurdi'], ["Е'сли бы не ты, я бы не успе'л.", 'Sen bo‘lmaganingda ulgurmasdim.'], ["по'мощь", 'yordam'], ["Е'сли бы не ва'ша по'мощь, я бы не спра'вился.", 'Sizning yordamingiz bo‘lmaganida uddalay olmasdim.'], ["спра'вился", 'uddaladi'], ["Спаси'бо за по'мощь!", 'Yordam uchun rahmat!'], ["Что ну'жно для па'тента?", 'Patent uchun nima kerak?']],
      sentences: [["Е'сли бы не ты, я бы не успе'л.", ["Е'сли", "бы", "не", "ты,", "я", "бы", "не", "успе'л."], 'Sen bo‘lmaganingda ulgurmasdim.'], ["Для того' что'бы получи'ть па'тент, ну'жно сдать экза'мен.", ["Для", "того'", "что'бы", "получи'ть", "па'тент,", "ну'жно", "сдать", "экза'мен."], 'Patent olish uchun imtihon topshirish kerak.']],
      dialog: [['A', "Что ну'жно для па'тента?", 'Patent uchun nima kerak?'], ['B', "Для того' что'бы получи'ть па'тент, ну'жно сдать экза'мен.", 'Patent olish uchun imtihon topshirish kerak.'], ['A', "Спаси'бо за по'мощь!", 'Yordam uchun rahmat!'], ['B', "Пожа'луйста!", 'Arzimaydi!']],
      writing: [['Ruscha «Sen bo‘lmaganingda ulgurmasdim» deb yozing', "Е'сли бы не ты, я бы не успе'л"], ['Ruscha «Yordam uchun rahmat» deb yozing', "Спаси'бо за по'мощь"]],
    }),
  ],
};
