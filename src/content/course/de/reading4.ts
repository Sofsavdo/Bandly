import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ4: LangModule = {
  id: 'de.r4', titleUz: 'O‘qish va tinglash (B2)', descUz: 'Rasmiy xatlar, e’lonlar va gazeta maqolalari: asosiy fikr, sabab va tafsilotni topish.', level: 'B2',
  lessons: [
    mk({
      id: 'de.r4l1', titleUz: 'Rasmiy xat va e’lonlar', canDoUz: 'idora va transport e’lonlaridagi muddat, sabab va talabni topa olasiz',
      blocks: [{ title: 'Rasmiy matn', body: ['B2 matnlarida passiv va Genitiv predloglari ko‘p: wurde abgelehnt, aufgrund von, innerhalb eines Monats. Avval fe’lni toping — kim nima qilishi kerakligini u aytadi.', 'Savolni o‘qing, so‘ng matndan muddat, sabab yoki talabni qidiring.'] }],
      cards: [['das Schreiben', 'rasmiy xat'], ['die Bauarbeiten', 'qurilish ishlari'], ['nutzen', 'foydalanmoq'], ['am Wochenende', 'dam olish kunlari'], ['zwischen', 'orasida'], ['eines Monats', 'bir oy (ichida)'], ['diesen', 'bu (tushum)'], ['der Hinweis', 'eslatma'], ['Der Zug fällt am Wochenende aus.', 'Dam olish kunlari poyezd bekor.'], ['Hast du das Schreiben gelesen?', 'Rasmiy xatni o‘qidingmi?'], ['Aufgrund von Bauarbeiten.', 'Qurilish ishlari sababli.']],
      sentences: [['Der Zug fällt am Wochenende aus.', ['Der', 'Zug', 'fällt', 'am', 'Wochenende', 'aus.'], 'Dam olish kunlari poyezd bekor.']],
      dialog: [['A', 'Hast du das Schreiben gelesen?', 'Rasmiy xatni o‘qidingmi?'], ['B', 'Ja, der Zug fällt am Wochenende aus.', 'Ha, dam olish kunlari poyezd bekor.'], ['A', 'Warum?', 'Nega?'], ['B', 'Aufgrund von Bauarbeiten.', 'Qurilish ishlari sababli.']],
      writing: [['Nemischa «Dam olish kunlari poyezd bekor» deb yozing', 'Der Zug fällt am Wochenende aus']],
      passages: [
        ['Sehr geehrte Damen und Herren, Ihr Antrag wurde abgelehnt. Gegen diesen Bescheid können Sie innerhalb eines Monats Widerspruch einlegen.', 'Hurmatli xonimlar va janoblar, arizangiz rad etildi. Ushbu qarorga bir oy ichida e’tiroz bildirishingiz mumkin.', 'Qarorga qancha muddatda e’tiroz bildirish mumkin?', ['Bir hafta ichida', 'Bir oy ichida', 'Uch oy ichida', 'Bir yil ichida'], 1],
        ['Aufgrund von Bauarbeiten fällt der Zug am Wochenende aus. Bitte nutzen Sie den Bus.', 'Qurilish ishlari sababli dam olish kunlari poyezd bekor qilinadi. Iltimos, avtobusdan foydalaning.', 'Nega poyezd bekor qilinadi?', ['Ob-havo sababli', 'Qurilish ishlari sababli', 'Avariya sababli', 'Ish tashlash sababli'], 1],
        ['Die Heizung wird am Montag repariert. Bitte seien Sie zwischen acht und zwölf Uhr zu Hause.', 'Isitish dushanba kuni ta’mirlanadi. Iltimos, soat sakkiz bilan o‘n ikki orasida uyda bo‘ling.', 'Dushanba kuni nima bo‘ladi?', ['Isitish ta’mirlanadi', 'Ijara oshadi', 'Kvartira topshiriladi', 'Elektr o‘chadi'], 0],
      ],
    }),
    mk({
      id: 'de.r4l2', titleUz: 'Gazeta maqolalari', canDoUz: 'qisqa maqoladagi asosiy fikr va muammoni tushuna olasiz',
      blocks: [{ title: 'Maqolani o‘qish', body: ['Maqolada manba (laut einer Studie), o‘zgarish (gestiegen, gesunken) va oqibat (deshalb, dennoch) bo‘ladi. Bu so‘zlar savolga yo‘l ko‘rsatadi.', 'je … desto kabi bog‘lovchilar ikki narsaning bog‘liqligini ko‘rsatadi.'] }],
      cards: [['der Artikel', 'maqola'], ['die Studie', 'tadqiqot'], ['immer mehr', 'tobora ko‘proq'], ['sich fühlen', 'o‘zini his qilmoq'], ['allein', 'yolg‘iz'], ['weniger', 'kamroq'], ['der Kontakt', 'aloqa'], ['ziehen', 'ko‘chmoq'], ['deshalb', 'shuning uchun'], ['die Familien', 'oilalar'], ['Immer mehr Menschen lernen Deutsch.', 'Tobora ko‘proq odam nemis tilini o‘rganmoqda.'], ['Hast du den Artikel gelesen?', 'Maqolani o‘qidingmi?']],
      sentences: [['Immer mehr Menschen lernen Deutsch.', ['Immer', 'mehr', 'Menschen', 'lernen', 'Deutsch.'], 'Tobora ko‘proq odam nemis tilini o‘rganmoqda.']],
      dialog: [['A', 'Hast du den Artikel gelesen?', 'Maqolani o‘qidingmi?'], ['B', 'Ja. Immer mehr Menschen lernen Deutsch.', 'Ha. Tobora ko‘proq odam nemis tilini o‘rganmoqda.'], ['A', 'Und die Mieten?', 'Ijara narxlari-chi?'], ['B', 'Die Mieten steigen seit Jahren.', 'Ijara narxlari yillardan beri oshyapti.']],
      writing: [['Nemischa «Tobora ko‘proq odam nemis tilini o‘rganmoqda» deb yozing', 'Immer mehr Menschen lernen Deutsch']],
      passages: [
        ['Laut einer Studie lernen immer mehr Menschen Deutsch. Der Anteil ist im Vergleich zum Vorjahr deutlich gestiegen.', 'Tadqiqotga ko‘ra tobora ko‘proq odam nemis tilini o‘rganmoqda. Ulush o‘tgan yilga nisbatan sezilarli oshgan.', 'Tadqiqotga ko‘ra nima o‘zgardi?', ['Nemis tilini o‘rganuvchilar ko‘paydi', 'O‘rganuvchilar kamaydi', 'Hech narsa o‘zgarmadi', 'Kurslar yopildi'], 0],
        ['Homeoffice spart Zeit. Dennoch fühlen sich viele Menschen allein. Je länger sie zu Hause arbeiten, desto weniger Kontakt haben sie.', 'Uydan ishlash vaqtni tejaydi. Shunga qaramay ko‘p odamlar o‘zini yolg‘iz his qiladi. Uyda qancha uzoq ishlasalar, aloqalari shuncha kamayadi.', 'Uyda uzoq ishlashning kamchiligi nima?', ['Ko‘proq pul sarflanadi', 'Aloqa kamayadi', 'Ish ko‘payadi', 'Vaqt kamayadi'], 1],
        ['Die Mieten steigen seit Jahren. Viele Familien ziehen deshalb außerhalb der Stadt.', 'Ijara narxlari yillardan beri oshmoqda. Shuning uchun ko‘p oilalar shahar tashqarisiga ko‘chmoqda.', 'Ko‘p oilalar nima qilmoqda?', ['Shahar tashqarisiga ko‘chmoqda', 'Uy sotib olmoqda', 'Ijara to‘lamayapti', 'Shahar markaziga ko‘chmoqda'], 0],
      ],
    }),
  ],
};
