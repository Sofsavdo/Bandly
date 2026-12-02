import type { LangModule } from '../../../lang/types';
import { mk } from './make';

// Kirill alifbosi: harflarni yodlash emas — har bir harf darhol so'z, ovoz va kichik suhbatda. O'zbek kirill yozuvini bilganlar uchun tez o'tadi.
// Tartib: lotinchaga o'xshab bir xil o'qiladigan harflar → «aldamchi» harflar (o'xshaydi, lekin boshqacha o'qiladi) → o'zbek kirilidagi harflar → yangi harflar → urg'u.
export const ALPHABET: LangModule = {
  id: 'ru.abc', titleUz: 'Kirill alifbosi va o‘qish', descUz: 'Rus tili 33 harfli kirill alifbosida yoziladi. 5 qisqa darsda o‘qishni o‘rganasiz — har bir harf so‘z va ovoz bilan.',
  lessons: [
    mk({
      id: 'ru.a1', titleUz: 'Tanish harflar: А, О, У, М, Т, К', canDoUz: '6 ta harfni o‘qiy olasiz va birinchi so‘zlarni o‘qib, tushunasiz: ма́ма, кот, там, тут', minutes: 7,
      blocks: [
        { title: 'Rus yozuvi — kirill', body: ['Rus tili kirill alifbosida yoziladi: 33 ta harf. O‘zbek kirill yozuvini bilsangiz, ko‘p harflar sizga tanish — bu darslar tez o‘tadi. Bilmasangiz ham qiyin emas: har bir harfni so‘z va ovoz orqali o‘rganamiz.', 'Bu darsdagi 6 ta harf lotin harflariga o‘xshaydi va deyarli xuddi shunday o‘qiladi. Faqat bittasiga e’tibor bering: У — lotincha «y» ga o‘xshaydi, lekin «u» o‘qiladi.'],
          table: [{ a: 'А а', b: 'a' }, { a: 'О о', b: 'o' }, { a: 'У у', b: 'u (y emas!)' }, { a: 'М м', b: 'm' }, { a: 'Т т', b: 't' }, { a: 'К к', b: 'k' }] },
      ],
      letters: [['А а', 'a', 'а'], ['О о', 'o', 'о'], ['У у', 'u', 'у', 'Lotincha «y» ga o‘xshaydi, lekin «u» o‘qiladi'], ['М м', 'm', 'ма'], ['Т т', 't', 'та'], ['К к', 'k', 'ка']],
      cards: [["ма'ма", 'onam, oyi'], ['кот', 'mushuk'], ['там', 'u yerda'], ['тут', 'shu yerda, bu yerda'], ['как', 'qanday'], ['кто', 'kim']],
      sentences: [["Ма'ма тут.", ["Ма'ма", 'тут.'], 'Onam shu yerda.'], ['Кот там.', ['Кот', 'там.'], 'Mushuk u yerda.']],
      dialog: [['A', 'Кто там?', 'U yerda kim?'], ['B', "Ма'ма.", 'Onam.'], ['A', 'Кот тут?', 'Mushuk shu yerdami?'], ['B', 'Кот там.', 'Mushuk u yerda.']],
      writing: [['Ruscha «mushuk» deb yozing', 'кот'], ['Ruscha «onam» deb yozing', "ма'ма"]],
    }),
    mk({
      id: 'ru.a2', titleUz: '«Aldamchi» harflar: В, Н, Р, С, Х, Е', canDoUz: 'lotinchaga o‘xshab, boshqacha o‘qiladigan harflarni adashtirmay o‘qiy olasiz; «yo‘q» deya olasiz', minutes: 8,
      blocks: [
        { title: 'O‘xshaydi, lekin boshqacha o‘qiladi', body: ['Bu harflar lotin harflariga o‘xshaydi — eng ko‘p xato shu yerda bo‘ladi. Ularni alohida mashq qilamiz:'],
          table: [{ a: 'В в', b: 'v (lotincha B emas!)' }, { a: 'Н н', b: 'n (lotincha H emas!)' }, { a: 'Р р', b: 'r (lotincha P emas!)' }, { a: 'С с', b: 's (doim «s»)' }, { a: 'Х х', b: 'x (o‘zbekcha «x» kabi)' }, { a: 'Е е', b: 'ye (so‘z boshida), e (undoshdan keyin)' }] },
        { title: 'Masalan', body: ['нет = net (yo‘q) — «n», «e», «t». метро́ = metro. сестра́ = sistra: urg‘usiz «e» qisqa, «i» ga yaqin eshitiladi (urg‘u haqida 5-darsda).'] },
      ],
      letters: [['В в', 'v', 'ва', 'Lotincha B ga o‘xshaydi, lekin «v»'], ['Н н', 'n', 'на', 'Lotincha H ga o‘xshaydi, lekin «n»'], ['Р р', 'r', 'ра', 'Lotincha P ga o‘xshaydi, lekin «r»'], ['С с', 's', 'са'], ['Х х', 'x', 'ха'], ['Е е', 'ye', 'е']],
      cards: [['нет', 'yo‘q'], ['вот', 'mana'], ['сок', 'sharbat'], ['нос', 'burun'], ["сестра'", 'opa; singil'], ["метро'", 'metro'], ["ко'мната", 'xona']],
      sentences: [["Вот метро'.", ['Вот', "метро'."], 'Mana metro.'], ["Нет, сестра' там.", ['Нет,', "сестра'", 'там.'], 'Yo‘q, opam u yerda.']],
      dialog: [['A', "Ма'ма тут?", 'Onang shu yerdami?'], ['B', "Нет. Ма'ма там.", 'Yo‘q. Onam u yerda.'], ['A', "Вот метро'!", 'Mana metro!'], ['B', "Нет, метро' там.", 'Yo‘q, metro u yerda.']],
      writing: [['Ruscha «yo‘q» deb yozing', 'нет'], ['Ruscha «sharbat» deb yozing', 'сок']],
    }),
    mk({
      id: 'ru.a3', titleUz: 'Б, Д, Г, З, Л, П, И, Й, Ы', canDoUz: 'o‘zbek kirilidagi harflarni va yangi «ы» ni o‘qiy olasiz; salom bera, «ha» deya olasiz', minutes: 9,
      blocks: [
        { title: 'O‘zbek kirilidagi kabi', body: ['Bu harflarning ko‘pi o‘zbek kirill yozuvida ham bor va xuddi shunday o‘qiladi:'],
          table: [{ a: 'Б б', b: 'b' }, { a: 'Д д', b: 'd' }, { a: 'Г г', b: 'g' }, { a: 'З з', b: 'z' }, { a: 'Л л', b: 'l' }, { a: 'П п', b: 'p' }, { a: 'И и', b: 'i' }, { a: 'Й й', b: 'y (qisqa)' }] },
        { title: 'Yangi tovush: Ы', body: ['Ы — o‘zbek tilida alohida harfi yo‘q tovush: «qiz» so‘zidagi «i» ga yaqin, lekin tilni orqaga tortib aytiladi. мы = biz. Eshitib, takrorlang: ovoz eng yaxshi o‘qituvchi.', 'Eslatma: so‘z oxirida б, д, г, з jarangsiz aytiladi: хлеб = xlep (non).'] },
      ],
      letters: [['Б б', 'b', 'ба'], ['Д д', 'd', 'да'], ['Г г', 'g', 'га'], ['З з', 'z', 'за'], ['Л л', 'l', 'ла'], ['П п', 'p', 'па'], ['И и', 'i', 'и'], ['Й й', 'y', 'ай', 'Qisqa «y»: май, мой'], ['Ы ы', 'i (qattiq)', 'мы', 'Tilni orqaga tortib aytiladigan «i»']],
      cards: [['да', 'ha'], ["па'па", 'dadam, ota'], ['дом', 'uy'], ["вода'", 'suv'], ['хлеб', 'non'], ['мы', 'biz'], ["Приве'т!", 'Salom! (norasmiy)']],
      sentences: [['Вот дом.', ['Вот', 'дом.'], 'Mana uy.'], ["Па'па и ма'ма тут.", ["Па'па", 'и', "ма'ма", 'тут.'], 'Dadam va onam shu yerda.']],
      dialog: [['A', "Приве'т! Па'па тут?", 'Salom! Dadang shu yerdami?'], ['B', "Да, па'па тут. Ма'ма там.", 'Ha, dadam shu yerda. Onam u yerda.'], ['A', "Вот хлеб и вода'.", 'Mana non va suv.'], ['B', "Да! Приве'т, па'па!", 'Ha! Salom, dada!']],
      writing: [['Ruscha «uy» deb yozing', 'дом'], ['Ruscha «non» deb yozing', 'хлеб'], ['Ruscha «Salom!» (norasmiy) deb yozing', "Приве'т"]],
    }),
    mk({
      id: 'ru.a4', titleUz: 'Ж, Ш, Ч, Щ, Ц, Ф', canDoUz: 'shivillovchi harflarni o‘qiy olasiz; choy so‘ray va «rahmat», «iltimos» deya olasiz', minutes: 9,
      blocks: [
        { title: 'Shivillovchi harflar', body: ['Ж, Ш, Ч o‘zbek kirilidagi kabi: ж = j, ш = sh, ч = ch. Щ — yumshoq va uzunroq «sh» (ещё = yisho). Ц = ts (центр = tsentr). Ф = f.'],
          table: [{ a: 'Ж ж', b: 'j' }, { a: 'Ш ш', b: 'sh' }, { a: 'Ч ч', b: 'ch' }, { a: 'Щ щ', b: 'sh (yumshoq, uzun)' }, { a: 'Ц ц', b: 'ts' }, { a: 'Ф ф', b: 'f' }] },
        { title: 'Eng kerakli so‘zlar', body: ['спаси́бо = rahmat, пожа́луйста = iltimos; marhamat (pajalusta deb aytiladi — «у» va «й» deyarli eshitilmaydi). Bu ikki so‘z har kuni kerak.'] },
      ],
      letters: [['Ж ж', 'j', 'жа'], ['Ш ш', 'sh', 'ша'], ['Ч ч', 'ch', 'ча'], ['Щ щ', 'sh (yumshoq)', 'ща', 'Yumshoq va uzunroq «sh»'], ['Ц ц', 'ts', 'ца'], ['Ф ф', 'f', 'фа']],
      cards: [['чай', 'choy'], ["шко'ла", 'maktab'], ["хорошо'", 'yaxshi'], ["спаси'бо", 'rahmat'], ["пожа'луйста", 'iltimos; marhamat'], ['центр', 'markaz'], ["ча'шка", 'chashka, piyola']],
      sentences: [["Чай, пожа'луйста.", ['Чай,', "пожа'луйста."], 'Choy, iltimos.'], ["Спаси'бо, хорошо'.", ["Спаси'бо,", "хорошо'."], 'Rahmat, yaxshi.']],
      dialog: [['A', "Приве'т! Чай?", 'Salom! Choy (ichasanmi)?'], ['B', "Да, пожа'луйста.", 'Ha, iltimos.'], ['A', "Вот чай и ча'шка.", 'Mana choy va piyola.'], ['B', "Спаси'бо!", 'Rahmat!'], ['A', "Пожа'луйста!", 'Marhamat!']],
      writing: [['Ruscha «choy» deb yozing', 'чай'], ['Ruscha «rahmat» deb yozing', "спаси'бо"]],
    }),
    mk({
      id: 'ru.a5', titleUz: 'Э, Ю, Я, Ё, Ь, Ъ va urg‘u', canDoUz: 'butun alifboni o‘qiy olasiz; urg‘u qoidasini bilasiz; rasmiy salomlasha va xayrlasha olasiz', minutes: 10,
      blocks: [
        { title: 'Oxirgi harflar', body: ['Э = e (э́то = bu). Ю = yu, Я = ya, Ё = yo (ё ustidagi ikki nuqta ko‘pincha yozilmaydi: все / всё). Я — «men» degani ham.', 'Ь (yumshatish belgisi) tovush emas: oldingi undoshni yumshoq qiladi (мать, семья́). Ъ (ajratish belgisi) kam uchraydi. O‘qilishida yumshoqlikni ʼ bilan ko‘rsatamiz.'],
          table: [{ a: 'Э э', b: 'e' }, { a: 'Ю ю', b: 'yu' }, { a: 'Я я', b: 'ya' }, { a: 'Ё ё', b: 'yo (har doim urg‘uli)' }, { a: 'Ь ь', b: 'tovushi yo‘q — yumshatadi' }, { a: 'Ъ ъ', b: 'tovushi yo‘q — ajratadi' }] },
        { title: 'Urg‘u: eng muhim qoida', body: ['Rus so‘zida bitta bo‘g‘in kuchliroq aytiladi. Darslarda urg‘uni ´ belgisi bilan ko‘rsatamiz: молоко́. Urg‘usiz «o» «a» kabi eshitiladi: молоко́ = malako, хорошо́ = xarasho.', 'Kitob va ko‘chadagi yozuvlarda urg‘u belgisi bo‘lmaydi. Shuning uchun har bir so‘zni ovoz bilan o‘rganing va takrorlang. Yozishda urg‘u belgisini qo‘yish shart emas.'] },
      ],
      letters: [['Э э', 'e', 'э'], ['Ю ю', 'yu', 'ю'], ['Я я', 'ya', 'я'], ['Ё ё', 'yo', 'ё', 'Har doim urg‘uli; nuqtalari ko‘pincha yozilmaydi']],
      cards: [['я', 'men'], ["э'то", 'bu'], ["молоко'", 'sut'], ["семья'", 'oila'], ["Здра'вствуйте!", 'Assalomu alaykum! (rasmiy)'], ["Как дела'?", 'Ishlaring qalay?'], ["До свида'ния!", 'Xayr! Ko‘rishguncha! (rasmiy)'], ["Пока'!", 'Xayr! (norasmiy)']],
      sentences: [["Э'то молоко'.", ["Э'то", "молоко'."], 'Bu sut.'], ['Я тут.', ['Я', 'тут.'], 'Men shu yerdaman.']],
      dialog: [['A', "Здра'вствуйте!", 'Assalomu alaykum!'], ['B', "Здра'вствуйте! Как дела'?", 'Vaalaykum assalom! Ishlaringiz qalay?'], ['A', "Хорошо', спаси'бо.", 'Yaxshi, rahmat.'], ['B', "До свида'ния!", 'Xayr!'], ['A', "Пока'!", 'Xayr!']],
      writing: [['Ruscha «bu» deb yozing', "э'то"], ['Ruscha «Assalomu alaykum» (rasmiy) deb yozing', "Здра'вствуйте"]],
    }),
  ],
};
