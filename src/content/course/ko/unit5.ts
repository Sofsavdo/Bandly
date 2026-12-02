// 5-unit: ovqat va xarid. Nima yeysiz/ichasiz, "bering", narx.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT5: LangModule = {
  id: 'ko.u5', titleUz: '5-unit: Ovqat va xarid', descUz: 'Yeyish-ichish, buyurtma berish, narxni so‘rash.',
  lessons: [
    mk({
      id: 'ko.u5l1', titleUz: 'Ovqat va ichimlik', canDoUz: 'Eng kerakli ovqat va ichimlik nomlarini bilib, “bu — kimchi” deb ayta olasiz', minutes: 8,
      blocks: [
        { title: 'Birinchi so‘zlar', body: ['밥 — pishgan guruch, shu bilan birga umuman “ovqat”: 밥 먹었어요? — “Ovqat yedingizmi?” (koreyscha salomlashishga o‘xshash muloyim savol).', 'Ichimliklar: 물 (suv), 차 (choy), 커피 (kofe), 우유 (sut). Yeguliklar: 빵 (non, bulka), 고기 (go‘sht), 과일 (meva), 김치 (kimchi).'] },
        { title: 'Mazali!', body: ['맛있어요 — “mazali”. Yolg‘iz so‘z emas, shunday yig‘ilgan: 맛 (maza) + 있어요 (bor) — “mazasi bor”. Teskarisi — 맛없어요 (“mazasiz”).', 'Taom haqida bir marta shuni aytsangiz, koreyslar juda xursand bo‘ladi.'] },
      ],
      cards: [['밥', 'guruch, ovqat'], ['물', 'suv'], ['빵', 'non'], ['고기', 'go‘sht'], ['차', 'choy'], ['커피', 'kofe'], ['우유', 'sut'], ['과일', 'meva'], ['김치', 'kimchi'], ['맛있어요', 'mazali'], ['음식', 'taom, ovqat']],
      sentences: [['이것은 김치예요', ['이것은', '김치', '예요'], 'Bu — kimchi.'], ['물이 없어요', ['물이', '없어요'], 'Suv yo‘q.']],
      writing: [['Yozing: suv.', '물'], ['Yozing: Bu — kimchi.', ['이것은 김치예요'], '김치 + 예요'], ['Yozing: Mazali.', '맛있어요']],
    }),
    mk({
      id: 'ko.u5l2', titleUz: 'Yeyman, ichaman, bering', canDoUz: '“Men guruch yeyman”, “suv bering” deb ayta olasiz', minutes: 10,
      blocks: [
        { title: '을 / 를 — aniqlovchi “-ni”', body: ['O‘zbekchada “nonni yedim, suvni ichdim” deymiz — “-ni” qo‘shimchasi. Koreyscha ham o‘xshash: undosh bilan tugasa 을 (밥을), unli bilan tugasa 를 (커피를).', 'Tartib o‘zbekchadagidek: kim + nima(-ni) + nima qildi: 저는 밥을 먹어요 — “Men guruchni yeyman”. Fe’l har doim oxirida.'] },
        { title: 'Fe’lga “-요” qo‘shilsa muloyim bo‘ladi', body: ['먹어요 (yeydi), 마셔요 (ichadi), 주세요 (bering). Bular hammasi “-요” bilan tugaydi — kundalik muloyim nutq shu.', '주세요 — eng foydali so‘z: restoran va do‘konda bitta so‘z bilan buyurtma bering: 물 주세요 — “Suv bering”.'] },
      ],
      cards: [['먹어요', 'yeydi'], ['마셔요', 'ichadi'], ['주세요', 'bering'], ['좋아해요', 'yaxshi ko‘radi'], ['밥을 먹어요', 'Guruch yeyman.'], ['물을 마셔요', 'Suv ichaman.'], ['커피를 마셔요', 'Kofe ichaman.'], ['빵을 먹어요', 'Non yeyman.'], ['물 주세요', 'Suv bering.'], ['김치를 좋아해요', 'Kimchini yaxshi ko‘raman.'], ['뭘 먹어요?', 'Nima yeysiz?', '뭘 = 뭐를 (“nimani”), so‘zlashuvda qisqartirilgan']],
      sentences: [['저는 밥을 먹어요', ['저는', '밥을', '먹어요'], 'Men guruch yeyman.'], ['저는 물을 마셔요', ['저는', '물을', '마셔요'], 'Men suv ichaman.'], ['커피 주세요', ['커피', '주세요'], 'Kofe bering.']],
      dialog: [['A', '뭘 먹어요?', 'Nima yeysiz?'], ['B', '저는 밥을 먹어요.', 'Men guruch yeyman.'], ['A', '뭘 마셔요?', 'Nima ichasiz?'], ['B', '물을 마셔요.', 'Suv ichaman.']],
      writing: [['Yozing: Men guruch yeyman.', ['저는 밥을 먹어요', '밥을 먹어요'], '밥 + 을 + 먹어요'], ['Yozing: Men kofe ichaman.', ['저는 커피를 마셔요', '커피를 마셔요'], '커피 + 를 + 마셔요'], ['Yozing: Suv bering.', ['물 주세요'], '물 + 주세요']],
    }),
    mk({
      id: 'ko.u5l3', titleUz: 'Do‘konda va kafe', canDoUz: 'Buyurtma berib, narxni so‘ray va tushuna olasiz', minutes: 10,
      blocks: [
        { title: 'Pul: 원 va yirik sonlar', body: ['Koreya puli — 원 (von). Narx doim xitoy-koreys sanog‘i bilan: 천 원 (1000), 오천 원 (5000), 만 원 (10 000), 삼만 원 (30 000). 천 — ming, 만 — o‘n ming (!).', 'O‘zbekchadan farqi: koreyslar “o‘n ming” ni bitta so‘z — 만 — deb sanaydi, “yuz ming” — 십만 (o‘n marta o‘n ming).'] },
        { title: 'Buyurtma qolipi', body: ['Nima + soni + hisob so‘zi + 주세요: 커피 한 잔 주세요 — “Bir piyola kofe bering”. 잔 — piyola/stakan, 병 — shisha.', 'Narx so‘rash: 이것은 얼마예요? — “Bu qancha?”. 얼마 — “qancha”.'] },
      ],
      cards: [['얼마예요?', 'Qancha?'], ['원', 'von (pul birligi)'], ['천', 'ming'], ['만', 'o‘n ming'], ['어서 오세요', 'Xush kelibsiz!'], ['잔', 'piyola, stakan'], ['병', 'shisha'], ['커피 한 잔 주세요', 'Bir piyola kofe bering.'], ['물 두 병 주세요', 'Ikki shisha suv bering.'], ['오천 원이에요', 'Besh ming von.']],
      sentences: [['커피 한 잔 주세요', ['커피', '한', '잔', '주세요'], 'Bir piyola kofe bering.'], ['이것은 얼마예요', ['이것은', '얼마', '예요'], 'Bu qancha?'], ['오천 원이에요', ['오천', '원', '이에요'], 'Besh ming von.']],
      dialog: [['A', '어서 오세요.', 'Xush kelibsiz.'], ['B', '커피 한 잔 주세요.', 'Bir piyola kofe bering.'], ['A', '오천 원이에요.', 'Besh ming von.'], ['B', '네, 감사합니다.', 'Mayli, rahmat.']],
      writing: [['Yozing: Bu qancha?', ['이것은 얼마예요', '얼마예요'], '얼마 + 예요'], ['Yozing: Bir piyola kofe bering.', ['커피 한 잔 주세요'], '커피 + 한 + 잔 + 주세요'], ['Yozing: Besh ming von.', ['오천 원이에요', '오천 원'], '오 + 천 + 원']],
    }),
  ],
};
