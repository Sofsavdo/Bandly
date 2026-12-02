// 12-unit (A2): telefon, uy-joy, taklif.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT12: LangModule = {
  id: 'ko.u12', titleUz: '12-unit: Telefon, uy-joy, taklif', descUz: 'Qo‘ng‘iroq qilish, qayerda yashashingiz, do‘stni taklif qilish.',
  lessons: [
    mk({
      id: 'ko.u12l1', titleUz: 'Telefon', canDoUz: 'Telefonda salomlashib, raqamingizni aytib bera olasiz', minutes: 9,
      blocks: [
        { title: 'Telefon raqami', body: ['Telefon raqami xitoy-koreys sanog‘i bilan o‘qiladi, nol — 공 (telefonda 영 emas): 010 — 공일공. Raqamlar bittadan o‘qiladi: 1234 — 일이삼사.', 'Raqamni ayting-da, 이에요/예요 bilan yakunlang: 제 전화번호는 공일공 일이삼사 오육칠팔이에요.'] },
        { title: 'Telefonda', body: ['Telefonni ko‘targanda: 여보세요 — “Allo”. Kutdirsangiz: 잠깐만요 — “Bir daqiqa”. Qo‘ng‘iroq qilmoq — 전화해요, xabar (SMS) — 문자.', 'Savol: 전화번호가 뭐예요? — “Telefon raqamingiz qanday?”.'] },
      ],
      cards: [['전화', 'telefon, qo‘ng‘iroq'], ['전화번호', 'telefon raqami'], ['전화해요', 'qo‘ng‘iroq qiladi'], ['문자', 'SMS, xabar'], ['여보세요', 'Allo'], ['잠깐만요', 'Bir daqiqa.'], ['공', '0 (telefon raqamida)'], ['전화번호가 뭐예요?', 'Telefon raqamingiz qanday?'], ['공일공 일이삼사 오육칠팔', '010 1234 5678']],
      sentences: [['전화번호가 뭐예요', ['전화번호가', '뭐예요'], 'Telefon raqamingiz qanday?'], ['제 전화번호는 공일공 일이삼사 오육칠팔이에요', ['제', '전화번호는', '공일공', '일이삼사', '오육칠팔', '이에요'], 'Mening raqamim 010 1234 5678.']],
      dialog: [['A', '여보세요?', 'Allo?'], ['B', '안녕하세요? 알리예요.', 'Salom! Ali gapiryapti.'], ['A', '전화번호가 뭐예요?', 'Telefon raqamingiz qanday?'], ['B', '공일공 일이삼사 오육칠팔이에요.', '010 1234 5678.']],
      writing: [['Yozing: Allo.', '여보세요'], ['Yozing: Telefon raqamingiz qanday?', ['전화번호가 뭐예요'], '전화번호 + 가 + 뭐예요'], ['Yozing: Bir daqiqa.', '잠깐만요']],
    }),
    mk({
      id: 'ko.u12l2', titleUz: 'Uy-joy', canDoUz: 'Qayerda yashashingizni, xona haqida ayta olasiz', minutes: 10,
      blocks: [
        { title: 'Yashash joyi', body: ['방 (xona), 주방 (oshxona), 기숙사 (yotoqxona), 월세 (oylik ijara). Qayerda yashaysiz? — 어디에 살아요? Javob: 기숙사에 살아요 — “Yotoqxonada yashayman” (살다 — “yashamoq”).', 'Ishchilar uchun odatiy: 회사 기숙사 — kompaniya yotoqxonasi. Narxni so‘rang: 월세가 얼마예요?'] },
        { title: 'Xona haqida', body: ['커요 (katta), 작아요 (kichik), 깨끗해요 (toza), 좋아요 (yaxshi). 방이 커요? — “Xona kattami?”: 이/가 qo‘shimchasi “nima katta?” ni belgilaydi (방 + 이).', 'Sifat ham “-요” bilan tugaydi: fe’l kabi. O‘zbekchada “katta” va “kattaman”ning farqi bor, koreyscha esa sifat ham fe’l kabi gapni yopadi.'] },
      ],
      cards: [['방', 'xona'], ['주방', 'oshxona'], ['기숙사', 'yotoqxona'], ['월세', 'oylik ijara'], ['살아요', 'yashaydi'], ['커요', 'katta'], ['작아요', 'kichik'], ['깨끗해요', 'toza'], ['어디에 살아요?', 'Qayerda yashaysiz?'], ['기숙사에 살아요', 'Yotoqxonada yashayman.']],
      sentences: [['저는 기숙사에 살아요', ['저는', '기숙사에', '살아요'], 'Men yotoqxonada yashayman.'], ['방이 작아요', ['방이', '작아요'], 'Xona kichik.'], ['월세가 얼마예요', ['월세가', '얼마', '예요'], 'Oylik ijara qancha?']],
      dialog: [['A', '어디에 살아요?', 'Qayerda yashaysiz?'], ['B', '회사 기숙사에 살아요.', 'Kompaniya yotoqxonasida yashayman.'], ['A', '방이 커요?', 'Xona kattami?'], ['B', '아니요, 작아요.', 'Yo‘q, kichik.']],
      writing: [['Yozing: Yotoqxonada yashayman.', ['기숙사에 살아요', '저는 기숙사에 살아요'], '기숙사 + 에 + 살아요'], ['Yozing: Xona kichik.', ['방이 작아요'], '방 + 이 + 작아요'], ['Yozing: Qayerda yashaysiz?', ['어디에 살아요'], '어디 + 에 + 살아요']],
    }),
    mk({
      id: 'ko.u12l3', titleUz: 'Taklif qilish', canDoUz: 'Do‘stingizni “birga ovqatlanaylikmi?” deb taklif qila olasiz', minutes: 10,
      blocks: [
        { title: '-(으)ㄹ까요? = “-aylikmi?”', body: ['Taklif: 같이 먹을까요? — “Birga ovqatlanaylikmi?”. O‘zbekchadagi “-aylikmi” bilan aynan mos: 영화를 볼까요? — “Kino ko‘raylikmi?”.', 'Negiz unli bilan tugasa -ㄹ까요 (보 → 볼까요, 가 → 갈까요), undosh bilan tugasa -을까요 (먹 → 먹을까요).'] },
        { title: 'Javob va rad etish', body: ['Rozilik: 좋아요 — “yaxshi / mayli”. Rad etish muloyim: 미안해요 — “kechirasiz”; 다음에 — “keyingi safar”: 미안해요, 다음에 해요 — “Kechirasiz, keyinroq qilamiz”.', 'Do‘st bilan gaplashganda 같이 해요 ham “birga qilaylik” ma’nosini beradi.'] },
      ],
      cards: [['같이', 'birga'], ['영화', 'kino'], ['좋아요', 'yaxshi, mayli'], ['미안해요', 'Kechirasiz.'], ['다음에', 'keyingi safar'], ['같이 가요', 'Birga boraylik.'], ['같이 갈까요?', 'Birga boraylikmi?'], ['같이 먹을까요?', 'Birga ovqatlanaylikmi?'], ['영화를 볼까요?', 'Kino ko‘raylikmi?'], ['주말에 뭐 해요?', 'Dam olish kunlari nima qilasiz?']],
      sentences: [['같이 영화를 볼까요', ['같이', '영화를', '볼까요'], 'Birga kino ko‘raylikmi?'], ['같이 밥을 먹을까요', ['같이', '밥을', '먹을까요'], 'Birga ovqatlanaylikmi?'], ['주말에 뭐 해요', ['주말에', '뭐', '해요'], 'Dam olish kunlari nima qilasiz?']],
      dialog: [['A', '주말에 뭐 해요?', 'Dam olish kunlari nima qilasiz?'], ['B', '영화를 봐요.', 'Kino ko‘raman.'], ['A', '같이 볼까요?', 'Birga ko‘raylikmi?'], ['B', '좋아요!', 'Mayli!']],
      writing: [['Yozing: Birga boraylikmi?', ['같이 갈까요'], '같이 + 갈까요'], ['Yozing: Kino ko‘raylikmi?', ['영화를 볼까요', '같이 영화를 볼까요'], '영화 + 를 + 볼까요'], ['Yozing: Mayli.', '좋아요']],
    }),
  ],
};
