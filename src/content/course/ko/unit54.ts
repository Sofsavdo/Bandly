import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT54: LangModule = {
  id: 'ko.u54', titleUz: '54-unit: Ko‘chirma gap: -다고 해요', descUz: 'Boshqa odamning gapini yetkazish: -다고, -냐고, -(으)라고, -자고 해요.',
  lessons: [
    mk({
      id: 'ko.u54l1', titleUz: 'Xabar: -다고 해요', canDoUz: 'boshqa odam aytgan gapni yetkaza olasiz', minutes: 9,
      blocks: [{ title: 'Darak gap', body: ['Fe’l: -ㄴ/는다고 해요: 간다고 해요 (boraman deyapti), 먹는다고 해요. Sifat: -다고 해요: 바쁘다고 해요 (bandman deyapti).', 'Ot: -(이)라고 해요: 학생이라고 해요. O‘tgan zamon: -았/었다고 해요: 갔다고 해요 (ketdi deyapti).'] }],
      cards: [['다고 해요', '… deyapti'], ['바쁘다고 해요', 'Bandman deyapti.'], ['간다고 해요', 'Boraman deyapti.'], ['내일 온다고 해요', 'Ertaga kelaman deyapti.'], ['아프다고 해요', 'Kasalman deyapti.'], ['민수 씨가 아프다고 해요', 'Minsu kasalman deyapti.'], ['갔다고 해요', 'Ketdi deyishyapti.'], ['사장님이 벌써 갔다고 해요', 'Xo‘jayin allaqachon ketdi deyishyapti.']],
      sentences: [['민수 씨가 아프다고 해요', ['민수', '씨가', '아프다고', '해요'], 'Minsu kasalman deyapti.'], ['내일 온다고 해요', ['내일', '온다고', '해요'], 'Ertaga kelaman deyapti.']],
      dialog: [['A', '민수 씨는 오늘 안 와요?', 'Minsu bugun kelmaydimi?'], ['B', '민수 씨가 아프다고 해요', 'Minsu kasalman deyapti.'], ['A', '언제 와요?', 'Qachon keladi?'], ['B', '내일 온다고 해요', 'Ertaga kelaman deyapti.']],
      writing: [['Yozing: Ertaga kelaman deyapti.', ['내일 온다고 해요']], ['Yozing: Bandman deyapti.', ['바쁘다고 해요']]],
    }),
    mk({
      id: 'ko.u54l2', titleUz: 'Savol: -냐고 해요', canDoUz: 'boshqa odamning savolini yetkaza olasiz', minutes: 9,
      blocks: [{ title: 'Savol gap', body: ['-냐고 해요 / 물어요: 어디에 가냐고 물어요 — Qayerga borasan deb so‘rayapti.', '언제 오냐고 해요 — Qachon kelasan deyapti. 시간이 있냐고 해요 — Vaqting bormi deyapti.'] }],
      cards: [['냐고 해요', '…mi deb so‘rayapti'], ['물어요', 'so‘rayapti'], ['어디에 가냐고 물어요', 'Qayerga borasan deb so‘rayapti.'], ['언제 오냐고 해요', 'Qachon kelasan deyapti.'], ['시간이 있냐고 해요', 'Vaqting bormi deyapti.'], ['괜찮냐고 물어요', 'Yaxshimisan deb so‘rayapti.'], ['엄마가 괜찮냐고 물어요', 'Oyim yaxshimisan deb so‘rayapti.'], ['뭐라고 했어요?', 'Nima dedi?']],
      sentences: [['어디에 가냐고 물어요', ['어디에', '가냐고', '물어요'], 'Qayerga borasan deb so‘rayapti.'], ['엄마가 괜찮냐고 물어요', ['엄마가', '괜찮냐고', '물어요'], 'Oyim yaxshimisan deb so‘rayapti.']],
      dialog: [['A', '사장님이 뭐라고 했어요?', 'Xo‘jayin nima dedi?'], ['B', '내일 시간이 있냐고 해요', 'Ertaga vaqting bormi deyapti.'], ['A', '엄마는요?', 'Oying-chi?'], ['B', '엄마가 언제 오냐고 해요', 'Oyim qachon kelasan deyapti.']],
      writing: [['Yozing: Qayerga borasan deb so‘rayapti.', ['어디에 가냐고 물어요']], ['Yozing: Nima dedi?', ['뭐라고 했어요']]],
    }),
    mk({
      id: 'ko.u54l3', titleUz: 'Buyruq va taklif: -(으)라고, -자고', canDoUz: 'ko‘rsatma va taklifni boshqaga yetkaza olasiz', minutes: 9,
      blocks: [{ title: 'Buyruq va taklif', body: ['Buyruq: -(으)라고 해요: 일찍 오라고 해요 — Erta kel deyapti. 기다리라고 했어요 — Kut dedi.', 'Taklif: -자고 해요: 같이 가자고 해요 — Birga boraylik deyapti. 「주세요」 → 달라고 해요: 물을 달라고 해요 (suv ber deyapti).'] }],
      cards: [['라고 해요', '… deb buyuryapti'], ['일찍 오라고 해요', 'Erta kel deyapti.'], ['기다리라고 했어요', 'Kut dedi.'], ['조금만 기다리라고 했어요', 'Biroz kut dedi.'], ['자고 해요', '…aylik deyapti'], ['같이 가자고 해요', 'Birga boraylik deyapti.'], ['밥 먹자고 해요', 'Ovqatlanaylik deyapti.'], ['물을 달라고 해요', 'Suv ber deyapti.'], ['팀장님', 'bo‘lim boshlig‘i']],
      sentences: [['같이 가자고 해요', ['같이', '가자고', '해요'], 'Birga boraylik deyapti.'], ['조금만 기다리라고 했어요', ['조금만', '기다리라고', '했어요'], 'Biroz kut dedi.']],
      dialog: [['A', '팀장님이 뭐라고 했어요?', 'Bo‘lim boshlig‘i nima dedi?'], ['B', '내일 일찍 오라고 해요', 'Ertaga erta kel deyapti.'], ['A', '또 뭐라고 했어요?', 'Yana nima dedi?'], ['B', '같이 밥 먹자고 해요', 'Birga ovqatlanaylik deyapti.']],
      writing: [['Yozing: Birga boraylik deyapti.', ['같이 가자고 해요']], ['Yozing: Erta kel deyapti.', ['일찍 오라고 해요']]],
    }),
  ],
};
