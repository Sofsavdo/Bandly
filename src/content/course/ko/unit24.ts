// 24-unit (B1): ish sohalari, ish vaqti va to'lov, hurmat shakli (-(으)시-) — ish joyida real muloqot.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT24: LangModule = {
  id: 'ko.u24', titleUz: '35-unit: Ish joyi: sohalar, vaqt, hurmat', descUz: 'Ish sohasi so‘zlari, ish vaqti va to‘lov, boshliq bilan hurmat shaklida gaplashish.',
  lessons: [
    mk({
      id: 'ko.u24l1', titleUz: 'Ish sohalari va asboblar', canDoUz: 'Qaysi sohada ishlashingizni va asosiy asboblarni nomlay olasiz', minutes: 10,
      blocks: [
        { title: 'Ish sohalari', body: ['제조업 (ishlab chiqarish), 건설업 (qurilish), 농업 (qishloq xo‘jaligi), 어업 (baliqchilik). Hammasi xitoy ildizli va “-업” (soha) bilan tugaydi: shu qo‘shimchani bilsangiz yangi so‘zni tushunish yengillashadi.', 'Ish joyi: 현장 (ish maydoni, qurilish joyi), 농장 (ferma), 식당 (restoran).'] },
        { title: 'Kiyim va asboblar', body: ['안전화 (xavfsiz poyabzal), 공구 (asboblar), 자재 (materiallar). 안전모 va 장갑 ni oldin ko‘rgansiz: 안전화를 신어요 (신다 — oyoqqa kiyish), 안전모를 써요, 장갑을 껴요.', 'Savol: 무슨 일을 해요? — “Qanday ish qilasiz?”. Javob: 건설 현장에서 일해요 — “Qurilishda ishlayman”.'] },
      ],
      cards: [['제조업', 'ishlab chiqarish sohasi'], ['건설업', 'qurilish sohasi'], ['농업', 'qishloq xo‘jaligi'], ['어업', 'baliqchilik'], ['현장', 'ish maydoni (qurilish joyi)'], ['농장', 'ferma'], ['식당', 'restoran'], ['안전화', 'himoya poyabzali'], ['공구', 'asboblar'], ['자재', 'materiallar']],
      sentences: [['건설 현장에서 일해요', ['건설', '현장에서', '일해요'], 'Qurilish maydonida ishlayman.'], ['농장에서 일하는 사람이에요', ['농장에서', '일하는', '사람이에요'], 'Fermada ishlaydigan odamman.'], ['안전화를 신어요', ['안전화를', '신어요'], 'Himoya poyabzali kiyaman.']],
      dialog: [['A', '무슨 일을 해요?', 'Qanday ish qilasiz?'], ['B', '건설 현장에서 일해요.', 'Qurilish maydonida ishlayman.'], ['A', '안전화를 신어요?', 'Himoya poyabzali kiyasizmi?'], ['B', '네, 안전모도 써요.', 'Ha, kaska ham kiyaman.']],
      writing: [['Yozing: qurilish sohasi.', '건설업'], ['Yozing: Qurilish maydonida ishlayman.', ['건설 현장에서 일해요'], '건설 현장 + 에서 + 일해요'], ['Yozing: Himoya poyabzali kiyaman.', ['안전화를 신어요'], '안전화 + 를 + 신어요']],
    }),
    mk({
      id: 'ko.u24l2', titleUz: 'Ish vaqti va to‘lov', canDoUz: 'Kuniga necha soat ishlashingiz va qo‘shimcha ish haqi haqida savol-javob qila olasiz', minutes: 10,
      blocks: [
        { title: 'Davomiylik: sof koreys sanog‘i + 시간', body: ['Soat (vaqt nuqtasi) ham, davomiylik ham 시간 deyiladi, ammo ikkalasida sanoq ham sof koreys: 여덟 시 (soat 8) va 여덟 시간 (8 soat). Farqi gap ma’nosidan ko‘rinadi: 여덟 시에 출근해요 (soat 8 da kelaman) — 하루에 여덟 시간 일해요 (kuniga 8 soat ishlayman).', 'Minut (분) esa xitoy-koreys sanog‘i bilan: 삼십 분 (30 daqiqa). Shuni esdan chiqarmang.'] },
        { title: 'Pul va vaqt so‘zlari', body: ['근무 (xizmat, ish), 근무 시간 (ish vaqti), 휴게 시간 (tanaffus), 수당 (qo‘shimcha to‘lov), 야근 수당 (kechki ish uchun qo‘shimcha haq), 시급 (soatlik haq), 월급 명세서 (oylik hisob-kitob varaqasi).', '하루에 — “kuniga”, 한 달에 — “oyiga”: 하루에 여덟 시간 일해요; 한 달에 한 번 쉬어요 (oyiga bir marta dam olaman).'] },
      ],
      cards: [['근무', 'xizmat, ish'], ['근무 시간', 'ish vaqti'], ['휴게 시간', 'tanaffus vaqti'], ['수당', 'qo‘shimcha to‘lov'], ['야근 수당', 'kechki ish haqi'], ['시급', 'soatlik haq'], ['시간', 'soat (davomiylik), vaqt'], ['여덟 시간', '8 soat'], ['하루에 여덟 시간 일해요', 'Kuniga 8 soat ishlayman.'], ['월급 명세서', 'oylik hisob-kitob varaqasi']],
      sentences: [['하루에 여덟 시간 일해요', ['하루에', '여덟', '시간', '일해요'], 'Kuniga 8 soat ishlayman.'], ['야근 수당을 받아요', ['야근', '수당을', '받아요'], 'Kechki ish haqini olaman.'], ['휴게 시간은 한 시간이에요', ['휴게', '시간은', '한', '시간이에요'], 'Tanaffus bir soat.']],
      dialog: [['A', '하루에 몇 시간 일해요?', 'Kuniga necha soat ishlaysiz?'], ['B', '여덟 시간 일해요.', '8 soat ishlayman.'], ['A', '야근 수당이 있어요?', 'Kechki ish uchun qo‘shimcha haq bormi?'], ['B', '네, 있어요.', 'Ha, bor.']],
      writing: [['Yozing: Kuniga 8 soat ishlayman.', ['하루에 여덟 시간 일해요'], '하루에 + 여덟 시간 + 일해요'], ['Yozing: tanaffus vaqti.', '휴게 시간'], ['Yozing: Kechki ish haqini olaman.', ['야근 수당을 받아요'], '야근 수당 + 을 + 받아요']],
    }),
    mk({
      id: 'ko.u24l3', titleUz: 'Boshliq bilan: hurmat shakli', canDoUz: 'Boshliqqa “-(으)시-”, “께”, “드리다” bilan hurmatli murojaat qila olasiz', minutes: 10,
      blocks: [
        { title: '-(으)시- — hurmat qo‘shimchasi', body: ['Boshliq yoki katta odam haqida gapirganda fe’lga -(으)시- qo‘shiladi: 오다 → 오세요 (keladi), 가다 → 가세요. Siz -세요 ni buyruq sifatida bilgansiz; bu aynan o‘sha: u ham hurmat, ham iltimos shakli.', 'Maxsus fe’llar: 있다 → 계세요 (bor, turibdi), 먹다 → 드세요 (yeydi), 자다 → 주무세요 (uxlaydi). 사장님은 어디에 계세요? — “Boshliq qayerda?” (있어요 emas, 계세요!).'] },
        { title: '께 va 드리다', body: ['께 — “…ga” (hurmatli kishiga): 사장님께 — “boshliqqa”. 드리다 — “bermoq” (주다 ning hurmat shakli), 말씀드리다 — “aytmoq (kattaga)”. 말씀 — “so‘z” (hurmat).', '도와드릴까요? — “Yordam beraymi?” (-ㄹ까요? va 드리다). Ish joyida mijoz yoki boshliqqa ishlatiladigan eng muloyim taklif.'] },
      ],
      cards: [['께', '…ga (hurmatli kishiga)'], ['말씀', 'so‘z (hurmat)'], ['말씀드려요', 'aytaman (kattaga)'], ['계세요', 'bor, turibdi (hurmat)'], ['드세요', 'yeng (hurmat)'], ['사무실', 'ofis'], ['사장님께 말씀드려요', 'Boshliqqa aytaman.'], ['사장님은 어디에 계세요?', 'Boshliq qayerda?'], ['제가 도와드릴까요?', 'Yordam beraymi?'], ['말씀해 주세요', 'Aytib bering (hurmat).']],
      sentences: [['사장님은 어디에 계세요', ['사장님은', '어디에', '계세요'], 'Boshliq qayerda?'], ['사장님께 말씀드려요', ['사장님께', '말씀드려요'], 'Boshliqqa aytaman.'], ['제가 도와드릴까요', ['제가', '도와드릴까요'], 'Yordam beraymi?']],
      dialog: [['A', '사장님은 어디에 계세요?', 'Boshliq qayerda?'], ['B', '지금 사무실에 계세요.', 'Hozir ofisda.'], ['A', '문제가 있어요. 사장님께 말씀드려요.', 'Muammo bor. Boshliqqa aytaman.'], ['B', '제가 도와드릴까요?', 'Yordam beraymi?']],
      writing: [['Yozing: Boshliq qayerda?', ['사장님은 어디에 계세요'], '사장님은 + 어디에 + 계세요'], ['Yozing: Boshliqqa aytaman.', ['사장님께 말씀드려요'], '사장님 + 께 + 말씀드려요'], ['Yozing: Yordam beraymi?', ['제가 도와드릴까요', '도와드릴까요'], '도와드리 + ㄹ까요']],
    }),
  ],
};
