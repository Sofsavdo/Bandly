import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT26: LangModule = {
  id: 'ru.u26', titleUz: '27-unit: Murakkab gap: что, потому что, если, чтобы', descUz: 'Gaplarni bog‘lash: «bilaman, ki…», «chunki…», «agar…», «…uchun» (чтобы).', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u26l1', titleUz: 'Я думаю, что… Потому что… Поэтому…', canDoUz: 'fikringizni (Я ду́маю, что…) va sababni (потому́ что… / поэ́тому…) ayta olasiz',
      blocks: [
        { title: 'что, потому что, поэтому', body: ['«что» — «…ki» (nima?) degan bog‘lovchi: Я зна́ю, что вы здесь. Я ду́маю, что э́то хорошо́. Oldida doim vergul.', 'Sabab va natija: Я до́ма, потому́ что я боле́ю (sabab: chunki). Я боле́ю, поэ́тому я до́ма (natija: shuning uchun). Ikkalasi ham bir fikrni ifodalaydi, faqat tartib boshqa.'],
          table: [{ a: 'Я зна́ю, что…', b: 'Men bilaman, …ki' }, { a: '…, потому́ что…', b: '…, chunki…' }, { a: '…, поэ́тому…', b: '…, shuning uchun…' }] },
      ],
      cards: [["зна'ю", 'bilaman'], ["ду'маю", 'o‘ylayman'], ["боле'ю", 'kasalman'], ["поэ'тому", 'shuning uchun'], ["Я зна'ю, что вы здесь.", 'Men sizning shu yerda ekaningizni bilaman.'], ["Я ду'маю, что э'то хорошо'.", 'Men bu yaxshi deb o‘ylayman.'], ["Я не зна'ю, где банк.", 'Men bank qayerdaligini bilmayman.'], ["Я до'ма, потому' что я боле'ю.", 'Men uydaman, chunki kasalman.'], ["Я боле'ю, поэ'тому я до'ма.", 'Kasalman, shuning uchun uydaman.']],
      sentences: [["Я ду'маю, что э'то хорошо'.", ['Я', "ду'маю,", 'что', "э'то", 'хорошо\'.'], 'Men bu yaxshi deb o‘ylayman.'], ["Я до'ма, потому' что я боле'ю.", ['Я', "до'ма,", "потому'", 'что', 'я', "боле'ю."], 'Men uydaman, chunki kasalman.']],
      dialog: [['A', "Почему' вы до'ма?", 'Nega uydasiz?'], ['B', "Я боле'ю, поэ'тому я до'ма.", 'Kasalman, shuning uchun uydaman.'], ['A', "Я ду'маю, что вам на'до отдохну'ть.", 'Menimcha, sizga dam olish kerak.'], ['B', "Да, я зна'ю.", 'Ha, bilaman.']],
      writing: [['Ruscha «Men bu yaxshi deb o‘ylayman» deb yozing', "Я ду'маю, что э'то хорошо'"], ['Ruscha «Men uydaman, chunki kasalman» deb yozing', "Я до'ма, потому' что я боле'ю"], ['Ruscha «Kasalman, shuning uchun uydaman» deb yozing', "Я боле'ю, поэ'тому я до'ма"]],
    }),
    mk({
      id: 'ru.u26l2', titleUz: 'Если… Когда́…', canDoUz: 'shart (Если…) va vaqt (Когда́…) bilan murakkab gap tuza olasiz',
      blocks: [
        { title: 'Если = agar, Когда́ = qachon (…ganda)', body: ['Если у меня́ есть вре́мя, я позвоню́. (Agar vaqtim bo‘lsa, qo‘ng‘iroq qilaman.) Когда́ я до́ма, я гото́влю у́жин. (Uyda bo‘lganimda, kechki ovqat tayyorlayman.)', 'Birinchi qism — shart yoki vaqt, ikkinchisi — natija. Ularni vergul ajratadi. «Если что» — «agar nimadir bo‘lsa»: Если что́, позвони́те мне.'] },
      ],
      cards: [["е'сли", 'agar'], ["Е'сли у меня' есть вре'мя, я позвоню'.", 'Agar vaqtim bo‘lsa, qo‘ng‘iroq qilaman.'], ["Е'сли хо'лодно, я иду' домо'й.", 'Agar sovuq bo‘lsa, uyga ketaman.'], ["Когда' я до'ма, я гото'влю у'жин.", 'Uyda bo‘lganimda, kechki ovqat tayyorlayman.'], ["Когда' тепло', мы идём гуля'ть.", 'Havo iliq bo‘lganda, sayr qilgani chiqamiz.'], ["Е'сли пого'да хоро'шая, мы идём в парк.", 'Agar ob-havo yaxshi bo‘lsa, parkka boramiz.'], ["Е'сли что, позвони'те мне.", 'Agar nimadir bo‘lsa, menga qo‘ng‘iroq qiling.'], ["Е'сли не хо'лодно, мы идём гуля'ть.", 'Agar sovuq bo‘lmasa, sayr qilgani chiqamiz.']],
      sentences: [["Е'сли хо'лодно, я иду' домо'й.", ["Е'сли", 'хо\'лодно,', 'я', "иду'", 'домо\'й.'], 'Agar sovuq bo‘lsa, uyga ketaman.'], ["Когда' тепло', мы идём гуля'ть.", ["Когда'", "тепло',", 'мы', "идём", "гуля'ть."], 'Havo iliq bo‘lganda, sayr qilgani chiqamiz.']],
      dialog: [['A', "Куда' вы идёте в суббо'ту?", 'Shanba kuni qayerga borasiz?'], ['B', "Е'сли пого'да хоро'шая, мы идём в парк.", 'Agar ob-havo yaxshi bo‘lsa, parkka boramiz.'], ['A', "А е'сли хо'лодно?", 'Sovuq bo‘lsa-chi?'], ['B', "Е'сли хо'лодно, я до'ма. Е'сли что, позвони'те мне.", 'Sovuq bo‘lsa, uydaman. Agar nimadir bo‘lsa, menga qo‘ng‘iroq qiling.']],
      writing: [['Ruscha «Agar sovuq bo‘lsa, uyga ketaman» deb yozing', "Е'сли хо'лодно, я иду' домо'й"], ['Ruscha «Havo iliq bo‘lganda, sayr qilgani chiqamiz» deb yozing', "Когда' тепло', мы идём гуля'ть"], ['Ruscha «Agar nimadir bo‘lsa, menga qo‘ng‘iroq qiling» deb yozing', "Е'сли что, позвони'те мне"]],
    }),
    mk({
      id: 'ru.u26l3', titleUz: 'Что́бы: …ish uchun', canDoUz: 'maqsadni ayta olasiz: «Я иду́ в апте́ку, что́бы купи́ть лека́рство»',
      blocks: [
        { title: 'Что́бы + fe’l (-ть) = …ish uchun', body: ['Maqsad: что́бы + fe’l asl shaklida: Я у́чу ру́сский, что́бы говори́ть. (Gapirish uchun rus tilini o‘rganaman.) Я иду́ в апте́ку, что́бы купи́ть лека́рство.', 'Bunda harakat qiluvchi bir xil bo‘lsa, «я … что́бы я …» deb takrorlamaymiz: faqat fe’l qo‘yiladi.'] },
      ],
      cards: [["что'бы", '…ish uchun'], ["учу'", 'o‘rganaman, o‘rgataman'], ["узна'ть", 'bilib olmoq'], ["Я учу' ру'сский, что'бы говори'ть.", 'Gapirish uchun rus tilini o‘rganaman.'], ["Я иду' в апте'ку, что'бы купи'ть лека'рство.", 'Dori sotib olish uchun dorixonaga ketyapman.'], ["Я е'ду в центр, что'бы купи'ть ку'ртку.", 'Kurtka sotib olish uchun markazga ketyapman.'], ["Я звоню' ма'ме, что'бы узна'ть, как дела'.", 'Ahvolini bilish uchun onamga qo‘ng‘iroq qilyapman.'], ["Я учу'сь, что'бы рабо'тать.", 'Ishlash uchun o‘qiyman.']],
      sentences: [["Я учу' ру'сский, что'бы говори'ть.", ['Я', "учу'", "ру'сский,", "что'бы", "говори'ть."], 'Gapirish uchun rus tilini o‘rganaman.'], ["Я е'ду в центр, что'бы купи'ть ку'ртку.", ['Я', "е'ду", 'в', 'центр,', "что'бы", "купи'ть", "ку'ртку."], 'Kurtka sotib olish uchun markazga ketyapman.']],
      dialog: [['A', "Куда' вы идёте?", 'Qayerga ketyapsiz?'], ['B', "Я иду' в апте'ку, что'бы купи'ть лека'рство.", 'Dori sotib olish uchun dorixonaga ketyapman.'], ['A', "А я е'ду в центр, что'бы купи'ть ку'ртку.", 'Men esa kurtka sotib olish uchun markazga ketyapman.'], ['B', "Хорошо'. Е'сли что, позвони'те мне.", 'Yaxshi. Agar nimadir bo‘lsa, menga qo‘ng‘iroq qiling.']],
      writing: [['Ruscha «Gapirish uchun rus tilini o‘rganaman» deb yozing', "Я учу' ру'сский, что'бы говори'ть"], ['Ruscha «Dori sotib olish uchun dorixonaga ketyapman» deb yozing', "Я иду' в апте'ку, что'бы купи'ть лека'рство"], ['Ruscha «Ahvolini bilish uchun onamga qo‘ng‘iroq qilyapman» deb yozing', "Я звоню' ма'ме, что'бы узна'ть, как дела'"]],
    }),
  ],
};
