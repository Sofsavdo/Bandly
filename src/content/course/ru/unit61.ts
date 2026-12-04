import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT61: LangModule = {
  id: 'ru.u61', titleUz: '60-unit: Taqdimot va bahs', descUz: 'Grafikni tasvirlash, dalil keltirish va taqdimot tuzilishi.',
  lessons: [
    mk({
      id: 'ru.u61l1', titleUz: 'Grafikni tasvirlash', canDoUz: 'grafikdagi o‘sish va pasayishni aniq ayta olasiz',
      blocks: [{ title: 'Гра́фик', body: ['Гра́фик пока́зывает … — Grafik … ni ko‘rsatadi. До́ля вы́росла с десяти́ до двадцати́ проце́нтов — Ulush o‘n foizdan yigirma foizga oshdi.', 'Pasayish: заме́тно сни́зилось — sezilarli kamaydi. Qiyos: по сравне́нию с про́шлым го́дом — o‘tgan yilga nisbatan.'] }],
      cards: [["вы'росло", 'oshdi (o‘rta)'], ["гра'фик", 'grafik'], ["пока'зывает", 'ko‘rsatadi'], ["Что пока'зывает гра'фик?", 'Grafik nimani ko‘rsatadi?'], ["до'ля", 'ulush'], ["проце'нтов", 'foiz'], ["До'ля вы'росла с десяти' до двадцати' проце'нтов.", 'Ulush o‘n foizdan yigirma foizga oshdi.'], ["вы'росла", 'oshdi (ayol)'], ["заме'тно", 'sezilarli'], ["Число' заме'тно сни'зилось.", 'Son sezilarli kamaydi.'], ["число'", 'son'], ["по сравне'нию с про'шлым го'дом", 'o‘tgan yilga nisbatan'], ["Гра'фик пока'зывает, ско'лько люде'й у'чат ру'сский.", 'Grafik qancha odam rus tilini o‘rganayotganini ko‘rsatadi.']],
      sentences: [["Число' заме'тно сни'зилось.", ["Число'", "заме'тно", "сни'зилось."], 'Son sezilarli kamaydi.'], ["До'ля вы'росла с десяти' до двадцати' проце'нтов.", ["До'ля", "вы'росла", "с", "десяти'", "до", "двадцати'", "проце'нтов."], 'Ulush o‘n foizdan yigirma foizga oshdi.']],
      dialog: [['A', "Что пока'зывает гра'фик?", 'Grafik nimani ko‘rsatadi?'], ['B', "Гра'фик пока'зывает, ско'лько люде'й у'чат ру'сский.", 'Grafik qancha odam rus tilini o‘rganayotganini ko‘rsatadi.'], ['A', "Число' вы'росло?", 'Son oshdimi?'], ['B', "Да, до'ля вы'росла с десяти' до двадцати' проце'нтов.", 'Ha, ulush o‘n foizdan yigirma foizga oshdi.']],
      writing: [['Ruscha «Son sezilarli kamaydi» deb yozing', "Число' заме'тно сни'зилось"], ['Ruscha «Grafik nimani ko‘rsatadi» deb yozing', "Что пока'зывает гра'фик"]],
    }),
    mk({
      id: 'ru.u61l2', titleUz: 'Dalil keltirish', canDoUz: 'tarafdor va qarshi dalillarni keltira olasiz',
      blocks: [{ title: 'Аргуме́нты', body: ['Аргуме́нт «за» — tarafdor dalil, аргуме́нт «про́тив» — qarshi dalil. С одно́й стороны́ … с друго́й стороны́ …', 'Qisman rozilik: Вы пра́вы, но … Rad: Меня́ э́то не убежда́ет — Bu meni ishontirmaydi.'] }],
      cards: [["аргуме'нт", 'dalil'], ["за", 'tarafdor, … uchun'], ["про'тив", 'qarshi'], ["убежда'ет", 'ishontiradi'], ["Меня' э'то не убежда'ет.", 'Bu meni ishontirmaydi.'], ["удалённая рабо'та", 'masofaviy ish'], ["эконо'мит", 'tejaydi'], ["Удалённая рабо'та эконо'мит вре'мя.", 'Masofaviy ish vaqtni tejaydi.'], ["одино'ко", 'yolg‘iz (his)'], ["Вы пра'вы, но мо'жет быть одино'ко.", 'Haqsiz, lekin yolg‘izlik bo‘lishi mumkin.'], ["Э'то аргуме'нт за.", 'Bu tarafdor dalil.'], ["Дава'йте продо'лжим за'втра.", 'Keling, ertaga davom ettiramiz.']],
      sentences: [["Меня' э'то не убежда'ет.", ["Меня'", "э'то", "не", "убежда'ет."], 'Bu meni ishontirmaydi.'], ["Удалённая рабо'та эконо'мит вре'мя.", ["Удалённая", "рабо'та", "эконо'мит", "вре'мя."], 'Masofaviy ish vaqtni tejaydi.']],
      dialog: [['A', "Удалённая рабо'та эконо'мит вре'мя. Э'то аргуме'нт за.", 'Masofaviy ish vaqtni tejaydi. Bu tarafdor dalil.'], ['B', "Вы пра'вы, но мо'жет быть одино'ко.", 'Haqsiz, lekin yolg‘izlik bo‘lishi mumkin.'], ['A', "Меня' э'то не убежда'ет.", 'Bu meni ishontirmaydi.'], ['B', "Хорошо', дава'йте продо'лжим за'втра.", 'Yaxshi, keling, ertaga davom ettiramiz.']],
      writing: [['Ruscha «Bu meni ishontirmaydi» deb yozing', "Меня' э'то не убежда'ет"], ['Ruscha «Masofaviy ish vaqtni tejaydi» deb yozing', "Удалённая рабо'та эконо'мит вре'мя"]],
    }),
    mk({
      id: 'ru.u61l3', titleUz: 'Taqdimot tuzilishi', canDoUz: 'qisqa taqdimotni boshlab, tuzib va yakunlay olasiz',
      blocks: [{ title: 'Презента́ция', body: ['Boshlash: Сего́дня я расскажу́ о … Снача́ла я предста́влю те́му.', 'Davomi: Зате́м я назову́ плю́сы и ми́нусы. Yakun: В заключе́ние я скажу́ своё мне́ние. Спаси́бо за внима́ние!'] }],
      cards: [["презента'ция", 'taqdimot'], ["расскажу'", 'gapirib beraman'], ["Сего'дня я расскажу' о рабо'те в Росси'и.", 'Bugun Rossiyada ishlash haqida gapirib beraman.'], ["предста'влю", 'tanishtiraman'], ["те'му", 'mavzuni'], ["Снача'ла я предста'влю те'му.", 'Avval mavzuni tanishtiraman.'], ["зате'м", 'so‘ngra'], ["в заключе'ние", 'xulosa qilib'], ["мне'ние", 'fikr'], ["В заключе'ние я скажу' своё мне'ние.", 'Xulosa qilib, o‘z fikrimni aytaman.'], ["Спаси'бо за внима'ние!", 'E’tiboringiz uchun rahmat!'], ["Есть вопро'сы?", 'Savollar bormi?']],
      sentences: [["Снача'ла я предста'влю те'му.", ["Снача'ла", "я", "предста'влю", "те'му."], 'Avval mavzuni tanishtiraman.'], ["Спаси'бо за внима'ние!", ["Спаси'бо", "за", "внима'ние!"], 'E’tiboringiz uchun rahmat!']],
      dialog: [['A', "В заключе'ние я скажу' своё мне'ние. Спаси'бо за внима'ние!", 'Xulosa qilib, o‘z fikrimni aytaman. E’tiboringiz uchun rahmat!'], ['B', "Спаси'бо! У меня' вопро'с.", 'Rahmat! Savolim bor.'], ['A', "Пожа'луйста. Есть ещё вопро'сы?", 'Marhamat. Yana savollar bormi?'], ['B', "Нет. Э'то была' хоро'шая презента'ция.", 'Yo‘q. Bu yaxshi taqdimot bo‘ldi.']],
      writing: [['Ruscha «E’tiboringiz uchun rahmat» deb yozing', "Спаси'бо за внима'ние"], ['Ruscha «Avval mavzuni tanishtiraman» deb yozing', "Снача'ла я предста'влю те'му"]],
    }),
  ],
};
