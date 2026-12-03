import type { LangModule } from '../../../lang/types';
import { mk } from './make';

/** B1 o'qish va tinglash: rasmiy e'lon, xat va qisqa maqola — asosiy fikr, sabab va tafsilot. */
export const READ3: LangModule = {
  id: 'ru.r3', titleUz: 'O‘qish va tinglash (B1)', descUz: 'Uzunroq matnlar: rasmiy e’lon, xat, qisqa maqola. Asosiy fikr, sabab va tafsilotni toping.', level: 'B1',
  lessons: [
    mk({
      id: 'ru.r3l1', titleUz: 'Rasmiy e’lonlar', canDoUz: 'ish joyi, bank va idora e’lonlaridagi asosiy fikrni topa olasiz',
      blocks: [{ title: 'Uzun matnni o‘qish', body: ['Avval birinchi gapni o‘qing — kimga va nima haqida ekanini aytadi. Rasmiy e’lon ko‘pincha «Уважа́емые…» (Hurmatli…) bilan boshlanadi.', 'Sabab so‘zlarini qidiring: в связи́ с (… munosabati bilan), из-за, так как. Vaqt: в понеде́льник, с понеде́льника.'] }],
      cards: [["объявле'ние", 'e’lon'], ["уважа'емые", 'hurmatli'], ["сотру'дники", 'xodimlar'], ["в связи' с", '… munosabati bilan'], ["ремо'нт", 'ta’mir'], ["ремо'нтом", 'ta’mir (bilan)'], ["заво'д", 'zavod'], ["в понеде'льник", 'dushanba kuni'], ["рабо'тать не бу'дет", 'ishlamaydi'], ["В понеде'льник заво'д рабо'тать не бу'дет.", 'Dushanba kuni zavod ishlamaydi.'], ["обы'чно", 'odatdagidek'], ["клие'нты", 'mijozlar'], ["Ты чита'л объявле'ние?", 'E’lonni o‘qidingmi?'], ["В связи' с ремо'нтом.", 'Ta’mir munosabati bilan.']],
      sentences: [["В понеде'льник заво'д рабо'тать не бу'дет.", ["В", "понеде'льник", "заво'д", "рабо'тать", "не", "бу'дет."], 'Dushanba kuni zavod ishlamaydi.']],
      dialog: [['A', "Ты чита'л объявле'ние?", 'E’lonni o‘qidingmi?'], ['B', "Да, в понеде'льник заво'д рабо'тать не бу'дет.", 'Ha, dushanba kuni zavod ishlamaydi.'], ['A', "Почему'?", 'Nega?'], ['B', "В связи' с ремо'нтом.", 'Ta’mir munosabati bilan.']],
      writing: [['Ruscha «Dushanba kuni zavod ishlamaydi» deb yozing', "В понеде'льник заво'д рабо'тать не бу'дет"]],
      passages: [
        ["Уважа'емые сотру'дники! В понеде'льник заво'д рабо'тать не бу'дет в связи' с ремо'нтом. Во вто'рник мы рабо'таем как обы'чно.", 'Hurmatli xodimlar! Dushanba kuni zavod ta’mir munosabati bilan ishlamaydi. Seshanba kuni odatdagidek ishlaymiz.', 'Nega dushanba kuni zavod ishlamaydi?', ['Bayram uchun', 'Ta’mir uchun', 'Ob-havo tufayli', 'Ishchilar kam bo‘lgani uchun'], 1],
        ["Объявле'ние. Продли'ть па'тент мо'жно то'лько по за'писи че'рез интерне'т.", 'E’lon. Patentni faqat internet orqali navbatga yozilib uzaytirish mumkin.', 'Patentni qanday uzaytirish mumkin?', ['Faqat internet orqali yozilib', 'Pochta orqali', 'Telefon orqali', 'Navbatsiz kelib'], 0],
        ["Уважа'емые клие'нты! В суббо'ту но'чью интерне'т-банк рабо'тать не бу'дет.", 'Hurmatli mijozlar! Shanba kechasi internet-bank ishlamaydi.', 'Internet-bank qachon ishlamaydi?', ['Juma kechasi', 'Shanba kechasi', 'Yakshanba ertalab', 'Dushanba kuni'], 1],
        ["В суббо'ту в па'рке врач консульти'рует беспла'тно. Приходи'те все!", 'Shanba kuni parkda shifokor bepul maslahat beradi. Hamma kelsin!', 'Shanba kuni parkda nima bor?', ['Konsert', 'Shifokorning bepul maslahati', 'Bozor', 'Sport musobaqasi'], 1],
      ],
    }),
    mk({
      id: 'ru.r3l2', titleUz: 'Xat va qisqa maqola', canDoUz: 'shaxsiy xat va maqoladagi fikr va sababni tushuna olasiz',
      blocks: [{ title: 'Fikr va sabab', body: ['Xatda yozuvchining rejasi (хочу́, ду́маю) va hissi (скуча́ю, привы́к) muhim. Shularni topsangiz, savolga javob tayyor.', 'Maqolada по да́нным (ma’lumotlarga ko‘ra) manbani, потому́ что va для esa sababni ko‘rsatadi.'] }],
      cards: [["письмо'", 'xat'], ["скуча'ю", 'sog‘inyapman'], ["Я о'чень скуча'ю.", 'Juda sog‘inyapman.'], ["скуча'ет", 'sog‘inyapti'], ["привы'к", 'ko‘nikdim (erkak)'], ["иссле'дование", 'tadqiqot'], ["иностра'нцы", 'chet elliklar'], ["коли'чество", 'soni, miqdori'], ["занима'юсь спо'ртом", 'sport bilan shug‘ullanaman'], ["Ты получи'л письмо'?", 'Xatni oldingmi?'], ["Да, от ма'мы. Она' о'чень скуча'ет.", 'Ha, onamdan. U juda sog‘inyapti.'], ["пое'дешь", 'borasan'], ["ле'том", 'yozda'], ["Ты пое'дешь домо'й?", 'Uyga borasanmi?'], ["Да, ле'том.", 'Ha, yozda.']],
      sentences: [["Я о'чень скуча'ю.", ["Я", "о'чень", "скуча'ю."], 'Juda sog‘inyapman.']],
      dialog: [['A', "Ты получи'л письмо'?", 'Xatni oldingmi?'], ['B', "Да, от ма'мы. Она' о'чень скуча'ет.", 'Ha, onamdan. U juda sog‘inyapti.'], ['A', "Ты пое'дешь домо'й?", 'Uyga borasanmi?'], ['B', "Да, ле'том.", 'Ha, yozda.']],
      writing: [['Ruscha «Juda sog‘inyapman» deb yozing', "Я о'чень скуча'ю"]],
      passages: [
        ["Дорога'я ма'ма! Рабо'та идёт хорошо'. Снача'ла бы'ло тру'дно, но тепе'рь я привы'к. Ле'том я хочу' прие'хать домо'й.", 'Aziz onajon! Ish yaxshi ketyapti. Avval qiyin edi, lekin endi ko‘nikdim. Yozda uyga kelmoqchiman.', 'Yozuvchi yozda nima qilmoqchi?', ['Ishni almashtirmoqchi', 'Uyga bormoqchi', 'Ko‘chmoqchi', 'Kursga yozilmoqchi'], 1],
        ["По да'нным иссле'дования, коли'чество иностра'нцев, кото'рые у'чат ру'сский язы'к, вы'росло. Мно'гие у'чат его' для рабо'ты.", 'Tadqiqot ma’lumotlariga ko‘ra, rus tilini o‘rganayotgan chet elliklar soni oshdi. Ko‘pchilik uni ish uchun o‘rganadi.', 'Ko‘pchilik rus tilini nima uchun o‘rganadi?', ['Sayohat uchun', 'Ish uchun', 'Maktab uchun', 'Kino ko‘rish uchun'], 1],
        ["Я занима'юсь спо'ртом ка'ждое у'тро. По'сле того' как я на'чал, я стал лу'чше спать.", 'Men har kuni ertalab sport bilan shug‘ullanaman. Boshlaganimdan keyin yaxshiroq uxlay boshladim.', 'Sportdan keyin nima o‘zgardi?', ['Ko‘proq yeydigan bo‘ldi', 'Yaxshiroq uxlay boshladi', 'Kech turadigan bo‘ldi', 'Ishni almashtirdi'], 1],
        ["Прогно'з пого'ды: в выходны'е ожида'ется си'льный ве'тер. Не выходи'те в мо'ре на ло'дке.", 'Ob-havo prognozi: dam olish kunlari kuchli shamol kutilmoqda. Qayiqda dengizga chiqmang.', 'Dam olish kunlari nima qilmaslik kerak?', ['Qayiqda dengizga chiqish', 'Uyda qolish', 'Ishga borish', 'Kitob o‘qish'], 0],
      ],
    }),
  ],
};
