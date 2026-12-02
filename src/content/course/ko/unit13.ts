// 13-unit (A2): xavfsizlik va uskunalar — ish joyidagi eng muhim so'zlar va ko'rsatmalar.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT13: LangModule = {
  id: 'ko.u13', titleUz: '18-unit: Xavfsizlik va uskunalar', descUz: 'Ogohlantirish belgilari, uskunani yoqish-o‘chirish, ish ko‘rsatmalari.',
  lessons: [
    mk({
      id: 'ko.u13l1', titleUz: 'Xavfsizlik belgilari', canDoUz: 'Ogohlantirish belgilari va favqulodda holatdagi gaplarni tushunib, yordam so‘ray olasiz', minutes: 9,
      blocks: [
        { title: 'Belgilardagi so‘zlar', body: ['위험 (xavf), 안전 (xavfsizlik), 금지 (taqiq), 출입 금지 (kirish taqiqlangan), 비상구 (favqulodda chiqish), 소화기 (o‘t o‘chirgich). Belgida ko‘rgan zahotiyoq tanib olishingiz xavfsizligingiz uchun muhim.', 'Ko‘pgina so‘zlar xitoy ildizli va qisqa (2 bo‘g‘in): shuning uchun ularni yodlash yengil, yozilishini ham tez eslab qolasiz.'] },
        { title: 'Favqulodda holat', body: ['불 (olov), 사고 (hodisa). “Yong‘in chiqdi” — 불이 났어요; “hodisa yuz berdi” — 사고가 났어요. 나다 — “chiqmoq, yuz bermoq”: 불이 나다, 사고가 나다.', 'Qichqiriq: 불이야! — “Yong‘in!”. Shuni eshitsangiz — avval 비상구 tomonga yuring: 비상구로 가세요.'] },
      ],
      cards: [['위험', 'xavf'], ['안전', 'xavfsizlik'], ['금지', 'taqiq'], ['출입 금지', 'kirish taqiqlangan'], ['비상구', 'favqulodda chiqish'], ['소화기', 'o‘t o‘chirgich'], ['불', 'olov'], ['사고', 'hodisa, baxtsiz hodisa'], ['불이 났어요', 'Yong‘in chiqdi.'], ['비상구는 어디예요?', 'Favqulodda chiqish qayerda?']],
      sentences: [['비상구는 어디예요', ['비상구는', '어디', '예요'], 'Favqulodda chiqish qayerda?'], ['불이 났어요', ['불이', '났어요'], 'Yong‘in chiqdi.'], ['사고가 났어요', ['사고가', '났어요'], 'Hodisa yuz berdi.']],
      dialog: [['A', '불이야!', 'Yong‘in!'], ['B', '비상구로 가세요!', 'Favqulodda chiqishga boring!'], ['A', '소화기는 어디예요?', 'O‘t o‘chirgich qayerda?'], ['B', '저기에 있어요.', 'Anavi yerda.']],
      writing: [['Yozing: xavf.', '위험'], ['Yozing: Yong‘in chiqdi.', ['불이 났어요'], '불 + 이 + 났어요'], ['Yozing: Favqulodda chiqish qayerda?', ['비상구는 어디예요', '비상구가 어디예요'], '비상구 + 는 + 어디예요']],
    }),
    mk({
      id: 'ko.u13l2', titleUz: 'Uskunani yoqish va o‘chirish', canDoUz: 'Uskuna buzilganini aytib, “o‘chirib bering” deb so‘ray olasiz', minutes: 10,
      blocks: [
        { title: '켜요 / 꺼요 — yoqmoq / o‘chirmoq', body: ['켜다 — “yoqmoq”, 끄다 — “o‘chirmoq”. Muloyim shakl: 켜요, 꺼요 (끄다 → 꺼요: ㅡ tovushi tushib ketadi — shunday o‘zgaruvchi fe’lni yodlab oling).', '전원 (quvvat, tok), 스위치 (tugma): 전원을 켜요 — “tokni yoqaman”, 전원을 꺼요 — “tokni o‘chiraman”.'] },
        { title: '-아/어 주세요 — “iltimos, qilib bering”', body: ['Fe’lning -아/어 shakli + 주세요: 꺼 주세요 — “o‘chirib bering”, 수리해 주세요 — “ta’mirlab bering”. O‘zbekchada “o‘chirib bering” ning aynan o‘zi.', '고장 났어요 — “buzildi” (고장 — nosozlik; 나다 — chiqmoq): 기계가 고장 났어요 — “Uskuna buzildi”.'] },
      ],
      cards: [['전원', 'tok, quvvat'], ['스위치', 'tugma'], ['켜요', 'yoqadi'], ['꺼요', 'o‘chiradi'], ['고장', 'nosozlik'], ['고장 났어요', 'Buzildi.'], ['수리해요', 'ta’mirlaydi'], ['작동해요', 'ishlaydi (mexanizm)'], ['전원을 켜요', 'Tokni yoqaman.'], ['전원을 꺼 주세요', 'Tokni o‘chirib bering.'], ['껐어요', 'o‘chirdim']],
      sentences: [['기계가 고장 났어요', ['기계가', '고장', '났어요'], 'Uskuna buzildi.'], ['전원을 꺼 주세요', ['전원을', '꺼', '주세요'], 'Tokni o‘chirib bering.'], ['스위치를 켜세요', ['스위치를', '켜세요'], 'Tugmani yoqing.']],
      dialog: [['A', '기계가 고장 났어요.', 'Uskuna buzildi.'], ['B', '전원을 꺼 주세요.', 'Tokni o‘chirib bering.'], ['A', '네, 껐어요.', 'Mayli, o‘chirdim.'], ['B', '감사합니다.', 'Rahmat.']],
      writing: [['Yozing: Uskuna buzildi.', ['기계가 고장 났어요'], '기계 + 가 + 고장 났어요'], ['Yozing: Tokni o‘chirib bering.', ['전원을 꺼 주세요'], '전원 + 을 + 꺼 주세요'], ['Yozing: Tokni yoqaman.', ['전원을 켜요'], '전원 + 을 + 켜요']],
    }),
    mk({
      id: 'ko.u13l3', titleUz: 'Ish ko‘rsatmalari', canDoUz: 'Boshliqning “buni ko‘chiring, tozalang” kabi ko‘rsatmalarini tushuna olasiz', minutes: 10,
      blocks: [
        { title: 'Kundalik ish fe’llari', body: ['옮기세요 (ko‘chiring), 놓으세요 (qo‘ying), 닦으세요 (arting), 정리하세요 (tartibga soling), 청소하세요 (tozalang). Hammasi -세요 bilan tugaydi — muloyim ko‘rsatma.', 'Negiz undosh bilan tugasa -으세요: 놓다 → 놓으세요, 닦다 → 닦으세요; unli bilan tugasa -세요: 옮기다 → 옮기세요.'] },
        { title: '이거 / 저거 — so‘zlashuv shakli', body: ['이것 ning so‘zlashuvdagi qisqasi — 이거 (“bu”), 저것 ning qisqasi — 저거 (“anavi”). Yozuvda 이것, og‘zaki nutqda 이거: 이거 옮기세요.', 'Vazn so‘zlari: 무거워요 (og‘ir), 가벼워요 (yengil). ㅂ-o‘zgaruvchi fe’llar: 무겁다 → 무거워요.'] },
      ],
      cards: [['옮기세요', 'ko‘chiring'], ['놓으세요', 'qo‘ying'], ['닦으세요', 'arting'], ['정리하세요', 'tartibga soling'], ['청소하세요', 'tozalang'], ['무거워요', 'og‘ir'], ['가벼워요', 'yengil'], ['이거', 'bu (so‘zlashuv)'], ['저거', 'anavi (so‘zlashuv)'], ['여기에 놓으세요', 'Bu yerga qo‘ying.'], ['옮겨요', 'ko‘chiradi']],
      sentences: [['이거 옮기세요', ['이거', '옮기세요'], 'Buni ko‘chiring.'], ['여기에 놓으세요', ['여기에', '놓으세요'], 'Bu yerga qo‘ying.'], ['방을 청소하세요', ['방을', '청소하세요'], 'Xonani tozalang.']],
      dialog: [['A', '이거 옮기세요.', 'Buni ko‘chiring.'], ['B', '무거워요!', 'Og‘ir!'], ['A', '그럼 같이 옮겨요.', 'Unda birga ko‘chiramiz.'], ['B', '네, 좋아요.', 'Mayli.']],
      writing: [['Yozing: Buni ko‘chiring.', ['이거 옮기세요', '이것을 옮기세요'], '이거 + 옮기세요'], ['Yozing: Bu yerga qo‘ying.', ['여기에 놓으세요'], '여기 + 에 + 놓으세요'], ['Yozing: Tozalang.', ['청소하세요'], '청소 + 하세요']],
    }),
  ],
};
