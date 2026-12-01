// 8-unit: ish joyi (EPS-yo'nalishli). Ish joyi so'zlari, ko'rsatmalar, "tushunmadim, qaytaring".
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT8: LangModule = {
  id: 'ko.u8', titleUz: '8-unit: Ish joyida', descUz: 'Ish joyi so‘zlari, ko‘rsatmalarni tushunish, “takrorlang” deyish.',
  lessons: [
    mk({
      id: 'ko.u8l1', titleUz: 'Ish joyi', canDoUz: 'Ish joyidagi asosiy narsa va odamlarni nomlay olasiz', minutes: 9,
      blocks: [
        { title: 'Ish joyi so‘zlari', body: ['공장 (zavod), 사장님 (egasi / direktor), 동료 (hamkasb), 일 (ish), 월급 (oylik), 기계 (mashina, uskuna), 안전모 (kaska), 장갑 (qo‘lqop), 휴식 (tanaffus).', '사장님 so‘zida 님 — hurmat qo‘shimchasi. Koreys ish joyida boshliqni ismi bilan emas, lavozimi + 님 bilan chaqirishadi.'] },
        { title: 'O‘z so‘zlaringiz bilan gapirish', body: ['Bu darsda yangi grammatika yo‘q: avval o‘rganganlaringizni (저는 …에서 일해요, … 이에요/예요) yangi so‘zlar bilan ishlatasiz. Bu — haqiqiy ish joyiga o‘tish.', 'Gaplarni ovoz chiqarib ayting: ishda koreys tilida gapirishning eng qiyin joyi — birinchi marta ochiq gapirish.'] },
      ],
      cards: [['공장', 'zavod'], ['사장님', 'egasi, direktor'], ['동료', 'hamkasb'], ['일', 'ish'], ['월급', 'oylik maosh'], ['기계', 'uskuna, mashina'], ['안전모', 'himoya kaskasi'], ['장갑', 'qo‘lqop'], ['휴식', 'tanaffus']],
      sentences: [['저는 공장에서 일해요', ['저는', '공장에서', '일해요'], 'Men zavodda ishlayman.'], ['사장님은 한국 사람이에요', ['사장님은', '한국', '사람이에요'], 'Direktor koreyslik.']],
      dialog: [['A', '어디에서 일해요?', 'Qayerda ishlaysiz?'], ['B', '저는 공장에서 일해요.', 'Men zavodda ishlayman.'], ['A', '저 사람은 누구예요?', 'Anavi odam kim?'], ['B', '제 동료예요.', 'Mening hamkasbim.']],
      writing: [['Yozing: zavod.', '공장'], ['Yozing: Men zavodda ishlayman.', ['저는 공장에서 일해요', '공장에서 일해요'], '공장 + 에서 + 일해요'], ['Yozing: Mening hamkasbim.', ['제 동료예요'], '제 + 동료예요']],
    }),
    mk({
      id: 'ko.u8l2', titleUz: 'Ko‘rsatmalar: -세요, -지 마세요', canDoUz: 'Ish joyidagi qisqa ko‘rsatma va ogohlantirishlarni tushuna olasiz', minutes: 10,
      blocks: [
        { title: '-세요 — “-ing” (buyruq, lekin muloyim)', body: ['Boshliq va hamkasblar ko‘rsatma berganda fe’l oxiriga -세요 qo‘shiladi: 조심하세요 — “Ehtiyot bo‘ling”, 쉬세요 — “Dam oling”, 안전모를 쓰세요 — “Kaskani kiying”.', 'O‘zbekchadagi “-ing / -ingiz” ga o‘xshaydi: muloyim, buyruq emas, iltimos kabi eshitiladi. Siz ham qaytarishingiz mumkin: 천천히 하세요 — “Sekinroq qiling”.'] },
        { title: '-지 마세요 — “-ma”', body: ['Taqiqlash uchun: fe’l + 지 마세요. 만지지 마세요 — “Tegmang”; 들어가지 마세요 — “Kirmang”.', 'Xavfsizlik belgilarida va ogohlantirishda eng ko‘p uchraydi: shuni bilish ishda xavfsizlik uchun muhim.'] },
      ],
      cards: [['조심하세요', 'Ehtiyot bo‘ling.'], ['안전모를 쓰세요', 'Kaskani kiying.'], ['장갑을 끼세요', 'Qo‘lqop kiying.'], ['쉬세요', 'Dam oling.'], ['빨리 하세요', 'Tezroq qiling.'], ['천천히 하세요', 'Sekinroq qiling.'], ['만지지 마세요', 'Tegmang.'], ['들어가지 마세요', 'Kirmang.'], ['위험해요', 'Xavfli.'], ['알겠습니다', 'Tushundim (rasmiy).']],
      sentences: [['안전모를 쓰세요', ['안전모를', '쓰세요'], 'Kaskani kiying.'], ['만지지 마세요', ['만지지', '마세요'], 'Tegmang.'], ['천천히 하세요', ['천천히', '하세요'], 'Sekinroq qiling.']],
      dialog: [['A', '조심하세요!', 'Ehtiyot bo‘ling!'], ['B', '네, 알겠습니다.', 'Ha, tushundim.'], ['A', '안전모를 쓰세요.', 'Kaskani kiying.'], ['B', '네, 알겠습니다.', 'Ha, tushundim.']],
      writing: [['Yozing: Ehtiyot bo‘ling.', '조심하세요'], ['Yozing: Tegmang.', ['만지지 마세요'], '만지지 + 마세요'], ['Yozing: Tushundim (rasmiy).', '알겠습니다']],
    }),
    mk({
      id: 'ko.u8l3', titleUz: 'Tushunmadim — takrorlang', canDoUz: 'Tushunmasangiz, “takrorlang, sekinroq gapiring” deb ayta olasiz', minutes: 10,
      blocks: [
        { title: 'Eng muhim iboralar', body: ['Tushunmaganingizni yashirmang: 모르겠어요 — “Bilmayman / tushunmadim”. Koreyslar buni normal qabul qiladi; jim turib xato qilgandan ko‘ra yaxshi.', '다시 말해 주세요 — “Qaytadan ayting”; 천천히 말해 주세요 — “Sekin ayting”; 도와주세요 — “Yordam bering”.'] },
        { title: '“주세요” — bering → iltimos', body: ['Oldingi darslarda 주세요 “bering” edi. Fe’l + 아/어 주세요 shakli “… qilib bering”, ya’ni iltimos: 말해 주세요 — “Aytib bering”, 도와주세요 — “Yordam berib bering”.', 'Shu bitta qolip bilan har qanday iltimos qila olasiz: fe’lning -요 shakli + 주세요.'] },
      ],
      cards: [['모르겠어요', 'Bilmayman, tushunmadim.'], ['잘 모르겠어요', 'Yaxshi tushunmadim.'], ['다시 말해 주세요', 'Qaytadan ayting.'], ['천천히 말해 주세요', 'Sekin ayting.'], ['도와주세요', 'Yordam bering.'], ['괜찮아요', 'Yaxshi / hechqisi yo‘q.'], ['아파요', 'Og‘riydi / kasalman.'], ['무슨 뜻이에요?', 'Bu nima degani?'], ['한국어를 잘 못해요', 'Koreyschani yaxshi bilmayman.']],
      sentences: [['다시 말해 주세요', ['다시', '말해', '주세요'], 'Qaytadan ayting.'], ['천천히 말해 주세요', ['천천히', '말해', '주세요'], 'Sekin ayting.'], ['도와 주세요', ['도와', '주세요'], 'Yordam bering.']],
      dialog: [['A', '알겠어요?', 'Tushundingizmi?'], ['B', '아니요, 잘 모르겠어요. 다시 말해 주세요.', 'Yo‘q, yaxshi tushunmadim. Qaytadan ayting.'], ['A', '네, 천천히 말해요.', 'Mayli, sekin aytaman.'], ['B', '알겠어요. 감사합니다.', 'Tushundim. Rahmat.']],
      writing: [['Yozing: Qaytadan ayting.', ['다시 말해 주세요'], '다시 + 말해 + 주세요'], ['Yozing: Yordam bering.', ['도와주세요', '도와 주세요'], '도와 + 주세요'], ['Yozing: Yaxshi tushunmadim.', ['잘 모르겠어요'], '잘 + 모르겠어요']],
    }),
  ],
};
