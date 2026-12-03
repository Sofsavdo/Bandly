import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT56: LangModule = {
  id: 'ko.u56', titleUz: '56-unit: O‘zgarish: -아/어지다, -게 되다, -게 하다', descUz: 'Holat o‘zgarishi, sharoit tufayli bo‘lib qolish va boshqani biror ishga undash.',
  lessons: [
    mk({
      id: 'ko.u56l1', titleUz: 'Sifat + -아/어지다 — …lashmoq', canDoUz: 'holat qanday o‘zgarganini ayta olasiz: 날씨가 추워졌어요', minutes: 8,
      blocks: [{ title: '-아/어지다', body: ['Sifat + -아/어지다 = “…lashib qoldi”: 춥다 → 추워졌어요 (soviy boshladi), 좋다 → 좋아졌어요 (yaxshilandi), 많다 → 많아졌어요 (ko‘paydi).', '한국어가 쉬워졌어요 — Koreys tili osonlashdi. 요즘 일이 많아졌어요 — Hozir ish ko‘paydi.'] }],
      cards: [['추워졌어요', 'Soviy boshladi.'], ['날씨가 추워졌어요', 'Havo soviy boshladi.'], ['좋아졌어요', 'Yaxshilandi.'], ['건강이 좋아졌어요', 'Sog‘ligim yaxshilandi.'], ['많아졌어요', 'Ko‘paydi.'], ['요즘 일이 많아졌어요', 'Hozir ish ko‘paydi.'], ['쉬워졌어요', 'Osonlashdi.'], ['한국어가 쉬워졌어요', 'Koreys tili osonlashdi.'], ['비싸졌어요', 'Qimmatlashdi.']],
      sentences: [['날씨가 추워졌어요', ['날씨가', '추워졌어요'], 'Havo soviy boshladi.'], ['한국어가 쉬워졌어요', ['한국어가', '쉬워졌어요'], 'Koreys tili osonlashdi.']],
      dialog: [['A', '요즘 어때요?', 'Hozir qalaysiz?'], ['B', '건강이 좋아졌어요. 그런데 요즘 일이 많아졌어요', 'Sog‘ligim yaxshilandi. Lekin hozir ish ko‘paydi.'], ['A', '한국어는요?', 'Koreys tili-chi?'], ['B', '한국어가 쉬워졌어요', 'Koreys tili osonlashdi.']],
      writing: [['Yozing: Havo soviy boshladi.', ['날씨가 추워졌어요']], ['Yozing: Koreys tili osonlashdi.', ['한국어가 쉬워졌어요']]],
    }),
    mk({
      id: 'ko.u56l2', titleUz: 'Fe’l + -게 되다 (takror va kengaytma)', canDoUz: 'rejalashtirilmagan natijani ayta olasiz', minutes: 8,
      blocks: [{ title: '-게 되다', body: ['O‘z xohishi bilan emas, sharoit tufayli: 한국에서 일하게 됐어요 — Koreyada ishlaydigan bo‘ldim.', '김치를 좋아하게 됐어요 — Kimchini yoqtirib qoldim. 이사하게 됐어요 — Ko‘chadigan bo‘ldim.'] }],
      cards: [['좋은 소식이 있어요', 'Yaxshi yangilik bor.'], ['일하게 됐어요', 'Ishlaydigan bo‘ldim.'], ['한국에서 일하게 됐어요', 'Koreyada ishlaydigan bo‘ldim.'], ['좋아하게 됐어요', 'Yoqtirib qoldim.'], ['김치를 좋아하게 됐어요', 'Kimchini yoqtirib qoldim.'], ['이사하게 됐어요', 'Ko‘chadigan bo‘ldim.'], ['다음 달에 이사하게 됐어요', 'Keyingi oy ko‘chadigan bo‘ldim.'], ['알게 됐어요', 'Bilib oldim.'], ['그 사람을 알게 됐어요', 'U odam bilan tanishib qoldim.']],
      sentences: [['한국에서 일하게 됐어요', ['한국에서', '일하게', '됐어요'], 'Koreyada ishlaydigan bo‘ldim.'], ['다음 달에 이사하게 됐어요', ['다음', '달에', '이사하게', '됐어요'], 'Keyingi oy ko‘chadigan bo‘ldim.']],
      dialog: [['A', '좋은 소식이 있어요. 한국에서 일하게 됐어요', 'Yaxshi yangilik bor. Koreyada ishlaydigan bo‘ldim.'], ['B', '축하해요! 언제 가요?', 'Tabriklayman! Qachon borasiz?'], ['A', '다음 달에 가요', 'Keyingi oy boraman.'], ['B', '저도 다음 달에 이사하게 됐어요', 'Men ham keyingi oy ko‘chadigan bo‘ldim.']],
      writing: [['Yozing: Koreyada ishlaydigan bo‘ldim.', ['한국에서 일하게 됐어요']], ['Yozing: Kimchini yoqtirib qoldim.', ['김치를 좋아하게 됐어요']]],
    }),
    mk({
      id: 'ko.u56l3', titleUz: '-게 하다 — …tirmoq, majbur qilmoq', canDoUz: 'boshqani biror ishni qilishga undashni ayta olasiz', minutes: 8,
      blocks: [{ title: '-게 하다', body: ['A가 B에게 …게 하다 = A B ga …tirdi: 사장님이 저에게 청소하게 했어요 — Xo‘jayin menga tozalatdi.', '엄마가 아이에게 숙제를 하게 해요 — Ona bolaga uy vazifasini qildiradi. 웃게 해요 — kuldiradi.'] }],
      cards: [['청소하게 했어요', 'Tozalatdi.'], ['사장님이 저에게 청소하게 했어요', 'Xo‘jayin menga tozalatdi.'], ['아이에게', 'bolaga'], ['숙제를 하게 해요', 'Uy vazifasini qildiradi.'], ['엄마가 아이에게 숙제를 하게 해요', 'Ona bolaga uy vazifasini qildiradi.'], ['웃게 해요', 'Kuldiradi.'], ['그 친구는 항상 저를 웃게 해요', 'U do‘stim meni doim kuldiradi.'], ['기다리게 해서 죄송해요', 'Kutdirganim uchun uzr.']],
      sentences: [['사장님이 저에게 청소하게 했어요', ['사장님이', '저에게', '청소하게', '했어요'], 'Xo‘jayin menga tozalatdi.'], ['기다리게 해서 죄송해요', ['기다리게', '해서', '죄송해요'], 'Kutdirganim uchun uzr.']],
      dialog: [['A', '기다리게 해서 죄송해요', 'Kutdirganim uchun uzr.'], ['B', '괜찮아요. 왜 늦었어요?', 'Hechqisi yo‘q. Nega kechikdingiz?'], ['A', '사장님이 저에게 청소하게 했어요', 'Xo‘jayin menga tozalatdi.'], ['B', '아, 그렇군요', 'Ha, shundaymi.']],
      writing: [['Yozing: Kutdirganim uchun uzr.', ['기다리게 해서 죄송해요']], ['Yozing: Xo‘jayin menga tozalatdi.', ['사장님이 저에게 청소하게 했어요']]],
    }),
  ],
};
