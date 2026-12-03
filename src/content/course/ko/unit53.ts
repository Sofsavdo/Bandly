import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT53: LangModule = {
  id: 'ko.u53', titleUz: '53-unit: Vaqt bog‘lovchilari: -는 동안, -(으)면서, -자마자', descUz: 'Ikki harakatning vaqti: davomida, bir vaqtda, darhol keyin.',
  lessons: [
    mk({
      id: 'ko.u53l1', titleUz: '-는 동안 — … davomida', canDoUz: 'bir harakat davomida nima bo‘lganini ayta olasiz', minutes: 8,
      blocks: [{ title: '-는 동안', body: ['Fe’l + -는 동안 = “…gan paytda, … davomida”: 제가 일하는 동안 아이가 자요 — Men ishlayotganimda bola uxlaydi.', 'Ot + 동안: 방학 동안 (ta’til davomida), 삼 년 동안 (uch yil davomida).'] }],
      cards: [['동안', 'davomida'], ['일하는 동안', 'ishlayotgan paytda'], ['제가 일하는 동안 아이가 자요', 'Men ishlayotganimda bola uxlaydi.'], ['방학 동안', 'ta’til davomida'], ['삼 년 동안', 'uch yil davomida'], ['삼 년 동안 공장에서 일했어요', 'Uch yil davomida zavodda ishladim.'], ['기다리는 동안', 'kutayotgan paytda'], ['기다리는 동안 책을 읽었어요', 'Kutayotganimda kitob o‘qidim.'], ['고향', 'vatan, tug‘ilgan joy']],
      sentences: [['삼 년 동안 공장에서 일했어요', ['삼', '년', '동안', '공장에서', '일했어요'], 'Uch yil davomida zavodda ishladim.'], ['기다리는 동안 책을 읽었어요', ['기다리는', '동안', '책을', '읽었어요'], 'Kutayotganimda kitob o‘qidim.']],
      dialog: [['A', '한국에서 얼마 동안 일했어요?', 'Koreyada qancha vaqt ishladingiz?'], ['B', '삼 년 동안 공장에서 일했어요', 'Uch yil davomida zavodda ishladim.'], ['A', '방학 동안 뭐 했어요?', 'Ta’til davomida nima qildingiz?'], ['B', '고향에 갔어요', 'Vatanimga bordim.']],
      writing: [['Yozing: Uch yil davomida zavodda ishladim.', ['삼 년 동안 공장에서 일했어요']], ['Yozing: Kutayotganimda kitob o‘qidim.', ['기다리는 동안 책을 읽었어요']]],
    }),
    mk({
      id: 'ko.u53l2', titleUz: '-(으)면서 — …ib turib, bir vaqtda', canDoUz: 'ikki harakatni bir vaqtda qilishni ayta olasiz', minutes: 8,
      blocks: [{ title: '-(으)면서', body: ['Bitta odam ikki ishni bir vaqtda qiladi: 음악을 들으면서 운동해요 — Musiqa tinglab sport qilaman.', 'Unli → -면서 (보면서), undosh → -으면서 (먹으면서), ㄹ → -면서 (만들면서). 일하면서 공부해요 — Ishlab turib o‘qiyman.'] }],
      cards: [['면서', '…ib turib (bir vaqtda)'], ['음악을 들으면서', 'musiqa tinglab'], ['음악을 들으면서 운동해요', 'Musiqa tinglab sport qilaman.'], ['일하면서 공부해요', 'Ishlab turib o‘qiyman.'], ['밥을 먹으면서', 'ovqatlanib turib'], ['밥을 먹으면서 텔레비전을 봐요', 'Ovqatlanib turib televizor ko‘raman.'], ['운전하면서', 'mashina haydab turib'], ['운전하면서 전화하지 마세요', 'Mashina haydab turib telefonda gaplashmang.']],
      sentences: [['일하면서 공부해요', ['일하면서', '공부해요'], 'Ishlab turib o‘qiyman.'], ['운전하면서 전화하지 마세요', ['운전하면서', '전화하지', '마세요'], 'Mashina haydab turib telefonda gaplashmang.']],
      dialog: [['A', '요즘 바빠요?', 'Hozir bandmisiz?'], ['B', '네, 일하면서 공부해요', 'Ha, ishlab turib o‘qiyman.'], ['A', '힘들겠어요. 저는 음악을 들으면서 운동해요', 'Qiyin bo‘lsa kerak. Men musiqa tinglab sport qilaman.'], ['B', '좋네요', 'Zo‘r ekan.']],
      writing: [['Yozing: Ishlab turib o‘qiyman.', ['일하면서 공부해요']], ['Yozing: Musiqa tinglab sport qilaman.', ['음악을 들으면서 운동해요']]],
    }),
    mk({
      id: 'ko.u53l3', titleUz: '-자마자 — …ishi bilan', canDoUz: 'bir harakatdan darhol keyin ikkinchisi bo‘lganini ayta olasiz', minutes: 8,
      blocks: [{ title: '-자마자', body: ['Fe’l negizi + -자마자 = “…ishi bilanoq”: 집에 도착하자마자 잤어요 — Uyga yetib kelishim bilan uxladim.', '수업이 끝나자마자 전화할게요 — Dars tugashi bilan qo‘ng‘iroq qilaman.'] }],
      cards: [['자마자', '…ishi bilanoq'], ['도착하자마자', 'yetib kelishi bilan'], ['집에 도착하자마자 잤어요', 'Uyga yetib kelishim bilan uxladim.'], ['끝나자마자', 'tugashi bilan'], ['수업이 끝나자마자 전화할게요', 'Dars tugashi bilan qo‘ng‘iroq qilaman.'], ['일어나자마자', 'uyg‘onishi bilan'], ['일어나자마자 물을 마셔요', 'Uyg‘onishim bilan suv ichaman.'], ['보자마자', 'ko‘rishi bilan']],
      sentences: [['집에 도착하자마자 잤어요', ['집에', '도착하자마자', '잤어요'], 'Uyga yetib kelishim bilan uxladim.'], ['수업이 끝나자마자 전화할게요', ['수업이', '끝나자마자', '전화할게요'], 'Dars tugashi bilan qo‘ng‘iroq qilaman.']],
      dialog: [['A', '언제 전화할 거예요?', 'Qachon qo‘ng‘iroq qilasiz?'], ['B', '수업이 끝나자마자 전화할게요', 'Dars tugashi bilan qo‘ng‘iroq qilaman.'], ['A', '어제 왜 전화 안 했어요?', 'Kecha nega qo‘ng‘iroq qilmadingiz?'], ['B', '너무 피곤해서 집에 도착하자마자 잤어요', 'Juda charchaganim uchun uyga yetib kelishim bilan uxladim.']],
      writing: [['Yozing: Uyga yetib kelishim bilan uxladim.', ['집에 도착하자마자 잤어요']], ['Yozing: Dars tugashi bilan qo‘ng‘iroq qilaman.', ['수업이 끝나자마자 전화할게요']]],
    }),
  ],
};
