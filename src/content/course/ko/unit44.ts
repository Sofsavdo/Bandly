import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT44: LangModule = {
  id: 'ko.u44', titleUz: '46-unit: Bayramlar va mehmonlik', descUz: 'Bayramlar, sovg‘a, taklif, mehmonga borish: Koreyada Seollal, Chuseok va tug‘ilgan kun.',
  lessons: [
    mk({
      id: 'ko.u44l1', titleUz: 'Bayramlar', canDoUz: 'bayramlarni nomlay olasiz va tabrik qila olasiz', minutes: 8,
      blocks: [{ title: 'Bayramlar', body: ['설날 (Yangi yil, Seollal), 추석 (Chuseok, hosil bayrami), 생일, 결혼 (to‘y), 명절 (bayram), 파티 (ziyofat), 휴일 (dam olish kuni).', 'Tabrik: 새해 복 많이 받으세요 (yangi yilingiz muborak bo‘lsin), 생일 축하해요, 결혼 축하해요.'] }],
      cards: [['설날', 'Seollal (Yangi yil)'], ['추석', 'Chuseok'], ['결혼', 'to‘y, nikoh'], ['명절', 'bayram'], ['파티', 'ziyofat'], ['휴일', 'dam olish kuni'], ['새해 복 많이 받으세요', 'Yangi yilingiz muborak bo‘lsin.'], ['결혼 축하해요', 'To‘y bilan tabriklayman.'], ['내일은 휴일이에요', 'Ertaga dam olish kuni.'], ['추석에 가족을 만나요', 'Chuseokda oilam bilan uchrashaman.']],
      sentences: [['내일은 휴일이에요', ['내일은', '휴일이에요'], 'Ertaga dam olish kuni.'], ['추석에 가족을 만나요', ['추석에', '가족을', '만나요'], 'Chuseokda oilam bilan uchrashaman.']],
      dialog: [['A', '내일은 휴일이에요', 'Ertaga dam olish kuni.'], ['B', '추석에 가족을 만나요', 'Chuseokda oilam bilan uchrashaman.'], ['A', '저도 가족을 만나요', 'Men ham oilam bilan uchrashaman.']],
      writing: [['Yozing: Ertaga dam olish kuni.', ['내일은 휴일이에요']], ['Yozing: Chuseokda oilam bilan uchrashaman.', ['추석에 가족을 만나요']]],
    }),
    mk({
      id: 'ko.u44l2', titleUz: 'Sovg‘a va taklif', canDoUz: 'taklif qila olasiz va sovg‘a haqida gapira olasiz: 초대해요, 선물을 준비했어요', minutes: 8,
      blocks: [{ title: 'Taklif va sovg‘a', body: ['초대 (taklif), 초대하다 → 초대해요 (taklif qilaman), 선물 (sovg‘a), 준비 (tayyorgarlik), 손님 (mehmon), 집들이 (yangi uy to‘yi).', 'Qolip: 친구를 초대해요 (do‘stimni taklif qilaman). 선물을 준비했어요 (sovg‘a tayyorladim).'] }],
      cards: [['초대', 'taklif'], ['준비', 'tayyorgarlik'], ['손님', 'mehmon'], ['집들이', 'yangi uy to‘yi'], ['친구를 초대해요', 'Do‘stimni taklif qilaman.'], ['선물을 준비했어요', 'Sovg‘a tayyorladim.'], ['손님이 와요', 'Mehmon keladi.'], ['초대해 주세요', 'Meni taklif qiling.'], ['초대해 주셔서 감사합니다', 'Taklif uchun rahmat.']],
      sentences: [['친구를 초대해요', ['친구를', '초대해요'], 'Do‘stimni taklif qilaman.'], ['선물을 준비했어요', ['선물을', '준비했어요'], 'Sovg‘a tayyorladim.']],
      dialog: [['A', '주말에 뭐 해요?', 'Dam olish kunlari nima qilasiz?'], ['B', '친구를 초대해요', 'Do‘stimni taklif qilaman.'], ['A', '선물을 준비했어요?', 'Sovg‘a tayyorladingizmi?']],
      writing: [['Yozing: Do‘stimni taklif qilaman.', ['친구를 초대해요']], ['Yozing: Sovg‘a tayyorladim.', ['선물을 준비했어요']]],
    }),
    mk({
      id: 'ko.u44l3', titleUz: 'Mehmonda', canDoUz: 'mehmonda odob bilan gapira olasiz: 잘 먹겠습니다, 잘 먹었습니다', minutes: 8,
      blocks: [{ title: 'Mehmonda', body: ['Ovqatdan oldin: 잘 먹겠습니다 (rahmat, yeyman). Keyin: 잘 먹었습니다 (rahmat, to‘ydim). Ta’riflash: 정말 맛있어요. Xayrlashganda: 안녕히 계세요, 또 올게요.', 'Mezbonga: 초대해 주셔서 감사합니다 (taklif uchun rahmat). 신발을 벗어요 (poyabzalni yechaman) — uyga kirishdan oldin.'] }],
      cards: [['잘 먹겠습니다', 'Yeyman, rahmat (ovqatdan oldin).'], ['잘 먹었습니다', 'To‘ydim, rahmat (ovqatdan keyin).'], ['신발을 벗어요', 'Poyabzalni yechaman.'], ['들어오세요', 'Kiring.'], ['앉으세요', 'O‘tiring.'], ['정말 맛있었어요', 'Juda mazali edi.'], ['신발을 벗으세요', 'Poyabzalni yeching.']],
      sentences: [['잘 먹겠습니다', ['잘', '먹겠습니다'], 'Yeyman, rahmat.'], ['정말 맛있었어요', ['정말', '맛있었어요'], 'Juda mazali edi.']],
      dialog: [['A', '들어오세요', 'Kiring.'], ['B', '신발을 벗어요', 'Poyabzalni yechaman.'], ['A', '앉으세요', 'O‘tiring.'], ['B', '잘 먹겠습니다', 'Yeyman, rahmat.']],
      writing: [['Yozing: Yeyman, rahmat.', ['잘 먹겠습니다']], ['Yozing: Juda mazali edi.', ['정말 맛있었어요']]],
    }),
  ],
};
