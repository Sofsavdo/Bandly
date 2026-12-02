// Koreys yozuvi (Hangul) moduli: 8 dars, har biri 5–8 daqiqa. Maqsad — 0 dan o'qiy olish va yoza olish.
// Matnlar o'zbek tilida (faqat o'zbek o'quvchisi uchun yozilgan: o'zbekcha tovushlar bilan qiyoslash). Boshqa interfeys tillarida ham o'zbekcha ko'rinadi.
import { compose, readJamo } from '../../../lang/hangul';
import { pronounce } from '../../../lang/pronounce';
import type { Card, LangLesson, LangModule } from '../../../lang/types';

const letter = (id: string, tx: string, uz: string, say: string, note?: string): Card => ({ id: `ko.${id}`, tx, read: readJamo(tx), uz, kind: 'letter', say, note });
const word = (id: string, tx: string, uz: string, _read?: string, note?: string): Card => ({ id: `ko.${id}`, tx, read: pronounce(tx), uz, kind: 'word', note });
/** Undosh × unli jadvalidan bo'g'inlar (har biri audio bilan: 1 belgi = arzon). */
const syl = (cons: string, vowels: string): string[] => [...cons].flatMap((c) => [...vowels].map((v) => compose(c, v)));

const H1: LangLesson = {
  id: 'ko.h1', titleUz: 'Birinchi unlilar', canDoUz: '6 ta asosiy unlini o‘qiy olasiz va eshitib ajrata olasiz', minutes: 6, typing: false,
  blocks: [
    { title: 'Bu dars qanday o‘tadi', body: ['1) Harfni ko‘rasiz va eshitasiz. 2) Darhol 2–3 ta javob orasidan topasiz — xato qilsangiz hech narsa bo‘lmaydi, to‘g‘risini ko‘rsatamiz. 3) Keyin harflardan bo‘g‘in yig‘amiz. 4) Oxirida shu harflardan tuzilgan oddiy so‘zlar: har biri avval ko‘rsatiladi va bo‘g‘inma-bo‘g‘in o‘qib beriladi, keyin so‘raladi.', 'Hech narsa oldin ko‘rsatilmasdan so‘ralmaydi.'] },
    { title: 'Hangul qanday ishlaydi', body: ['Koreys yozuvi 1443 yilda maxsus yaratilgan va juda mantiqiy: har bir harf bitta tovushni bildiradi.', 'Harflar bo‘g‘inga to‘planadi: undosh + unli (+ oxirgi undosh). Masalan, ㅏ unlisi ㅇ bilan birga 아 bo‘ladi.', 'ㅇ — so‘z boshida jim harf: u faqat bo‘g‘in “bo‘sh joyi”ni to‘ldiradi. Shuning uchun 아 = “a”.'] },
    { title: 'Oltita asosiy unli', body: ['ㅏ — “ota”dagi a. ㅓ — a va o orasidagi ochiq tovush, lablar yumaloqlanmaydi.', 'ㅗ — “o‘q”dagi o‘, lablar yumaloq. ㅜ — “uy”dagi u.', 'ㅡ — o‘zbekcha “bir”dagi i ga yaqin: lablar cho‘zilgan, til orqada. ㅣ — “ip”dagi i.', 'Bizning yozuvdagi ï belgisi — ㅡ tovushi.', 'Shaklni eslab qolish: chiziq qaysi tomonda bo‘lsa, belgi shu tomonga “qaraydi”: ㅏ — o‘ngda, ㅓ — chapda, ㅗ — tepada, ㅜ — pastda. ㅡ yotiq, ㅣ tik chiziq.'] },
  ],
  cards: [
    letter('h1.a', 'ㅏ', 'a', '아', '“ota”dagi a · chiziq o‘ng tomonda'), letter('h1.eo', 'ㅓ', 'o (ochiq)', '어', 'a va o orasida, lablar yumaloq emas · chiziq chap tomonda'), letter('h1.o', 'ㅗ', 'o‘', '오', '“o‘q”dagi o‘, lablar yumaloq · chiziq tepada'),
    letter('h1.u', 'ㅜ', 'u', '우', '“uy”dagi u · chiziq pastda'), letter('h1.eu', 'ㅡ', 'ï (i ga yaqin)', '으', 'lablar cho‘zilgan, til orqada · yotiq chiziq'), letter('h1.i', 'ㅣ', 'i', '이', '“ip”dagi i · tik chiziq'),
    letter('h1.ieung', 'ㅇ', 'boshida jim; oxirida “ng”', '앙', 'so‘z boshida o‘qilmaydi, oxirida “ng”'),
    word('h1.ai', '아이', 'bola'), word('h1.oi', '오이', 'bodring'),
  ],
  syllables: syl('ㅇ', 'ㅏㅓㅗㅜㅡㅣ'),
};

const H2: LangLesson = {
  id: 'ko.h2', titleUz: 'ㄴ ㅁ ㄹ undoshlari', canDoUz: 'Birinchi so‘zlarni o‘qiy olasiz: ona, mamlakat, daraxt', minutes: 7, typing: false,
  blocks: [
    { title: 'Undosh + unli', body: ['Endi undoshlar. ㄴ — n, ㅁ — m. Ular o‘zbekchadagidek.', 'ㄹ — r va l orasidagi tovush: so‘z boshida yumshoq r, oxirida l.', 'Bo‘g‘in o‘qish: undosh + unli. 나 = ㄴ + ㅏ = “na”, 모 = ㅁ + ㅗ = “mo‘”.'] },
  ],
  cards: [
    letter('h2.n', 'ㄴ', 'n', '나', '“non”dagi n'), letter('h2.m', 'ㅁ', 'm', '마', '“mol”dagi m'), letter('h2.r', 'ㄹ', 'r / l', '라', 'boshida yumshoq r, oxirida l'),
    word('h2.nara', '나라', 'mamlakat'), word('h2.omoni', '어머니', 'ona'), word('h2.ima', '이마', 'peshona'), word('h2.namu', '나무', 'daraxt'),
    word('h2.mori', '머리', 'bosh, soch'), word('h2.nuna', '누나', 'opa (erkak aytadi)'), word('h2.na', '나', 'men (norasmiy)'), word('h2.no', '너', 'sen (norasmiy)'),
  ],
  syllables: syl('ㄴㅁㄹ', 'ㅏㅓㅗㅜㅡㅣ'),
};

const H3: LangLesson = {
  id: 'ko.h3', titleUz: 'ㄱ ㄷ ㅂ ㅅ ㅈ undoshlari', canDoUz: 'Kundalik 12 ta so‘zni o‘qiy olasiz', minutes: 8, typing: true,
  blocks: [
    { title: 'So‘z boshida va o‘rtasida', body: ['ㄱ — g, ㄷ — d, ㅂ — b, ㅈ — j. Ular so‘z boshida g/k, d/t, b/p orasida eshitiladi (nafas chiqarilmaydi). O‘rtasida g, d, b bo‘lib jaranglaydi.', 'ㅅ — s, lekin ㅣ bilan “shi” bo‘ladi: 시 = shi.', 'ㅈ harfi ham ㅅ ga o‘xshaydi, faqat ustida chizig‘i bor: ㅅ (s) → ㅈ (j).'] },
  ],
  cards: [
    letter('h3.g', 'ㄱ', 'g / k', '가', 'so‘z boshida g va k orasida'), letter('h3.d', 'ㄷ', 'd / t', '다', 'so‘z boshida d va t orasida'), letter('h3.b', 'ㅂ', 'b / p', '바', 'so‘z boshida b va p orasida'),
    letter('h3.s', 'ㅅ', 's (ㅣ bilan “sh”)', '사', '시 = shi'), letter('h3.j', 'ㅈ', 'j', '자', '“jon”dagi j'),
    word('h3.aboji', '아버지', 'ota'), word('h3.jido', '지도', 'xarita'), word('h3.baji', '바지', 'shim'), word('h3.saja', '사자', 'sher'), word('h3.dosi', '도시', 'shahar'),
    word('h3.gasu', '가수', 'qo‘shiqchi'), word('h3.dari', '다리', 'oyoq; ko‘prik'), word('h3.bada', '바다', 'dengiz'),
  ],
  syllables: syl('ㄱㄷㅂㅅㅈ', 'ㅏㅓㅗㅜㅡㅣ'),
};

const H4: LangLesson = {
  id: 'ko.h4', titleUz: 'ㅊ ㅋ ㅌ ㅍ ㅎ undoshlari', canDoUz: 'Kofe, pomidor, kvartira kabi so‘zlarni o‘qiy olasiz', minutes: 7, typing: true,
  blocks: [
    { title: 'Nafasli undoshlar', body: ['ㅊ — ch, ㅋ — k, ㅌ — t, ㅍ — p: bular kuchli nafas bilan aytiladi (qo‘lingizni og‘izga tutsangiz, havo sezasiz).', 'ㅎ — h. Qiyoslang: ㄱ → ㅋ, ㄷ → ㅌ, ㅈ → ㅊ — nafasli juft odatda bitta qo‘shimcha chiziq bilan yoziladi.'] },
  ],
  cards: [
    letter('h4.ch', 'ㅊ', 'ch', '차', 'nafasli ch'), letter('h4.k', 'ㅋ', 'k', '카', 'nafasli k'), letter('h4.t', 'ㅌ', 't', '타', 'nafasli t'), letter('h4.p', 'ㅍ', 'p', '파', 'nafasli p'), letter('h4.h', 'ㅎ', 'h', '하', '“hayot”dagi h'),
    word('h4.kopi', '커피', 'kofe'), word('h4.ko', '코', 'burun'), word('h4.chima', '치마', 'yubka'), word('h4.tomato', '토마토', 'pomidor'), word('h4.hana', '하나', 'bir (1)'),
    word('h4.hori', '허리', 'bel'), word('h4.apateu', '아파트', 'kvartira'), word('h4.cha', '차', 'choy; mashina'),
  ],
  syllables: syl('ㅊㅋㅌㅍㅎ', 'ㅏㅓㅗㅜㅣ'),
};

const H5: LangLesson = {
  id: 'ko.h5', titleUz: 'Qattiq undoshlar: ㄲ ㄸ ㅃ ㅆ ㅉ', canDoUz: 'Dada, aka, quyon so‘zlarini to‘g‘ri o‘qiy olasiz', minutes: 7, typing: true,
  blocks: [
    { title: 'Ikkilangan harflar', body: ['ㄲ, ㄸ, ㅃ, ㅆ, ㅉ — qattiq (tarang) undoshlar: bo‘g‘iz taranglanadi, nafas chiqmaydi. O‘zbekchada bunday tovushlar yo‘q: ularni audio orqali eshitib o‘rganasiz.', 'Shakli: oddiy harfning ikki nusxasi. 가 (ga) → 까 (kka), 바 (ba) → 빠 (ppa).'] },
  ],
  cards: [
    letter('h5.kk', 'ㄲ', 'kk', '까', 'qattiq k'), letter('h5.tt', 'ㄸ', 'tt', '따', 'qattiq t'), letter('h5.pp', 'ㅃ', 'pp', '빠', 'qattiq p'), letter('h5.ss', 'ㅆ', 'ss', '싸', 'qattiq s'), letter('h5.jj', 'ㅉ', 'jj', '짜', 'qattiq j'),
    word('h5.appa', '아빠', 'dada'), word('h5.oppa', '오빠', 'aka (qiz aytadi)'), word('h5.tokki', '토끼', 'quyon'), word('h5.akka', '아까', 'hozirgina'), word('h5.ppuri', '뿌리', 'ildiz'),
    word('h5.ajossi', '아저씨', 'amaki (notanish erkak)'), word('h5.kkachi', '까치', 'zag‘izg‘on'), word('h5.okke', '어깨', 'yelka'),
  ],
  syllables: syl('ㄲㄸㅃㅆㅉ', 'ㅏㅓㅗㅜㅣ'),
};

const H6: LangLesson = {
  id: 'ko.h6', titleUz: 'Y-unlilar va ㅐ ㅔ', canDoUz: 'Hayvon va kundalik so‘zlarni o‘qiy olasiz', minutes: 7, typing: true,
  blocks: [
    { title: 'Y bilan boshlanadigan unlilar', body: ['ㅑ = ya, ㅕ = yo, ㅛ = yo‘, ㅠ = yu: oddiy unlining chizig‘i ikki marta. Masalan ㅏ → ㅑ.', 'ㅐ va ㅔ ikkalasi ham “e” deb o‘qiladi (hozirgi nutqda farqi yo‘q). Yozilishi farq qiladi: 개 (it) va 게 (qisqichbaqa).'] },
  ],
  cards: [
    letter('h6.ya', 'ㅑ', 'ya', '야', 'ㅏ + chiziq'), letter('h6.yeo', 'ㅕ', 'yo', '여', 'ㅓ + chiziq'), letter('h6.yo', 'ㅛ', 'yo‘', '요', 'ㅗ + chiziq'), letter('h6.yu', 'ㅠ', 'yu', '유', 'ㅜ + chiziq'),
    letter('h6.ae', 'ㅐ', 'e', '애', '“el”dagi e'), letter('h6.e', 'ㅔ', 'e', '에', '“el”dagi e'),
    word('h6.yagu', '야구', 'beysbol'), word('h6.yoja', '여자', 'ayol'), word('h6.yori', '요리', 'pazandalik'), word('h6.uyu', '우유', 'sut'), word('h6.ge', '개', 'it'),
    word('h6.se', '새', 'qush'), word('h6.norae', '노래', 'qo‘shiq'), word('h6.more', '모레', 'indinga'),
  ],
  syllables: [...syl('ㅇ', 'ㅑㅕㅛㅠㅐㅔ'), ...syl('ㄴㅁㄱㅅ', 'ㅐㅔ'), '냐', '녀', '뇨', '뉴', '며', '묘', '뮤', '랴', '려', '료', '류', '겨', '교', '규'],
};

const H7: LangLesson = {
  id: 'ko.h7', titleUz: 'Qo‘shma unlilar', canDoUz: 'Olma, shifokor, stul kabi so‘zlarni o‘qiy olasiz', minutes: 6, typing: true,
  blocks: [
    { title: 'Ikki unli birga', body: ['ㅘ = wa (ㅗ + ㅏ), ㅝ = wo (ㅜ + ㅓ), ㅟ = wi, ㅚ va ㅙ — “we”. ㅢ — ï va i ning qo‘shilishi: “ïy”.', 'Qoida oddiy: ikki unli tovushni ketma-ket tez ayting.'] },
  ],
  cards: [
    letter('h7.wa', 'ㅘ', 'wa', '와', 'ㅗ + ㅏ'), letter('h7.wo', 'ㅝ', 'wo', '워', 'ㅜ + ㅓ'), letter('h7.wi', 'ㅟ', 'wi', '위', 'ㅜ + ㅣ'), letter('h7.ui', 'ㅢ', 'ïy', '의', 'ㅡ + ㅣ'),
    letter('h7.oe', 'ㅚ', 'we', '외', 'ㅗ + ㅣ'), letter('h7.wae', 'ㅙ', 'we', '왜', 'ㅗ + ㅐ'),
    word('h7.sagwa', '사과', 'olma'), word('h7.gwaja', '과자', 'pechenye, gazak'), word('h7.uisa', '의사', 'shifokor'), word('h7.uija', '의자', 'stul'), word('h7.gawi', '가위', 'qaychi'),
    word('h7.hoesa', '회사', 'kompaniya'), word('h7.shawo', '샤워', 'dush'), word('h7.mwo', '뭐', 'nima'),
  ],
  syllables: ['와', '워', '위', '의', '외', '왜', '과', '궈', '귀', '괴', '화', '훠', '휘', '희'],
};

const H8: LangLesson = {
  id: 'ko.h8', titleUz: 'Patchim: bo‘g‘in oxiridagi undosh', canDoUz: 'Har qanday oddiy koreys so‘zini o‘qiy olasiz', minutes: 8, typing: true,
  blocks: [
    { title: 'Bo‘g‘in oxiridagi undosh', body: ['Bo‘g‘in oxirida ham undosh bo‘lishi mumkin: 한 = ㅎ + ㅏ + ㄴ = “han”. Bu oxirgi undosh “patchim” (“tagidagi harf”) deyiladi.', 'Muhim: oxirida atigi 7 ta tovush eshitiladi: k, n, t, l, m, p, ng. Masalan ㄱ, ㅋ, ㄲ hammasi “k” bo‘lib eshitiladi.', 'ㅇ oxirida “ng” bo‘ladi: 강 = gang. So‘z boshida esa jim.'] },
    { title: 'Tovush o‘zgarishlari', body: ['Patchimdan keyin unli boshlansa, undosh keyingi bo‘g‘inga o‘tadi: 한국어 yozilishi “han-guk-o”, o‘qilishi “han-gu-go”. Bu qoida keyinroq alohida o‘rganiladi; hozir so‘zning o‘qilishini yoniga yozib boramiz.'] },
  ],
  cards: [
    word('h8.hanguk', '한국', 'Koreya', 'hanguk'), word('h8.bap', '밥', 'guruch; ovqat'), word('h8.mul', '물', 'suv'), word('h8.jip', '집', 'uy'), word('h8.chaek', '책', 'kitob'),
    word('h8.saram', '사람', 'odam'), word('h8.san', '산', 'tog‘'), word('h8.gang', '강', 'daryo'), word('h8.mun', '문', 'eshik'), word('h8.mal', '말', 'ot; so‘z'),
    word('h8.gimchi', '김치', 'kimchi'), word('h8.hangugo', '한국어', 'koreys tili', 'hangugo', 'o‘qilishi yozilishidan farq qiladi: guk + o → gu-go'),
    word('h8.hakgyo', '학교', 'maktab', 'hakkyo‘', 'ㄱ + ㄱ qattiq “kk” bo‘ladi'), word('h8.haksaeng', '학생', 'talaba', 'haksseng', 'ㄱ dan keyin ㅅ qattiq “ss” bo‘ladi'), word('h8.seonsaengnim', '선생님', 'o‘qituvchi'),
  ],
  syllables: ['각', '간', '갈', '감', '갑', '강', '박', '반', '발', '밤', '밥', '방', '학', '한', '할', '함', '합', '항', '꽃', '책', '집', '물', '산', '문'],
};

export const HANGUL: LangModule = {
  id: 'ko.hangul', titleUz: 'Hangul: koreys yozuvi', descUz: '0 dan o‘qish va yozish. Taxminan 1 hafta, kuniga 10 daqiqa.',
  lessons: [H1, H2, H3, H4, H5, H6, H7, H8],
};
