// Pochta, qaytarish va ta'mir: 우체국, 택배, 환불/교환, 고장/수리.
import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT31: LangModule = {
  id: 'ko.u31', titleUz: '32-unit: Pochta, qaytarish va ta’mir', descUz: 'Pochtadan posilka jo‘natish, xaridni qaytarish yoki almashtirish, buzilgan narsani ta’mirlatish.',
  lessons: [
    mk({
      id: 'ko.u31l1', titleUz: 'Pochta: posilka va xat', canDoUz: 'pochtada posilka yoki xat jo‘nata olasiz: 택배를 보내고 싶어요', minutes: 9,
      blocks: [
        { title: 'Pochtada', body: ['우체국 — pochta, 택배 — posilka (kuryer yetkazadi), 편지 — xat, 우표 — marka. 보내요 — jo‘nataman, 받아요 — qabul qilaman. «택배를 보내고 싶어요» — posilka jo‘natmoqchiman.', 'Savollar: 얼마예요? (qancha?) 며칠 걸려요? (necha kun ketadi?) Manzilni aniq yozing: 주소 (manzil), 이름 (ism), 전화번호 (telefon).'] },
      ],
      cards: [['우체국', 'pochta'], ['택배', 'posilka (kuryer)'], ['편지', 'xat'], ['우표', 'marka'], ['보내요', 'jo‘nataman'], ['받아요', 'qabul qilaman'], ['택배를 보내고 싶어요', 'Posilka jo‘natmoqchiman.'], ['며칠 걸려요?', 'Necha kun ketadi?'], ['택배가 왔어요', 'Posilka keldi.'], ['주소를 써 주세요', 'Manzilni yozib bering.']],
      sentences: [['택배를 보내고 싶어요', ['택배를', '보내고', '싶어요'], 'Posilka jo‘natmoqchiman.'], ['며칠 걸려요', ['며칠', '걸려요'], 'Necha kun ketadi?']],
      dialog: [['A', '안녕하세요. 택배를 보내고 싶어요.', 'Assalomu alaykum. Posilka jo‘natmoqchiman.'], ['B', '네, 주소를 써 주세요.', 'Ha, manzilni yozib bering.'], ['A', '며칠 걸려요?', 'Necha kun ketadi?'], ['B', '삼 일 걸려요.', 'Uch kun ketadi.']],
      writing: [['Yozing: Posilka jo‘natmoqchiman.', ['택배를 보내고 싶어요'], '택배 + 를 + 보내고 싶어요'], ['Yozing: Necha kun ketadi?', ['며칠 걸려요'], '며칠 + 걸려요'], ['Yozing: Posilka keldi.', ['택배가 왔어요'], '택배 + 가 + 왔어요']],
    }),
    mk({
      id: 'ko.u31l2', titleUz: 'Qaytarish va almashtirish: 환불, 교환', canDoUz: 'xaridni qaytarish yoki almashtirishni so‘ray olasiz: 환불해 주세요, 교환해 주세요', minutes: 9,
      blocks: [
        { title: 'Qaytarish va almashtirish', body: ['환불 — pulni qaytarish, 교환 — almashtirish, 영수증 — chek. Iltimos: 환불해 주세요 (pulni qaytarib bering), 교환해 주세요 (almashtirib bering).', 'Chek bilan qaytarish osonroq: 영수증 있어요? — «Chekingiz bormi?» Javob: 네, 여기 있어요. Sabab: 사이즈가 안 맞아요 (o‘lcham mos emas).'] },
      ],
      cards: [['환불', 'pulni qaytarish'], ['교환', 'almashtirish'], ['영수증', 'chek'], ['사이즈', 'o‘lcham'], ['환불해 주세요', 'Pulni qaytarib bering.'], ['교환해 주세요', 'Almashtirib bering.'], ['영수증 있어요?', 'Chekingiz bormi?'], ['사이즈가 안 맞아요', 'O‘lcham mos emas.']],
      sentences: [['환불해 주세요', ['환불해', '주세요'], 'Pulni qaytarib bering.'], ['사이즈가 안 맞아요', ['사이즈가', '안', '맞아요'], 'O‘lcham mos emas.']],
      dialog: [['A', '이거 교환해 주세요. 사이즈가 안 맞아요.', 'Buni almashtirib bering. O‘lcham mos emas.'], ['B', '영수증 있어요?', 'Chekingiz bormi?'], ['A', '네, 여기 있어요.', 'Ha, mana.'], ['B', '그럼 교환해 드릴게요.', 'Unda almashtirib beraman.']],
      writing: [['Yozing: Almashtirib bering.', ['교환해 주세요'], '교환 + 해 주세요'], ['Yozing: Chekingiz bormi?', ['영수증 있어요'], '영수증 + 있어요'], ['Yozing: O‘lcham mos emas.', ['사이즈가 안 맞아요'], '사이즈 + 가 + 안 맞아요']],
    }),
    mk({
      id: 'ko.u31l3', titleUz: 'Buzildi: 고장 났어요, 수리해 주세요', canDoUz: 'buzilgan narsani ayta olasiz va ta’mirlashni so‘ray olasiz', minutes: 9,
      blocks: [
        { title: 'Buzilish', body: ['고장 나다 → 고장 났어요 — buzildi. 수리하다 → 수리해 주세요 — ta’mirlab bering. 고치다 → 고쳐 주세요 — tuzatib bering (ma’nosi o‘xshash). 언제 돼요? — qachon tayyor bo‘ladi?', 'Misol: 휴대폰이 고장 났어요. 수리해 주세요. 며칠 걸려요? — Telefon buzildi. Ta’mirlab bering. Necha kun ketadi?'] },
      ],
      cards: [['고장', 'buzilish'], ['수리', 'ta’mir'], ['고장 났어요', 'Buzildi.'], ['수리해 주세요', 'Ta’mirlab bering.'], ['고쳐 주세요', 'Tuzatib bering.'], ['휴대폰이 고장 났어요', 'Telefon buzildi.'], ['언제 돼요?', 'Qachon tayyor bo‘ladi?'], ['내일 돼요', 'Ertaga tayyor.'], ['맡겨 주세요', 'Qoldirib keting.']],
      sentences: [['휴대폰이 고장 났어요', ['휴대폰이', '고장', '났어요'], 'Telefon buzildi.'], ['수리해 주세요', ['수리해', '주세요'], 'Ta’mirlab bering.']],
      dialog: [['A', '휴대폰이 고장 났어요. 수리해 주세요.', 'Telefon buzildi. Ta’mirlab bering.'], ['B', '네, 맡겨 주세요.', 'Ha, qoldiring.'], ['A', '언제 돼요?', 'Qachon tayyor bo‘ladi?'], ['B', '내일 돼요.', 'Ertaga tayyor.']],
      writing: [['Yozing: Telefon buzildi.', ['휴대폰이 고장 났어요'], '휴대폰 + 이 + 고장 났어요'], ['Yozing: Ta’mirlab bering.', ['수리해 주세요'], '수리 + 해 주세요'], ['Yozing: Qachon tayyor bo‘ladi?', ['언제 돼요'], '언제 + 돼요']],
    }),
  ],
};
