import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT35: LangModule = {
  id: 'ru.u35', titleUz: '41-unit: Fikr bildirish, rozilik, tushuntirish so‘rash', descUz: 'по-моему, мне кажется, согласен / не согласен; «Что это значит?», «Объясните, пожалуйста»; odobli taklif: «Я хотел бы…».', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u35l1', titleUz: 'По-моему, мне кажется', canDoUz: 'o‘z fikringizni ayta olasiz (По-мо́ему, э́то хорошо́), rozi yoki norozi ekaningizni bildira olasiz',
      blocks: [
        { title: 'Fikr va rozilik', body: ['По-мо́ему = menimcha; Мне ка́жется, что… = menga shunday tuyuladi, …; Я согла́сен (erkak) / согла́сна (ayol) = roziman; Я не согла́сен = rozi emasman. Э́то пра́вда? = Bu rostmi?', 'Baho so‘zlari: ва́жно (muhim), тру́дно (qiyin), легко́ (oson), интере́сно (qiziq). Hammasi o‘zgarmaydi: Э́то ва́жно. Э́то тру́дно.'] },
      ],
      cards: [["по-мо'ему", 'menimcha'], ["мне ка'жется", 'menga shunday tuyuladi'], ["не согла'сен", 'rozi emasman (erkak)'], ["пра'вда", 'rost, haqiqat'], ["ва'жно", 'muhim'], ["тру'дно", 'qiyin'], ["легко'", 'oson'], ["интере'сно", 'qiziq'], ["По-мо'ему, э'то хорошо'.", 'Menimcha, bu yaxshi.'], ["Мне ка'жется, что э'то тру'дно.", 'Menga bu qiyin tuyuladi.'], ["Я не согла'сен.", 'Men rozi emasman.'], ["Э'то пра'вда?", 'Bu rostmi?']],
      sentences: [["По-мо'ему, э'то хорошо'.", ["По-мо'ему,", "э'то", "хорошо'."], 'Menimcha, bu yaxshi.'], ["Мне ка'жется, что э'то тру'дно.", ['Мне', "ка'жется,", 'что', "э'то", "тру'дно."], 'Menga bu qiyin tuyuladi.']],
      dialog: [['A', "По-мо'ему, э'то о'чень интере'сно.", 'Menimcha, bu juda qiziq.'], ['B', "Я не согла'сен. Мне ка'жется, что э'то тру'дно.", 'Men rozi emasman. Menga bu qiyin tuyuladi.'], ['A', "Э'то пра'вда?", 'Bu rostmi?'], ['B', "Да, но э'то ва'жно.", 'Ha, lekin bu muhim.']],
      writing: [['Ruscha «Menimcha, bu yaxshi» deb yozing', "По-мо'ему, э'то хорошо'"], ['Ruscha «Men rozi emasman» deb yozing', "Я не согла'сен"], ['Ruscha «Bu rostmi?» deb yozing', "Э'то пра'вда"]],
    }),
    mk({
      id: 'ru.u35l2', titleUz: 'Что это значит? Объясните', canDoUz: 'tushunmagan so‘zni so‘ray olasiz va tushuntirishni iltimos qila olasiz: Что э́то зна́чит? Объясни́те, пожа́луйста',
      blocks: [
        { title: 'Tushunmadim — so‘rayman', body: ['Что э́то зна́чит? = Bu nimani anglatadi? Объясни́те, пожа́луйста. = Tushuntirib bering, iltimos. Я не понима́ю, что э́то зна́чит. Что вы ду́маете? = Siz nima deb o‘ylaysiz?', 'Bu iboralar har qanday vaziyatda — shartnomada, do‘konda, shifokorda — tushunmagan joyingizni bilib olishga yordam beradi.'] },
      ],
      cards: [["зна'чит", 'anglatadi'], ["объясни'те", 'tushuntiring'], ["ду'маете", 'o‘ylaysiz'], ["Что э'то зна'чит?", 'Bu nimani anglatadi?'], ["Объясни'те, пожа'луйста.", 'Tushuntirib bering, iltimos.'], ["Что вы ду'маете?", 'Siz nima deb o‘ylaysiz?'], ["Я не понима'ю, что э'то зна'чит.", 'Men bu nimani anglatishini tushunmayapman.'], ["Повтори'те ме'дленнее, пожа'луйста.", 'Sekinroq takrorlang, iltimos.']],
      sentences: [["Что э'то зна'чит?", ['Что', "э'то", "зна'чит?"], 'Bu nimani anglatadi?'], ["Объясни'те, пожа'луйста.", ["Объясни'те,", "пожа'луйста."], 'Tushuntirib bering, iltimos.']],
      dialog: [['A', "Что э'то зна'чит?", 'Bu nimani anglatadi?'], ['B', "Э'то догово'р. Что вы ду'маете?", 'Bu shartnoma. Siz nima deb o‘ylaysiz?'], ['A', "Я не понима'ю. Объясни'те, пожа'луйста.", 'Men tushunmayapman. Tushuntirib bering, iltimos.'], ['B', "Коне'чно. Э'то догово'р. Здесь ва'ша по'дпись.", 'Albatta. Bu shartnoma. Mana bu yerda sizning imzoingiz.']],
      writing: [['Ruscha «Bu nimani anglatadi?» deb yozing', "Что э'то зна'чит"], ['Ruscha «Tushuntirib bering, iltimos» deb yozing', "Объясни'те, пожа'луйста"], ['Ruscha «Siz nima deb o‘ylaysiz?» deb yozing', "Что вы ду'маете"]],
    }),
    mk({
      id: 'ru.u35l3', titleUz: 'Я хотел бы…: odobli iltimos', canDoUz: 'odob bilan iltimos qila olasiz: Я хоте́л бы заказа́ть…; «мо́жет быть» bilan ehtiyotkor javob berasiz',
      blocks: [
        { title: 'Я хоте́л бы… — yumshoq iltimos', body: ['Я хоте́л бы + fe’l = men … istardim (erkak); Я хоте́ла бы — ayol. Bu «Я хочу́» dan ancha yumshoq va odobli — xizmat joylarida (kafe, bank, ish) shuni ishlating.', 'Мо́жет быть = balki. Мо́жет быть, пото́м. = Balki keyinroq. Ishonchsiz bo‘lsangiz shu ibora ayni muddao.'] },
      ],
      cards: [["хоте'л бы", 'istardim (erkak)'], ["хоте'ла бы", 'istardim (ayol)'], ["мо'жет быть", 'balki'], ["Я хоте'л бы заказа'ть суп.", 'Men sho‘rva buyurtma qilmoqchi edim.'], ["Я хоте'ла бы позвони'ть.", 'Men qo‘ng‘iroq qilmoqchi edim.'], ["Мо'жет быть, пото'м.", 'Balki keyinroq.'], ["Мо'жет быть, за'втра.", 'Balki ertaga.'], ["Мо'жет быть, в пя'тницу.", 'Balki juma kuni.']],
      sentences: [["Я хоте'л бы заказа'ть суп.", ['Я', "хоте'л", 'бы', "заказа'ть", 'суп.'], 'Men sho‘rva buyurtma qilmoqchi edim.'], ["Мо'жет быть, пото'м.", ["Мо'жет", 'быть,', "пото'м."], 'Balki keyinroq.']],
      dialog: [['A', "Я хоте'ла бы позвони'ть.", 'Men qo‘ng‘iroq qilmoqchi edim.'], ['B', "Коне'чно. Вот телефо'н.", 'Albatta. Mana telefon.'], ['A', "Спаси'бо. А вы хоти'те чай?", 'Rahmat. Siz choy xohlaysizmi?'], ['B', "Мо'жет быть, пото'м.", 'Balki keyinroq.']],
      writing: [['Ruscha «Men sho‘rva buyurtma qilmoqchi edim» deb yozing', "Я хоте'л бы заказа'ть суп"], ['Ruscha «Balki keyinroq» deb yozing', "Мо'жет быть, пото'м"], ['Ruscha «Balki ertaga» deb yozing', "Мо'жет быть, за'втра"]],
    }),
  ],
};
