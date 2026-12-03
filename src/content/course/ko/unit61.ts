import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT61: LangModule = {
  id: 'ko.u61', titleUz: '61-unit: Idoralarda (B1)', descUz: 'Chet elliklar guvohnomasi, viza uzaytirish va hujjat topshirish.',
  lessons: [
    mk({
      id: 'ko.u61l1', titleUz: 'Chet elliklar guvohnomasi', canDoUz: 'guvohnoma olish uchun nima kerakligini so‘ray olasiz', minutes: 9,
      blocks: [{ title: '외국인등록증', body: ['외국인등록증 — chet elliklar guvohnomasi, 출입국 사무소 — migratsiya idorasi, 서류 — hujjat, 신청서 — ariza.', '외국인등록증을 신청하러 왔어요 — Guvohnomaga ariza berish uchun keldim. 어떤 서류가 필요해요? — Qanday hujjatlar kerak?'] }],
      cards: [['외국인등록증', 'chet elliklar guvohnomasi'], ['출입국 사무소', 'migratsiya idorasi'], ['서류', 'hujjat'], ['신청서', 'ariza'], ['외국인등록증을 신청하러 왔어요', 'Guvohnomaga ariza berish uchun keldim.'], ['어떤 서류가 필요해요?', 'Qanday hujjatlar kerak?'], ['여권 사진', 'pasport rasmi'], ['신청서를 작성하세요', 'Arizani to‘ldiring.']],
      sentences: [['외국인등록증을 신청하러 왔어요', ['외국인등록증을', '신청하러', '왔어요'], 'Guvohnomaga ariza berish uchun keldim.'], ['어떤 서류가 필요해요?', ['어떤', '서류가', '필요해요?'], 'Qanday hujjatlar kerak?']],
      dialog: [['A', '외국인등록증을 신청하러 왔어요', 'Guvohnomaga ariza berish uchun keldim.'], ['B', '여권하고 여권 사진이 있어요?', 'Pasport va pasport rasmi bormi?'], ['A', '네, 있어요. 또 어떤 서류가 필요해요?', 'Ha, bor. Yana qanday hujjatlar kerak?'], ['B', '이 신청서를 작성하세요', 'Bu arizani to‘ldiring.']],
      writing: [['Yozing: Qanday hujjatlar kerak?', ['어떤 서류가 필요해요']], ['Yozing: Arizani to‘ldiring.', ['신청서를 작성하세요']]],
    }),
    mk({
      id: 'ko.u61l2', titleUz: 'Vizani uzaytirish', canDoUz: 'viza muddati va uzaytirish haqida gapira olasiz', minutes: 9,
      blocks: [{ title: '비자 연장', body: ['비자 — viza, 연장하다 — uzaytirmoq, 만료되다 — muddati tugamoq, 체류 기간 — turish muddati.', '비자가 다음 달에 만료돼요 — Vizam keyingi oy tugaydi. 비자를 연장하고 싶어요 — Vizani uzaytirmoqchiman.'] }],
      cards: [['비자', 'viza'], ['연장하다', 'uzaytirmoq'], ['비자를 연장하고 싶어요', 'Vizani uzaytirmoqchiman.'], ['만료돼요', 'Muddati tugaydi.'], ['비자가 다음 달에 만료돼요', 'Vizam keyingi oy tugaydi.'], ['체류 기간', 'turish muddati'], ['예약', 'oldindan yozilish, bron'], ['인터넷으로 예약하세요', 'Internet orqali yoziling.']],
      sentences: [['비자를 연장하고 싶어요', ['비자를', '연장하고', '싶어요'], 'Vizani uzaytirmoqchiman.'], ['비자가 다음 달에 만료돼요', ['비자가', '다음', '달에', '만료돼요'], 'Vizam keyingi oy tugaydi.']],
      dialog: [['A', '비자가 다음 달에 만료돼요. 비자를 연장하고 싶어요', 'Vizam keyingi oy tugaydi. Vizani uzaytirmoqchiman.'], ['B', '예약했어요?', 'Oldindan yozildingizmi?'], ['A', '아니요, 안 했어요', 'Yo‘q, yozilmadim.'], ['B', '먼저 인터넷으로 예약하세요', 'Avval internet orqali yoziling.']],
      writing: [['Yozing: Vizani uzaytirmoqchiman.', ['비자를 연장하고 싶어요']], ['Yozing: Internet orqali yoziling.', ['인터넷으로 예약하세요']]],
    }),
    mk({
      id: 'ko.u61l3', titleUz: 'Hujjat topshirish va kutish', canDoUz: 'navbat, to‘lov va natijani so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Navbat va to‘lov', body: ['번호표를 뽑으세요 — Navbat raqamini oling. 수수료 — yig‘im (to‘lov), 처리되다 — ko‘rib chiqilmoq.', '수수료는 얼마예요? — Yig‘im qancha? 처리하는 데 얼마나 걸려요? — Ko‘rib chiqish qancha vaqt oladi?'] }],
      cards: [['번호표', 'navbat raqami'], ['번호표를 뽑으세요', 'Navbat raqamini oling.'], ['수수료', 'yig‘im (to‘lov)'], ['수수료는 얼마예요?', 'Yig‘im qancha?'], ['처리하는 데 얼마나 걸려요?', 'Ko‘rib chiqish qancha vaqt oladi?'], ['이 주쯤 걸려요', 'Taxminan ikki hafta oladi.'], ['문자로 알려 드릴게요', 'SMS orqali xabar beramiz.'], ['창구', 'deraza (xizmat oynasi)']],
      sentences: [['번호표를 뽑으세요', ['번호표를', '뽑으세요'], 'Navbat raqamini oling.'], ['처리하는 데 얼마나 걸려요?', ['처리하는', '데', '얼마나', '걸려요?'], 'Ko‘rib chiqish qancha vaqt oladi?']],
      dialog: [['A', '수수료는 얼마예요?', 'Yig‘im qancha?'], ['B', '삼만 원이에요', 'O‘ttiz ming von.'], ['A', '처리하는 데 얼마나 걸려요?', 'Ko‘rib chiqish qancha vaqt oladi?'], ['B', '이 주쯤 걸려요. 문자로 알려 드릴게요', 'Taxminan ikki hafta oladi. SMS orqali xabar beramiz.']],
      writing: [['Yozing: Yig‘im qancha?', ['수수료는 얼마예요']], ['Yozing: Navbat raqamini oling.', ['번호표를 뽑으세요']]],
    }),
  ],
};
