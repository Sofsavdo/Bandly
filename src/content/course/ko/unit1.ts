// 1-unit: salomlashish va tanishuv. A1 boshlanishi. Har dars — bitta real vazifa ("can-do").
import { readText } from '../../../lang/hangul';
import type { Card, LangLesson, LangModule, Sentence } from '../../../lang/types';

const ph = (id: string, tx: string, uz: string, read: string, note?: string): Card => ({ id: `ko.${id}`, tx, read, uz, kind: 'phrase', note });
const wd = (id: string, tx: string, uz: string, read?: string, note?: string): Card => ({ id: `ko.${id}`, tx, read: read ?? readText(tx), uz, kind: 'word', note });
const sn = (id: string, parts: string[], uz: string, read: string): Sentence => ({ id: `ko.${id}`, parts, tx: parts.join(' '), read, uz });

const U1L1: LangLesson = {
  id: 'ko.u1l1', titleUz: 'Salom, xayr, rahmat', canDoUz: 'Salomlashish, xayrlashish va rahmat aytishni koreyscha bajara olasiz', minutes: 8, typing: false,
  blocks: [
    { title: 'Muloyim shakl', body: ['Koreys tilida muloyimlik darajasi so‘zning oxirida ko‘rinadi. Boshlash uchun eng xavfsiz shakl — “-요” va “-ㅂ니다” bilan tugaydigan iboralar: ular hamma bilan (notanish odam, ish joyi, keksalar) ishlaydi.', '안녕하세요 — kun vaqtidan qat’i nazar, “salom” va “assalomu alaykum”ning o‘rnida.'] },
    { title: 'Xayr: kim ketayotgani muhim', body: ['O‘zbekchada “salomat boring / salomat qoling” deganingizdek, koreyscha ham ikki xil: ketayotgan odamga 안녕히 가세요, qolayotgan odamga 안녕히 계세요.', 'Ikkalasida 안녕히 (“tinch-omon”) bir xil, farq faqat oxirida: 가세요 “boring”, 계세요 “qoling”.'] },
  ],
  cards: [
    ph('u1l1.annyeong', '안녕하세요', 'Salom! (muloyim, hammaga)', 'annyong haseyo'),
    ph('u1l1.ga', '안녕히 가세요', 'Xayr (ketayotgan kishiga: “salomat boring”)', 'annyonghi gaseyo'),
    ph('u1l1.gye', '안녕히 계세요', 'Xayr (qolayotgan kishiga: “salomat qoling”)', 'annyonghi gyeseyo'),
    ph('u1l1.gamsa', '감사합니다', 'Rahmat (rasmiy)', 'gamsahamnida'),
    ph('u1l1.gomap', '고맙습니다', 'Rahmat (samimiy, lekin muloyim)', 'gomapsïmnida'),
    ph('u1l1.joesong', '죄송합니다', 'Kechirasiz (uzr so‘rash)', 'jwesonghamnida'),
    wd('u1l1.ne', '네', 'ha', 'ne'), wd('u1l1.aniyo', '아니요', 'yo‘q', 'aniyo'),
  ],
  writing: [
    { id: 'ko.u1l1.w1', promptUz: 'Yozing: Salom! (muloyim)', hintUz: '안녕…', accept: ['안녕하세요'] },
    { id: 'ko.u1l1.w2', promptUz: 'Yozing: Rahmat. (rasmiy)', hintUz: '감사… yoki 고맙…', accept: ['감사합니다', '고맙습니다'] },
    { id: 'ko.u1l1.w3', promptUz: 'Yozing: Xayr (ketayotgan kishiga).', hintUz: '안녕히 + 가세요', accept: ['안녕히 가세요'] },
  ],
  sentences: [sn('u1l1.s1', ['안녕히', '가세요'], 'Xayr (ketayotgan kishiga).', 'annyonghi gaseyo'), sn('u1l1.s2', ['안녕히', '계세요'], 'Xayr (qolayotgan kishiga).', 'annyonghi gyeseyo')],
  dialog: [
    { who: 'A', tx: '안녕하세요?', read: 'annyong haseyo', uz: 'Salom!' }, { who: 'B', tx: '안녕하세요!', read: 'annyong haseyo', uz: 'Salom!' },
    { who: 'A', tx: '감사합니다.', read: 'gamsahamnida', uz: 'Rahmat.' }, { who: 'B', tx: '네, 안녕히 가세요.', read: 'ne, annyonghi gaseyo', uz: 'Ha, xayr (salomat boring).' },
  ],
};

const U1L2: LangLesson = {
  id: 'ko.u1l2', titleUz: 'Men ... man', canDoUz: 'O‘zingizning kasbingiz yoki holatingizni “Men ...man” deb ayta olasiz', minutes: 9, typing: true,
  blocks: [
    { title: 'So‘z tartibi o‘zbekchaga o‘xshash', body: ['Koreys gapida fe’l oxirida turadi — xuddi o‘zbekchadagidek. “Men talabaman” — o‘zbekcha: Men + talaba + man. Koreyscha: 저 + 는 + 학생 + 입니다.', 'Ya’ni gapning tuzilishini o‘zbek tilida o‘ylab, so‘zlarni almashtirsangiz bo‘ladi.'] },
    { title: '입니다 = “-man / -dir”', body: ['입니다 o‘zbekchadagi “-man”, “-dir” kabi so‘z oxiriga ulanadi: 학생입니다 — “talabaman / talabadir”.', 'Muhim farq: o‘zbekchada shaxsga qarab o‘zgaradi (-man, -san, -miz), koreyscha 입니다 hamma shaxs uchun bir xil.'] },
    { title: 'Savol: -입니까?', body: ['Rasmiy savol “-입니까?” bilan tuziladi: 학생입니까? — “Talabamisiz?”. Javob: 네, 학생입니다 (“Ha, talabaman”) yoki 아니요, 의사입니다 (“Yo‘q, shifokorman”).', 'O‘zbekchada savol “-mi” qo‘shimchasi bilan, koreyscha “-까” bilan: ikkalasi ham gap oxirida turadi.'] },
    { title: '는 / 은 — “esa”', body: ['저는 — “men esa”: gapning mavzusini belgilaydi, o‘zbekcha “-chi / esa”ga yaqin. So‘z unli bilan tugasa 는 (저는), undosh bilan tugasa 은 (이름은).', '저 — “men” (muloyim, rasmiy). Do‘stlar orasida 나 ishlatiladi, lekin hozir 저 ni yodlang.'] },
  ],
  cards: [
    wd('u1l2.jeo', '저', 'men (muloyim)', 'jo'), wd('u1l2.haksaeng', '학생', 'talaba', 'haksseng'), wd('u1l2.seonsaengnim', '선생님', 'o‘qituvchi'),
    wd('u1l2.uisa', '의사', 'shifokor'), wd('u1l2.hoesawon', '회사원', 'kompaniya xodimi'), wd('u1l2.imnida', '입니다', '-man / -dir (rasmiy)', 'imnida'),
    ph('u1l2.s1', '저는 학생입니다', 'Men talabaman.', 'jonïn haksseng imnida'), ph('u1l2.s2', '저는 의사입니다', 'Men shifokorman.', 'jonïn ïysa imnida'),
    ph('u1l2.s3', '저는 선생님입니다', 'Men o‘qituvchiman.', 'jonïn sonsengnim imnida'),
    ph('u1l2.q1', '학생입니까?', 'Talabamisiz?', 'haksseng imnikka'),
    ph('u1l2.q2', '네, 학생입니다', 'Ha, talabaman.', 'ne, haksseng imnida'),
    ph('u1l2.q3', '아니요, 의사입니다', 'Yo‘q, shifokorman.', 'aniyo, ïysa imnida'),
  ],
  dialog: [
    { who: 'A', tx: '안녕하세요? 학생입니까?', read: 'annyong haseyo? haksseng imnikka', uz: 'Salom! Talabamisiz?' },
    { who: 'B', tx: '네, 저는 학생입니다.', read: 'ne, jonïn haksseng imnida', uz: 'Ha, men talabaman.' },
    { who: 'A', tx: '선생님입니까?', read: 'sonsengnim imnikka', uz: 'O‘qituvchimisiz?' },
    { who: 'B', tx: '아니요, 저는 의사입니다.', read: 'aniyo, jonïn ïysa imnida', uz: 'Yo‘q, men shifokorman.' },
  ],
  writing: [
    { id: 'ko.u1l2.w1', promptUz: 'Yozing: Men talabaman.', hintUz: '저는 … + 입니다', accept: ['저는 학생입니다', '저는 학생이에요'] },
    { id: 'ko.u1l2.w2', promptUz: 'Yozing: Men shifokorman.', hintUz: '의사 — shifokor', accept: ['저는 의사입니다', '저는 의사예요'] },
    { id: 'ko.u1l2.w3', promptUz: 'Yozing: Talabamisiz?', hintUz: '-입니까?', accept: ['학생입니까'] },
  ],
  sentences: [sn('u1l2.b1', ['저', '는', '학생', '입니다'], 'Men talabaman.', 'jonïn haksseng imnida'), sn('u1l2.b2', ['저', '는', '의사', '입니다'], 'Men shifokorman.', 'jonïn ïysa imnida'), sn('u1l2.b3', ['저', '는', '회사원', '입니다'], 'Men kompaniya xodimiman.', 'jonïn hwesawon imnida')],
};

const U1L3: LangLesson = {
  id: 'ko.u1l3', titleUz: 'Tanishuv', canDoUz: 'O‘zingizni tanishtirib, ismingiz va mamlakatingizni ayta olasiz', minutes: 10, typing: true,
  blocks: [
    { title: 'Ismim ... , men ...lik', body: ['“Mening ismim Ali” — 제 이름은 알리입니다. 제 = “mening” (저 + 의). 이름 — ism.', '“Men O‘zbekistonlikman” — 저는 우즈베키스탄 사람입니다. Koreyscha “O‘zbekiston odami” deyiladi: 사람 — odam, kishi.', 'Tanishuv oxirida: 만나서 반갑습니다 — “tanishganimdan xursandman”.'] },
    { title: 'Savol: 뭐예요?', body: ['이름이 뭐예요? — “Ismingiz nima?” 뭐 — nima, 예요 — “-dir” ning so‘zlashuv shakli. Koreys tilida savol ohang bilan bildiriladi: gap oxirida ovozingizni ko‘taring.'] },
  ],
  cards: [
    wd('u1l3.ireum', '이름', 'ism'), wd('u1l3.je', '제', 'mening (muloyim)', 'je'), wd('u1l3.saram', '사람', 'odam; -lik'), wd('u1l3.hanguk', '한국', 'Koreya', 'hanguk'),
    wd('u1l3.uzbek', '우즈베키스탄', 'O‘zbekiston', 'ujï bekisïtan'),
    ph('u1l3.s1', '제 이름은 알리입니다', 'Mening ismim Ali.', 'je irïmïn alli imnida'),
    ph('u1l3.s2', '저는 우즈베키스탄 사람입니다', 'Men O‘zbekistonlikman.', 'jonïn ujï bekisïtan saram imnida'),
    ph('u1l3.s3', '이름이 뭐예요?', 'Ismingiz nima?', 'irïmi mwoyeyo'),
    ph('u1l3.s4', '만나서 반갑습니다', 'Tanishganimdan xursandman.', 'mannaso bangapsïmnida'),
  ],
  writing: [
    { id: 'ko.u1l3.w1', promptUz: 'Yozing: Mening ismim Ali.', hintUz: '제 이름은 … 입니다', accept: ['제 이름은 알리입니다', '제 이름은 알리예요'] },
    { id: 'ko.u1l3.w2', promptUz: 'Yozing: Men O‘zbekistonlikman.', hintUz: '저는 … 사람입니다', accept: ['저는 우즈베키스탄 사람입니다'] },
    { id: 'ko.u1l3.w3', promptUz: 'Yozing: Tanishganimdan xursandman.', hintUz: '만나서 …', accept: ['만나서 반갑습니다'] },
  ],
  sentences: [
    sn('u1l3.b1', ['제', '이름은', '알리', '입니다'], 'Mening ismim Ali.', 'je irïmïn alli imnida'),
    sn('u1l3.b2', ['저', '는', '우즈베키스탄', '사람', '입니다'], 'Men O‘zbekistonlikman.', 'jonïn ujï bekisïtan saram imnida'),
  ],
  dialog: [
    { who: 'A', tx: '안녕하세요? 저는 알리입니다.', read: 'annyong haseyo? jonïn alli imnida', uz: 'Salom! Men Aliman.' },
    { who: 'B', tx: '안녕하세요? 저는 민수입니다.', read: 'annyong haseyo? jonïn minsu imnida', uz: 'Salom! Men Minsuman.' },
    { who: 'A', tx: '만나서 반갑습니다.', read: 'mannaso bangapsïmnida', uz: 'Tanishganimdan xursandman.' },
    { who: 'B', tx: '네, 반갑습니다.', read: 'ne, bangapsïmnida', uz: 'Ha, men ham xursandman.' },
  ],
};

export const UNIT1: LangModule = {
  id: 'ko.u1', titleUz: '1-unit: Tanishuv', descUz: 'Salomlashish, o‘zingizni tanishtirish. Hangul’dan keyin.',
  lessons: [U1L1, U1L2, U1L3],
};
