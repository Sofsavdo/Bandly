// Qiyoslash: -보다 더, 제일/가장, 같아요/달라요/비슷해요.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT30: LangModule = {
  id: 'ko.u30', titleUz: '37-unit: Qiyoslash', descUz: '“…dan ko‘ra”, “eng …”, “bir xil / boshqacha”: ikki narsani solishtirish.',
  lessons: [
    mk({
      id: 'ko.u30l1', titleUz: '-보다 더: “…dan ko‘ra”', canDoUz: 'ikki narsani solishtira olasiz: 이 가방이 저 가방보다 더 커요', minutes: 9,
      blocks: [
        { title: 'A이/가 B보다 (더) + sifat', body: ['보다 — «…dan ko‘ra». Qolip: A이/가 B보다 (더) 커요 — «A, B dan (yanada) kattaroq». «더» — yanada (bo‘lmasa ham bo‘ladi): 이 가방이 저 가방보다 더 커요.', 'Foydali sifatlar: 어렵다 → 어려워요 (qiyin), 쉽다 → 쉬워요 (oson), 빠르다 → 빨라요 (tez), 느리다 → 느려요 (sekin). Hammasi fe’l qoidasi bilan.'],
          table: [{ a: 'A이/가 B보다 커요', b: 'A, B dan katta' }, { a: '더 + sifat', b: 'yanada …' }, { a: '어려워요 / 쉬워요', b: 'qiyin / oson' }, { a: '빨라요 / 느려요', b: 'tez / sekin' }] },
      ],
      cards: [['보다', '…dan ko‘ra'], ['더', 'yanada'], ['어려워요', 'qiyin'], ['쉬워요', 'oson'], ['빨라요', 'tez'], ['느려요', 'sekin'], ['이 가방이 저 가방보다 더 커요', 'Bu sumka u sumkadan kattaroq.'], ['한국어가 영어보다 어려워요', 'Koreyscha inglizchadan qiyinroq.'], ['지하철이 버스보다 빨라요', 'Metro avtobusdan tezroq.'], ['서울이 여기보다 더 추워요', 'Seul bu yerdan sovuqroq.']],
      sentences: [['지하철이 버스보다 빨라요', ['지하철이', '버스보다', '빨라요'], 'Metro avtobusdan tezroq.'], ['한국어가 영어보다 어려워요', ['한국어가', '영어보다', '어려워요'], 'Koreyscha inglizchadan qiyinroq.'], ['이 가방이 저 가방보다 더 커요', ['이', '가방이', '저', '가방보다', '더', '커요'], 'Bu sumka u sumkadan kattaroq.']],
      dialog: [['A', '뭐가 더 빨라요? 지하철이요, 버스요?', 'Qaysi tezroq? Metromi, avtobusmi?'], ['B', '지하철이 버스보다 더 빨라요.', 'Metro avtobusdan tezroq.'], ['A', '그럼 지하철을 타요.', 'Unda metroga chiqaman.'], ['B', '네, 좋아요.', 'Ha, yaxshi.']],
      writing: [['Yozing: Metro avtobusdan tezroq.', ['지하철이 버스보다 빨라요'], '지하철이 + 버스보다 + 빨라요'], ['Yozing: Koreyscha inglizchadan qiyinroq.', ['한국어가 영어보다 어려워요'], '영어보다 + 어려워요'], ['Yozing: Bu sumka kattaroq.', ['이 가방이 더 커요'], '더 + 커요']],
    }),
    mk({
      id: 'ko.u30l2', titleUz: '제일, 가장: eng …', canDoUz: 'eng yaxshi/eng qimmat narsani ayta olasiz: 이 식당이 제일 맛있어요', minutes: 8,
      blocks: [
        { title: '제일 / 가장 = eng', body: ['«Eng» uchun sifat oldiga 제일 yoki 가장 qo‘yiladi (ma’nosi bir xil, 가장 biroz rasmiyroq): 제일 맛있어요 (eng mazali), 가장 비싸요 (eng qimmat), 가장 좋아해요 (eng yaxshi ko‘raman).', 'Savol: 뭐가 제일 비싸요? (nima eng qimmat?) 어디가 제일 좋아요? (qayer eng yaxshi?)'],
          table: [{ a: '제일 맛있어요', b: 'eng mazali' }, { a: '가장 비싸요', b: 'eng qimmat' }, { a: '가장 좋아해요', b: 'eng yaxshi ko‘raman' }] },
      ],
      cards: [['제일', 'eng'], ['가장', 'eng (rasmiyroq)'], ['제일 맛있어요', 'Eng mazali.'], ['가장 비싸요', 'Eng qimmat.'], ['제일 싸요', 'Eng arzon.'], ['뭐가 제일 비싸요?', 'Nima eng qimmat?'], ['이 식당이 제일 맛있어요', 'Bu restoran eng mazali.'], ['저는 이 노래를 가장 좋아해요', 'Men bu qo‘shiqni eng yaxshi ko‘raman.']],
      sentences: [['이 식당이 제일 맛있어요', ['이', '식당이', '제일', '맛있어요'], 'Bu restoran eng mazali.'], ['뭐가 제일 비싸요', ['뭐가', '제일', '비싸요'], 'Nima eng qimmat?']],
      dialog: [['A', '어느 식당이 제일 맛있어요?', 'Qaysi restoran eng mazali?'], ['B', '이 식당이 제일 맛있어요.', 'Bu restoran eng mazali.'], ['A', '뭐가 제일 비싸요?', 'Nima eng qimmat?'], ['B', '고기가 가장 비싸요.', 'Go‘sht eng qimmat.']],
      writing: [['Yozing: Eng mazali.', ['제일 맛있어요'], '제일 + 맛있어요'], ['Yozing: Nima eng qimmat?', ['뭐가 제일 비싸요'], '뭐가 + 제일 + 비싸요'], ['Yozing: Eng arzon.', ['제일 싸요'], '제일 + 싸요']],
    }),
    mk({
      id: 'ko.u30l3', titleUz: 'Bir xil va boshqacha: 같아요, 달라요', canDoUz: 'ikki narsa bir xil yoki boshqa ekanini ayta olasiz: 똑같아요, 달라요, 비슷해요', minutes: 8,
      blocks: [
        { title: 'Bir xil / boshqacha', body: ['같다 → 같아요 (bir xil), 똑같아요 (xuddi shunday), 비슷해요 (o‘xshash), 다르다 → 달라요 (boshqacha; ㄹ qo‘shiladi, 르-fe’l). Ikki narsa: A와/과 B가 같아요 — «A va B bir xil».', 'Unli bilan tugasa 와, undosh bilan 과: 가방과 책이 달라요; 친구와 저는 비슷해요. Savol: 같아요? 달라요?'] },
      ],
      cards: [['같아요', 'bir xil'], ['똑같아요', 'xuddi shunday'], ['비슷해요', 'o‘xshash'], ['달라요', 'boshqacha'], ['이것과 저것이 같아요', 'Bu va u bir xil.'], ['크기가 달라요', 'Hajmi boshqacha.'], ['색은 같아요', 'Rangi bir xil.'], ['가격이 비슷해요', 'Narxi o‘xshash.']],
      sentences: [['이것과 저것이 같아요', ['이것과', '저것이', '같아요'], 'Bu va u bir xil.'], ['크기가 달라요', ['크기가', '달라요'], 'Hajmi boshqacha.']],
      dialog: [['A', '이것과 저것이 같아요?', 'Bu va u bir xilmi?'], ['B', '색은 같아요. 그런데 크기가 달라요.', 'Rangi bir xil. Lekin hajmi boshqacha.'], ['A', '가격은요?', 'Narxi-chi?'], ['B', '가격은 비슷해요.', 'Narxi o‘xshash.']],
      writing: [['Yozing: Bu va u bir xil.', ['이것과 저것이 같아요'], '이것과 + 저것이 + 같아요'], ['Yozing: Hajmi boshqacha.', ['크기가 달라요'], '크기 + 가 + 달라요'], ['Yozing: Narxi o‘xshash.', ['가격이 비슷해요'], '가격 + 이 + 비슷해요']],
    }),
  ],
};
