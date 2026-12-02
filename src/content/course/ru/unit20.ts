import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT20: LangModule = {
  id: 'ru.u20', titleUz: '25-unit: Kim bilan? va o‘zingiz haqingizda', descUz: '«Bilan» kelishigi (с дру́гом, с ма́мой), o‘zingiz haqingizda erkin hikoya va ko‘chadagi yozuvlarni o‘qish.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.u20l1', titleUz: 'С кем? — с дру́гом, с ма́мой', canDoUz: 'kim bilan yashashingiz, gaplashishingiz va borishingizni ayta olasiz',
      blocks: [
        { title: 'Vosita kelishigi: с + …', body: ['с = bilan. Erkak jinsi -ом (друг → с дру́гом, брат → с бра́том), ayol jinsi -ой (ма́ма → с ма́мой). Kasbda ham shu kelishikni ishlatgansiz: рабо́таю врачо́м!', 'Olmoshlar: со мной (men bilan), с тобо́й (sen bilan), с ним (u bilan), с ней (u bilan, ayol), с на́ми (biz bilan).'],
          table: [{ a: 'друг → с дру́гом', b: 'do‘stim bilan' }, { a: 'ма́ма → с ма́мой', b: 'oyim bilan' }, { a: 'роди́тели → с роди́телями', b: 'ota-onam bilan' }] },
      ],
      cards: [["с дру'гом", 'do‘stim bilan'], ["с ма'мой", 'oyim bilan'], ["с бра'том", 'akam bilan'], ['со мной', 'men bilan'], ["с тобо'й", 'sen bilan'], ['с ним', 'u bilan (erkak)'], ['с ней', 'u bilan (ayol)'], ["с на'ми", 'biz bilan'], ['С кем ты живёшь?', 'Kim bilan yashaysan?'], ["Я живу' с роди'телями.", 'Ota-onam bilan yashayman.'], ["Я говори'л с дру'гом.", 'Do‘stim bilan gaplashdim.']],
      sentences: [["Я живу' с роди'телями.", ['Я', "живу'", 'с', "роди'телями."], 'Ota-onam bilan yashayman.'], ["Я говори'л с ма'мой.", ['Я', "говори'л", 'с', "ма'мой."], 'Oyim bilan gaplashdim.']],
      dialog: [['A', 'С кем ты живёшь?', 'Kim bilan yashaysan?'], ['B', "Я живу' с роди'телями и с бра'том. А ты?", 'Ota-onam va akam bilan yashayman. Sen-chi?'], ['A', "Я живу' с дру'гом.", 'Do‘stim bilan yashayman.'], ['B', "Дава'й пойдём в кино' с на'ми!", 'Biz bilan kinoga boraylik!'], ['A', "С удово'льствием!", 'Bajonidil!']],
      writing: [['Ruscha «Ota-onam bilan yashayman» deb yozing', "Я живу' с роди'телями"], ['Ruscha «oyim bilan» deb yozing (ма́ма → ?)', "с ма'мой"]],
    }),
    mk({
      id: 'ru.u20l2', titleUz: 'O‘zim haqimda: erkin hikoya', canDoUz: 'o‘zingiz haqingizda 5–6 gapli hikoya ayta olasiz: qayerda tug‘ilgansiz, nima qilasiz, nima uchun rus tilini o‘rganyapsiz',
      blocks: [
        { title: 'Hikoya rejasi', body: ['1) Ism: Меня́ зову́т … 2) Tug‘ilgan joy: Я роди́лся (ayol: родила́сь) в Ташке́нте. 3) Ish yoki o‘qish: Я рабо́таю … / Я учу́сь … 4) Oila: У меня́ есть … 5) Maqsad: Я изуча́ю ру́сский язы́к. Я хочу́ говори́ть свобо́дно.', 'Bu A1–A2 da o‘rgangan hamma narsangiz bir hikoyada. Ovoz chiqarib bir necha marta ayting — bu erkin gapirishning eng tez yo‘li.'] },
      ],
      cards: [["Расскажи'те о себе'.", 'O‘zingiz haqingizda gapirib bering.'], ["Я роди'лся в Ташке'нте.", 'Toshkentda tug‘ilganman (erkak).'], ["Я родила'сь в Ташке'нте.", 'Toshkentda tug‘ilganman (ayol).'], ["язы'к", 'til'], ["Я изуча'ю ру'сский язы'к.", 'Rus tilini o‘rganyapman.'], ["свобо'дно", 'erkin'], ["Я хочу' говори'ть свобо'дно.", 'Erkin gapirishni xohlayman.'], ["мечта'", 'orzu'], ["Вы хорошо' говори'те по-ру'сски!", 'Siz ruscha yaxshi gapirasiz!'], ["Я стара'юсь.", 'Harakat qilyapman.']],
      sentences: [["Я изуча'ю ру'сский язы'к.", ['Я', "изуча'ю", "ру'сский", "язы'к."], 'Rus tilini o‘rganyapman.'], ["Я хочу' говори'ть свобо'дно.", ['Я', "хочу'", "говори'ть", "свобо'дно."], 'Erkin gapirishni xohlayman.']],
      dialog: [['A', "Расскажи'те о себе'.", 'O‘zingiz haqingizda gapirib bering.'], ['B', "Меня' зову'т Ази'з. Я роди'лся в Ташке'нте.", 'Ismim Aziz. Toshkentda tug‘ilganman.'], ['A', "Кем вы рабо'таете?", 'Kim bo‘lib ishlaysiz?'], ['B', "Я рабо'таю води'телем. Сейча'с я изуча'ю ру'сский язы'к.", 'Haydovchi bo‘lib ishlayman. Hozir rus tilini o‘rganyapman.'], ['A', "Вы хорошо' говори'те по-ру'сски!", 'Siz ruscha yaxshi gapirasiz!'], ['B', "Спаси'бо! Я стара'юсь. Я хочу' говори'ть свобо'дно.", 'Rahmat! Harakat qilyapman. Erkin gapirishni xohlayman.']],
      writing: [['Ruscha «Rus tilini o‘rganyapman» deb yozing', "Я изуча'ю ру'сский язы'к"], ['Ruscha «Erkin gapirishni xohlayman» deb yozing', "Я хочу' говори'ть свобо'дно"], ['Ruscha «Toshkentda tug‘ilganman» deb yozing (ayol)', "Я родила'сь в Ташке'нте"]],
    }),
    mk({
      id: 'ru.u20l3', titleUz: 'O‘qish: ko‘cha yozuvlari va xabarlar', canDoUz: 'ko‘chadagi yozuvlar, e’lonlar va qisqa xabarlarni o‘qib tushuna olasiz',
      blocks: [
        { title: 'Ko‘p uchraydigan yozuvlar', body: ['вход (kirish), вы́ход (chiqish), откры́то (ochiq), закры́то (yopiq), переры́в (tanaffus), ка́сса (kassa), Не кури́ть! (Chekilmasin!).', 'Eslatma: haqiqiy yozuvlarda urg‘u belgisi bo‘lmaydi. Hozir siz o‘qiy olasiz — tekshirib ko‘ring!'] },
      ],
      cards: [["Внима'ние!", 'Diqqat!'], ['вход', 'kirish'], ["вы'ход", 'chiqish'], ["откры'то", 'ochiq'], ["закры'то", 'yopiq'], ["переры'в", 'tanaffus'], ["ка'сса", 'kassa'], ["Не кури'ть!", 'Chekilmasin!'], ["Ка'сса рабо'тает?", 'Kassa ishlayaptimi?']],
      sentences: [["Вход здесь, а вы'ход там.", ['Вход', 'здесь,', 'а', "вы'ход", 'там.'], 'Kirish shu yerda, chiqish esa u yerda.'], ["Сейча'с переры'в.", ["Сейча'с", "переры'в."], 'Hozir tanaffus.']],
      dialog: [['A', "Извини'те, где вход?", 'Kechirasiz, kirish qayerda?'], ['B', "Вход здесь, а вы'ход там.", 'Kirish shu yerda, chiqish esa u yerda.'], ['A', "А ка'сса рабо'тает?", 'Kassa ishlayaptimi?'], ['B', "Нет, сейча'с переры'в.", 'Yo‘q, hozir tanaffus.'], ['A', "Спаси'бо.", 'Rahmat.']],
      passages: [
        ["Внима'ние! Сего'дня апте'ка не рабо'тает.", 'Diqqat! Bugun dorixona ishlamaydi.', 'Bugun dorixona qanday?', ['Ishlamaydi', 'Ochiq', 'Yangi ochildi', 'Uzoqda'], 0],
        ["Вход здесь. Вы'ход там. Не кури'ть!", 'Kirish shu yerda. Chiqish u yerda. Chekilmasin!', 'Bu yerda nima mumkin emas?', ['Chekish', 'Kirish', 'Chiqish', 'Gaplashish'], 0],
        ["Приве'т! Я в Москве'. Позвони' мне ве'чером. А'нна.", 'Salom! Men Moskvadaman. Kechqurun menga qo‘ng‘iroq qil. Anna.', 'Anna nimani so‘rayapti?', ['Kechqurun qo‘ng‘iroq qilishni', 'Ertalab kelishni', 'Xat yozishni', 'Moskvaga borishni'], 0],
        ["Ка'сса. Переры'в: оди'н час.", 'Kassa. Tanaffus: bir soat.', 'Kassada nima bor?', ['Bir soatlik tanaffus', 'Bitta chipta', 'Bir kilo olma', 'Bitta xona'], 0],
      ],
      writing: [['Ruscha «Chekilmasin!» deb yozing', "Не кури'ть!"], ['Ruscha «Kirish shu yerda» deb yozing', 'Вход здесь']],
    }),
  ],
};
