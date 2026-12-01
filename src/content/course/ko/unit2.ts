// 2-unit: raqamlar va vaqt. Ikki sanoq tizimi, dona so'zlari, soat. Har dars — bitta real vazifa.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT2: LangModule = {
  id: 'ko.u2', titleUz: '2-unit: Raqamlar va vaqt', descUz: 'Ikki sanoq tizimi, “nechta?”, soat necha?',
  lessons: [
    mk({
      id: 'ko.u2l1', titleUz: '1 dan 10 gacha (Xitoy-koreys sanog‘i)', canDoUz: 'Telefon raqami, sana, narx va daqiqani aytishda ishlatiladigan 1–10 raqamlarni ayta olasiz', minutes: 9,
      blocks: [
        { title: 'Koreyscha ikki xil sanoq bor', body: ['O‘zbekcha bitta sanoq: bir, ikki, uch… Koreyscha ikkita: 일·이·삼… (xitoy ildizli) va 하나·둘·셋… (sof koreys).', 'Hozir birinchisini o‘rganamiz: u telefon raqami, sana, narx (원), daqiqa va xona raqami uchun ishlatiladi. Sof koreys sanog‘i keyingi darsda — dona va soat uchun.'] },
        { title: '1–10 ni bitta bo‘g‘inda', body: ['Hammasi qisqa: 일 (1), 이 (2), 삼 (3), 사 (4), 오 (5), 육 (6), 칠 (7), 팔 (8), 구 (9), 십 (10). “Nol” — 영 (yoki 공: telefon raqamida).', 'Ikki xonali raqam o‘zbekchadagidek yig‘iladi: 십오 = “o‘n” + “besh” = 15 (o‘zbekcha “o‘n besh”). 이십 = “ikki o‘n” = 20.'] },
      ],
      cards: [['일', '1 (bir)'], ['이', '2 (ikki)'], ['삼', '3 (uch)'], ['사', '4 (to‘rt)'], ['오', '5 (besh)'], ['육', '6 (olti)'], ['칠', '7 (yetti)'], ['팔', '8 (sakkiz)'], ['구', '9 (to‘qqiz)'], ['십', '10 (o‘n)'], ['영', '0 (nol)'], ['십오', '15 (o‘n besh)', '십 + 오: o‘zbekchadagi tartib bilan bir xil']],
      sentences: [['오 더하기 삼은 팔입니다', ['오', '더하기', '삼은', '팔', '입니다'], '5 + 3 = 8.'], ['십 빼기 사는 육입니다', ['십', '빼기', '사는', '육', '입니다'], '10 − 4 = 6.']],
      writing: [['Yozing: 7 (xitoy-koreys sanog‘i).', '칠', '“yetti”'], ['Yozing: 10.', '십'], ['Yozing: 15.', '십오', '십 + 오']],
    }),
    mk({
      id: 'ko.u2l2', titleUz: 'Nechta? 하나, 둘, 셋…', canDoUz: 'Narsa va odamlarni sanab, “ikkita”, “uch kishi” deb ayta olasiz', minutes: 10,
      blocks: [
        { title: 'Sof koreys sanog‘i: dona uchun', body: ['하나 (1), 둘 (2), 셋 (3), 넷 (4), 다섯 (5), 여섯 (6), 일곱 (7), 여덟 (8), 아홉 (9), 열 (10). Narsani sanaganda shu tizim ishlatiladi.', 'Sanoq so‘zi (hisob so‘zi) bilan ishlatilganda 1–4 qisqaradi: 한 (1), 두 (2), 세 (3), 네 (4): “bir dona” = 한 개, “ikki kishi” = 두 명.'] },
        { title: 'Hisob so‘zi: o‘zbekchadagi “dona/nafar”ga o‘xshash', body: ['O‘zbekchada “besh dona olma”, “uch nafar talaba” deymiz. Koreyscha ham shunday: 개 (dona, narsa uchun), 명 (kishi, odam uchun).', 'Tartib: narsa + son + hisob so‘zi: 사과 세 개 — “uchta olma”. Odam uchun faqat 명 ishlatiladi.'] },
      ],
      cards: [['하나', '1'], ['둘', '2'], ['셋', '3'], ['넷', '4'], ['다섯', '5'], ['여섯', '6'], ['일곱', '7'], ['여덟', '8'], ['아홉', '9'], ['열', '10'], ['한 개', 'bitta (narsa)'], ['두 명', 'ikki kishi']],
      sentences: [['학생은 세 명입니다', ['학생은', '세', '명', '입니다'], 'Talabalar uch kishi.'], ['의사는 두 명입니다', ['의사는', '두', '명', '입니다'], 'Shifokorlar ikki kishi.']],
      writing: [['Yozing: 5 (sof koreys sanog‘i).', '다섯'], ['Yozing: ikki kishi.', '두 명'], ['Yozing: bitta (narsa).', '한 개']],
    }),
    mk({
      id: 'ko.u2l3', titleUz: 'Soat necha?', canDoUz: 'Soatni so‘rab, “soat uch yarim” deb javob bera olasiz', minutes: 9,
      blocks: [
        { title: 'Soat — sof koreys, daqiqa — xitoy-koreys', body: ['Bu eng ko‘p chalkashadigan joy: soat (시) uchun 하나·둘·셋… (한 시, 두 시, 세 시), daqiqa (분) uchun 일·이·삼… (십 분, 삼십 분).', '“Soat uch yigirma” — 세 시 이십 분. “Yarim” — 반: 세 시 반 (uch yarim).'] },
        { title: '이에요 / 예요 — “-dir”', body: ['입니다 ning so‘zlashuv shakli: unli bilan tugasa 예요 (시예요), undosh bilan tugasa 이에요 (반이에요). Ma’nosi bir xil, faqat kamroq rasmiy va ko‘proq ishlatiladi.', 'Savol so‘zi: 몇 — “nechta?”. 지금 몇 시예요? — “Hozir soat nechchi?” O‘zbekchada “soat nechchi?” — so‘z tartibi deyarli bir xil.'] },
      ],
      cards: [['시', 'soat (vaqt birligi)'], ['분', 'daqiqa'], ['반', 'yarim'], ['지금', 'hozir'], ['몇', 'nechta'], ['지금 몇 시예요?', 'Hozir soat nechchi?'], ['세 시예요', 'Soat uch.'], ['두 시 반이에요', 'Soat ikki yarim.'], ['오전', 'tushdan oldin (AM)'], ['오후', 'tushdan keyin (PM)']],
      sentences: [['지금 세 시예요', ['지금', '세', '시', '예요'], 'Hozir soat uch.'], ['지금 두 시 반이에요', ['지금', '두', '시', '반', '이에요'], 'Hozir soat ikki yarim.']],
      dialog: [['A', '지금 몇 시예요?', 'Hozir soat nechchi?'], ['B', '지금 세 시 반이에요.', 'Hozir soat uch yarim.'], ['A', '감사합니다.', 'Rahmat.'], ['B', '네.', 'Mayli.']],
      writing: [['Yozing: Hozir soat nechchi?', ['지금 몇 시예요', '몇 시예요'], '몇 + 시예요'], ['Yozing: Soat uch.', ['세 시예요', '지금 세 시예요'], '세 + 시예요'], ['Yozing: Soat ikki yarim.', ['두 시 반이에요', '지금 두 시 반이에요'], '반 + 이에요']],
    }),
  ],
};
