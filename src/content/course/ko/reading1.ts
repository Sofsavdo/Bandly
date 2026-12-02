// O'qish va tinglash moduli (B1): belgi, e'lon, jadval va xabar — imtihondagi matnni tushunish savollariga o'xshash.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ1: LangModule = {
  id: 'ko.r1', titleUz: 'Matnlarni o‘qish va tinglash', descUz: 'Belgi, e’lon, jadval va xabar: imtihondagi “matnni tushunish” savollariga tayyorlik.',
  lessons: [
    mk({
      id: 'ko.r1l1', titleUz: 'Belgilar va ogohlantirishlar', canDoUz: 'Ish joyi va jamoat joylaridagi belgi va ogohlantirishlarni o‘qib tushuna olasiz', minutes: 10, typing: false,
      blocks: [
        { title: 'Belgini qanday o‘qish kerak', body: ['Belgilar qisqa va qolipli. Avval fe’lning oxiriga qarang: -세요 (“…ing”), -지 마세요 (“…mang”), -ㅂ니다 (rasmiy xabar). Shu qo‘shimchaning o‘zi belgi nimani talab qilishini aytib beradi.', 'Keyin raqam va joy so‘zlarini toping: 층 (qavat), 앞 (old), 안 (ichi). Qolgan so‘zlar tanish bo‘lmasa ham, ma’nosini chiqarib olasiz.'] },
        { title: 'Tinglash bilan', body: ['Bu moduldagi matnlarni avval o‘qing, keyin audioni tinglang: yozuv va tovushni bog‘lash eng yaxshi mashq. Imtihonda ba’zi matnlar faqat eshittiriladi — bunga ham tayyorlaning.', 'Savollar matnning o‘zidan javob topishni talab qiladi. Tarjimani oxirida ko‘rasiz: avval o‘zingiz tushunishga harakat qiling.'] },
      ],
      cards: [['물건', 'narsa, buyum'], ['놓지 마세요', 'qo‘ymang'], ['작동 중', 'ishlayapti (uskuna)'], ['층', 'qavat'], ['이 층', '2-qavat'], ['휴무', 'dam olish kuni (yopiq)'], ['신으세요', 'kiying (oyoq kiyim)']],
      passages: [
        ['비상구\n문 앞에 물건을 놓지 마세요', 'Favqulodda chiqish. Eshik oldiga narsa qo‘ymang.', 'Bu belgi nimani taqiqlaydi?', ['Eshik oldiga narsa qo‘yishni', 'Eshikdan kirishni', 'Telefon ishlatishni', 'Ovqatlanishni'], 0],
        ['기계 작동 중\n만지지 마세요', 'Uskuna ishlayapti. Tegmang.', 'Nima qilish mumkin emas?', ['Uskunaga tegish', 'Uskunani ko‘rish', 'Uskuna yonidan o‘tish', 'Uskuna haqida so‘rash'], 0],
        ['안전모를 꼭 쓰세요\n안전화도 신으세요', 'Kaskani albatta kiying. Himoya poyabzalini ham kiying.', 'Kaskadan tashqari yana nima kiyish kerak?', ['Qo‘lqop', 'Himoya poyabzali', 'Ko‘ylak', 'Shapka'], 1],
        ['화장실은 이 층에 있어요', 'Hojatxona 2-qavatda.', 'Hojatxona qaysi qavatda?', ['1-qavat', '2-qavat', '3-qavat', '4-qavat'], 1],
        ['오늘은 휴무예요\n내일 오세요', 'Bugun dam olish kuni. Ertaga keling.', 'Qachon kelish kerak?', ['Bugun', 'Ertaga', 'Kecha', 'Juma kuni'], 1],
      ],
    }),
    mk({
      id: 'ko.r1l2', titleUz: 'E’lonlar va jadval', canDoUz: 'Ish e’lonlari va jadvaldan vaqt, kun va sanani topa olasiz', minutes: 10, typing: false,
      blocks: [
        { title: 'Vaqt va sana so‘zlariga e’tibor', body: ['E’londa eng muhim narsa — qachon va qayerda. 오전/오후 (tush oldi/keyin), 시 (soat), 월요일… (kun), 일 (sana) so‘zlarini topishga o‘rganing: javob deyarli har doim shularda.', 'Qo‘shimchalarga qarang: -부터 (…dan), -까지 (…gacha), -에 (aniq payt). Ular vaqt oralig‘ini tushunishning kaliti.'] },
        { title: 'Savolga mos qism', body: ['Savolni avval o‘qing, keyin matndan faqat kerakli qismni qidiring. Imtihonda matnning hammasini tushunish shart emas: savolga javob beradigan joyni topish yetarli.', 'Bu darsda yangi kunlar va so‘zlar: 화요일 (seshanba), 이번 주 (shu hafta), 공지 (e’lon), 회의 (yig‘ilish), 들어와요 (kirib keladi, tushadi).'] },
      ],
      cards: [['공지', 'e’lon'], ['회의', 'yig‘ilish'], ['이번 주', 'shu hafta'], ['화요일', 'seshanba'], ['들어와요', 'kirib keladi (pul tushadi)'], ['점심 시간', 'tushlik vaqti']],
      passages: [
        ['공지\n내일 오후 두 시에 회의가 있어요\n사무실로 오세요', 'E’lon. Ertaga tushdan keyin soat 2 da yig‘ilish bor. Ofisga keling.', 'Yig‘ilish qachon?', ['Bugun soat 2 da', 'Ertaga soat 2 da', 'Ertaga soat 12 da', 'Kecha soat 2 da'], 1],
        ['근무 시간\n오전 여덟 시부터 오후 다섯 시까지\n점심 시간은 열두 시부터 한 시까지예요', 'Ish vaqti: ertalab 8 dan tushdan keyin 5 gacha. Tushlik soat 12 dan 1 gacha.', 'Tushlik tanaffusi qachon?', ['8 dan 5 gacha', '12 dan 1 gacha', '5 dan 6 gacha', '1 dan 2 gacha'], 1],
        ['이번 주 월요일은 쉬어요\n화요일부터 일해요', 'Shu hafta dushanba dam olinadi. Seshanbadan ishlanadi.', 'Qaysi kundan ishlanadi?', ['Dushanbadan', 'Seshanbadan', 'Jumadan', 'Yakshanbadan'], 1],
        ['월급은 매달 이십오 일에 들어와요', 'Oylik har oyning 25-kuni tushadi.', 'Oylik qachon tushadi?', ['Har oyning 5-kuni', 'Har oyning 15-kuni', 'Har oyning 25-kuni', 'Har oy oxirida'], 2],
        ['비가 와서 내일 일이 없어요\n집에서 쉬세요', 'Yomg‘ir yog‘ayotgani uchun ertaga ish yo‘q. Uyda dam oling.', 'Ertaga nima qilish kerak?', ['Ishga borish', 'Uyda dam olish', 'Bankka borish', 'Yig‘ilishga borish'], 1],
      ],
    }),
    mk({
      id: 'ko.r1l3', titleUz: 'Xabarlar va e’lonlar', canDoUz: 'Ish xabari, ijara e’loni va dars jadvalini o‘qib to‘g‘ri javob bera olasiz', minutes: 10, typing: false,
      blocks: [
        { title: 'Xabar va e’lon uslubi', body: ['Xabarlarda salomlashuv + vazifa: 안녕하세요 알리 씨 / 내일 … 오세요. E’lonlarda esa gaplar qisqartiriladi: 방 있음 — “xona bor” (fe’l o‘rniga ot shakli). Bunday qisqartirishga ham o‘rganing.', 'Pul miqdori xitoy-koreys raqami bilan: 삼십만 원 = 300 000 von (삼십 — 30, 만 — 10 000: 30 × 10 000).'] },
        { title: 'Ro‘yxat va “va”', body: ['Ikki kunni bog‘lash: 월요일과 수요일 — “dushanba va chorshanba” (-과/와 — otlar orasida “va”; unli bilan tugasa -와, undosh bilan -과). So‘zlashuvda 하고 ham bor.', 'Bu darsdan keyin matnni tushunish savollariga tayyorsiz: keyingi qadam — EPS-TOPIK mashq testi.'] },
      ],
      cards: [['수업', 'dars, kurs'], ['수요일', 'chorshanba'], ['도착해요', 'yetib keladi'], ['삼십만 원', '300 000 von'], ['월요일과 수요일', 'dushanba va chorshanba'], ['저녁 일곱 시', 'kechqurun soat 7']],
      passages: [
        ['안녕하세요 알리 씨\n내일 아침 여덟 시까지 오세요\n안전화를 신고 오세요', 'Salom, Ali janob. Ertaga ertalab soat 8 gacha keling. Himoya poyabzalini kiyib keling.', 'Nima kiyib kelish kerak?', ['Himoya poyabzali', 'Shapka', 'Qo‘lqop', 'Kurtka'], 0],
        ['방 있음\n월세 삼십만 원\n기숙사에서 가까워요', 'Xona bor. Oylik ijara 300 ming von. Yotoqxonaga yaqin.', 'Oylik ijara qancha?', ['30 ming von', '300 ming von', '3 million von', '30 million von'], 1],
        ['도와주세요\n오늘 일이 많아요\n오후 세 시에 와 주세요', 'Yordam bering. Bugun ish ko‘p. Tushdan keyin soat 3 da keling.', 'Qachon kelish kerak?', ['Soat 3 da', 'Soat 2 da', 'Soat 4 da', 'Ertalab'], 0],
        ['죄송합니다\n길이 막혀서 늦어요\n십 분 후에 도착해요', 'Kechirasiz. Yo‘l tirband bo‘lgani uchun kech qolaman. 10 daqiqadan keyin yetib boraman.', 'Necha daqiqadan keyin yetib keladi?', ['5 daqiqadan', '10 daqiqadan', '20 daqiqadan', '30 daqiqadan'], 1],
        ['한국어 수업\n월요일과 수요일 저녁 일곱 시\n회사 사무실에서 해요', 'Koreys tili darsi. Dushanba va chorshanba kechqurun soat 7. Kompaniya ofisida o‘tadi.', 'Dars qaysi kunlari?', ['Dushanba va chorshanba', 'Seshanba va payshanba', 'Juma va shanba', 'Har kuni'], 0],
      ],
    }),
  ],
};
