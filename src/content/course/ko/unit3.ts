// 3-unit: oila va odamlar. Aka-uka/opa-singil so'zlari, ko'rsatish, bor/yo'q.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT3: LangModule = {
  id: 'ko.u3', titleUz: '3-unit: Oila va odamlar', descUz: 'Oilangiz haqida gapirish, “bu kim?”, “bor / yo‘q”.',
  lessons: [
    mk({
      id: 'ko.u3l1', titleUz: 'Oila a’zolari', canDoUz: 'Oilangiz a’zolarini nomlab, “mening otam shifokor” deb ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Aka-opa so‘zlari kim aytayotganiga bog‘liq', body: ['O‘zbekchada “aka” va “opa”ni hamma aytadi. Koreyscha esa gapiruvchi o‘g‘il yoki qiz ekaniga qarab boshqa so‘z: o‘g‘il bola aytsa — katta aka: 형, katta opa: 누나; qiz aytsa — katta aka: 오빠, katta opa: 언니.', 'Kichik uka yoki singil — 동생 (hamma uchun bir xil).'] },
        { title: 'Ota-ona va hurmat', body: ['“Ota” — 아버지, “ona” — 어머니, ikkalasi birgalikda — 부모님 (님 — hurmat qo‘shimchasi, o‘zbekchadagi “-lari”ga o‘xshab hurmatni bildiradi).', 'Gapda egalik: 제 아버지 — “mening otam”. 제 — “mening” (저 + 의 qisqargani).'] },
      ],
      cards: [['가족', 'oila'], ['아버지', 'ota'], ['어머니', 'ona'], ['부모님', 'ota-ona'], ['형', 'katta aka (o‘g‘il bola aytsa)'], ['누나', 'katta opa (o‘g‘il bola aytsa)'], ['오빠', 'katta aka (qiz aytsa)'], ['언니', 'katta opa (qiz aytsa)'], ['동생', 'uka / singil'], ['할머니', 'buvi']],
      sentences: [['제 아버지는 의사입니다', ['제', '아버지는', '의사', '입니다'], 'Mening otam shifokor.'], ['제 어머니는 선생님입니다', ['제', '어머니는', '선생님', '입니다'], 'Mening onam o‘qituvchi.']],
      writing: [['Yozing: oila.', '가족'], ['Yozing: ota.', '아버지'], ['Yozing: Mening onam o‘qituvchi.', ['제 어머니는 선생님입니다', '제 어머니는 선생님이에요'], '제 어머니는 …']],
    }),
    mk({
      id: 'ko.u3l2', titleUz: 'Bu kim?', canDoUz: '“Bu kim?” deb so‘rab, odamni “do‘stim” deb tanishtira olasiz', minutes: 9,
      blocks: [
        { title: '이 / 그 / 저 — “bu / shu / anavi”', body: ['O‘zbekchada “bu, shu, o‘sha” — koreyscha uchta: 이 (yaqin, men tomonda), 그 (sizning tomoningizda yoki aytib o‘tilgan), 저 (ikkalamizdan ham uzoqda).', 'Ehtiyot bo‘ling: 저 — “men” (muloyim) ham, “anavi” ham. Ma’nosi gapdan ko‘rinadi: 저는 — “men”, 저 사람 — “anavi odam”.'] },
        { title: '누구 — “kim?”', body: ['누구예요? — “Kim?”. Gapda “bu odam kim?” — 이 사람은 누구예요? O‘zbekchadagi so‘z tartibiga o‘xshab: ko‘rsatish so‘zi + ot + savol so‘zi.', 'Javob: 이 사람은 제 친구예요 — “Bu mening do‘stim.”'] },
      ],
      cards: [['이 사람', 'bu odam'], ['그 사람', 'u odam (sizning tomonda)'], ['저 사람', 'anavi odam'], ['누구', 'kim'], ['누구예요?', 'Kim?'], ['친구', 'do‘st'], ['남자', 'erkak'], ['여자', 'ayol'], ['아이', 'bola'], ['제 친구예요', 'Mening do‘stim.']],
      sentences: [['이 사람은 제 친구예요', ['이', '사람은', '제', '친구예요'], 'Bu odam mening do‘stim.'], ['저 사람은 누구예요', ['저', '사람은', '누구예요'], 'Anavi odam kim?']],
      dialog: [['A', '이 사람은 누구예요?', 'Bu odam kim?'], ['B', '제 친구예요.', 'Mening do‘stim.'], ['A', '저 사람은 누구예요?', 'Anavi odam kim?'], ['B', '저 사람은 제 형이에요.', 'Anavi odam mening akam.']],
      writing: [['Yozing: Kim?', ['누구예요'], '누구 + 예요'], ['Yozing: Bu mening do‘stim.', ['제 친구예요', '이 사람은 제 친구예요'], '제 + 친구예요'], ['Yozing: Anavi odam kim?', ['저 사람은 누구예요'], '저 사람은 …']],
    }),
    mk({
      id: 'ko.u3l3', titleUz: 'Bor / yo‘q: 있어요, 없어요', canDoUz: '“Akam bor, singlim yo‘q” kabi gaplarni ayta olasiz', minutes: 9,
      blocks: [
        { title: '있어요 / 없어요 = “bor / yo‘q”', body: ['O‘zbekchadagi “bor / yo‘q” juftligi: 있어요 — bor, 없어요 — yo‘q. Koreys tilida “egalik” ham shu bilan aytiladi: “menda aka bor” → “akam bor”.', 'Savol — ohang bilan: 형이 있어요? — “Akangiz bormi?”. Javob: 네, 있어요 / 아니요, 없어요.'] },
        { title: '이 / 가 — nima bor?', body: ['“Bor/yo‘q” bilan kelgan narsa 이 yoki 가 bilan belgilanadi: undosh bilan tugasa 이 (형이), unli bilan tugasa 가 (누나가).', 'O‘zbek tilida bunday qo‘shimcha yo‘q — shuning uchun hozircha mexanik qoida sifatida eslab qoling: undosh → 이, unli → 가.'] },
      ],
      cards: [['있어요', 'bor'], ['없어요', 'yo‘q'], ['형이 있어요', 'Akam bor.'], ['누나가 있어요', 'Opam bor.'], ['동생이 없어요', 'Ukam / singlim yo‘q.'], ['친구가 있어요', 'Do‘stim bor.'], ['가족이 있어요', 'Oilam bor.'], ['아이가 없어요', 'Bolam yo‘q.'], ['형이 있어요?', 'Akangiz bormi?']],
      sentences: [['저는 누나가 있어요', ['저는', '누나가', '있어요'], 'Mening opam bor.'], ['저는 동생이 없어요', ['저는', '동생이', '없어요'], 'Mening ukam / singlim yo‘q.']],
      dialog: [['A', '형이 있어요?', 'Akangiz bormi?'], ['B', '네, 형이 두 명 있어요.', 'Ha, ikkita akam bor.'], ['A', '동생도 있어요?', 'Ukangiz ham bormi?'], ['B', '아니요, 동생은 없어요.', 'Yo‘q, ukam yo‘q.']],
      writing: [['Yozing: Opam bor.', ['누나가 있어요', '저는 누나가 있어요'], '누나 + 가 + 있어요'], ['Yozing: Ukam yo‘q.', ['동생이 없어요', '저는 동생이 없어요'], '동생 + 이 + 없어요'], ['Yozing: Do‘stim bor.', ['친구가 있어요', '저는 친구가 있어요'], '친구 + 가 …']],
    }),
  ],
};
