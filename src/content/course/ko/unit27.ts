// Sifatlar va ranglar: «-아/어요» bilan sifatlar, ㅂ-notekis sifatlar, ranglar.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT27: LangModule = {
  id: 'ko.u27', titleUz: '10-unit: Sifatlar va ranglar', descUz: 'Katta, kichik, issiq, sovuq, achchiq; ranglar. Sifat ham fe’l kabi -아/어요 bilan tugaydi.',
  lessons: [
    mk({
      id: 'ko.u27l1', titleUz: 'Katta, kichik, ko‘p, yaxshi', canDoUz: 'narsani tasvirlay olasiz: 방이 커요, 사람이 많아요, 가방이 예뻐요', minutes: 9,
      blocks: [
        { title: 'Sifat = fe’l kabi', body: ['Koreys tilida sifat alohida «ot» emas — u ham fe’l kabi tugaydi: 크다 → 커요 (katta), 작다 → 작아요 (kichik), 많다 → 많아요 (ko‘p), 적다 → 적어요 (oz), 좋다 → 좋아요 (yaxshi), 나쁘다 → 나빠요 (yomon), 예쁘다 → 예뻐요 (chiroyli).', 'Ega + 이/가 + sifat: 방이 커요 — «xona katta». Qoida fe’lniki bilan bir xil: oxirgi unli ㅏ/ㅗ bo‘lsa -아요, aks holda -어요. «ㅡ» tushib qoladi: 크 → 커요, 예쁘 → 예뻐요.'],
          table: [{ a: '커요', b: 'katta' }, { a: '작아요', b: 'kichik' }, { a: '많아요', b: 'ko‘p' }, { a: '예뻐요', b: 'chiroyli' }] },
      ],
      cards: [['커요', 'katta'], ['작아요', 'kichik'], ['많아요', 'ko‘p'], ['적어요', 'oz'], ['좋아요', 'yaxshi'], ['나빠요', 'yomon'], ['예뻐요', 'chiroyli'], ['맛없어요', 'mazasiz'], ['방이 커요', 'Xona katta.'], ['사람이 많아요', 'Odam ko‘p.'], ['가방이 예뻐요', 'Sumka chiroyli.'], ['어때요?', 'Qanday?'], ['그리고', 'va, shuningdek']],
      sentences: [['방이 커요', ['방이', '커요'], 'Xona katta.'], ['사람이 많아요', ['사람이', '많아요'], 'Odam ko‘p.'], ['가방이 예뻐요', ['가방이', '예뻐요'], 'Sumka chiroyli.']],
      dialog: [['A', '방이 어때요?', 'Xona qanday?'], ['B', '방이 커요. 그리고 예뻐요.', 'Xona katta. Va chiroyli.'], ['A', '사람이 많아요?', 'Odam ko‘pmi?'], ['B', '아니요, 적어요.', 'Yo‘q, oz.']],
      writing: [['Yozing: Xona katta.', ['방이 커요'], '크 → 커요'], ['Yozing: Odam ko‘p.', ['사람이 많아요'], '많 + 아요'], ['Yozing: Sumka chiroyli.', ['가방이 예뻐요'], '예쁘 → 예뻐요']],
    }),
    mk({
      id: 'ko.u27l2', titleUz: 'Issiq, sovuq, achchiq: ㅂ-notekis', canDoUz: 'harorat va ta’mni ayta olasiz: 더워요, 추워요, 매워요, 뜨거워요', minutes: 9,
      blocks: [
        { title: 'ㅂ-notekis sifatlar', body: ['Ko‘p sifatlar ㅂ bilan tugaydi: 덥다 (issiq), 춥다 (sovuq), 맵다 (achchiq), 뜨겁다 (qaynoq), 차갑다 (muzdek). Ularga -어요 qo‘shilganda ㅂ → 우 + 어 = 워 bo‘ladi: 덥다 → 더워요, 춥다 → 추워요, 맵다 → 매워요, 뜨겁다 → 뜨거워요.', 'Istisno: 좁다 (tor), 입다 (kiymoq) oddiy: 좁아요, 입어요. Ko‘pincha «너무» (juda) ishlatiladi: 너무 더워요.'],
          table: [{ a: '덥다 → 더워요', b: 'issiq' }, { a: '춥다 → 추워요', b: 'sovuq' }, { a: '맵다 → 매워요', b: 'achchiq' }, { a: '뜨겁다 → 뜨거워요', b: 'qaynoq' }] },
      ],
      cards: [['더워요', 'issiq (havo)'], ['추워요', 'sovuq (havo)'], ['매워요', 'achchiq'], ['뜨거워요', 'qaynoq'], ['차가워요', 'muzdek'], ['너무', 'juda, haddan ziyod'], ['오늘 더워요', 'Bugun issiq.'], ['너무 추워요', 'Juda sovuq.'], ['국이 뜨거워요', 'Sho‘rva qaynoq.'], ['물이 차가워요', 'Suv muzdek.'], ['물 드릴까요?', 'Suv beraymi?']],
      sentences: [['오늘 너무 추워요', ['오늘', '너무', '추워요'], 'Bugun juda sovuq.'], ['국이 뜨거워요', ['국이', '뜨거워요'], 'Sho‘rva qaynoq.'], ['이것은 너무 매워요', ['이것은', '너무', '매워요'], 'Bu juda achchiq.']],
      dialog: [['A', '오늘 어때요?', 'Bugun qanday?'], ['B', '너무 더워요.', 'Juda issiq.'], ['A', '물 드릴까요?', 'Suv beraymi?'], ['B', '네, 차가운 물 주세요.', 'Ha, sovuq suv bering.']],
      writing: [['Yozing: Bugun issiq.', ['오늘 더워요'], '덥 → 더워요'], ['Yozing: Juda sovuq.', ['너무 추워요'], '춥 → 추워요'], ['Yozing: Sho‘rva qaynoq.', ['국이 뜨거워요'], '뜨겁 → 뜨거워요']],
    }),
    mk({
      id: 'ko.u27l3', titleUz: 'Ranglar', canDoUz: 'ranglarni aytasiz va so‘raysiz: 무슨 색이에요? 빨간색이에요', minutes: 8,
      blocks: [
        { title: 'Ranglar: ...색', body: ['«색» — rang. Rang nomi + 색: 빨간색 (qizil), 파란색 (ko‘k), 노란색 (sariq), 초록색 (yashil), 하얀색 (oq), 검은색 (qora). «Ranglar: qizil, ko‘k, sariq» — hammasi «…색» bilan tugaydi.', 'Savol: 무슨 색이에요? (qanday rang?) Javob: 빨간색이에요. Rang + narsa: 파란색 가방 (ko‘k sumka).'],
          table: [{ a: '빨간색', b: 'qizil' }, { a: '파란색', b: 'ko‘k' }, { a: '노란색', b: 'sariq' }, { a: '초록색', b: 'yashil' }] },
      ],
      cards: [['색', 'rang'], ['빨간색', 'qizil'], ['파란색', 'ko‘k'], ['노란색', 'sariq'], ['초록색', 'yashil'], ['하얀색', 'oq'], ['검은색', 'qora'], ['무슨 색이에요?', 'Qanday rang?'], ['빨간색이에요', 'Qizil.'], ['파란색 가방이에요', 'Ko‘k sumka.'], ['책은요?', 'Kitob-chi?']],
      sentences: [['무슨 색이에요', ['무슨', '색이에요'], 'Qanday rang?'], ['가방은 파란색이에요', ['가방은', '파란색이에요'], 'Sumka ko‘k rangda.']],
      dialog: [['A', '이 가방은 무슨 색이에요?', 'Bu sumka qanday rang?'], ['B', '파란색이에요.', 'Ko‘k.'], ['A', '저 책은요?', 'U kitob-chi?'], ['B', '빨간색이에요.', 'Qizil.']],
      writing: [['Yozing: Qanday rang?', ['무슨 색이에요'], '무슨 + 색이에요'], ['Yozing: Qizil.', ['빨간색이에요'], '빨간색 + 이에요'], ['Yozing: Ko‘k sumka.', ['파란색 가방'], '파란색 + 가방']],
    }),
  ],
};
