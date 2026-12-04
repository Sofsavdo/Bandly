import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT67: LangModule = {
  id: 'ko.u67', titleUz: '67-unit: Majhul va orttirma nisbat', descUz: '피동 (열리다, 닫히다, 팔리다) va 사동 (먹이다, 입히다, 알리다).',
  lessons: [
    mk({
      id: 'ko.u67l1', titleUz: 'Majhul: 열리다, 닫히다', canDoUz: 'narsa o‘z-o‘zidan yoki kimdir tomonidan bo‘lganini ayta olasiz', minutes: 9,
      blocks: [{ title: '피동사 — -이/히/리/기', body: ['열다 → 열리다 (ochilmoq), 닫다 → 닫히다 (yopilmoq), 팔다 → 팔리다 (sotilmoq), 끊다 → 끊기다 (uzilmoq).', '바람 때문에 문이 열렸어요 — Shamol tufayli eshik ochilib ketdi. 전화가 끊겼어요 — Telefon uzilib qoldi.'] }],
      cards: [['열리다', 'ochilmoq'], ['바람', 'shamol'], ['바람 때문에 문이 열렸어요', 'Shamol tufayli eshik ochilib ketdi.'], ['닫히다', 'yopilmoq'], ['문이 저절로 닫혔어요', 'Eshik o‘z-o‘zidan yopildi.'], ['저절로', 'o‘z-o‘zidan'], ['팔리다', 'sotilmoq'], ['그 상품은 다 팔렸어요', 'U mahsulot hammasi sotilib ketdi.'], ['상품', 'mahsulot (savdo)'], ['끊기다', 'uzilmoq'], ['전화가 끊겼어요', 'Telefon uzilib qoldi.'], ['잘 들려요?', 'Yaxshi eshitilyaptimi?']],
      sentences: [['바람 때문에 문이 열렸어요', ['바람', '때문에', '문이', '열렸어요'], 'Shamol tufayli eshik ochilib ketdi.'], ['그 상품은 다 팔렸어요', ['그', '상품은', '다', '팔렸어요'], 'U mahsulot hammasi sotilib ketdi.']],
      dialog: [['A', '여보세요? 잘 들려요?', 'Allo? Yaxshi eshitilyaptimi?'], ['B', '아까 전화가 끊겼어요', 'Hozir telefon uzilib qoldi.'], ['A', '그 상품 아직 있어요?', 'U mahsulot hali bormi?'], ['B', '아니요, 그 상품은 다 팔렸어요', 'Yo‘q, u mahsulot hammasi sotilib ketdi.']],
      writing: [['Yozing: Telefon uzilib qoldi.', ['전화가 끊겼어요']], ['Yozing: U mahsulot hammasi sotilib ketdi.', ['그 상품은 다 팔렸어요']]],
    }),
    mk({
      id: 'ko.u67l2', titleUz: 'Orttirma: 먹이다, 입히다', canDoUz: 'birovga biror ishni qildirganingizni ayta olasiz', minutes: 9,
      blocks: [{ title: '사동사 — -이/히/리/기/우', body: ['먹다 → 먹이다 (yedirmoq), 입다 → 입히다 (kiydirmoq), 알다 → 알리다 (xabar bermoq), 웃다 → 웃기다 (kuldirmoq), 깨다 → 깨우다 (uyg‘otmoq).', '엄마가 아이에게 밥을 먹여요 — Ona bolaga ovqat yediryapti.'] }],
      cards: [['먹이다', 'yedirmoq'], ['엄마가 아이에게 밥을 먹여요', 'Ona bolaga ovqat yediryapti.'], ['입히다', 'kiydirmoq'], ['아이에게 옷을 입혔어요', 'Bolaga kiyim kiydirdim.'], ['알리다', 'xabar bermoq'], ['회의 시간을 모두에게 알려 주세요', 'Yig‘ilish vaqtini hammaga xabar qiling.'], ['모두', 'hamma'], ['깨우다', 'uyg‘otmoq'], ['내일 일곱 시에 깨워 주세요', 'Ertaga soat yettida uyg‘otib qo‘ying.'], ['웃기다', 'kuldirmoq; kulgili'], ['그 영화 정말 웃겨요', 'U film juda kulgili.']],
      sentences: [['아이에게 옷을 입혔어요', ['아이에게', '옷을', '입혔어요'], 'Bolaga kiyim kiydirdim.'], ['회의 시간을 모두에게 알려 주세요', ['회의', '시간을', '모두에게', '알려', '주세요'], 'Yig‘ilish vaqtini hammaga xabar qiling.']],
      dialog: [['A', '회의 시간을 모두에게 알려 주세요', 'Yig‘ilish vaqtini hammaga xabar qiling.'], ['B', '네, 알겠습니다', 'Xo‘p, tushunarli.'], ['A', '그리고 내일 일곱 시에 깨워 주세요', 'Yana ertaga soat yettida uyg‘otib qo‘ying.'], ['B', '걱정하지 마세요', 'Xavotir olmang.']],
      writing: [['Yozing: Bolaga kiyim kiydirdim.', ['아이에게 옷을 입혔어요']], ['Yozing: Ertaga soat yettida uyg‘otib qo‘ying.', ['내일 일곱 시에 깨워 주세요']]],
    }),
    mk({
      id: 'ko.u67l3', titleUz: '-게 되다 bilan majhul ma’no: -아/어지다', canDoUz: 'fe’lli majhul (-아/어지다) shakllarni tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Fe’l + -아/어지다', body: ['Fe’lga qo‘shilganda majhul ma’no: 만들다 → 만들어지다 (yasalmoq), 지키다 → 지켜지다 (rioya qilinmoq).', '이 제품은 한국에서 만들어졌어요 — Bu mahsulot Koreyada yasalgan. 약속이 잘 지켜지지 않아요 — Va’dalar yaxshi bajarilmayapti.'] }],
      cards: [['만들어지다', 'yasalmoq'], ['이 제품은 한국에서 만들어졌어요', 'Bu mahsulot Koreyada yasalgan.'], ['지키다', 'rioya qilmoq, saqlamoq'], ['지켜지다', 'rioya qilinmoq'], ['규칙', 'qoida'], ['규칙이 잘 지켜지지 않아요', 'Qoidalarga yaxshi rioya qilinmayapti.'], ['쓰여 있다', 'yozilgan bo‘lmoq'], ['여기에 이름이 쓰여 있어요', 'Bu yerda ism yozilgan.'], ['정해지다', 'belgilanmoq'], ['날짜가 정해졌어요', 'Sana belgilandi.'], ['날짜', 'sana']],
      sentences: [['이 제품은 한국에서 만들어졌어요', ['이', '제품은', '한국에서', '만들어졌어요'], 'Bu mahsulot Koreyada yasalgan.'], ['날짜가 정해졌어요', ['날짜가', '정해졌어요'], 'Sana belgilandi.']],
      dialog: [['A', '이 제품은 어디에서 만들어졌어요?', 'Bu mahsulot qayerda yasalgan?'], ['B', '이 제품은 한국에서 만들어졌어요', 'Bu mahsulot Koreyada yasalgan.'], ['A', '회의 날짜는요?', 'Yig‘ilish sanasi-chi?'], ['B', '날짜가 정해졌어요. 다음 주 월요일이에요', 'Sana belgilandi. Keyingi hafta dushanba.']],
      writing: [['Yozing: Sana belgilandi.', ['날짜가 정해졌어요']], ['Yozing: Bu mahsulot Koreyada yasalgan.', ['이 제품은 한국에서 만들어졌어요']]],
    }),
  ],
};
