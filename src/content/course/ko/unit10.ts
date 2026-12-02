// 10-unit (A2): xohlash, ruxsat/taqiq, majburiyat — ish joyi va kundalik hayot uchun uch asosiy qolip.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT10: LangModule = {
  id: 'ko.u10', titleUz: '15-unit: Xohlash, ruxsat, majburiyat', descUz: '“Xohlayman”, “mumkinmi?”, “kerak” — gap qurishning uchta kuchli qolipi.',
  lessons: [
    mk({
      id: 'ko.u10l1', titleUz: 'Xohlayman: -고 싶어요', canDoUz: 'Nimani xohlayotganingizni (“Koreyada ishlamoqchiman”) ayta olasiz', minutes: 9,
      blocks: [
        { title: '-고 싶어요 = “-gim keladi / -moqchiman”', body: ['Fe’lning negiziga -고 싶어요 qo‘shiladi: 가요 → 가고 싶어요 (“borgim keladi / bormoqchiman”), 먹어요 → 먹고 싶어요.', 'Negizni topish oson: 요 ni va oldidagi -아/어 ni olib tashlang: 가요 → 가, 먹어요 → 먹, 공부해요 → 공부하. Keyin 고 싶어요.'] },
        { title: 'Savol va javob', body: ['뭐 하고 싶어요? — “Nima qilgingiz keladi?”. Javob: 한국에서 일하고 싶어요 — “Koreyada ishlamoqchiman”.', 'Muloyim: 싶어요 ning o‘zi “xohlayman”, shuning uchun bu qolip ish suhbatida va do‘stlar bilan ham ishlaydi.'] },
      ],
      cards: [['가고 싶어요', 'borgim keladi'], ['먹고 싶어요', 'yegim keladi'], ['자고 싶어요', 'uxlagim keladi'], ['보고 싶어요', 'ko‘rgim keladi, sog‘inaman'], ['쉬고 싶어요', 'dam olgim keladi'], ['배우고 싶어요', 'o‘rganmoqchiman'], ['일하고 싶어요', 'ishlamoqchiman'], ['마시고 싶어요', 'ichgim keladi'], ['뭐 하고 싶어요?', 'Nima qilgingiz keladi?'], ['집에 가고 싶어요', 'Uyga ketgim keladi.']],
      sentences: [['저는 한국어를 배우고 싶어요', ['저는', '한국어를', '배우고', '싶어요'], 'Men koreys tilini o‘rganmoqchiman.'], ['집에 가고 싶어요', ['집에', '가고', '싶어요'], 'Uyga ketgim keladi.'], ['물을 마시고 싶어요', ['물을', '마시고', '싶어요'], 'Suv ichgim keladi.']],
      dialog: [['A', '뭐 하고 싶어요?', 'Nima qilgingiz keladi?'], ['B', '저는 한국에서 일하고 싶어요.', 'Men Koreyada ishlamoqchiman.'], ['A', '한국어를 배우고 싶어요?', 'Koreys tilini o‘rganmoqchimisiz?'], ['B', '네, 배우고 싶어요.', 'Ha, o‘rganmoqchiman.']],
      writing: [['Yozing: Uyga ketgim keladi.', ['집에 가고 싶어요'], '집 + 에 + 가고 싶어요'], ['Yozing: Ishlamoqchiman.', ['일하고 싶어요', '저는 일하고 싶어요'], '일하 + 고 싶어요'], ['Yozing: Koreys tilini o‘rganmoqchiman.', ['한국어를 배우고 싶어요', '저는 한국어를 배우고 싶어요'], '한국어 + 를 + 배우고 싶어요']],
    }),
    mk({
      id: 'ko.u10l2', titleUz: 'Mumkinmi? Mumkin emas', canDoUz: '“Kirsam bo‘ladimi?” deb so‘rab, “mumkin emas” taqiqini tushuna olasiz', minutes: 10,
      blocks: [
        { title: '-아/어도 돼요? = “-sam bo‘ladimi?”', body: ['Ruxsat so‘rash: 앉아도 돼요? — “O‘tirsam bo‘ladimi?”. O‘zbekcha qolip “-sam bo‘ladimi?” bilan aynan mos: fe’l negizi + 아/어도 + 돼요.', 'Javob: 네, 돼요 — “bo‘ladi”, yoki 안 돼요 — “bo‘lmaydi”.'] },
        { title: '-(으)면 안 돼요 = “-sa bo‘lmaydi”', body: ['Taqiq: 들어가면 안 돼요 — “Kirsa bo‘lmaydi” (kirish mumkin emas). Negiz undosh bilan tugasa -으면 (찍으면), unli bilan tugasa -면 (들어가면).', 'Zavod va qurilish joyida bu iborani tez-tez eshitasiz: tegmang, kirmang, chekmang — hammasi shu qolipda.'] },
      ],
      cards: [['돼요', 'bo‘ladi'], ['안 돼요', 'bo‘lmaydi'], ['들어가도 돼요?', 'Kirsam bo‘ladimi?'], ['앉아도 돼요?', 'O‘tirsam bo‘ladimi?'], ['먹어도 돼요?', 'Yesam bo‘ladimi?'], ['사진을 찍어도 돼요?', 'Rasmga olsam bo‘ladimi?'], ['들어가면 안 돼요', 'Kirish mumkin emas.'], ['만지면 안 돼요', 'Tegish mumkin emas.'], ['담배를 피우면 안 돼요', 'Chekish mumkin emas.'], ['여기에서 자면 안 돼요', 'Bu yerda uxlash mumkin emas.']],
      sentences: [['여기에 앉아도 돼요', ['여기에', '앉아도', '돼요'], 'Bu yerga o‘tirsam bo‘ladimi?'], ['사진을 찍어도 돼요', ['사진을', '찍어도', '돼요'], 'Rasmga olsam bo‘ladimi?'], ['들어가면 안 돼요', ['들어가면', '안', '돼요'], 'Kirish mumkin emas.']],
      dialog: [['A', '여기에 앉아도 돼요?', 'Bu yerga o‘tirsam bo‘ladimi?'], ['B', '네, 앉아도 돼요.', 'Ha, o‘tirsangiz bo‘ladi.'], ['A', '사진을 찍어도 돼요?', 'Rasmga olsam bo‘ladimi?'], ['B', '아니요, 사진을 찍으면 안 돼요.', 'Yo‘q, rasmga olish mumkin emas.']],
      writing: [['Yozing: O‘tirsam bo‘ladimi?', ['앉아도 돼요', '여기에 앉아도 돼요'], '앉아 + 도 + 돼요'], ['Yozing: Kirish mumkin emas.', ['들어가면 안 돼요'], '들어가 + 면 + 안 돼요'], ['Yozing: Chekish mumkin emas.', ['담배를 피우면 안 돼요', '피우면 안 돼요'], '피우 + 면 + 안 돼요']],
    }),
    mk({
      id: 'ko.u10l3', titleUz: 'Kerak: -아/어야 해요', canDoUz: '“Men ertalab ishga borishim kerak” kabi majburiyatlarni ayta olasiz', minutes: 10,
      blocks: [
        { title: '-아/어야 해요 = “-ishim kerak”', body: ['Majburiyat: 가야 해요 — “Borishim kerak”, 일해야 해요 — “Ishlashim kerak”. O‘zbekcha “-ishim kerak / shart” ga mos: fe’l negizi + 아/어야 + 해요.', 'Hosil qilish 아/어도 bilan bir xil: 가 → 가야, 먹 → 먹어야, 하 → 해야, 쓰 → 써야.'] },
        { title: 'Ish joyida eng ko‘p ishlatiladigan', body: ['안전모를 써야 해요 — “Kaskani kiyishingiz kerak”, 꼭 — “albatta”. 일찍 일어나야 해요 — “Barvaqt turishim kerak”.', 'Boshliq shu qolipda ko‘rsatma beradi, siz esa o‘zingiz ham shunday aytsangiz: 병원에 가야 해요 — “Kasalxonaga borishim kerak”.'] },
      ],
      cards: [['가야 해요', 'borishim kerak'], ['먹어야 해요', 'yeyishim kerak'], ['일해야 해요', 'ishlashim kerak'], ['공부해야 해요', 'o‘qishim kerak'], ['써야 해요', 'kiyishim (yozishim) kerak'], ['꼭', 'albatta'], ['일찍', 'barvaqt'], ['일어나요', 'turadi'], ['병원에 가야 해요', 'Kasalxonaga borishim kerak.'], ['안전모를 써야 해요', 'Kaskani kiyish kerak.']],
      sentences: [['저는 일해야 해요', ['저는', '일해야', '해요'], 'Men ishlashim kerak.'], ['안전모를 써야 해요', ['안전모를', '써야', '해요'], 'Kaskani kiyish kerak.'], ['병원에 가야 해요', ['병원에', '가야', '해요'], 'Kasalxonaga borishim kerak.']],
      dialog: [['A', '오늘 뭐 해야 해요?', 'Bugun nima qilishim kerak?'], ['B', '오후에 일해야 해요.', 'Tushdan keyin ishlashingiz kerak.'], ['A', '안전모를 써야 해요?', 'Kaska kiyish kerakmi?'], ['B', '네, 꼭 써야 해요.', 'Ha, albatta kiyish kerak.']],
      writing: [['Yozing: Borishim kerak.', ['가야 해요', '저는 가야 해요'], '가 + 야 해요'], ['Yozing: Ishlashim kerak.', ['일해야 해요', '저는 일해야 해요'], '일하 → 일해 + 야 해요'], ['Yozing: Kaskani kiyish kerak.', ['안전모를 써야 해요'], '안전모 + 를 + 써야 해요']],
    }),
  ],
};
