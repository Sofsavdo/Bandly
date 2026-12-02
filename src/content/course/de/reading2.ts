import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// A2 o‘qish va tinglash: xabarlar, xatlar, ish e’lonlari. Matndagi har bir so‘z shu yoki oldingi darslarda o‘rgatilgan (test tekshiradi).
export const READ2: LangModule = {
  id: 'de.r2', titleUz: 'O‘qish va tinglash (A2)', descUz: 'Xabarlar, xatlar, ish e’lonlari va rejalar: uzunroq matnlarni o‘qib asosiy fikrni topish.', level: 'A2',
  lessons: [
    mk({
      id: 'de.r2l1', titleUz: 'Qisqa xabarlar', canDoUz: 'do‘st yoki hamkasbdan kelgan qisqa xabarni o‘qib, nima so‘ralayotganini tushuna olasiz',
      blocks: [
        { title: 'Xabarni o‘qish usuli', body: ['Avval kim yozgani va nima so‘ralayotganini toping: savol belgisi, vaqt va joy so‘zlariga e’tibor bering. Fe’l oxirida «weil» (chunki) kelsa, sabab aytilyapti.', 'Mashqda matn bo‘yicha savolga javob berasiz. Hamma so‘zni tarjima qilish shart emas — kerakli ma’lumotni toping.'] },
      ],
      cards: [['die Nachricht', 'xabar'], ['Ich komme später, weil ich arbeite.', 'Men keyinroq kelaman, chunki ishlayapman.'], ['Hast du morgen Zeit?', 'Ertaga vaqting bormi?'], ['Wir treffen uns um acht Uhr.', 'Biz soat sakkizda uchrashamiz.'], ['Ich habe leider keine Zeit.', 'Afsuski, vaqtim yo‘q.'], ['Bis morgen!', 'Ertagacha!'], ['Ich habe Zeit.', 'Vaqtim bor.'], ['Wann treffen wir uns?', 'Qachon uchrashamiz?'], ['Hallo Anna!', 'Salom Anna!']],
      sentences: [['Hast du morgen Zeit?', ['Hast', 'du', 'morgen', 'Zeit?'], 'Ertaga vaqting bormi?'], ['Wir treffen uns um acht Uhr.', ['Wir', 'treffen', 'uns', 'um', 'acht', 'Uhr.'], 'Biz soat sakkizda uchrashamiz.']],
      dialog: [['A', 'Hast du morgen Zeit?', 'Ertaga vaqting bormi?'], ['B', 'Ja, ich habe Zeit. Wann treffen wir uns?', 'Ha, vaqtim bor. Qachon uchrashamiz?'], ['A', 'Wir treffen uns um acht Uhr.', 'Soat sakkizda uchrashamiz.'], ['B', 'Gut. Bis morgen!', 'Yaxshi. Ertagacha!']],
      writing: [['Nemischa «Ertaga vaqting bormi?» deb yozing', 'Hast du morgen Zeit'], ['Nemischa «Bis morgen» ma’nosida «Ertagacha!» deb yozing', 'Bis morgen']],
      passages: [
        ['Hallo Anna! Hast du morgen Zeit? Wir treffen uns um acht Uhr. Bis morgen!', 'Salom Anna! Ertaga vaqting bormi? Soat sakkizda uchrashamiz. Ertagacha!', 'Ular qachon uchrashadi?', ['Soat sakkizda', 'Soat to‘qqizda', 'Bugun', 'Kechqurun'], 0],
        ['Ich komme später, weil ich arbeite.', 'Men keyinroq kelaman, chunki ishlayapman.', 'Nima uchun u keyin keladi?', ['Chunki ishlayapti', 'Chunki kasal', 'Chunki uxlayapti', 'Chunki yo‘l yo‘q'], 0],
        ['Ich habe leider keine Zeit. Bis morgen!', 'Afsuski, vaqtim yo‘q. Ertagacha!', 'Yozgan odamda nima bor?', ['Vaqti yo‘q', 'Vaqti ko‘p', 'Mashinasi bor', 'Ishi yo‘q'], 0],
      ],
    }),
    mk({
      id: 'de.r2l2', titleUz: 'Ish e’loni', canDoUz: 'ish e’lonini o‘qib, lavozim, ish vaqti va talablarni topa olasiz',
      blocks: [
        { title: 'E’londa nimani izlash kerak', body: ['Ish e’lonida: «Wir suchen …» (biz … qidiryapmiz), ish vaqti (Vollzeit / Teilzeit), talab (Erfahrung, Deutsch) va bog‘lanish usuli. Raqamlar va kunlarga e’tibor bering.'] },
      ],
      cards: [['Wir suchen eine Pflegekraft.', 'Biz hamshira yordamchisi qidiryapmiz.'], ['Sie haben Erfahrung.', 'Sizda tajriba bor.'], ['Sie sprechen Deutsch.', 'Siz nemischa gapirasiz.'], ['Vollzeit oder Teilzeit.', 'To‘liq yoki yarim stavka.'], ['Schicken Sie Ihren Lebenslauf.', 'Rezyumengizni yuboring.'], ['Ich lese eine Anzeige.', 'Men e’lon o‘qiyapman.'], ['Haben Sie Erfahrung?', 'Sizda tajriba bormi?'], ['Ich spreche Deutsch.', 'Men nemischa gapiraman.'], ['die Erfahrung', 'tajriba']],
      sentences: [['Wir suchen eine Pflegekraft.', ['Wir', 'suchen', 'eine', 'Pflegekraft.'], 'Biz hamshira yordamchisi qidiryapmiz.'], ['Sie sprechen Deutsch.', ['Sie', 'sprechen', 'Deutsch.'], 'Siz nemischa gapirasiz.']],
      dialog: [['A', 'Ich lese eine Anzeige. Wir suchen eine Pflegekraft.', 'Men e’lon o‘qiyapman. Biz hamshira yordamchisi qidiryapmiz.'], ['B', 'Haben Sie Erfahrung?', 'Sizda tajriba bormi?'], ['A', 'Ja, ich habe Erfahrung und ich spreche Deutsch.', 'Ha, tajribam bor va nemischa gapiraman.'], ['B', 'Schicken Sie Ihren Lebenslauf.', 'Rezyumengizni yuboring.']],
      writing: [['Nemischa «Biz hamshira yordamchisi qidiryapmiz» deb yozing', 'Wir suchen eine Pflegekraft'], ['Nemischa «Siz nemischa gapirasiz» deb yozing', 'Sie sprechen Deutsch']],
      passages: [
        ['Wir suchen eine Pflegekraft. Vollzeit oder Teilzeit. Sie haben Erfahrung. Sie sprechen Deutsch.', 'Biz hamshira yordamchisi qidiryapmiz. To‘liq yoki yarim stavka. Sizda tajriba bor. Siz nemischa gapirasiz.', 'Qaysi lavozim qidirilyapti?', ['Hamshira yordamchisi', 'Oshpaz', 'Haydovchi', 'O‘qituvchi'], 0],
        ['Wir suchen eine Pflegekraft. Schicken Sie Ihren Lebenslauf.', 'Biz hamshira yordamchisi qidiryapmiz. Rezyumengizni yuboring.', 'Nima yuborish kerak?', ['Rezyume', 'Rasm', 'Pul', 'Kitob'], 0],
        ['Vollzeit oder Teilzeit. Sie sprechen Deutsch.', 'To‘liq yoki yarim stavka. Siz nemischa gapirasiz.', 'Qaysi til kerak?', ['Nemis tili', 'Rus tili', 'Ingliz tili', 'Turk tili'], 0],
      ],
    }),
    mk({
      id: 'de.r2l3', titleUz: 'Reja va taklif', canDoUz: 'kelajak reja va taklif xatini o‘qib, kim, qachon, nima qilishini tushuna olasiz',
      blocks: [
        { title: 'Reja haqidagi matn', body: ['Rejada: «Ich werde …» (men … qilaman), vaqt (morgen, nächste Woche) va joy. Taklifda: «Ich lade dich ein» (seni taklif qilaman). Savol so‘zlarini — kim, qachon, qayerda — toping.'] },
      ],
      cards: [['Ich lade dich ein.', 'Seni taklif qilaman.'], ['Ich werde Deutsch lernen.', 'Men nemis tilini o‘rganaman.'], ['Kommst du zur Party?', 'Ziyofatga kelasanmi?'], ['Die Party ist am Samstag.', 'Ziyofat shanba kuni.'], ['Ich freue mich.', 'Xursandman.'], ['Ich komme auch.', 'Men ham kelaman.'], ['mitbringen', 'o‘zi bilan olib kelmoq'], ['Super!', 'Ajoyib!'], ['Bis Samstag!', 'Shanbagacha!'], ['Ich werde Essen mitbringen.', 'Men ovqat olib kelaman.']],
      sentences: [['Ich lade dich ein.', ['Ich', 'lade', 'dich', 'ein.'], 'Seni taklif qilaman.'], ['Ich werde Deutsch lernen.', ['Ich', 'werde', 'Deutsch', 'lernen.'], 'Men nemis tilini o‘rganaman.']],
      dialog: [['A', 'Ich lade dich ein. Die Party ist am Samstag.', 'Seni taklif qilaman. Ziyofat shanba kuni.'], ['B', 'Danke! Ich freue mich. Kommst du auch?', 'Rahmat! Xursandman. Sen ham kelasanmi?'], ['A', 'Ja, ich komme. Ich werde auch Essen mitbringen.', 'Ha, kelaman. Men ovqat ham olib kelaman.'], ['B', 'Super! Bis Samstag!', 'Ajoyib! Shanbagacha!']],
      writing: [['Nemischa «Seni taklif qilaman» deb yozing', 'Ich lade dich ein'], ['Nemischa «Men nemis tilini o‘rganaman» deb yozing', 'Ich werde Deutsch lernen']],
      passages: [
        ['Ich lade dich ein. Die Party ist am Samstag. Kommst du?', 'Seni taklif qilaman. Ziyofat shanba kuni. Kelasanmi?', 'Ziyofat qachon?', ['Shanba kuni', 'Yakshanba kuni', 'Juma kuni', 'Dushanba kuni'], 0],
        ['Danke! Ich freue mich. Ich komme.', 'Rahmat! Xursandman. Kelaman.', 'U nima javob beryapti?', ['Keladi', 'Kelmaydi', 'Bilmaydi', 'Kasal'], 0],
        ['Ich werde Deutsch lernen.', 'Men nemis tilini o‘rganaman.', 'U nima qiladi?', ['Nemis tilini o‘rganadi', 'Ishlaydi', 'Uxlaydi', 'Sayohat qiladi'], 0],
      ],
    }),
  ],
};
