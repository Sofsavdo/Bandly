import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT55: LangModule = {
  id: 'ko.u55', titleUz: '55-unit: Taxmin: -는 것 같아요, -나 봐요', descUz: 'Ko‘rgan-eshitganingizga asoslangan taxmin: hozirgi, o‘tgan va kelasi.',
  lessons: [
    mk({
      id: 'ko.u55l1', titleUz: '-는 것 같아요 — shekilli (hozir)', canDoUz: 'hozir bo‘layotgan narsani taxmin qila olasiz', minutes: 8,
      blocks: [{ title: 'Hozirgi taxmin', body: ['Fe’l + -는 것 같아요: 비가 오는 것 같아요 — Yomg‘ir yog‘yapti shekilli. 자는 것 같아요 — Uxlayapti shekilli.', 'Sifat + -(으)ㄴ 것 같아요: 바쁜 것 같아요 — Band shekilli. 좋은 것 같아요 — Yaxshi shekilli.'] }],
      cards: [['는 것 같아요', '… shekilli'], ['비가 오는 것 같아요', 'Yomg‘ir yog‘yapti shekilli.'], ['자는 것 같아요', 'Uxlayapti shekilli.'], ['아이가 자는 것 같아요', 'Bola uxlayapti shekilli.'], ['바쁜 것 같아요', 'Band shekilli.'], ['사장님이 바쁜 것 같아요', 'Xo‘jayin band shekilli.'], ['좋은 것 같아요', 'Yaxshi shekilli.'], ['이 방법이 좋은 것 같아요', 'Bu usul yaxshi shekilli.'], ['소리가 나요', 'Ovoz chiqyapti.']],
      sentences: [['비가 오는 것 같아요', ['비가', '오는', '것', '같아요'], 'Yomg‘ir yog‘yapti shekilli.'], ['사장님이 바쁜 것 같아요', ['사장님이', '바쁜', '것', '같아요'], 'Xo‘jayin band shekilli.']],
      dialog: [['A', '밖에 소리가 나요', 'Tashqarida ovoz bor.'], ['B', '비가 오는 것 같아요', 'Yomg‘ir yog‘yapti shekilli.'], ['A', '사장님은 왜 전화를 안 받아요?', 'Xo‘jayin nega telefonni olmayapti?'], ['B', '사장님이 바쁜 것 같아요', 'Xo‘jayin band shekilli.']],
      writing: [['Yozing: Yomg‘ir yog‘yapti shekilli.', ['비가 오는 것 같아요']], ['Yozing: Yaxshi shekilli.', ['좋은 것 같아요']]],
    }),
    mk({
      id: 'ko.u55l2', titleUz: '-(으)ㄴ 것 같아요 — shekilli (o‘tgan)', canDoUz: 'bo‘lib o‘tgan narsani taxmin qila olasiz', minutes: 8,
      blocks: [{ title: 'O‘tgan taxmin', body: ['Fe’l + -(으)ㄴ 것 같아요: 벌써 간 것 같아요 — Allaqachon ketgan shekilli. 밥을 먹은 것 같아요 — Ovqatlangan shekilli.', 'Kelasi: -(으)ㄹ 것 같아요 (A2 da o‘rgangansiz): 늦을 것 같아요 — Kechikadigan shekilli.'] }],
      cards: [['간 것 같아요', 'ketgan shekilli'], ['벌써 간 것 같아요', 'Allaqachon ketgan shekilli.'], ['먹은 것 같아요', 'yegan shekilli'], ['밥을 먹은 것 같아요', 'Ovqatlangan shekilli.'], ['잃어버린 것 같아요', 'yo‘qotgan shekilli'], ['지갑을 잃어버린 것 같아요', 'Hamyonimni yo‘qotganga o‘xshayman.'], ['늦을 것 같아요', 'Kechikadigan shekilli.'], ['조금 늦을 것 같아요', 'Biroz kechikadiganga o‘xshayman.']],
      sentences: [['지갑을 잃어버린 것 같아요', ['지갑을', '잃어버린', '것', '같아요'], 'Hamyonimni yo‘qotganga o‘xshayman.'], ['벌써 간 것 같아요', ['벌써', '간', '것', '같아요'], 'Allaqachon ketgan shekilli.']],
      dialog: [['A', '왜 그래요?', 'Nima bo‘ldi?'], ['B', '지갑을 잃어버린 것 같아요', 'Hamyonimni yo‘qotganga o‘xshayman.'], ['A', '버스에서 잃어버렸어요? 기사님은 벌써 간 것 같아요', 'Avtobusda yo‘qotdingizmi? Haydovchi allaqachon ketgan shekilli.'], ['B', '경찰서에 가야 해요', 'Politsiyaga borishim kerak.']],
      writing: [['Yozing: Hamyonimni yo‘qotganga o‘xshayman.', ['지갑을 잃어버린 것 같아요']], ['Yozing: Kechikadigan shekilli.', ['늦을 것 같아요']]],
    }),
    mk({
      id: 'ko.u55l3', titleUz: '-나 봐요 — …ga o‘xshaydi', canDoUz: 'ko‘rgan narsangizdan xulosa chiqara olasiz', minutes: 8,
      blocks: [{ title: '-나 봐요', body: ['Ko‘rgan dalil asosida taxmin: 사람이 많네요. 맛있나 봐요 — Odam ko‘p ekan. Mazali bo‘lsa kerak.', 'Fe’l + -나 봐요: 비가 오나 봐요. Sifat + -(으)ㄴ가 봐요: 바쁜가 봐요 — Band bo‘lsa kerak.'] }],
      cards: [['나 봐요', '…ga o‘xshaydi (dalil bilan)'], ['맛있나 봐요', 'Mazali bo‘lsa kerak.'], ['사람이 많네요', 'Odam ko‘p ekan.'], ['비가 오나 봐요', 'Yomg‘ir yog‘yapti shekilli.'], ['우산을 쓰고 있어요', 'Soyabon ushlab turibdi.'], ['바쁜가 봐요', 'Band bo‘lsa kerak.'], ['요즘 바쁜가 봐요', 'Hozir band bo‘lsa kerak.'], ['피곤한가 봐요', 'Charchagan bo‘lsa kerak.']],
      sentences: [['사람이 많네요 맛있나 봐요', ['사람이', '많네요', '맛있나', '봐요'], 'Odam ko‘p ekan. Mazali bo‘lsa kerak.'], ['요즘 바쁜가 봐요', ['요즘', '바쁜가', '봐요'], 'Hozir band bo‘lsa kerak.']],
      dialog: [['A', '저 식당에 사람이 많네요', 'Anavi oshxonada odam ko‘p ekan.'], ['B', '맛있나 봐요. 우리도 가 볼까요?', 'Mazali bo‘lsa kerak. Biz ham borib ko‘ramizmi?'], ['A', '좋아요. 그런데 민수 씨는 피곤한가 봐요', 'Yaxshi. Lekin Minsu charchagan bo‘lsa kerak.'], ['B', '요즘 바쁜가 봐요', 'Hozir band bo‘lsa kerak.']],
      writing: [['Yozing: Mazali bo‘lsa kerak.', ['맛있나 봐요']], ['Yozing: Hozir band bo‘lsa kerak.', ['요즘 바쁜가 봐요']]],
    }),
  ],
};
