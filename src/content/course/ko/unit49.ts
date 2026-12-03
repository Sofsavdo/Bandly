import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT49: LangModule = {
  id: 'ko.u49', titleUz: '49-unit: Restoran va koreys taomlari', descUz: 'Kimchi, bulgogi, bibimbap; buyurtma, ta’m, hisob so‘rash.',
  lessons: [
    mk({
      id: 'ko.u49l1', titleUz: 'Koreys taomlari', canDoUz: 'mashhur koreys taomlarini nomlay olasiz', minutes: 8,
      blocks: [{ title: 'Taomlar', body: ['김치 (kimchi), 불고기 (bulgogi), 비빔밥 (bibimbap), 국 (sho‘rva), 찌개 (qaynatma sho‘rva), 반찬 (qo‘shimcha taomlar), 면 (lapsha), 냉면 (sovuq lapsha), 김밥 (kimbap), 떡볶이 (tokpokki).', '«비빔밥 하나 주세요» — bir bibimbap bering.'] }],
      cards: [['김치', 'kimchi'], ['불고기', 'bulgogi'], ['비빔밥', 'bibimbap'], ['찌개', 'qaynatma sho‘rva'], ['반찬', 'qo‘shimcha taomlar'], ['면', 'lapsha'], ['냉면', 'sovuq lapsha'], ['김밥', 'kimbap'], ['떡볶이', 'tokpokki'], ['비빔밥 하나 주세요', 'Bir bibimbap bering.'], ['김치찌개 주세요', 'Kimchi sho‘rvasi bering.']],
      sentences: [['비빔밥 하나 주세요', ['비빔밥', '하나', '주세요'], 'Bir bibimbap bering.'], ['김치찌개 주세요', ['김치찌개', '주세요'], 'Kimchi sho‘rvasi bering.']],
      dialog: [['A', '뭐 드릴까요?', 'Nima beray?'], ['B', '비빔밥 하나 주세요', 'Bir bibimbap bering.'], ['A', '김치찌개도 주세요', 'Kimchi sho‘rvasini ham bering.']],
      writing: [['Yozing: Bir bibimbap bering.', ['비빔밥 하나 주세요']], ['Yozing: Kimchi sho‘rvasi bering.', ['김치찌개 주세요']]],
    }),
    mk({
      id: 'ko.u49l2', titleUz: 'Buyurtma berish', canDoUz: 'restoranda buyurtmani to‘g‘ri bera olasiz: 맵지 않게 해 주세요, 계산해 주세요', minutes: 8,
      blocks: [{ title: 'Buyurtma', body: ['메뉴 (menyu), 주문 (buyurtma), 주문하다 → 주문해요, 계산서 (hisob), 계산하다 → 계산해요 (to‘layman), 포장 (olib ketish), 맵지 않게 (achchiq bo‘lmasdan).', 'Qolip: 주문할게요 (buyurtma beraman). 포장해 주세요 (olib ketaman). 맵지 않게 해 주세요. 계산해 주세요.'] }],
      cards: [['메뉴', 'menyu'], ['주문', 'buyurtma'], ['계산서', 'hisob'], ['포장', 'olib ketish'], ['주문할게요', 'Buyurtma beraman.'], ['포장해 주세요', 'Olib ketaman, qadoqlab bering.'], ['맵지 않게 해 주세요', 'Achchiq qilmasdan bering.'], ['계산해 주세요', 'Hisobni bering.'], ['여기에서 먹어요', 'Shu yerda yeyman.']],
      sentences: [['맵지 않게 해 주세요', ['맵지', '않게', '해', '주세요'], 'Achchiq qilmasdan bering.'], ['계산해 주세요', ['계산해', '주세요'], 'Hisobni bering.']],
      dialog: [['A', '주문하시겠어요?', 'Buyurtma berasizmi?'], ['B', '비빔밥 하나 주세요. 맵지 않게 해 주세요', 'Bir bibimbap bering. Achchiq qilmasdan bering.'], ['A', '네, 알겠습니다', 'Mayli, tushundim.']],
      writing: [['Yozing: Achchiq qilmasdan bering.', ['맵지 않게 해 주세요']], ['Yozing: Hisobni bering.', ['계산해 주세요']]],
    }),
    mk({
      id: 'ko.u49l3', titleUz: 'Ta’m', canDoUz: 'taomni ta’riflay olasiz: 짜요, 싱거워요, 달아요, 써요', minutes: 8,
      blocks: [{ title: 'Ta’m', body: ['짜다 → 짜요 (sho‘r), 싱겁다 → 싱거워요 (sho‘rligi kam), 달다 → 달아요 (shirin), 쓰다 → 써요 (achchiq-taxir), 시다 → 시어요 (nordon), 맵다 → 매워요, 고소하다 → 고소해요 (yog‘li mazali).', 'Qolip: 너무 짜요 (juda sho‘r). 조금 싱거워요 (biroz sho‘rligi kam).'] }],
      cards: [['짜요', 'sho‘r'], ['싱거워요', 'sho‘rligi kam'], ['달아요', 'shirin'], ['써요', 'taxir'], ['시어요', 'nordon'], ['고소해요', 'yog‘li mazali'], ['너무 짜요', 'Juda sho‘r.'], ['조금 싱거워요', 'Biroz sho‘rligi kam.'], ['커피가 써요', 'Qahva taxir.']],
      sentences: [['너무 짜요', ['너무', '짜요'], 'Juda sho‘r.'], ['커피가 써요', ['커피가', '써요'], 'Qahva taxir.']],
      dialog: [['A', '맛이 어때요?', 'Ta’mi qanday?'], ['B', '너무 짜요', 'Juda sho‘r.'], ['A', '커피는 써요?', 'Qahva taxirmi?']],
      writing: [['Yozing: Juda sho‘r.', ['너무 짜요']], ['Yozing: Qahva taxir.', ['커피가 써요']]],
    }),
  ],
};
