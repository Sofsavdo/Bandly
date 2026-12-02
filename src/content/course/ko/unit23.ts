// 23-unit (B1): «-(으)ㄹ 때», «-거나», «-는데» — nutqni bog'lashning uchta qolipi.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT23: LangModule = {
  id: 'ko.u23', titleUz: '23-unit: Qachon, yoki, lekin', descUz: '“…-ganda”, “…yoki…”, “…-di-yu, lekin…” — gapni tabiiy bog‘lash.',
  lessons: [
    mk({
      id: 'ko.u23l1', titleUz: '-(으)ㄹ 때: “…-ganda”', canDoUz: '“Kasal bo‘lganda kasalxonaga boraman” kabi vaqtni bildira olasiz', minutes: 9,
      blocks: [
        { title: '-(으)ㄹ 때 = “…-ganda”', body: ['때 — “payt, vaqt”. Fe’l negiziga -(으)ㄹ qo‘shiladi: 아플 때 — “kasal bo‘lganda”, 일할 때 — “ishlaganda”, 시간이 있을 때 — “vaqtingiz bo‘lganda”. Ko‘rib turganingizdek, bu avval o‘rgangan -(으)ㄹ shakli (kelasi zamon).', 'Tartib o‘zbekchadagidek: sharti yoki payti avval, asosiy fe’l oxirida: 아플 때 병원에 가요.'] },
        { title: 'O‘tgan payt: -았/었을 때', body: ['Oldin bo‘lgan payt uchun fe’lning o‘tgan zamon negiziga -을 때: 한국에 왔을 때 — “Koreyaga kelganimda”. Bu “hozir” va “o‘sha payt” ni ajratadi.', 'Muhim farq: 한국에 올 때 (Koreyaga kelayotganda, kelishdan avval) va 한국에 왔을 때 (Koreyaga kelgandan keyin, kelganida).'] },
      ],
      cards: [['때', 'payt, vaqt'], ['일할 때', 'ishlaganda'], ['아플 때', 'kasal bo‘lganda'], ['시간이 있을 때', 'vaqtingiz bo‘lganda'], ['밥 먹을 때', 'ovqatlanayotganda'], ['집에 갈 때', 'uyga ketayotganda'], ['한국에 올 때', 'Koreyaga kelayotganda'], ['한국에 왔을 때', 'Koreyaga kelganimda'], ['언제', 'qachon'], ['심심해요', 'zerikarli']],
      sentences: [['아플 때 병원에 가요', ['아플', '때', '병원에', '가요'], 'Kasal bo‘lganimda kasalxonaga boraman.'], ['한국에 왔을 때 힘들었어요', ['한국에', '왔을', '때', '힘들었어요'], 'Koreyaga kelganimda qiyin edi.'], ['시간이 있을 때 운동해요', ['시간이', '있을', '때', '운동해요'], 'Vaqtim bo‘lganda mashq qilaman.']],
      dialog: [['A', '언제 운동해요?', 'Qachon mashq qilasiz?'], ['B', '시간이 있을 때 운동해요.', 'Vaqtim bo‘lganda mashq qilaman.'], ['A', '한국에 왔을 때 어땠어요?', 'Koreyaga kelganingizda qanday edi?'], ['B', '힘들었어요. 그런데 지금은 괜찮아요.', 'Qiyin edi. Lekin hozir yaxshi.']],
      writing: [['Yozing: kasal bo‘lganda.', ['아플 때'], '아프 + ㄹ + 때'], ['Yozing: ishlaganda.', ['일할 때'], '일하 + ㄹ + 때'], ['Yozing: Koreyaga kelganimda.', ['한국에 왔을 때'], '왔 + 을 + 때']],
    }),
    mk({
      id: 'ko.u23l2', titleUz: 'Yoki: -거나, -(이)나', canDoUz: '“Dam olaman yoki mashq qilaman” kabi tanlovni ayta olasiz', minutes: 9,
      blocks: [
        { title: '-거나 = “…yoki…”', body: ['Ikki harakatdan biri: 주말에 쉬거나 운동해요 — “Dam olish kunlari dam olaman yoki mashq qilaman”. Fe’l negiziga -거나 qo‘shiladi, undosh yoki unli farqi yo‘q (hammasi bir xil, juda yengil).', 'O‘zbekchadagi “yoki” gapni ikkiga bo‘ladi, koreyscha esa shu qo‘shimcha bilan birinchi fe’lni bog‘laydi.'] },
        { title: 'Otlar orasida: -(이)나', body: ['Ikki ot orasida “yoki” — 이나 / 나: 커피나 차를 마셔요 — “Kofe yoki choy ichaman”. Unli bilan tugasa 나 (커피나), undosh bilan 이나 (밥이나 빵).', 'Savol-javobda tez-tez: 뭘 먹어요? — 밥이나 빵을 먹어요. Tanlovli javob qiling.'] },
      ],
      cards: [['읽어요', 'o‘qiydi'], ['책을 읽어요', 'Kitob o‘qiyman.'], ['쉬거나', 'dam olib yoki'], ['영화를 보거나 책을 읽어요', 'Film ko‘raman yoki kitob o‘qiyman.'], ['집에서 쉬거나 친구를 만나요', 'Uyda dam olaman yoki do‘stim bilan uchrashaman.'], ['커피나 차', 'kofe yoki choy'], ['밥이나 빵', 'guruch yoki non'], ['주말에 쉬거나 운동해요', 'Dam olish kunlari dam olaman yoki mashq qilaman.'], ['커피나 차를 마셔요', 'Kofe yoki choy ichaman.'], ['밥이나 빵을 먹어요', 'Guruch yoki non yeyman.']],
      sentences: [['주말에 쉬거나 운동해요', ['주말에', '쉬거나', '운동해요'], 'Dam olish kunlari dam olaman yoki mashq qilaman.'], ['커피나 차를 마셔요', ['커피나', '차를', '마셔요'], 'Kofe yoki choy ichaman.'], ['밥이나 빵을 먹어요', ['밥이나', '빵을', '먹어요'], 'Guruch yoki non yeyman.']],
      dialog: [['A', '주말에 뭐 해요?', 'Dam olish kunlari nima qilasiz?'], ['B', '집에서 쉬거나 친구를 만나요.', 'Uyda dam olaman yoki do‘stim bilan uchrashaman.'], ['A', '친구를 만나면 뭐 해요?', 'Do‘st bilan uchrashsangiz nima qilasiz?'], ['B', '영화를 보거나 밥을 먹어요.', 'Film ko‘raman yoki ovqatlanaman.']],
      writing: [['Yozing: dam olaman yoki mashq qilaman.', ['쉬거나 운동해요'], '쉬 + 거나 + 운동해요'], ['Yozing: kofe yoki choy.', ['커피나 차'], '커피 + 나 + 차'], ['Yozing: guruch yoki non.', ['밥이나 빵'], '밥 + 이나 + 빵']],
    }),
    mk({
      id: 'ko.u23l3', titleUz: 'Lekin: -(으)ㄴ/는데', canDoUz: '“Qiyin, lekin qiziq” kabi fikrlarni tabiiy bog‘lay olasiz', minutes: 10,
      blocks: [
        { title: '-(으)ㄴ/는데 = “…-di-yu, …” (qarama-qarshilik yoki fon)', body: ['Bu qo‘shimcha ikki ma’noda: (1) qarama-qarshilik — “…, lekin…”: 한국어는 어려운데 재미있어요 — “Koreys tili qiyin, lekin qiziq”; (2) fon — “… (shunday), …”: 비가 오는데 우산이 없어요 — “Yomg‘ir yog‘yapti, soyabonim yo‘q”.', 'O‘zbekchadagi “-di-yu” (“yog‘yapti-yu, soyabon yo‘q”) ga aynan mos tushadi: ikki gapni tabiiy bog‘laydi.'] },
        { title: 'Shakllari', body: ['Fe’l — -는데 (오다 → 오는데). Sifat — -(으)ㄴ데 (어렵다 → 어려운데, 힘들다 → 힘든데 — ㄹ tushadi). Otlar — 인데 (학생인데).', 'ㅂ-o‘zgaruvchi sifatlar -운데 beradi: 어렵다 → 어려운데, 쉽다 → 쉬운데 (oson), 맵다 → 매운데.'] },
      ],
      cards: [['어려워요', 'qiyin'], ['쉬워요', 'oson'], ['어려운데', 'qiyin-u, …'], ['쉬운데', 'oson-u, …'], ['비가 오는데', 'yomg‘ir yog‘yapti-yu, …'], ['힘든데', 'og‘ir-u, …'], ['한국어는 어려운데 재미있어요', 'Koreys tili qiyin, lekin qiziq.'], ['비가 오는데 우산이 없어요', 'Yomg‘ir yog‘yapti-yu, soyabonim yo‘q.'], ['일은 힘든데 월급이 많아요', 'Ish og‘ir, lekin oylik yaxshi.'], ['김치는 매운데 맛있어요', 'Kimchi achchiq, lekin mazali.']],
      sentences: [['한국어는 어려운데 재미있어요', ['한국어는', '어려운데', '재미있어요'], 'Koreys tili qiyin, lekin qiziq.'], ['비가 오는데 우산이 없어요', ['비가', '오는데', '우산이', '없어요'], 'Yomg‘ir yog‘yapti-yu, soyabonim yo‘q.'], ['일은 힘든데 월급이 많아요', ['일은', '힘든데', '월급이', '많아요'], 'Ish og‘ir, lekin oylik yaxshi.']],
      dialog: [['A', '한국어가 어때요?', 'Koreys tili qanday?'], ['B', '어려운데 재미있어요.', 'Qiyin, lekin qiziq.'], ['A', '일은 어때요?', 'Ish-chi?'], ['B', '힘든데 월급이 많아요.', 'Og‘ir, lekin oylik yaxshi.']],
      writing: [['Yozing: Qiyin, lekin qiziq.', ['어려운데 재미있어요'], '어렵 → 어려우 + ㄴ데'], ['Yozing: Yomg‘ir yog‘yapti-yu, soyabonim yo‘q.', ['비가 오는데 우산이 없어요'], '오 + 는데'], ['Yozing: Ish og‘ir, lekin oylik yaxshi.', ['일은 힘든데 월급이 많아요'], '힘들 → 힘 + ㄴ데']],
    }),
  ],
};
