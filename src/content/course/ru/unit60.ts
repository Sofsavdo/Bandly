import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT60: LangModule = {
  id: 'ru.u60', titleUz: '60-unit: Ijara va uy-joy masalalari', descUz: 'Ijara shartnomasi, nosozlikni bildirish, garov puli va kommunal hisob.',
  lessons: [
    mk({
      id: 'ru.u60l1', titleUz: 'Ijara shartnomasi', canDoUz: 'ijara shartnomasining asosiy bandlarini tushuna olasiz',
      blocks: [{ title: 'Догово́р аре́нды', body: ['хозя́ин кварти́ры — uy egasi, аренда́тор — ijarachi, зало́г — garov puli, догово́р на год — bir yillik shartnoma.', 'Зало́г — одна́ ме́сячная пла́та — Garov — bir oylik to‘lov. Пла́та вно́сится до пя́того числа́ — To‘lov oyning beshinchisigacha.'] }],
      cards: [["догово'р аре'нды", 'ijara shartnomasi'], ["хозя'ин", 'egasi'], ["хозя'ин кварти'ры", 'uy egasi'], ["зало'г", 'garov puli'], ["Зало'г — одна' ме'сячная пла'та.", 'Garov — bir oylik to‘lov.'], ["ме'сячная пла'та", 'oylik to‘lov'], ["Догово'р на год.", 'Shartnoma bir yilga.'], ["пя'того числа'", 'oyning beshinchisi'], ["Пла'та до пя'того числа'.", 'To‘lov oyning beshinchisigacha.'], ["пункт", 'band'], ["Я не по'нял э'тот пункт.", 'Bu bandni tushunmadim.'], ["Како'й зало'г?", 'Garov puli qancha?']],
      sentences: [["Догово'р на год.", ["Догово'р", "на", "год."], 'Shartnoma bir yilga.'], ["Я не по'нял э'тот пункт.", ["Я", "не", "по'нял", "э'тот", "пункт."], 'Bu bandni tushunmadim.']],
      dialog: [['A', "Како'й зало'г?", 'Garov puli qancha?'], ['B', "Зало'г — одна' ме'сячная пла'та. Догово'р на год.", 'Garov — bir oylik to‘lov. Shartnoma bir yilga.'], ['A', "Я не по'нял э'тот пункт.", 'Bu bandni tushunmadim.'], ['B', "Пла'та до пя'того числа'.", 'To‘lov oyning beshinchisigacha.']],
      writing: [['Ruscha «Bu bandni tushunmadim» deb yozing', "Я не по'нял э'тот пункт"], ['Ruscha «Shartnoma bir yilga» deb yozing', "Догово'р на год"]],
    }),
    mk({
      id: 'ru.u60l2', titleUz: 'Nosozlikni bildirish', canDoUz: 'uy egasiga nosozlikni xabar qilib, tuzatishni so‘ray olasiz',
      blocks: [{ title: 'Неиспра́вность', body: ['Не рабо́тает отопле́ние — Isitish ishlamayapti. В ва́нной плесень — Hammomda mog‘or. Протека́ет потоло́к — Shiftdan suv oqyapti.', 'Talab: Прошу́ как мо́жно скоре́е всё почини́ть — Imkon qadar tez tuzatishingizni so‘rayman.'] }],
      cards: [["отопле'ние", 'isitish tizimi'], ["Не рабо'тает отопле'ние.", 'Isitish ishlamayapti.'], ["в ва'нной", 'hammomda'], ["пле'сень", 'mog‘or'], ["В ва'нной пле'сень.", 'Hammomda mog‘or bor.'], ["протека'ет", 'oqyapti (suv)'], ["потоло'к", 'ship'], ["Протека'ет потоло'к.", 'Shiftdan suv oqyapti.'], ["как мо'жно скоре'е", 'imkon qadar tez'], ["почини'ть", 'tuzatmoq'], ["Прошу' как мо'жно скоре'е всё почини'ть.", 'Imkon qadar tez hammasini tuzatishingizni so‘rayman.'], ["Я пришлю' ма'стера.", 'Usta yuboraman.'], ["пришлю'", 'yuboraman']],
      sentences: [["Не рабо'тает отопле'ние.", ["Не", "рабо'тает", "отопле'ние."], 'Isitish ishlamayapti.'], ["Протека'ет потоло'к.", ["Протека'ет", "потоло'к."], 'Shiftdan suv oqyapti.']],
      dialog: [['A', "Не рабо'тает отопле'ние.", 'Isitish ishlamayapti.'], ['B', "Ещё что-то?", 'Yana biror narsa bormi?'], ['A', "Да, протека'ет потоло'к. Прошу' как мо'жно скоре'е всё почини'ть.", 'Ha, shiftdan suv oqyapti. Imkon qadar tez hammasini tuzatishingizni so‘rayman.'], ['B', "Хорошо', за'втра я пришлю' ма'стера.", 'Yaxshi, ertaga usta yuboraman.']],
      writing: [['Ruscha «Isitish ishlamayapti» deb yozing', "Не рабо'тает отопле'ние"], ['Ruscha «Hammomda mog‘or bor» deb yozing', "В ва'нной пле'сень"]],
    }),
    mk({
      id: 'ru.u60l3', titleUz: 'Ko‘chish va garov puli', canDoUz: 'ijarani tugatib, garov pulini qaytarishni so‘ray olasiz',
      blocks: [{ title: 'Перее́зд', body: ['Ну́жно предупреди́ть за ме́сяц — Bir oy oldin ogohlantirish kerak. Я переезжа́ю — Ko‘chyapman.', 'Когда́ мне верну́т зало́г? — Garov pulini qachon qaytarishadi? По́сле того́ как вы сдади́те кварти́ру — Kvartirani topshirganingizdan keyin.'] }],
      cards: [["переезжа'ю", 'ko‘chyapman'], ["Я переезжа'ю в сле'дующем ме'сяце.", 'Kelasi oy ko‘chyapman.'], ["в сле'дующем ме'сяце", 'kelasi oyda'], ["предупреди'ть", 'ogohlantirmoq'], ["за ме'сяц", 'bir oy oldin'], ["Ну'жно предупреди'ть за ме'сяц.", 'Bir oy oldin ogohlantirish kerak.'], ["верну'т", 'qaytarishadi'], ["Когда' мне верну'т зало'г?", 'Garov pulini qachon qaytarishadi?'], ["сдади'те", 'topshirasiz'], ["По'сле того' как вы сдади'те кварти'ру.", 'Kvartirani topshirganingizdan keyin.'], ["долг", 'qarz'], ["У меня' нет до'лга.", 'Qarzim yo‘q.']],
      sentences: [["Ну'жно предупреди'ть за ме'сяц.", ["Ну'жно", "предупреди'ть", "за", "ме'сяц."], 'Bir oy oldin ogohlantirish kerak.'], ["Когда' мне верну'т зало'г?", ["Когда'", "мне", "верну'т", "зало'г?"], 'Garov pulini qachon qaytarishadi?']],
      dialog: [['A', "Я переезжа'ю в сле'дующем ме'сяце.", 'Kelasi oy ko‘chyapman.'], ['B', "Ну'жно предупреди'ть за ме'сяц.", 'Bir oy oldin ogohlantirish kerak.'], ['A', "Когда' мне верну'т зало'г?", 'Garov pulini qachon qaytarishadi?'], ['B', "По'сле того' как вы сдади'те кварти'ру.", 'Kvartirani topshirganingizdan keyin.']],
      writing: [['Ruscha «Kelasi oy ko‘chyapman» deb yozing', "Я переезжа'ю в сле'дующем ме'сяце"], ['Ruscha «Garov pulini qachon qaytarishadi» deb yozing', "Когда' мне верну'т зало'г"]],
    }),
  ],
};
