import type { LangModule } from '../../../lang/types';
import { mk } from './make';

/** B2 o'qish va tinglash: rasmiy e'lon, shartnoma va maqola — shart, sabab va muallif fikri. */
export const READ4: LangModule = {
  id: 'ru.r4', titleUz: 'O‘qish va tinglash (B2)', descUz: 'Rasmiy e’lon, shartnoma bandi va gazeta maqolasi: shart, sabab va muallif fikrini toping.', level: 'B2',
  lessons: [
    mk({
      id: 'ru.r4l1', titleUz: 'Rasmiy e’lon va shartnoma', canDoUz: 'rasmiy matndagi talab, muddat va shartni topa olasiz',
      blocks: [{ title: 'Rasmiy matn', body: ['B2 matnlarida majhul shakllar (бы́ло решено́, прово́дится) va rasmiy so‘zlar (необходи́мо, сле́дует, в слу́чае) ko‘p. Avval fe’lni toping.', 'Shart: в слу́чае + qaratqich = “… holda”: в слу́чае опозда́ния — kechikilgan holda.'] }],
      cards: [["в слу'чае", '… holda'], ["опозда'ния", 'kechikish (qaratqich)'], ["штраф", 'jarima'], ["в слу'чае опозда'ния", 'kechikilgan holda'], ["В слу'чае опозда'ния пла'тится штраф.", 'Kechikilgan holda jarima to‘lanadi.'], ["пла'тится", 'to‘lanadi'], ["отключе'ние", 'o‘chirilish'], ["горя'чей воды'", 'issiq suv'], ["Ты чита'л объявле'ние?", 'E’lonni o‘qidingmi?'], ["Бу'дет отключе'ние горя'чей воды'.", 'Issiq suv o‘chiriladi.']],
      sentences: [["В слу'чае опозда'ния пла'тится штраф.", ["В", "слу'чае", "опозда'ния", "пла'тится", "штраф."], 'Kechikilgan holda jarima to‘lanadi.']],
      dialog: [['A', "Ты чита'л объявле'ние?", 'E’lonni o‘qidingmi?'], ['B', "Да. Бу'дет отключе'ние горя'чей воды'.", 'Ha. Issiq suv o‘chiriladi.'], ['A', "Почему'?", 'Nega?'], ['B', "В связи' с ремо'нтом.", 'Ta’mir munosabati bilan.']],
      writing: [['Ruscha «Kechikilgan holda jarima to‘lanadi» deb yozing', "В слу'чае опозда'ния пла'тится штраф"]],
      passages: [
        ["Уважа'емые жи'тели! В связи' с ремо'нтом с понеде'льника по сре'ду бу'дет отключе'ние горя'чей воды'.", 'Hurmatli aholi! Ta’mir munosabati bilan dushanbadan chorshanbagacha issiq suv o‘chiriladi.', 'Issiq suv qachon bo‘lmaydi?', ['Faqat dushanba', 'Dushanbadan chorshanbagacha', 'Butun oy', 'Dam olish kunlari'], 1],
        ["Пла'та за кварти'ру вно'сится до пя'того числа'. В слу'чае опозда'ния пла'тится штраф.", 'Kvartira uchun to‘lov oyning beshinchisigacha qilinadi. Kechikilgan holda jarima to‘lanadi.', 'Kechiksangiz nima bo‘ladi?', ['Chegirma beriladi', 'Jarima to‘lanadi', 'Shartnoma uzaytiriladi', 'Hech narsa bo‘lmaydi'], 1],
        ["Бы'ло решено' перенести' собра'ние жи'телей на суббо'ту. Необходи'мо прийти' всем.", 'Aholi yig‘ilishini shanbaga ko‘chirishga qaror qilindi. Hamma kelishi shart.', 'Yig‘ilish qachon bo‘ladi?', ['Juma kuni', 'Shanba kuni', 'Yakshanba kuni', 'Bekor qilindi'], 1],
      ],
    }),
    mk({
      id: 'ru.r4l2', titleUz: 'Gazeta maqolasi', canDoUz: 'maqoladagi muammo, sabab va muallif fikrini tushuna olasiz',
      blocks: [{ title: 'Muallif fikri', body: ['Muallif fikri odatda oxirida: по-мо́ему, сле́дует, необходи́мо. Sabab: из-за того́ что, благодаря́. Qarama-qarshilik: несмотря́ на то что, одна́ко.', 'Savolni o‘qing va matndan aynan shu qismni qidiring.'] }],
      cards: [["статья'", 'maqola'], ["по да'нным", 'ma’lumotlarga ko‘ra'], ["одна'ко", 'biroq'], ["всё бо'льше", 'tobora ko‘proq'], ["Всё бо'льше люде'й у'чат ру'сский.", 'Tobora ko‘proq odam rus tilini o‘rganmoqda.'], ["Ты чита'л статью'?", 'Maqolani o‘qidingmi?'], ["Что там пи'шут?", 'U yerda nima yozishyapti?'], ["се'мьи", 'oilalar']],
      sentences: [["Всё бо'льше люде'й у'чат ру'сский.", ["Всё", "бо'льше", "люде'й", "у'чат", "ру'сский."], 'Tobora ko‘proq odam rus tilini o‘rganmoqda.']],
      dialog: [['A', "Ты чита'л статью'?", 'Maqolani o‘qidingmi?'], ['B', "Да.", 'Ha.'], ['A', "Что там пи'шут?", 'U yerda nima yozishyapti?'], ['B', "Всё бо'льше люде'й у'чат ру'сский.", 'Tobora ko‘proq odam rus tilini o‘rganmoqda.']],
      writing: [['Ruscha «Tobora ko‘proq odam rus tilini o‘rganmoqda» deb yozing', "Всё бо'льше люде'й у'чат ру'сский"]],
      passages: [
        ["По да'нным иссле'дования, всё бо'льше иностра'нцев у'чат ру'сский язы'к. По сравне'нию с про'шлым го'дом их число' заме'тно вы'росло.", 'Tadqiqot ma’lumotlariga ko‘ra, tobora ko‘proq chet elliklar rus tilini o‘rganmoqda. O‘tgan yilga nisbatan ularning soni sezilarli oshdi.', 'Tadqiqotga ko‘ra nima o‘zgardi?', ['O‘rganuvchilar ko‘paydi', 'O‘rganuvchilar kamaydi', 'Hech narsa o‘zgarmadi', 'Kurslar yopildi'], 0],
        ["Удалённая рабо'та эконо'мит вре'мя. Одна'ко мно'гие сотру'дники говоря'т, что им одино'ко.", 'Masofaviy ish vaqtni tejaydi. Biroq ko‘p xodimlar o‘zlarini yolg‘iz his qilishlarini aytmoqda.', 'Masofaviy ishning kamchiligi nima?', ['Ko‘proq xarajat', 'Yolg‘izlik', 'Kamroq maosh', 'Ko‘proq ish'], 1],
        ["Це'ны на аре'нду расту'т, поэ'тому мно'гие се'мьи переезжа'ют за го'род.", 'Ijara narxlari oshmoqda, shuning uchun ko‘p oilalar shahar tashqarisiga ko‘chmoqda.', 'Ko‘p oilalar nima qilmoqda?', ['Shahar tashqarisiga ko‘chmoqda', 'Uy sotib olmoqda', 'Ijara to‘lamayapti', 'Shahar markaziga ko‘chmoqda'], 0],
      ],
    }),
  ],
};
