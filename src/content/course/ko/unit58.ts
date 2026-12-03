import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT58: LangModule = {
  id: 'ko.u58', titleUz: '58-unit: Maqsad va istak: -기 위해서, -도록, -았/었으면 좋겠어요', descUz: 'Rasmiy maqsad, natija uchun harakat va orzu-istak.',
  lessons: [
    mk({
      id: 'ko.u58l1', titleUz: '-기 위해서 — … uchun', canDoUz: 'maqsadni rasmiyroq ayta olasiz', minutes: 8,
      blocks: [{ title: '-기 위해서', body: ['Fe’l + -기 위해서 = “…ish uchun”: 돈을 벌기 위해서 한국에 왔어요 — Pul topish uchun Koreyaga keldim.', 'Ot + 을/를 위해서: 가족을 위해서 일해요 — Oilam uchun ishlayman. -(으)려고 dan rasmiyroq.'] }],
      cards: [['힘들지 않아요?', 'Qiyin emasmi?'], ['위해서', '… uchun'], ['돈을 벌기 위해서', 'pul topish uchun'], ['돈을 벌기 위해서 한국에 왔어요', 'Pul topish uchun Koreyaga keldim.'], ['가족을 위해서', 'oilam uchun'], ['가족을 위해서 일해요', 'Oilam uchun ishlayman.'], ['시험에 합격하기 위해서', 'imtihondan o‘tish uchun'], ['시험에 합격하기 위해서 열심히 공부해요', 'Imtihondan o‘tish uchun qattiq o‘qiyapman.'], ['합격하다', 'imtihondan o‘tmoq']],
      sentences: [['돈을 벌기 위해서 한국에 왔어요', ['돈을', '벌기', '위해서', '한국에', '왔어요'], 'Pul topish uchun Koreyaga keldim.'], ['가족을 위해서 일해요', ['가족을', '위해서', '일해요'], 'Oilam uchun ishlayman.']],
      dialog: [['A', '왜 한국에 왔어요?', 'Nega Koreyaga keldingiz?'], ['B', '돈을 벌기 위해서 한국에 왔어요', 'Pul topish uchun Koreyaga keldim.'], ['A', '힘들지 않아요?', 'Qiyin emasmi?'], ['B', '힘들어요. 하지만 가족을 위해서 일해요', 'Qiyin. Lekin oilam uchun ishlayman.']],
      writing: [['Yozing: Pul topish uchun Koreyaga keldim.', ['돈을 벌기 위해서 한국에 왔어요']], ['Yozing: Oilam uchun ishlayman.', ['가족을 위해서 일해요']]],
    }),
    mk({
      id: 'ko.u58l2', titleUz: '-도록 — …sin deb', canDoUz: 'natija uchun ehtiyotkorlikni ayta olasiz', minutes: 8,
      blocks: [{ title: '-도록', body: ['Fe’l + -도록 = “…sin deb, …maslik uchun”: 늦지 않도록 일찍 출발하세요 — Kechikmaslik uchun erta yo‘lga chiqing.', '다치지 않도록 조심하세요 — Jarohat olmaslik uchun ehtiyot bo‘ling. 잊지 않도록 메모하세요 — Unutmaslik uchun yozib qo‘ying.'] }],
      cards: [['도록', '…sin deb, …maslik uchun'], ['늦지 않도록', 'kechikmaslik uchun'], ['늦지 않도록 일찍 출발하세요', 'Kechikmaslik uchun erta yo‘lga chiqing.'], ['출발하세요', 'yo‘lga chiqing'], ['다치지 않도록', 'jarohat olmaslik uchun'], ['다치지 않도록 조심하세요', 'Jarohat olmaslik uchun ehtiyot bo‘ling.'], ['잊지 않도록', 'unutmaslik uchun'], ['잊지 않도록 메모하세요', 'Unutmaslik uchun yozib qo‘ying.']],
      sentences: [['늦지 않도록 일찍 출발하세요', ['늦지', '않도록', '일찍', '출발하세요'], 'Kechikmaslik uchun erta yo‘lga chiqing.'], ['다치지 않도록 조심하세요', ['다치지', '않도록', '조심하세요'], 'Jarohat olmaslik uchun ehtiyot bo‘ling.']],
      dialog: [['A', '내일 회의가 아홉 시예요', 'Ertaga yig‘ilish soat to‘qqizda.'], ['B', '늦지 않도록 일찍 출발하세요', 'Kechikmaslik uchun erta yo‘lga chiqing.'], ['A', '네. 잊지 않도록 메모할게요', 'Ha. Unutmaslik uchun yozib qo‘yaman.'], ['B', '좋아요', 'Yaxshi.']],
      writing: [['Yozing: Jarohat olmaslik uchun ehtiyot bo‘ling.', ['다치지 않도록 조심하세요']], ['Yozing: Unutmaslik uchun yozib qo‘ying.', ['잊지 않도록 메모하세요']]],
    }),
    mk({
      id: 'ko.u58l3', titleUz: '-았/었으면 좋겠어요 — …sa yaxshi bo‘lardi', canDoUz: 'istak va orzuni ayta olasiz', minutes: 8,
      blocks: [{ title: 'Istak', body: ['-았/었으면 좋겠어요 = “…sa yaxshi bo‘lardi / …sam edi”: 빨리 고향에 갔으면 좋겠어요 — Tezroq vatanimga borsam edi.', '날씨가 따뜻했으면 좋겠어요 — Havo iliq bo‘lsa yaxshi bo‘lardi. 월급이 올랐으면 좋겠어요 — Maoshim oshsa edi.'] }],
      cards: [['소원이 뭐예요?', 'Tilagingiz nima?'], ['좋겠어요', 'yaxshi bo‘lardi'], ['갔으면 좋겠어요', 'borsam edi'], ['빨리 고향에 갔으면 좋겠어요', 'Tezroq vatanimga borsam edi.'], ['따뜻했으면 좋겠어요', 'iliq bo‘lsa yaxshi bo‘lardi'], ['날씨가 따뜻했으면 좋겠어요', 'Havo iliq bo‘lsa yaxshi bo‘lardi.'], ['월급이 올랐으면 좋겠어요', 'Maoshim oshsa edi.'], ['월급', 'oylik maosh'], ['시험에 합격했으면 좋겠어요', 'Imtihondan o‘tsam edi.']],
      sentences: [['빨리 고향에 갔으면 좋겠어요', ['빨리', '고향에', '갔으면', '좋겠어요'], 'Tezroq vatanimga borsam edi.'], ['월급이 올랐으면 좋겠어요', ['월급이', '올랐으면', '좋겠어요'], 'Maoshim oshsa edi.']],
      dialog: [['A', '새해 소원이 뭐예요?', 'Yangi yil tilagingiz nima?'], ['B', '시험에 합격했으면 좋겠어요', 'Imtihondan o‘tsam edi.'], ['A', '또요?', 'Yana-chi?'], ['B', '월급이 올랐으면 좋겠어요. 그리고 빨리 고향에 갔으면 좋겠어요', 'Maoshim oshsa edi. Va tezroq vatanimga borsam edi.']],
      writing: [['Yozing: Imtihondan o‘tsam edi.', ['시험에 합격했으면 좋겠어요']], ['Yozing: Maoshim oshsa edi.', ['월급이 올랐으면 좋겠어요']]],
    }),
  ],
};
