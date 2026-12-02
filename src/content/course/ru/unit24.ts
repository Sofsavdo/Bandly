import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT24: LangModule = {
  id: 'ru.u24', titleUz: '14-unit: Mahsulotlar, taomlar va ta’m', descUz: 'Bozor va oshxona lug‘ati: sabzavot, meva, go‘sht, mashhur taomlar va «mazali, issiq, shirin» kabi sifatlar.', level: 'A1',
  lessons: [
    mk({
      id: 'ru.u24l1', titleUz: 'Sabzavot va mevalar', canDoUz: 'bozorda sabzavot va mevalarni nomlay olasiz va nima xohlashingizni ayta olasiz',
      blocks: [
        { title: 'Я хочу́ / Я люблю́ + nom', body: ['Nima xohlashingizni aytish uchun: Я хочу́ + so‘z (Men … xohlayman). Nimani yoqtirishni aytish uchun: Я люблю́ + so‘z. Bir xil so‘z shaklida: Я хочу́ арбу́з. Я люблю́ виногра́д.', 'Ko‘plik: помидо́р → помидо́ры, огуре́ц → огурцы́, но виногра́д ko‘pincha birlikda ishlatiladi.'] },
      ],
      cards: [["карто'шка", 'kartoshka'], ["морко'вь", 'sabzi'], ['лук', 'piyoz'], ["помидо'р", 'pomidor'], ["огуре'ц", 'bodring'], ["капу'ста", 'karam'], ["виногра'д", 'uzum'], ["арбу'з", 'tarvuz'], ["апельси'н", 'apelsin'], ["гру'ша", 'nok'], ["бана'н", 'banan'], ["Я люблю' арбу'з.", 'Men tarvuzni yaxshi ko‘raman.'], ["Я хочу' помидо'р и огуре'ц.", 'Men pomidor va bodring xohlayman.']],
      sentences: [["Я люблю' арбу'з.", ['Я', "люблю'", "арбу'з."], 'Men tarvuzni yaxshi ko‘raman.'], ["Я хочу' помидо'р и огуре'ц.", ['Я', "хочу'", "помидо'р", 'и', "огуре'ц."], 'Men pomidor va bodring xohlayman.']],
      dialog: [['A', "Что вы хоти'те?", 'Nima xohlaysiz?'], ['B', "Я хочу' виногра'д и арбу'з.", 'Men uzum va tarvuz xohlayman.'], ['A', "Ско'лько?", 'Qancha?'], ['B', "Оди'н арбу'з, пожа'луйста.", 'Bitta tarvuz, iltimos.'], ['A', "Э'то со'рок рубле'й.", 'Bu qirq rubl.']],
      writing: [['Ruscha «Men tarvuzni yaxshi ko‘raman» deb yozing', "Я люблю' арбу'з"], ['Ruscha «Men pomidor xohlayman» deb yozing', "Я хочу' помидо'р"], ['Ruscha «sabzi» deb yozing', "морко'вь"]],
    }),
    mk({
      id: 'ru.u24l2', titleUz: 'Go‘sht, non-mahsulot va mashhur taomlar', canDoUz: 'ruscha menyuda taomlarni tanib, «Что на обе́д?» degan savolga javob bera olasiz',
      blocks: [
        { title: 'Oshxona so‘zlari', body: ['Asosiy mahsulotlar: ку́рица (tovuq), говя́дина (mol go‘shti), колбаса́ (kolbasa), яйцо́ (tuxum), ма́сло (sariyog‘), соль (tuz).', 'Rus va o‘zbek oshxonasi: борщ (borsh), пельме́ни (chuchvara), плов, ша́шлык, ка́ша (bo‘tqa), бли́ны (bliny). «Что на обе́д?» = Tushlikda nima bor?'] },
      ],
      cards: [["ку'рица", 'tovuq'], ["говя'дина", 'mol go‘shti'], ["колбаса'", 'kolbasa'], ["яйцо'", 'tuxum'], ["ма'сло", 'sariyog‘'], ['соль', 'tuz'], ['борщ', 'borsh'], ["пельме'ни", 'chuchvara'], ['плов', 'osh (plov)'], ["ша'шлык", 'kabob (shashlik)'], ["ка'ша", 'bo‘tqa'], ["бли'ны", 'bliny (yupqa krep)'], ["Что на обе'д?", 'Tushlikda nima bor?'], ["На обе'д борщ и плов.", 'Tushlikka borsh va osh.']],
      sentences: [["На обе'д борщ и плов.", ['На', "обе'д", 'борщ', 'и', 'плов.'], 'Tushlikka borsh va osh.'], ["Я люблю' борщ и плов.", ['Я', "люблю'", 'борщ', 'и', 'плов.'], 'Men borsh va oshni yaxshi ko‘raman.']],
      dialog: [['A', "Что у вас на обе'д?", 'Tushlikka nima bor?'], ['B', "Борщ, пельме'ни и плов.", 'Borsh, chuchvara va osh.'], ['A', "Борщ, пожа'луйста.", 'Borsh, iltimos.'], ['B', "Что ещё?", 'Yana nima?'], ['A', "Хлеб и чай.", 'Non va choy.']],
      writing: [['Ruscha «Tushlikda nima bor?» deb yozing', "Что на обе'д"], ['Ruscha «Tushlikka borsh va osh» deb yozing', "На обе'д борщ и плов"], ['Ruscha «tovuq» deb yozing', "ку'рица"]],
    }),
    mk({
      id: 'ru.u24l3', titleUz: 'Mazali, issiq, shirin: ta’m va harorat', canDoUz: 'taomni baholay olasiz (Э́то о́чень вку́сно!) va xohishingizni aytasiz (без со́ли)',
      blocks: [
        { title: 'Sifat so‘zi otga moslashadi', body: ['Sifat so‘zi otning jinsiga moslashadi: горя́чий чай (он), холо́дная вода́ (она́), све́жий хлеб (он). Hozircha shakllarni jumla ichida yodlang — keyinroq qoidasi alohida o‘rgatiladi.', 'Baho: вку́сно (mazali) — ravish, o‘zgarmaydi: Э́то о́чень вку́сно! Ovqatdan oldin aytadigan odat: Прия́тного аппети́та!'] },
      ],
      cards: [["вку'сно", 'mazali'], ["горя'чий", 'issiq (он)'], ["холо'дный", 'sovuq (он)'], ["сла'дкий", 'shirin'], ['солёный', 'sho‘r'], ["све'жий", 'yangi, toza'], ["о'стрый", 'achchiq (o‘tkir)'], ["горя'чий чай", 'issiq choy'], ["холо'дная вода'", 'sovuq suv'], ["све'жий хлеб", 'yangi non'], ["Э'то о'чень вку'сно!", 'Bu juda mazali!'], ["без со'ли", 'tuzsiz'], ["Прия'тного аппети'та!", 'Yoqimli ishtaha!']],
      sentences: [["Э'то о'чень вку'сно!", ["Э'то", "о'чень", "вку'сно!"], 'Bu juda mazali!'], ["Мне горя'чий чай, пожа'луйста.", ['Мне', "горя'чий", 'чай,', "пожа'луйста."], 'Menga issiq choy, iltimos.']],
      dialog: [['A', "Прия'тного аппети'та!", 'Yoqimli ishtaha!'], ['B', "Спаси'бо! О'чень вку'сно.", 'Rahmat! Juda mazali.'], ['A', "Хоти'те горя'чий чай?", 'Issiq choy xohlaysizmi?'], ['B', "Да, и све'жий хлеб, пожа'луйста.", 'Ha, va yangi non ham, iltimos.']],
      passages: [["Меню': борщ — горя'чий, сок — холо'дный, хлеб — све'жий. Без со'ли и без са'хара.", 'Menyu: borsh — issiq, sharbat — sovuq, non — yangi. Tuzsiz va shakarsiz.', 'Qaysi taom issiq?', ['Borsh', 'Sharbat', 'Non', 'Hech biri'], 0]],
      writing: [['Ruscha «Bu juda mazali!» deb yozing', "Э'то о'чень вку'сно"], ['Ruscha «Menga issiq choy, iltimos» deb yozing', "Мне горя'чий чай, пожа'луйста"], ['Ruscha «Yoqimli ishtaha!» deb yozing', "Прия'тного аппети'та"]],
    }),
  ],
};
