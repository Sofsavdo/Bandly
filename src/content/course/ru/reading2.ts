import type { LangModule } from '../../../lang/types';
import { mk } from './make';

/** A2 o'qish va tinglash: e'lonlar, jadvallar, xabarlar, qisqa matnlar (lug'at oldingi darslardan). */
export const READ2: LangModule = {
  id: 'ru.r2', titleUz: 'O‘qish va tinglash (A2)', descUz: 'Haqiqiy matnlar: e’lon, jadval, xabar, qisqa hikoya. Matnni o‘qing yoki eshiting va savolga javob bering.', level: 'A2',
  lessons: [
    mk({
      id: 'ru.r2l1', titleUz: 'E’lonlar va jadvallar', canDoUz: 'do‘kon, transport va ish e’lonlarini o‘qib, kerakli ma’lumotni (vaqt, narx, joy) topa olasiz',
      blocks: [
        { title: 'E’londan nima kerak?', body: ['Avval kalit so‘zlarni toping: vaqt (в семь часо́в), narx (со́рок ты́сяч), joy (но́мер пять), holat (закры́т, откры́то). Barcha so‘zni tushunish shart emas.', 'Savolga javob berishdan oldin matnni ikki marta o‘qing yoki eshiting.'] },
      ],
      cards: [["Магази'н закры'т.", 'Do‘kon yopiq.'], ["Мы рабо'таем за'втра.", 'Biz ertaga ishlaymiz.'], ["авто'бус но'мер пять", '5-raqamli avtobus'], ["в семь часо'в", 'soat yettida'], ["Ну'жен продаве'ц.", 'Sotuvchi kerak.'], ["Зарпла'та - со'рок ты'сяч.", 'Maosh — qirq ming.'], ["Апте'ка рабо'тает ка'ждый день.", 'Dorixona har kuni ishlaydi.'], ["Переры'в - оди'н час.", 'Tanaffus — bir soat.'], ["Аре'нда - со'рок ты'сяч.", 'Ijara — qirq ming.']],
      sentences: [["Магази'н закры'т, мы рабо'таем за'втра.", ['Магази\'н', "закры'т,", 'мы', "рабо'таем", "за'втра."], 'Do‘kon yopiq, biz ertaga ishlaymiz.'], ["Авто'бус но'мер пять — в семь часо'в.", ["Авто'бус", "но'мер", 'пять', '—', 'в', 'семь', "часо'в."], '5-raqamli avtobus — soat yettida.']],
      dialog: [['A', "Извини'те, магази'н рабо'тает?", 'Kechirasiz, do‘kon ishlayaptimi?'], ['B', "Нет, сего'дня он закры'т. Мы рабо'таем за'втра.", 'Yo‘q, bugun u yopiq. Biz ertaga ishlaymiz.'], ['A', "А авто'бус но'мер пять — в семь часо'в?", '5-raqamli avtobus soat yettidami?'], ['B', "Да, в семь часо'в.", 'Ha, soat yettida.']],
      passages: [
        ["Внима'ние! Сего'дня магази'н закры'т. За'втра мы рабо'таем.", 'Diqqat! Bugun do‘kon yopiq. Ertaga biz ishlaymiz.', 'Bugun do‘kon qanday?', ['Yopiq', 'Ochiq', 'Ko‘chib ketgan', 'Tanaffusda'], 0],
        ["Расписа'ние: авто'бус но'мер пять — в семь часо'в, в во'семь часо'в, в де'вять часо'в.", 'Jadval: 5-raqamli avtobus — soat yettida, sakkizda, to‘qqizda.', 'Avtobus qachon ketadi?', ['Soat 7, 8 va 9 da', 'Faqat soat 5 da', 'Har soat', 'Faqat kechqurun'], 0],
        ["Ваканси'я: нужен продаве'ц. Зарпла'та — со'рок ты'сяч.", 'Vakansiya: sotuvchi kerak. Maosh — qirq ming.', 'Kim kerak?', ['Sotuvchi', 'Haydovchi', 'Oshpaz', 'Shifokor'], 0],
        ["Апте'ка рабо'тает ка'ждый день. Переры'в — оди'н час.", 'Dorixona har kuni ishlaydi. Tanaffus — bir soat.', 'Dorixona qachon ishlaydi?', ['Har kuni', 'Faqat dushanba', 'Hech qachon', 'Faqat yakshanba'], 0],
        ["Кварти'ра в аре'нду: две ко'мнаты, ку'хня. Аре'нда — со'рок ты'сяч.", 'Kvartira ijaraga: ikki xona, oshxona. Ijara — qirq ming.', 'Nechta xona bor?', ['Ikkita', 'Bitta', 'Uchta', 'To‘rtta'], 0],
      ],
      writing: [['Ruscha «Do‘kon yopiq» deb yozing', "Магази'н закры'т"], ['Ruscha «Sotuvchi kerak» deb yozing', "Нужен продаве'ц"], ['Ruscha «Tanaffus — bir soat» deb yozing', "Переры'в - оди'н час"]],
    }),
    mk({
      id: 'ru.r2l2', titleUz: 'Xabarlar va SMS', canDoUz: 'qisqa shaxsiy xabarlarni (SMS, messenjer) o‘qib tushunasiz va nima so‘ralayotganini topa olasiz',
      blocks: [
        { title: 'Xabarlar qisqa va oddiy', body: ['Xabarda odatda: salom, asosiy gap (nima bo‘ldi / nima kerak), vaqt, iltimos. Masalan: «Я опа́здываю. Бу́ду в шесть.» Siz bunday gaplarni o‘rgandingiz.', 'Javob yozayotganda xuddi shu so‘zlardan foydalaning: «Хорошо́. Договори́лись.»'] },
      ],
      cards: [["Мне пло'хо, боли'т голова'.", 'Menga yomon: boshim og‘riyapti.'], ["Позвони' мне ве'чером.", 'Kechqurun menga qo‘ng‘iroq qil.'], ["Я опа'здываю на встре'чу.", 'Men uchrashuvga kechikyapman.'], ["Я бу'ду в шесть часо'в.", 'Men soat oltida bo‘laman.'], ["Спаси'бо за подаро'к!", 'Sovg‘a uchun rahmat!'], ["Он о'чень краси'вый.", 'U juda chiroyli.'], ["Я купи'л хлеб, молоко' и сыр.", 'Men non, sut va pishloq sotib oldim.'], ["Нужна' ва'ша по'дпись.", 'Sizning imzoingiz kerak.']],
      sentences: [["Я опа'здываю, я бу'ду в шесть часо'в.", ['Я', "опа'здываю,", 'я', "бу'ду", 'в', 'шесть', "часо'в."], 'Men kechikyapman, soat oltida bo‘laman.'], ["Спаси'бо за подаро'к!", ["Спаси'бо", 'за', "подаро'к!"], 'Sovg‘a uchun rahmat!']],
      dialog: [['A', "Приве'т! Мне пло'хо: боли'т голова'.", 'Salom! Menga yomon: boshim og‘riyapti.'], ['B', "Хорошо'. Я позвоню' ве'чером.", 'Yaxshi. Kechqurun qo‘ng‘iroq qilaman.'], ['A', "Спаси'бо. Я до'ма.", 'Rahmat. Men uydaman.']],
      passages: [
        ["Приве'т! Я до'ма. Мне пло'хо: боли'т голова'. Позвони' ве'чером.", 'Salom! Men uydaman. Menga yomon: boshim og‘riyapti. Kechqurun qo‘ng‘iroq qil.', 'Yozuvchiga nima bo‘ldi?', ['Boshi og‘riyapti', 'Kechikdi', 'Ishlayapti', 'Yo‘qotdi'], 0],
        ["Здра'вствуйте! Я опа'здываю на встре'чу. Я бу'ду в шесть часо'в.", 'Salom! Men uchrashuvga kechikyapman. Soat oltida bo‘laman.', 'U qachon keladi?', ['Soat 6 da', 'Soat 5 da', 'Ertaga', 'Kelmaydi'], 0],
        ["Спаси'бо за подаро'к! Он о'чень краси'вый.", 'Sovg‘a uchun rahmat! U juda chiroyli.', 'Xabar nima haqida?', ['Sovg‘a uchun rahmat', 'Kechikish', 'Ish topish', 'Pul qarzi'], 0],
        ["Ма'ма, я купи'л хлеб, молоко' и сыр. Я бу'ду до'ма в семь.", 'Oyi, men non, sut va pishloq sotib oldim. Soat yettida uyda bo‘laman.', 'U nima sotib olgan?', ['Non, sut va pishloq', 'Faqat non', 'Go‘sht va baliq', 'Hech narsa'], 0],
        ["Позвони'те, пожа'луйста, в банк. Нужна' ва'ша по'дпись.", 'Iltimos, bankka qo‘ng‘iroq qiling. Sizning imzoingiz kerak.', 'Nima kerak?', ['Imzo', 'Pul', 'Pasport', 'Karta'], 0],
      ],
      writing: [['Ruscha «Men kechikyapman» deb yozing', "Я опа'здываю"], ['Ruscha «Sovg‘a uchun rahmat» deb yozing', "Спаси'бо за подаро'к"], ['Ruscha «Kechqurun menga qo‘ng‘iroq qil» deb yozing', "Позвони' мне ве'чером"]],
    }),
    mk({
      id: 'ru.r2l3', titleUz: 'Qisqa matnlar: o‘zi haqida, ob-havo, poyezd', canDoUz: 'to‘rt-besh gapli oddiy matnni (o‘zi haqida, ob-havo, poyezd, mehmonxona) o‘qib yoki eshitib tushunasiz',
      blocks: [
        { title: 'Matn — kichik hikoya', body: ['Qisqa matn bir fikrni 3–5 gapda aytadi. Savolga javob topish uchun «kim?», «qayerda?», «qachon?» so‘zlarini qidiring.', 'Poyezd va mehmonxona matnlarida raqamlar (но́мер, платфо́рма, часы́) eng muhim ma’lumot.'] },
      ],
      cards: [["Меня' зову'т Ази'з. Я живу' в Ташке'нте.", 'Mening ismim Aziz. Men Toshkentda yashayman.'], ["За'втра хо'лодно, бу'дет дождь.", 'Ertaga sovuq, yomg‘ir yog‘adi.'], ["Возьми'те зо'нтик.", 'Soyabon oling.'], ["По'езд но'мер сто двена'дцать.", '112-poyezd.'], ["Платфо'рма три.", '3-platforma.'], ["Но'мер два'дцать пять.", '25-xona.'], ["Ключ на ка'ссе.", 'Kalit kassada.'], ["Врач принима'ет в сре'ду.", 'Shifokor chorshanba kuni qabul qiladi.']],
      sentences: [["За'втра хо'лодно, возьми'те зо'нтик.", ["За'втра", 'хо\'лодно,', "возьми'те", "зо'нтик."], 'Ertaga sovuq, soyabon oling.'], ["По'езд но'мер сто двена'дцать — платфо'рма три.", ["По'езд", "но'мер", 'сто', "двена'дцать", '—', "платфо'рма", 'три.'], '112-poyezd — 3-platforma.']],
      dialog: [['A', "Скажи'те, пожа'луйста, где по'езд но'мер сто двена'дцать?", 'Ayting-chi, iltimos, 112-poyezd qayerda?'], ['B', "Платфо'рма три.", '3-platforma.'], ['A', "Спаси'бо. А ключ?", 'Rahmat. Kalit-chi?'], ['B', "Ключ на ка'ссе.", 'Kalit kassada.']],
      passages: [
        ["Меня' зову'т Ази'з. Я живу' в Ташке'нте. Я рабо'таю в магази'не. Я люблю' футбо'л.", 'Mening ismim Aziz. Men Toshkentda yashayman. Do‘konda ishlayman. Futbolni yaxshi ko‘raman.', 'Aziz qayerda ishlaydi?', ['Do‘konda', 'Bankda', 'Maktabda', 'Kasalxonada'], 0],
        ["За'втра хо'лодно, бу'дет дождь. Возьми'те зо'нтик.", 'Ertaga sovuq, yomg‘ir yog‘adi. Soyabon oling.', 'Ertaga ob-havo qanday?', ['Sovuq va yomg‘ir', 'Issiq va quyoshli', 'Qor', 'Shamol'], 0],
        ["По'езд но'мер сто двена'дцать отправля'ется в де'вять часо'в. Платфо'рма три.", '112-poyezd soat to‘qqizda jo‘naydi. 3-platforma.', 'Poyezd qaysi platformadan jo‘naydi?', ['3-platforma', '9-platforma', '112-platforma', 'Ko‘rsatilmagan'], 0],
        ["Гости'ница. Но'мер два'дцать пять. Ключ на ка'ссе.", 'Mehmonxona. 25-xona. Kalit kassada.', 'Kalit qayerda?', ['Kassada', 'Xonada', 'Eshikda', 'Sizda'], 0],
        ["Врач принима'ет в понеде'льник и в сре'ду.", 'Shifokor dushanba va chorshanba kuni qabul qiladi.', 'Shifokor qachon qabul qiladi?', ['Dushanba va chorshanba', 'Har kuni', 'Faqat juma', 'Yakshanba'], 0],
      ],
      writing: [['Ruscha «Ertaga sovuq, soyabon oling» deb yozing', "За'втра хо'лодно, возьми'те зо'нтик"], ['Ruscha «3-platforma» deb yozing', "Платфо'рма три"], ['Ruscha «Kalit kassada» deb yozing', "Ключ на ка'ссе"]],
    }),
  ],
};
