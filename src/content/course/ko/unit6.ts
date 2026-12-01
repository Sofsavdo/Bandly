// 6-unit: kundalik harakatlar. 해요체 (-요), vaqt so'zlari, o'tgan va kelasi zamon.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT6: LangModule = {
  id: 'ko.u6', titleUz: '6-unit: Kundalik hayot', descUz: 'Nima qilasiz? Qachon? Kecha nima qildingiz, ertaga nima qilasiz?',
  lessons: [
    mk({
      id: 'ko.u6l1', titleUz: 'Nima qilyapsiz? Asosiy fe’llar', canDoUz: 'Kundalik harakatlarni (boraman, kelaman, uxlayman, ishlayman) muloyim shaklda ayta olasiz', minutes: 10,
      blocks: [
        { title: 'Fe’l oxirida -요: hamma uchun bir xil', body: ['Kundalik muloyim nutqda fe’l oxiriga “-요” qo‘shiladi: 가요 (boraman / boradi), 와요 (kelaman / keladi). O‘zbekchada “-man, -san, -di” kabi o‘zgarmaydi — koreyscha hamma shaxs uchun bir xil.', 'Shuning uchun 가요 degani “boraman”, “borasiz”, “boradi”, “boramiz” — qaysi biri ekani gapdan ko‘rinadi. Bu o‘rganishni ancha yengillashtiradi.'] },
        { title: '하다 — “qilmoq”', body: ['Eng ko‘p ishlatiladigan fe’l — 해요 (qiladi). Ko‘p fe’llar “ot + 해요” bilan yasaladi: 공부 (o‘qish) + 해요 = 공부해요 — “o‘qiyman”; 일 (ish) + 해요 = 일해요 — “ishlayman”.', 'O‘zbekchada ham shunday: “dars qilmoq”, “ish qilmoq”. Bu qolip yuzlab so‘zga yetadi.'] },
      ],
      cards: [['가요', 'boradi / boraman'], ['와요', 'keladi / kelaman'], ['자요', 'uxlaydi / uxlayman'], ['봐요', 'ko‘radi'], ['해요', 'qiladi'], ['공부해요', 'o‘qiydi (dars)'], ['일해요', 'ishlaydi'], ['만나요', 'uchrashadi'], ['사요', 'sotib oladi'], ['쉬어요', 'dam oladi']],
      sentences: [['저는 학교에 가요', ['저는', '학교에', '가요'], 'Men maktabga boraman.'], ['저는 한국어를 공부해요', ['저는', '한국어를', '공부해요'], 'Men koreys tilini o‘rganaman.'], ['저는 회사에 가요', ['저는', '회사에', '가요'], 'Men kompaniyaga boraman.']],
      writing: [['Yozing: Men boraman.', ['가요', '저는 가요'], '가요'], ['Yozing: Men koreys tilini o‘rganaman.', ['저는 한국어를 공부해요', '한국어를 공부해요'], '한국어 + 를 + 공부해요'], ['Yozing: Men ishlayman.', ['저는 일해요', '일해요'], '일 + 해요']],
    }),
    mk({
      id: 'ko.u6l2', titleUz: 'Qachon? Kun va vaqt so‘zlari', canDoUz: '“Bugun, ertaga, har kuni” kabi vaqt so‘zlari bilan reja haqida gapira olasiz', minutes: 9,
      blocks: [
        { title: 'Vaqt so‘zi gapning boshiga', body: ['Vaqt so‘zi o‘zbekchadagidek odatda gap boshida turadi: 내일 학교에 가요 — “Ertaga maktabga boraman”. 오늘 일해요 — “Bugun ishlayman”.', 'Hafta kuniga 요일 qo‘shiladi: 월요일 (dushanba), 금요일 (juma), 일요일 (yakshanba).'] },
        { title: '에 — vaqt bilan ham', body: ['Aniq vaqt/kun bilan 에 qo‘shiladi: 주말에 쉬어요 — “Dam olish kunlari dam olaman”. Lekin 오늘, 내일, 어제, 매일 bilan 에 ishlatilmaydi.', 'Qoida: aniq nuqta (kun, soat) — 에; umumiy so‘z (bugun, ertaga, har kuni) — 에 siz.'] },
      ],
      cards: [['오늘', 'bugun'], ['내일', 'ertaga'], ['어제', 'kecha'], ['아침', 'ertalab'], ['저녁', 'kechqurun'], ['매일', 'har kuni'], ['주말', 'dam olish kunlari'], ['월요일', 'dushanba'], ['금요일', 'juma'], ['일요일', 'yakshanba']],
      sentences: [['내일 학교에 가요', ['내일', '학교에', '가요'], 'Ertaga maktabga boraman.'], ['매일 한국어를 공부해요', ['매일', '한국어를', '공부해요'], 'Har kuni koreys tilini o‘rganaman.'], ['주말에 쉬어요', ['주말에', '쉬어요'], 'Dam olish kunlari dam olaman.']],
      writing: [['Yozing: Bugun ishlayman.', ['오늘 일해요', '저는 오늘 일해요'], '오늘 + 일해요'], ['Yozing: Ertaga maktabga boraman.', ['내일 학교에 가요', '저는 내일 학교에 가요'], '내일 + …'], ['Yozing: Har kuni o‘qiyman.', ['매일 공부해요', '저는 매일 공부해요'], '매일 + 공부해요']],
    }),
    mk({
      id: 'ko.u6l3', titleUz: 'Kecha va ertaga', canDoUz: '“Kecha nima qildingiz?”, “ertaga nima qilasiz?” savollariga javob bera olasiz', minutes: 10,
      blocks: [
        { title: 'O‘tgan zamon: -았/었어요', body: ['O‘zbekchada “bordi / yedi” — “-di”. Koreyscha: fe’l negiziga -았어요 / -었어요: 가요 → 갔어요 (bordi), 먹어요 → 먹었어요 (yedi), 해요 → 했어요 (qildi).', 'Eng oson yo‘l: darslarda gap-gap yodlab oling. Qoidani ham bilish yaxshi, lekin avval 갔어요, 왔어요, 먹었어요, 했어요, 봤어요 beshtasini yodlang.'] },
        { title: 'Kelasi zamon: -ㄹ 거예요', body: ['O‘zbekchada “boraman / bormoqchiman” ning o‘rniga: 갈 거예요 (boraman), 먹을 거예요 (yeyman), 할 거예요 (qilaman). Unli bilan tugasa -ㄹ 거예요 (가 → 갈), undosh bilan tugasa -을 거예요 (먹 → 먹을).', 'Savol: 내일 뭐 할 거예요? — “Ertaga nima qilasiz?”'] },
      ],
      cards: [['갔어요', 'bordi'], ['왔어요', 'keldi'], ['먹었어요', 'yedi'], ['했어요', 'qildi'], ['봤어요', 'ko‘rdi'], ['갈 거예요', 'boradi (kelasi)'], ['올 거예요', 'keladi (kelasi)'], ['먹을 거예요', 'yeydi (kelasi)'], ['할 거예요', 'qiladi (kelasi)'], ['공부할 거예요', 'o‘qiydi (kelasi)']],
      sentences: [['어제 학교에 갔어요', ['어제', '학교에', '갔어요'], 'Kecha maktabga bordim.'], ['내일 회사에 갈 거예요', ['내일', '회사에', '갈', '거예요'], 'Ertaga kompaniyaga boraman.'], ['저는 밥을 먹었어요', ['저는', '밥을', '먹었어요'], 'Men guruch yedim.']],
      dialog: [['A', '어제 뭐 했어요?', 'Kecha nima qildingiz?'], ['B', '한국어를 공부했어요.', 'Koreys tilini o‘rgandim.'], ['A', '내일은 뭐 할 거예요?', 'Ertaga nima qilasiz?'], ['B', '회사에 갈 거예요.', 'Kompaniyaga boraman.']],
      writing: [['Yozing: Kecha maktabga bordim.', ['어제 학교에 갔어요', '저는 어제 학교에 갔어요'], '어제 + … + 갔어요'], ['Yozing: Ertaga boraman.', ['내일 갈 거예요', '저는 내일 갈 거예요'], '내일 + 갈 거예요'], ['Yozing: Men guruch yedim.', ['저는 밥을 먹었어요', '밥을 먹었어요'], '밥 + 을 + 먹었어요']],
    }),
  ],
};
