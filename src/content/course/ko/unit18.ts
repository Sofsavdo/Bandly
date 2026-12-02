// 18-unit (A2): gaplarni bog'lash — -고, -지만, -(으)니까.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT18: LangModule = {
  id: 'ko.u18', titleUz: '18-unit: Gaplarni bog‘lash', descUz: '“va”, “lekin”, “chunki” — bitta gapda ikki fikrni aytish.',
  lessons: [
    mk({
      id: 'ko.u18l1', titleUz: '-고: “va, keyin”', canDoUz: 'Kun tartibini “ovqatlanib, so‘ng ishlayman” kabi ketma-ket aytib bera olasiz', minutes: 9,
      blocks: [
        { title: '-고 = “-ib / -gach”', body: ['Ikkita harakatni bitta gapda: 밥을 먹고 일해요 — “Ovqatlanib ishlayman”. Birinchi fe’lning negiziga -고 qo‘shiladi; oxirgi fe’lga zamon qo‘shimchasi (-요, -았어요) keladi.', 'O‘zbekchadagi “-ib, -gach” (“ovqatlanib, ishlayman”) bilan aynan mos: fe’llar ketma-ketligi.'] },
        { title: 'Kun tartibi', body: ['씻어요 (yuvinadi), 샤워해요 (dush qabul qiladi), 운동해요 (mashq qiladi), 아침 (ertalab), 저녁 (kechqurun). 아침에 일어나고 밥을 먹어요 — “Ertalab turib, ovqatlanaman”.', 'Ot bilan ham: 저는 학생이고 친구는 의사예요 — “Men talabaman, do‘stim esa shifokor” (이다 → 이고).'] },
      ],
      cards: [['씻어요', 'yuvinadi'], ['샤워해요', 'dush qabul qiladi'], ['운동해요', 'mashq qiladi'], ['밥을 먹고 일해요', 'Ovqatlanib ishlayman.'], ['일하고 쉬어요', 'Ishlab dam olaman.'], ['씻고 자요', 'Yuvinib uxlayman.'], ['운동하고 샤워해요', 'Mashq qilib dush olaman.'], ['저녁을 먹고 쉬어요', 'Kechki ovqatdan keyin dam olaman.'], ['아침에 일어나요', 'Ertalab turaman.'], ['아침에 일어나고 밥을 먹어요', 'Ertalab turib ovqatlanaman.']],
      sentences: [['밥을 먹고 일해요', ['밥을', '먹고', '일해요'], 'Ovqatlanib ishlayman.'], ['씻고 자요', ['씻고', '자요'], 'Yuvinib uxlayman.'], ['일하고 운동해요', ['일하고', '운동해요'], 'Ishlab mashq qilaman.']],
      dialog: [['A', '저녁에 뭐 해요?', 'Kechqurun nima qilasiz?'], ['B', '저녁을 먹고 운동해요.', 'Ovqatlanib mashq qilaman.'], ['A', '운동하고 뭐 해요?', 'Mashqdan keyin nima qilasiz?'], ['B', '샤워하고 자요.', 'Dush olib uxlayman.']],
      writing: [['Yozing: Ovqatlanib ishlayman.', ['밥을 먹고 일해요'], '밥 + 을 + 먹고 일해요'], ['Yozing: Yuvinib uxlayman.', ['씻고 자요'], '씻 + 고 + 자요'], ['Yozing: Mashq qilib dush olaman.', ['운동하고 샤워해요'], '운동하 + 고 + 샤워해요']],
    }),
    mk({
      id: 'ko.u18l2', titleUz: '-지만: “lekin”', canDoUz: '“Qimmat, lekin mazali” kabi qarama-qarshi fikrlarni bir gapda ayta olasiz', minutes: 9,
      blocks: [
        { title: '-지만 = “-sa-da, lekin”', body: ['Qarama-qarshi ikki fikr: 비싸지만 맛있어요 — “Qimmat, lekin mazali”. Sifat yoki fe’l negiziga -지만 qo‘shiladi.', 'Bu o‘zbekchadagi “-sa-da / lekin” ning ko‘rinishi: gap tuzilishi bir xil, faqat koreyscha qo‘shimcha so‘zga yopishadi.'] },
        { title: 'Gaplarni bog‘lovchi so‘zlar', body: ['그리고 (va, keyin), 그래서 (shuning uchun), 그런데 (lekin, aytganday), 하지만 (biroq). Bular gap boshida turadi: 힘들어요. 하지만 재미있어요 — “Qiyin. Biroq qiziq.”', '힘들어요 (qiyin, charchatadi), 재미있어요 (qiziq), 매워요 (achchiq). 맵다 — ㅂ-o‘zgaruvchi: 매워요.'] },
      ],
      cards: [['그리고', 'va, keyin'], ['그래서', 'shuning uchun'], ['그런데', 'lekin, aytganday'], ['하지만', 'biroq'], ['힘들어요', 'qiyin'], ['재미있어요', 'qiziq'], ['매워요', 'achchiq'], ['비싸지만 맛있어요', 'Qimmat, lekin mazali.'], ['작지만 깨끗해요', 'Kichik, lekin toza.'], ['힘들지만 재미있어요', 'Qiyin, lekin qiziq.'], ['생활', 'hayot, turmush']],
      sentences: [['비싸지만 맛있어요', ['비싸지만', '맛있어요'], 'Qimmat, lekin mazali.'], ['방이 작지만 깨끗해요', ['방이', '작지만', '깨끗해요'], 'Xona kichik, lekin toza.'], ['힘들지만 재미있어요', ['힘들지만', '재미있어요'], 'Qiyin, lekin qiziq.']],
      dialog: [['A', '한국 생활은 어때요?', 'Koreyadagi hayot qanday?'], ['B', '힘들지만 재미있어요.', 'Qiyin, lekin qiziq.'], ['A', '음식은 어때요?', 'Ovqat-chi?'], ['B', '매워요. 하지만 맛있어요.', 'Achchiq. Biroq mazali.']],
      writing: [['Yozing: Qimmat, lekin mazali.', ['비싸지만 맛있어요'], '비싸 + 지만 + 맛있어요'], ['Yozing: Qiyin, lekin qiziq.', ['힘들지만 재미있어요'], '힘들 + 지만 + 재미있어요'], ['Yozing: Biroq.', '하지만']],
    }),
    mk({
      id: 'ko.u18l3', titleUz: '-(으)니까: “chunki”', canDoUz: 'Sabab keltirib, maslahat berib va iltimos qila olasiz', minutes: 10,
      blocks: [
        { title: '-(으)니까 = “-gani uchun (shuning uchun…)”', body: ['Sabab + taklif yoki buyruq: 비가 오니까 우산을 쓰세요 — “Yomg‘ir yog‘ayotgani uchun soyabon oling”. Negiz unli bilan tugasa -니까 (오 → 오니까), undosh bilan -으니까 (춥 → 추우니까).', 'Muhim farq: -아서/어서 (U9) bilan taklif yoki buyruq tuzib bo‘lmaydi (“아파서 가세요” noto‘g‘ri), -(으)니까 bilan bo‘ladi.'] },
        { title: '-으세요 qoidasi', body: ['Hurmat shaklining qoidasi: negiz undosh bilan tugasa -으세요 (입다 → 입으세요), unli bilan -세요 (쓰다 → 쓰세요). Siz buni 놓으세요, 닦으세요 kabi fe’llarda ko‘rgansiz.', 'Bog‘lovchi: 나중에 — “keyinroq”: 바쁘니까 나중에 해요 — “Bandman, keyin qilamiz”.'] },
      ],
      cards: [['우산', 'soyabon'], ['바빠요', 'band (ishi ko‘p)'], ['나중에', 'keyinroq'], ['비가 오니까', 'yomg‘ir yog‘ayotgani uchun'], ['추우니까', 'sovuq bo‘lgani uchun'], ['바쁘니까', 'band bo‘lgani uchun'], ['우산을 쓰세요', 'Soyabon oling (tuting).'], ['옷을 입으세요', 'Kiyim kiying.'], ['비가 오니까 우산을 쓰세요', 'Yomg‘ir yog‘ayotgani uchun soyabon oling.'], ['바쁘니까 나중에 해요', 'Bandman, keyin qilamiz.']],
      sentences: [['비가 오니까 우산을 쓰세요', ['비가', '오니까', '우산을', '쓰세요'], 'Yomg‘ir yog‘ayotgani uchun soyabon oling.'], ['추우니까 옷을 입으세요', ['추우니까', '옷을', '입으세요'], 'Sovuq, kiyim kiying.'], ['바쁘니까 나중에 해요', ['바쁘니까', '나중에', '해요'], 'Bandman, keyin qilamiz.']],
      dialog: [['A', '밖에 비가 와요.', 'Tashqarida yomg‘ir yog‘yapti.'], ['B', '비가 오니까 우산을 쓰세요.', 'Yomg‘ir yog‘ayotgani uchun soyabon oling.'], ['A', '네, 우산이 있어요.', 'Ha, soyabonim bor.'], ['B', '조심하세요.', 'Ehtiyot bo‘ling.']],
      writing: [['Yozing: Soyabon oling.', ['우산을 쓰세요'], '우산 + 을 + 쓰세요'], ['Yozing: Yomg‘ir yog‘ayotgani uchun soyabon oling.', ['비가 오니까 우산을 쓰세요'], '비가 오 + 니까 + …'], ['Yozing: Bandman, keyin qilamiz.', ['바쁘니까 나중에 해요'], '바쁘 + 니까 + 나중에 해요']],
    }),
  ],
};
