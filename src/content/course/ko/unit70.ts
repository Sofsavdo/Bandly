import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT70: LangModule = {
  id: 'ko.u70', titleUz: '70-unit: Jamiyat muammolari', descUz: 'Qarish, narxlar oshishi va atrof-muhit: sabab, natija va yechim.',
  lessons: [
    mk({
      id: 'ko.u70l1', titleUz: 'Aholi qarishi', canDoUz: 'jamiyatdagi o‘zgarishni sabab va natijasi bilan tushuntira olasiz', minutes: 9,
      blocks: [{ title: '고령화', body: ['고령화 — aholi qarishi, 출산율 — tug‘ilish darajasi, 노인 — keksalar, 인구 — aholi.', '출산율이 낮아지면서 고령화가 빨라지고 있습니다 — Tug‘ilish kamaygani sari qarish tezlashmoqda.'] }],
      cards: [['고령화', 'aholi qarishi'], ['출산율', 'tug‘ilish darajasi'], ['낮아지다', 'pasaymoq'], ['출산율이 낮아지면서 고령화가 빨라지고 있습니다', 'Tug‘ilish kamaygani sari aholi qarishi tezlashmoqda.'], ['인구', 'aholi'], ['인구가 줄고 있습니다', 'Aholi kamaymoqda.'], ['노인', 'keksalar'], ['일할 사람이 부족합니다', 'Ishlaydigan odam yetishmaydi.'], ['외국인 근로자', 'chet ellik ishchilar'], ['그래서 외국인 근로자가 필요합니다', 'Shuning uchun chet ellik ishchilar kerak.'], ['사회 문제', 'ijtimoiy muammo']],
      sentences: [['인구가 줄고 있습니다', ['인구가', '줄고', '있습니다'], 'Aholi kamaymoqda.'], ['그래서 외국인 근로자가 필요합니다', ['그래서', '외국인', '근로자가', '필요합니다'], 'Shuning uchun chet ellik ishchilar kerak.']],
      dialog: [['A', '한국의 큰 사회 문제가 뭐예요?', 'Koreyaning katta ijtimoiy muammosi nima?'], ['B', '고령화예요. 출산율이 낮아지면서 고령화가 빨라지고 있습니다', 'Aholi qarishi. Tug‘ilish kamaygani sari qarish tezlashmoqda.'], ['A', '그럼 어떻게 돼요?', 'Unda nima bo‘ladi?'], ['B', '일할 사람이 부족합니다. 그래서 외국인 근로자가 필요합니다', 'Ishlaydigan odam yetishmaydi. Shuning uchun chet ellik ishchilar kerak.']],
      writing: [['Yozing: Aholi kamaymoqda.', ['인구가 줄고 있습니다']], ['Yozing: Ishlaydigan odam yetishmaydi.', ['일할 사람이 부족합니다']]],
    }),
    mk({
      id: 'ko.u70l2', titleUz: 'Narxlar oshishi', canDoUz: 'iqtisodiy yangilikni o‘z hayotingizga bog‘lab gapira olasiz', minutes: 9,
      blocks: [{ title: '물가 상승', body: ['물가 — narxlar, 상승 — o‘sish, 생활비 — yashash xarajati, 부담 — yuk, og‘irlik.', '물가가 계속 오르고 있어서 생활비 부담이 커요 — Narxlar oshib borayotgani uchun yashash xarajati og‘ir.'] }],
      cards: [['물가', 'narxlar'], ['상승', 'o‘sish, oshish'], ['계속', 'davomli, to‘xtovsiz'], ['오르다', 'oshmoq'], ['생활비', 'yashash xarajati'], ['부담', 'og‘irlik, yuk'], ['물가가 계속 오르고 있어서 생활비 부담이 커요', 'Narxlar oshib borayotgani uchun yashash xarajati og‘ir.'], ['아끼다', 'tejamoq'], ['돈을 아껴야 해요', 'Pulni tejash kerak.'], ['월세', 'oylik ijara'], ['월세도 올랐어요', 'Oylik ijara ham oshdi.']],
      sentences: [['돈을 아껴야 해요', ['돈을', '아껴야', '해요'], 'Pulni tejash kerak.'], ['월세도 올랐어요', ['월세도', '올랐어요'], 'Oylik ijara ham oshdi.']],
      dialog: [['A', '요즘 생활은 어때요?', 'Hozir hayot qanday?'], ['B', '물가가 계속 오르고 있어서 생활비 부담이 커요', 'Narxlar oshib borayotgani uchun yashash xarajati og‘ir.'], ['A', '월세는요?', 'Ijara-chi?'], ['B', '월세도 올랐어요. 돈을 아껴야 해요', 'Ijara ham oshdi. Pulni tejash kerak.']],
      writing: [['Yozing: Pulni tejash kerak.', ['돈을 아껴야 해요']], ['Yozing: Oylik ijara ham oshdi.', ['월세도 올랐어요']]],
    }),
    mk({
      id: 'ko.u70l3', titleUz: 'Atrof-muhit', canDoUz: 'ekologik muammo va kundalik yechimlarni ayta olasiz', minutes: 9,
      blocks: [{ title: '환경', body: ['환경 오염 — atrof-muhit ifloslanishi, 쓰레기 — chiqindi, 분리수거 — chiqindini ajratib tashlash, 일회용품 — bir martalik buyumlar.', 'Koreyada 분리수거 majburiy: plastik, qog‘oz va oziq-ovqat chiqindisi alohida tashlanadi.'] }],
      cards: [['환경', 'atrof-muhit'], ['오염', 'ifloslanish'], ['환경 오염이 심각합니다', 'Atrof-muhit ifloslanishi jiddiy.'], ['심각하다', 'jiddiy'], ['쓰레기', 'chiqindi'], ['분리수거', 'chiqindini ajratib tashlash'], ['쓰레기는 분리수거를 해야 합니다', 'Chiqindini ajratib tashlash kerak.'], ['일회용품', 'bir martalik buyumlar'], ['줄이다', 'kamaytirmoq'], ['일회용품 사용을 줄입시다', 'Bir martalik buyumlardan foydalanishni kamaytiraylik.'], ['사용', 'foydalanish']],
      sentences: [['환경 오염이 심각합니다', ['환경', '오염이', '심각합니다'], 'Atrof-muhit ifloslanishi jiddiy.'], ['쓰레기는 분리수거를 해야 합니다', ['쓰레기는', '분리수거를', '해야', '합니다'], 'Chiqindini ajratib tashlash kerak.']],
      dialog: [['A', '이 쓰레기 어디에 버려요?', 'Bu chiqindini qayerga tashlayman?'], ['B', '쓰레기는 분리수거를 해야 합니다', 'Chiqindini ajratib tashlash kerak.'], ['A', '환경 오염이 심각하네요', 'Atrof-muhit ifloslanishi jiddiy ekan.'], ['B', '네. 일회용품 사용을 줄입시다', 'Ha. Bir martalik buyumlardan foydalanishni kamaytiraylik.']],
      writing: [['Yozing: Atrof-muhit ifloslanishi jiddiy.', ['환경 오염이 심각합니다']], ['Yozing: Chiqindini ajratib tashlash kerak.', ['쓰레기는 분리수거를 해야 합니다']]],
    }),
  ],
};
