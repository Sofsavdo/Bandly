// 16-unit (A2): kiyim va xarid — nima kiyish, narx kelishish, to'lov.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT16: LangModule = {
  id: 'ko.u16', titleUz: '21-unit: Kiyim va xarid', descUz: 'Kiyim fe’llari, narx kelishish, to‘lov usuli.',
  lessons: [
    mk({
      id: 'ko.u16l1', titleUz: 'Kiyim: “kiymoq” fe’llari', canDoUz: 'Kiyim nomlari va “kiyaman” fe’lining to‘g‘ri shaklini ayta olasiz', minutes: 9,
      blocks: [
        { title: 'O‘zbekcha bitta fe’l, koreyscha to‘rtta', body: ['O‘zbekchada hamma narsa “kiyiladi”: ko‘ylak, oyoq kiyim, bosh kiyim. Koreyscha kiyim turiga qarab fe’l almashadi: 입어요 — tana va oyoq (ko‘ylak, shim), 신어요 — oyoq kiyim, 써요 — bosh kiyim (shuningdek ko‘zoynak), 껴요 — qo‘lqop, uzuk.', 'Xato qilmaslik uchun fe’lni kiyim bilan bitta ibora qilib yodlang: 옷을 입어요, 신발을 신어요, 모자를 써요, 장갑을 껴요.'] },
        { title: 'Kiyim nomlari', body: ['옷 (kiyim), 신발 (poyabzal), 바지 (shim), 셔츠 (ko‘ylak). 도 (“ham”) bilan: 신발도 신어요 — “Poyabzalni ham kiyaman”.', 'Savol: 뭘 입어요? — “Nima kiyyapsiz?” (뭘 = 뭐를).'] },
      ],
      cards: [['옷', 'kiyim'], ['신발', 'poyabzal'], ['바지', 'shim'], ['셔츠', 'ko‘ylak'], ['입어요', 'kiyadi (tana)'], ['신어요', 'kiyadi (oyoq)'], ['옷을 입어요', 'Kiyim kiyaman.'], ['신발을 신어요', 'Poyabzal kiyaman.'], ['모자를 써요', 'Shapka kiyaman.'], ['장갑을 껴요', 'Qo‘lqop kiyaman.']],
      sentences: [['바지를 입어요', ['바지를', '입어요'], 'Shim kiyaman.'], ['신발을 신어요', ['신발을', '신어요'], 'Poyabzal kiyaman.'], ['모자를 써요', ['모자를', '써요'], 'Shapka kiyaman.']],
      dialog: [['A', '뭘 입어요?', 'Nima kiyyapsiz?'], ['B', '셔츠를 입어요.', 'Ko‘ylak kiyaman.'], ['A', '신발도 신어요?', 'Poyabzalni ham kiyasizmi?'], ['B', '네, 신발도 신어요.', 'Ha, poyabzalni ham kiyaman.']],
      writing: [['Yozing: Shim kiyaman.', ['바지를 입어요'], '바지 + 를 + 입어요'], ['Yozing: Poyabzal kiyaman.', ['신발을 신어요'], '신발 + 을 + 신어요'], ['Yozing: Qo‘lqop kiyaman.', ['장갑을 껴요'], '장갑 + 을 + 껴요']],
    }),
    mk({
      id: 'ko.u16l2', titleUz: 'Narx kelishish', canDoUz: '“Qimmat, biroz arzonroq qiling” deb kelisha olasiz', minutes: 9,
      blocks: [
        { title: 'Narx haqida', body: ['비싸요 (qimmat), 싸요 (arzon). 너무 — “juda (me’yoridan ortiq)”: 너무 비싸요 — “Juda qimmat (men uchun ortiq)”. Shuni aytsangiz, sotuvchi narxni kelishishga tayyor bo‘ladi.', '좀 (“biroz”) — iltimosni yumshatadi: 좀 깎아 주세요 — “Biroz arzonlashtirib bering” (깎다 — kesmoq, chegirma qilmoq).'] },
        { title: 'Boshqa variant', body: ['다른 거 — “boshqasi”; 다른 거 있어요? — “Boshqasi bormi?”. 더 — “yana, ko‘proq”: 더 싼 거? — “arzonroq?”.', 'Do‘konda shu uch gap sizni ko‘p ishdan qutqaradi: 얼마예요? → 너무 비싸요 → 좀 깎아 주세요.'] },
      ],
      cards: [['비싸요', 'qimmat'], ['싸요', 'arzon'], ['너무', 'juda (ortiqcha)'], ['더', 'yana, ko‘proq'], ['좀', 'biroz'], ['깎아 주세요', 'arzonlashtirib bering'], ['다른 거', 'boshqasi'], ['너무 비싸요', 'Juda qimmat.'], ['좀 깎아 주세요', 'Biroz arzonlashtirib bering.'], ['다른 거 있어요?', 'Boshqasi bormi?']],
      sentences: [['너무 비싸요', ['너무', '비싸요'], 'Juda qimmat.'], ['좀 깎아 주세요', ['좀', '깎아', '주세요'], 'Biroz arzonlashtirib bering.'], ['다른 거 있어요', ['다른', '거', '있어요'], 'Boshqasi bormi?']],
      dialog: [['A', '이거 얼마예요?', 'Bu qancha?'], ['B', '삼만 원이에요.', 'O‘ttiz ming von.'], ['A', '너무 비싸요. 좀 깎아 주세요.', 'Juda qimmat. Biroz arzonlashtiring.'], ['B', '그럼 이만 오천 원이에요.', 'Unda yigirma besh ming von.']],
      writing: [['Yozing: Juda qimmat.', ['너무 비싸요'], '너무 + 비싸요'], ['Yozing: Biroz arzonlashtirib bering.', ['좀 깎아 주세요'], '좀 + 깎아 + 주세요'], ['Yozing: Boshqasi bormi?', ['다른 거 있어요'], '다른 + 거 + 있어요']],
    }),
    mk({
      id: 'ko.u16l3', titleUz: 'To‘lov: karta yoki naqd', canDoUz: 'Kassada to‘lov usulini aytib, chek so‘ray olasiz', minutes: 9,
      blocks: [
        { title: '-(으)로 = “bilan (vosita)”', body: ['To‘lov usuli: 카드로 계산해요 — “Karta bilan to‘layman”, 현금으로 내요 — “Naqd pul bilan to‘layman”. -(으)로 — “vosita”: nima bilan? (o‘zbekcha “-bilan, -da”).', 'Qoida: unli yoki ㄹ bilan tugasa -로 (카드로), undosh bilan tugasa -으로 (현금으로).'] },
        { title: 'Kassada', body: ['계산해 주세요 — “Hisoblab bering”, 포장해 주세요 — “Qadoqlab bering”, 영수증 주세요 — “Chek bering”. Hammasi -아/어 주세요 qolipi.', '봉투 (paket) — kerak bo‘lsa so‘rang: 봉투 주세요.'] },
      ],
      cards: [['카드', 'karta'], ['현금', 'naqd pul'], ['영수증', 'chek'], ['봉투', 'paket'], ['계산해 주세요', 'Hisoblab bering.'], ['포장해 주세요', 'Qadoqlab bering.'], ['카드로 계산해요', 'Karta bilan to‘layman.'], ['현금으로 낼게요', 'Naqd to‘layman.'], ['영수증 주세요', 'Chek bering.'], ['카드로 해 주세요', 'Karta bilan qiling.']],
      sentences: [['카드로 계산해요', ['카드로', '계산해요'], 'Karta bilan to‘layman.'], ['영수증 주세요', ['영수증', '주세요'], 'Chek bering.'], ['현금으로 낼게요', ['현금으로', '낼게요'], 'Naqd to‘layman.']],
      dialog: [['A', '오천 원이에요.', 'Besh ming von.'], ['B', '카드로 해 주세요.', 'Karta bilan qiling.'], ['A', '영수증 필요해요?', 'Chek kerakmi?'], ['B', '네, 영수증 주세요.', 'Ha, chek bering.']],
      writing: [['Yozing: Karta bilan to‘layman.', ['카드로 계산해요', '카드로 낼게요'], '카드 + 로 + 계산해요'], ['Yozing: Chek bering.', ['영수증 주세요'], '영수증 + 주세요'], ['Yozing: Naqd to‘layman.', ['현금으로 낼게요', '현금으로 내요'], '현금 + 으로 + 낼게요']],
    }),
  ],
};
