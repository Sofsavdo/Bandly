// A1 o'qish va tinglash: narx yozuvi, o'zi haqida, kun tartibi (lug'at oldingi A1 darslaridan).
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ0: LangModule = {
  id: 'ko.r0', titleUz: 'O‘qish va tinglash (A1)', descUz: 'Birinchi matnlar: narx, o‘zi haqida, kun tartibi. O‘qing yoki eshiting va savolga javob bering.',
  lessons: [
    mk({
      id: 'ko.r0l1', titleUz: 'Narx va do‘kon yozuvlari', canDoUz: 'do‘kondagi narx yozuvini va qisqa e’lonni o‘qib, narx va holatni topa olasiz', minutes: 8, typing: false,
      blocks: [{ title: 'Narx yozuvi', body: ['Narx yozuvida mahsulot va son bo‘ladi: 빵 이천 원. Faqat shu ikkisini toping; «원» (von) pul birligi.', 'Matnni bir marta o‘qing, bir marta eshiting, so‘ng savolga javob bering.'] }],
      cards: [['가게', 'do‘kon'], ['시장', 'bozor'], ['빵 이천 원', 'Non — ikki ming von.'], ['우유 삼천 원', 'Sut — uch ming von.'], ['가게가 쉬어요', 'Do‘kon dam olyapti (yopiq).'], ['사과는 싸요', 'Olma arzon.'], ['커피는 사천 원이에요', 'Qahva to‘rt ming von.'], ['빵은요?', 'Non-chi?']],
      sentences: [['빵은 이천 원이에요', ['빵은', '이천', '원이에요'], 'Non ikki ming von.'], ['가게가 쉬어요', ['가게가', '쉬어요'], 'Do‘kon yopiq.']],
      dialog: [['A', '우유는 얼마예요?', 'Sut qancha?'], ['B', '삼천 원이에요.', 'Uch ming von.'], ['A', '빵은요?', 'Non-chi?'], ['B', '이천 원이에요.', 'Ikki ming von.']],
      passages: [
        ['빵 이천 원. 우유 삼천 원.', 'Non — ikki ming von. Sut — uch ming von.', 'Sut qancha turadi?', ['3 000 von', '2 000 von', '5 000 von', '1 000 von'], 0],
        ['오늘은 일요일이에요. 가게가 쉬어요.', 'Bugun yakshanba. Do‘kon yopiq.', 'Do‘kon nima uchun yopiq?', ['Yakshanba', 'Bayram', 'Ta’mir', 'Kech bo‘ldi'], 0],
        ['이 가방은 만 원이에요. 저 가방은 이만 원이에요.', 'Bu sumka — o‘n ming von. U sumka — yigirma ming von.', 'U sumka qancha?', ['20 000 von', '10 000 von', '2 000 von', '30 000 von'], 0],
        ['시장에 사과가 많아요. 사과는 싸요.', 'Bozorda olma ko‘p. Olma arzon.', 'Olma haqida nima deyilgan?', ['Arzon', 'Qimmat', 'Oz', 'Yomon'], 0],
        ['커피는 사천 원이에요. 차는 삼천 원이에요.', 'Qahva — to‘rt ming von. Choy — uch ming von.', 'Qaysi biri arzonroq?', ['Choy', 'Qahva', 'Ikkalasi bir xil', 'Aytilmagan'], 0],
      ],
      writing: [['Yozing: Non ikki ming von.', ['빵은 이천 원이에요', '빵 이천 원'], '빵 + 이천 + 원'], ['Yozing: Do‘kon yopiq.', ['가게가 쉬어요'], '가게 + 가 + 쉬어요']],
    }),
    mk({
      id: 'ko.r0l2', titleUz: 'O‘zi haqida: ism, yosh, oila', canDoUz: 'o‘zi haqida 3–4 gapli matnni (ism, yosh, kasb, oila) o‘qib yoki eshitib tushunasiz', minutes: 8, typing: false,
      blocks: [{ title: 'Tanishuv matni', body: ['Odatda tartib: ism → yosh → millat/kasb → oila. Savoldan oldin shu ma’lumotlarni toping.', 'Siz bunday gaplarni 1–3-unitlarda o‘rgandingiz — endi matn bo‘lib o‘qiymiz.'] }],
      cards: [['저는 알리예요', 'Men Aliman.'], ['스물다섯 살이에요', 'Yigirma besh yoshdaman.'], ['우즈베키스탄 사람이에요', 'Men o‘zbekistonlikman.'], ['회사원이에요', 'Men xodimman.'], ['가족이 네 명이에요', 'Oilamiz to‘rt kishi.'], ['동생이 있어요', 'Ukam bor.'], ['서울에 있어요', 'Seulda.']],
      sentences: [['저는 알리예요', ['저는', '알리예요'], 'Men Aliman.'], ['가족이 네 명이에요', ['가족이', '네', '명이에요'], 'Oilamiz to‘rt kishi.']],
      dialog: [['A', '이름이 뭐예요?', 'Ismingiz nima?'], ['B', '저는 알리예요. 스물다섯 살이에요.', 'Men Aliman. Yigirma besh yoshdaman.'], ['A', '어느 나라 사람이에요?', 'Qaysi mamlakatdansiz?'], ['B', '우즈베키스탄 사람이에요.', 'O‘zbekistonlikman.']],
      passages: [
        ['저는 알리예요. 스물다섯 살이에요. 우즈베키스탄 사람이에요.', 'Men Aliman. Yigirma besh yoshdaman. O‘zbekistonlikman.', 'Ali necha yoshda?', ['25', '20', '30', '35'], 0],
        ['저는 회사원이에요. 회사는 서울에 있어요.', 'Men xodimman. Kompaniya Seulda.', 'Kompaniya qayerda?', ['Seulda', 'Toshkentda', 'Pusanda', 'Aytilmagan'], 0],
        ['가족이 네 명이에요. 아버지, 어머니, 저, 동생이에요.', 'Oilamiz to‘rt kishi. Otam, onam, men, ukam.', 'Oilada necha kishi bor?', ['4', '3', '5', '2'], 0],
        ['동생은 스무 살이에요. 학생이에요.', 'Ukam yigirma yoshda. U talaba.', 'Uka kim?', ['Talaba', 'Xodim', 'Shifokor', 'Haydovchi'], 0],
        ['어머니는 선생님이에요. 아버지는 의사예요.', 'Onam o‘qituvchi. Otam shifokor.', 'Otasi kim?', ['Shifokor', 'O‘qituvchi', 'Haydovchi', 'Quruvchi'], 0],
      ],
      writing: [['Yozing: Men Aliman.', ['저는 알리예요'], '저 + 는 + 알리예요'], ['Yozing: Oilamiz to‘rt kishi.', ['가족이 네 명이에요'], '가족 + 이 + 네 명이에요']],
    }),
    mk({
      id: 'ko.r0l3', titleUz: 'Kun tartibi va joylar', canDoUz: 'kun tartibi va joylar haqidagi oddiy matnni o‘qib tushunasiz (ish, ovqat, yo‘l)', minutes: 8, typing: false,
      blocks: [{ title: 'Kun tartibi matni', body: ['Vaqt tartibi bilan o‘qing: ertalab → kunduz → kechqurun. 아침 (ertalab), 저녁 (kechqurun) so‘zlari kalit.', 'Kimning kun tartibi? «저는» — o‘zi haqida; «친구는» — boshqasi haqida. Shuni birinchi aniqlang.'] }],
      cards: [['아침에 일어나요', 'Ertalab turaman.'], ['회사에 가요', 'Kompaniyaga boraman.'], ['저녁에 집에 와요', 'Kechqurun uyga kelaman.'], ['지하철을 타요', 'Metroga chiqaman.'], ['병원이 가까워요', 'Kasalxona yaqin.'], ['은행이 멀어요', 'Bank uzoq.']],
      sentences: [['아침에 회사에 가요', ['아침에', '회사에', '가요'], 'Ertalab kompaniyaga boraman.'], ['저녁에 집에 와요', ['저녁에', '집에', '와요'], 'Kechqurun uyga kelaman.']],
      dialog: [['A', '아침에 뭐 해요?', 'Ertalab nima qilasiz?'], ['B', '아침에 일어나요. 그리고 회사에 가요.', 'Ertalab turaman. Va kompaniyaga boraman.'], ['A', '저녁에는요?', 'Kechqurun-chi?'], ['B', '저녁에 집에 와요.', 'Kechqurun uyga kelaman.']],
      passages: [
        ['저는 아침에 일어나요. 지하철을 타요. 회사에 가요.', 'Men ertalab turaman. Metroga chiqaman. Kompaniyaga boraman.', 'U kompaniyaga nima bilan boradi?', ['Metro', 'Avtobus', 'Mashina', 'Piyoda'], 0],
        ['저녁에 집에 와요. 밥을 먹어요. 그리고 자요.', 'Kechqurun uyga kelaman. Ovqat yeyman. Va uxlayman.', 'Kechqurun birinchi nima qiladi?', ['Uyga keladi', 'Ovqat yeydi', 'Uxlaydi', 'Ishlaydi'], 0],
        ['병원이 가까워요. 은행은 멀어요.', 'Kasalxona yaqin. Bank uzoq.', 'Nima yaqin?', ['Kasalxona', 'Bank', 'Maktab', 'Bozor'], 0],
        ['친구는 일요일에 쉬어요. 저는 일요일에도 일해요.', 'Do‘stim yakshanba kuni dam oladi. Men yakshanba kuni ham ishlayman.', 'Yakshanba kuni kim ishlaydi?', ['Matn egasi', 'Do‘st', 'Ikkalasi', 'Hech kim'], 0],
        ['오늘은 월요일이에요. 오후에 친구를 만나요.', 'Bugun dushanba. Tushdan keyin do‘stim bilan uchrashaman.', 'U do‘sti bilan qachon uchrashadi?', ['Tushdan keyin', 'Ertalab', 'Kechqurun', 'Ertaga'], 0],
      ],
      writing: [['Yozing: Ertalab turaman.', ['아침에 일어나요'], '아침 + 에 + 일어나요'], ['Yozing: Kechqurun uyga kelaman.', ['저녁에 집에 와요'], '저녁 + 에 + 집에 와요']],
    }),
  ],
};
