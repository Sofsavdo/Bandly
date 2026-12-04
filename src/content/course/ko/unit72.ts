import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT72: LangModule = {
  id: 'ko.u72', titleUz: '72-unit: Rasmiy murojaat va hujjatlar', descUz: 'Rasmiy xat va e’lon tili: -기 바랍니다, -(으)시기 바랍니다, -에 따라, -(으)ㄹ 경우.',
  lessons: [
    mk({
      id: 'ko.u72l1', titleUz: '-기 바랍니다 — …ishingizni so‘raymiz', canDoUz: 'rasmiy e’londagi iltimosni tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Rasmiy iltimos', body: ['-(으)시기 바랍니다 = “…ishingizni so‘raymiz”: 서류를 미리 준비하시기 바랍니다 — Hujjatlarni oldindan tayyorlashingizni so‘raymiz.', 'Taqiq: -지 않기 바랍니다: 늦지 않기 바랍니다.'] }],
      cards: [['바랍니다', 'so‘raymiz, umid qilamiz'], ['미리', 'oldindan'], ['서류를 미리 준비하시기 바랍니다', 'Hujjatlarni oldindan tayyorlashingizni so‘raymiz.'], ['참고하다', 'e’tiborga olmoq'], ['참고하시기 바랍니다', 'E’tiborga olishingizni so‘raymiz.'], ['방문하다', 'tashrif buyurmoq'], ['시간에 맞춰 방문하시기 바랍니다', 'Belgilangan vaqtda kelishingizni so‘raymiz.'], ['맞추다', 'moslamoq'], ['늦지 않기 바랍니다', 'Kechikmasligingizni so‘raymiz.'], ['안내문', 'yo‘riqnoma, e’lon'], ['안내문을 읽어 보세요', 'E’lonni o‘qib ko‘ring.']],
      sentences: [['서류를 미리 준비하시기 바랍니다', ['서류를', '미리', '준비하시기', '바랍니다'], 'Hujjatlarni oldindan tayyorlashingizni so‘raymiz.'], ['늦지 않기 바랍니다', ['늦지', '않기', '바랍니다'], 'Kechikmasligingizni so‘raymiz.']],
      dialog: [['A', '안내문에 뭐라고 쓰여 있어요?', 'E’londa nima deb yozilgan?'], ['B', '서류를 미리 준비하시기 바랍니다', 'Hujjatlarni oldindan tayyorlashingizni so‘raymiz.'], ['A', '또요?', 'Yana-chi?'], ['B', '시간에 맞춰 방문하시기 바랍니다', 'Belgilangan vaqtda kelishingizni so‘raymiz.']],
      writing: [['Yozing: Kechikmasligingizni so‘raymiz.', ['늦지 않기 바랍니다']], ['Yozing: Hujjatlarni oldindan tayyorlashingizni so‘raymiz.', ['서류를 미리 준비하시기 바랍니다']]],
    }),
    mk({
      id: 'ko.u72l2', titleUz: '-에 따라, -(으)ㄹ 경우', canDoUz: 'qoidaga ko‘ra va ma’lum holatda nima bo‘lishini tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Qoida tili', body: ['-에 따라 = “… ga ko‘ra”: 법에 따라 — qonunga ko‘ra, 규정에 따라 — nizomga ko‘ra.', '-(으)ㄹ 경우 = “… holda, … bo‘lsa”: 늦을 경우 미리 연락하세요 — Kechikadigan bo‘lsangiz, oldindan xabar bering.'] }],
      cards: [['따라', '… ga ko‘ra'], ['법', 'qonun'], ['법에 따라 처리됩니다', 'Qonunga ko‘ra ko‘rib chiqiladi.'], ['규정', 'nizom, qoida'], ['회사 규정에 따라 휴가를 신청해야 합니다', 'Kompaniya nizomiga ko‘ra ta’tilga ariza berish kerak.'], ['경우', 'holat'], ['늦을 경우', 'kechikadigan bo‘lsangiz'], ['늦을 경우 미리 연락하세요', 'Kechikadigan bo‘lsangiz, oldindan xabar bering.'], ['분실하다', 'yo‘qotmoq'], ['카드를 분실했을 경우 바로 신고하세요', 'Kartani yo‘qotgan holda darhol xabar bering.'], ['신고하다', 'rasman xabar bermoq']],
      sentences: [['늦을 경우 미리 연락하세요', ['늦을', '경우', '미리', '연락하세요'], 'Kechikadigan bo‘lsangiz, oldindan xabar bering.'], ['법에 따라 처리됩니다', ['법에', '따라', '처리됩니다'], 'Qonunga ko‘ra ko‘rib chiqiladi.']],
      dialog: [['A', '카드를 잃어버렸어요', 'Kartamni yo‘qotib qo‘ydim.'], ['B', '카드를 분실했을 경우 바로 신고하세요', 'Kartani yo‘qotgan holda darhol xabar bering.'], ['A', '휴가는 어떻게 신청해요?', 'Ta’tilga qanday ariza beraman?'], ['B', '회사 규정에 따라 휴가를 신청해야 합니다', 'Kompaniya nizomiga ko‘ra ta’tilga ariza berish kerak.']],
      writing: [['Yozing: Kechikadigan bo‘lsangiz, oldindan xabar bering.', ['늦을 경우 미리 연락하세요']], ['Yozing: Qonunga ko‘ra ko‘rib chiqiladi.', ['법에 따라 처리됩니다']]],
    }),
    mk({
      id: 'ko.u72l3', titleUz: 'Rasmiy shikoyat va so‘rov', canDoUz: 'idoraga rasmiy shikoyat yoki so‘rov bildira olasiz', minutes: 9,
      blocks: [{ title: '민원', body: ['민원 — fuqaro murojaati (shikoyat/so‘rov), 접수하다 — qabul qilmoq, 답변 — javob.', '민원을 접수하고 싶습니다 — Murojaat topshirmoqchiman. 언제 답변을 받을 수 있습니까? — Javobni qachon olishim mumkin?'] }],
      cards: [['민원', 'fuqaro murojaati'], ['접수하다', 'qabul qilmoq, topshirmoq'], ['민원을 접수하고 싶습니다', 'Murojaat topshirmoqchiman.'], ['답변', 'javob'], ['언제 답변을 받을 수 있습니까?', 'Javobni qachon olishim mumkin?'], ['소음', 'shovqin'], ['이웃집 소음 때문에 잠을 잘 수 없습니다', 'Qo‘shni uydagi shovqin tufayli uxlay olmayapman.'], ['이웃집', 'qo‘shni uy'], ['조치', 'chora'], ['조치를 취해 주시기 바랍니다', 'Chora ko‘rishingizni so‘rayman.'], ['일주일 이내에 답변 드리겠습니다', 'Bir hafta ichida javob beramiz.']],
      sentences: [['민원을 접수하고 싶습니다', ['민원을', '접수하고', '싶습니다'], 'Murojaat topshirmoqchiman.'], ['조치를 취해 주시기 바랍니다', ['조치를', '취해', '주시기', '바랍니다'], 'Chora ko‘rishingizni so‘rayman.']],
      dialog: [['A', '민원을 접수하고 싶습니다', 'Murojaat topshirmoqchiman.'], ['B', '무슨 일이세요?', 'Nima bo‘ldi?'], ['A', '이웃집 소음 때문에 잠을 잘 수 없습니다. 조치를 취해 주시기 바랍니다', 'Qo‘shni uydagi shovqin tufayli uxlay olmayapman. Chora ko‘rishingizni so‘rayman.'], ['B', '알겠습니다. 일주일 이내에 답변 드리겠습니다', 'Tushunarli. Bir hafta ichida javob beramiz.']],
      writing: [['Yozing: Murojaat topshirmoqchiman.', ['민원을 접수하고 싶습니다']], ['Yozing: Chora ko‘rishingizni so‘rayman.', ['조치를 취해 주시기 바랍니다']]],
    }),
  ],
};
