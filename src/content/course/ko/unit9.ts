// 9-unit (A2): salomatlik. Tana a'zolari, kasallik, inkor (안 / 못) va sabab (-아서).
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT9: LangModule = {
  id: 'ko.u9', titleUz: '20-unit: Salomatlik', descUz: 'Qayeringiz og‘riydi? Shifokorga borish, “bora olmayman, chunki…”.',
  lessons: [
    mk({
      id: 'ko.u9l1', titleUz: 'Tana a’zolari: qayerim og‘riydi?', canDoUz: 'Qayeringiz og‘riyotganini aytib bera olasiz', minutes: 9,
      blocks: [
        { title: 'Tana a’zolari', body: ['머리 (bosh), 눈 (ko‘z), 코 (burun), 입 (og‘iz), 귀 (quloq), 목 (bo‘yin, tomoq), 손 (qo‘l, kaft), 발 (oyoq kafti), 다리 (oyoq), 배 (qorin).', '눈 — “ko‘z” ham, “qor” ham: ma’nosi gapdan ko‘rinadi (눈이 아파요 — ko‘zim og‘riydi, 눈이 와요 — qor yog‘yapti).'] },
        { title: 'O‘zbekchaga o‘xshash tuzilma', body: ['“Boshim og‘riyapti” — 머리가 아파요: a’zo + 이/가 + 아파요. O‘zbekchada “-im” egalik qo‘shimchasi, koreyscha esa “mening”ni tashlab ketib, a’zoga 이/가 qo‘shadi.', 'Shifokor so‘raydi: 어디가 아파요? — “Qayeringiz og‘riydi?”. Siz a’zoni aytib, 아파요 deysiz.'] },
      ],
      cards: [['머리', 'bosh'], ['눈', 'ko‘z (qor)'], ['코', 'burun'], ['입', 'og‘iz'], ['귀', 'quloq'], ['목', 'bo‘yin, tomoq'], ['손', 'qo‘l (kaft)'], ['발', 'oyoq kafti'], ['다리', 'oyoq'], ['배', 'qorin'], ['어디가 아파요?', 'Qayeringiz og‘riydi?'], ['머리가 아파요', 'Boshim og‘riydi.']],
      sentences: [['머리가 아파요', ['머리가', '아파요'], 'Boshim og‘riyapti.'], ['배가 아파요', ['배가', '아파요'], 'Qornim og‘riyapti.'], ['다리가 아파요', ['다리가', '아파요'], 'Oyog‘im og‘riyapti.']],
      dialog: [['A', '어디가 아파요?', 'Qayeringiz og‘riydi?'], ['B', '배가 아파요.', 'Qornim og‘riyapti.'], ['A', '병원에 가세요.', 'Kasalxonaga boring.'], ['B', '네, 감사합니다.', 'Mayli, rahmat.']],
      writing: [['Yozing: Boshim og‘riyapti.', ['머리가 아파요'], '머리 + 가 + 아파요'], ['Yozing: Qornim og‘riyapti.', ['배가 아파요'], '배 + 가 + 아파요'], ['Yozing: Qayeringiz og‘riydi?', ['어디가 아파요'], '어디 + 가 + 아파요']],
    }),
    mk({
      id: 'ko.u9l2', titleUz: 'Kasallik va shifokor', canDoUz: 'Shifokorga shamollaganingizni, isitmangiz borligini aytib, maslahatni tushuna olasiz', minutes: 10,
      blocks: [
        { title: 'Kasallik so‘zlari', body: ['감기 (shamollash), 열 (isitma), 기침 (yo‘tal), 약 (dori), 약국 (dorixona). “Shamolladim” — 감기에 걸렸어요 (so‘zma-so‘z “shamollashga tutildim”, 걸리다 — “tutilmoq, ilinmoq”).', '“Isitmam bor” — 열이 나요 (“isitma chiqadi”). “Yo‘talaman” — 기침을 해요.'] },
        { title: 'Shifokor maslahati', body: ['푹 쉬세요 — “Yaxshilab dam oling” (푹 — “chuqur, to‘la”). 약을 먹어요 — “dori ichaman”: koreyscha dori ham “yeyiladi” (먹다), ichilmaydi.', 'Shuni yodda tuting: o‘zbekchada “dori ichish” deymiz, koreyscha “dori yeyish” — bu eng ko‘p xato qilinadigan joy.'] },
      ],
      cards: [['감기', 'shamollash'], ['열', 'isitma'], ['기침', 'yo‘tal'], ['약', 'dori'], ['약국', 'dorixona'], ['감기에 걸렸어요', 'Shamolladim.'], ['열이 나요', 'Isitmam bor.'], ['기침을 해요', 'Yo‘talaman.'], ['약을 먹어요', 'Dori ichaman (yeyman).'], ['푹 쉬세요', 'Yaxshilab dam oling.']],
      sentences: [['감기에 걸렸어요', ['감기에', '걸렸어요'], 'Shamolladim.'], ['약을 먹어요', ['약을', '먹어요'], 'Dori ichaman.'], ['푹 쉬세요', ['푹', '쉬세요'], 'Yaxshilab dam oling.']],
      dialog: [['A', '병원에 갔어요?', 'Kasalxonaga bordingizmi?'], ['B', '네, 약을 먹었어요.', 'Ha, dori ichdim.'], ['A', '푹 쉬세요.', 'Yaxshilab dam oling.'], ['B', '감사합니다.', 'Rahmat.']],
      writing: [['Yozing: Shamolladim.', ['감기에 걸렸어요'], '감기 + 에 + 걸렸어요'], ['Yozing: Isitmam bor.', ['열이 나요'], '열 + 이 + 나요'], ['Yozing: Dori ichaman.', ['약을 먹어요'], '약 + 을 + 먹어요']],
    }),
    mk({
      id: 'ko.u9l3', titleUz: '“Qilmayman” va “qila olmayman”', canDoUz: '“Kasal bo‘lganim uchun bora olmayman” deb sababini tushuntira olasiz', minutes: 10,
      blocks: [
        { title: '안 — “emas”, 못 — “qila olmayman”', body: ['Inkor fe’lning oldiga qo‘yiladi: 안 가요 — “bormayman (xohlamayman yoki shunchaki bormayman)”, 못 가요 — “bora olmayman (imkonim yo‘q)”.', 'O‘zbekchada ikkalasi ham “-ma” va “-a olmayman” bilan farqlanadi: koreyscha esa fe’l oldiga so‘z qo‘yiladi: 안 먹어요 — yemayman, 못 먹어요 — yeya olmayman.'] },
        { title: '-아서 / -어서 — “-gani uchun”', body: ['Sabab: 아파서 못 가요 — “Og‘riganim uchun bora olmayman”. 아프다 → 아파서. Qoida 해요 shakliga o‘xshash: 아파요 → 아파서, 먹어요 → 먹어서.', '“-ganim uchun” ning o‘rniga bitta qo‘shimcha — shu bilan sabab-oqibat gapini oson tuzasiz.'] },
      ],
      cards: [['안', 'emas (inkor)'], ['못', 'qila olmayman'], ['안 가요', 'Bormayman.'], ['못 가요', 'Bora olmayman.'], ['안 먹어요', 'Yemayman.'], ['못 먹어요', 'Yeya olmayman.'], ['못 자요', 'Uxlay olmayman.'], ['아파서 못 가요', 'Og‘riganim uchun bora olmayman.'], ['일을 못 해요', 'Ishlay olmayman.']],
      sentences: [['저는 안 가요', ['저는', '안', '가요'], 'Men bormayman.'], ['아파서 못 가요', ['아파서', '못', '가요'], 'Kasal bo‘lganim uchun bora olmayman.'], ['오늘 일을 못 해요', ['오늘', '일을', '못', '해요'], 'Bugun ishlay olmayman.']],
      dialog: [['A', '오늘 학교에 가요?', 'Bugun maktabga borasizmi?'], ['B', '아니요, 아파서 못 가요.', 'Yo‘q, kasal bo‘lganim uchun bora olmayman.'], ['A', '병원에 갔어요?', 'Kasalxonaga bordingizmi?'], ['B', '네, 갔어요.', 'Ha, bordim.']],
      writing: [['Yozing: Bora olmayman.', ['못 가요', '저는 못 가요'], '못 + 가요'], ['Yozing: Yemayman.', ['안 먹어요', '저는 안 먹어요'], '안 + 먹어요'], ['Yozing: Kasal bo‘lganim uchun bora olmayman.', ['아파서 못 가요'], '아파서 + 못 + 가요']],
    }),
  ],
};
