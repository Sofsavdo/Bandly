import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT42: LangModule = {
  id: 'ko.u42', titleUz: '44-unit: Telefon, kompyuter va internet', descUz: 'Zamonaviy aloqa: kompyuter, internet, parol, matnli xabar, zaryadka.',
  lessons: [
    mk({
      id: 'ko.u42l1', titleUz: 'Telefon va kompyuter', canDoUz: 'qurilmalarni nomlay olasiz', minutes: 8,
      blocks: [{ title: 'Qurilmalar', body: ['컴퓨터 (kompyuter), 노트북 (noutbuk), 태블릿 (planshet), 카메라 (kamera), 사진 (foto), 화면 (ekran), 키보드 (klaviatura), 충전기 (zaryadka), 이어폰 (quloqchin), 배터리 (batareya).', '«충전기가 필요해요» — zaryadka kerak. «배터리가 없어요» — batareya tugadi.'] }],
      cards: [['컴퓨터', 'kompyuter'], ['노트북', 'noutbuk'], ['태블릿', 'planshet'], ['카메라', 'kamera'], ['사진', 'foto'], ['화면', 'ekran'], ['키보드', 'klaviatura'], ['충전기', 'zaryadka'], ['이어폰', 'quloqchin'], ['배터리', 'batareya'], ['충전기가 필요해요', 'Zaryadka kerak.'], ['배터리가 없어요', 'Batareya tugadi.']],
      sentences: [['충전기가 필요해요', ['충전기가', '필요해요'], 'Zaryadka kerak.'], ['배터리가 없어요', ['배터리가', '없어요'], 'Batareya tugadi.']],
      dialog: [['A', '뭐가 필요해요?', 'Nima kerak?'], ['B', '충전기가 필요해요', 'Zaryadka kerak.'], ['A', '배터리가 없어요?', 'Batareya tugadimi?']],
      writing: [['Yozing: Zaryadka kerak.', ['충전기가 필요해요']], ['Yozing: Batareya tugadi.', ['배터리가 없어요']]],
    }),
    mk({
      id: 'ko.u42l2', titleUz: 'Internet va ilova', canDoUz: 'internet haqida gapira olasiz: 와이파이, 비밀번호, 앱', minutes: 8,
      blocks: [{ title: 'Internet so‘zlari', body: ['인터넷 (internet), 와이파이 (Wi-Fi), 비밀번호 (parol), 앱 (ilova), 사이트 (sayt), 링크 (havola), 파일 (fayl), 검색 (qidirish).', 'Savol: 와이파이 비밀번호가 뭐예요? (Wi-Fi paroli nima?) Javob: 비밀번호는 여기 있어요.'] }],
      cards: [['인터넷', 'internet'], ['와이파이', 'Wi-Fi'], ['비밀번호', 'parol'], ['앱', 'ilova'], ['사이트', 'sayt'], ['링크', 'havola'], ['파일', 'fayl'], ['검색', 'qidirish'], ['와이파이가 있어요?', 'Wi-Fi bormi?'], ['비밀번호가 뭐예요?', 'Parol nima?'], ['인터넷이 안 돼요', 'Internet ishlamayapti.']],
      sentences: [['비밀번호가 뭐예요', ['비밀번호가', '뭐예요'], 'Parol nima?'], ['인터넷이 안 돼요', ['인터넷이', '안', '돼요'], 'Internet ishlamayapti.']],
      dialog: [['A', '와이파이가 있어요?', 'Wi-Fi bormi?'], ['B', '네, 있어요', 'Ha, bor.'], ['A', '비밀번호가 뭐예요?', 'Parol nima?']],
      writing: [['Yozing: Parol nima?', ['비밀번호가 뭐예요']], ['Yozing: Internet ishlamayapti.', ['인터넷이 안 돼요']]],
    }),
    mk({
      id: 'ko.u42l3', titleUz: 'Xabar va qo‘ng‘iroq', canDoUz: 'xabar va qo‘ng‘iroq haqida gapira olasiz: 문자를 보내요, 전화해요', minutes: 8,
      blocks: [{ title: 'Aloqa', body: ['문자 (SMS, matnli xabar), 전화 (qo‘ng‘iroq), 통화 (suhbat), 메시지 (xabar), 답장 (javob xati). 전화하다 → 전화해요 (qo‘ng‘iroq qilaman), 보내다 → 문자를 보내요.', 'Qolip: 어머니께 전화해요 (onamga qo‘ng‘iroq qilaman). 사진을 보내요 (foto yuboraman).'] }],
      cards: [['문자', 'SMS, xabar'], ['통화', 'suhbat (telefon)'], ['메시지', 'xabar'], ['답장', 'javob xati'], ['어머니께 전화해요', 'Onamga qo‘ng‘iroq qilaman.'], ['문자를 보내요', 'Xabar yuboraman.'], ['사진을 보내요', 'Foto yuboraman.'], ['답장이 없어요', 'Javob yo‘q.'], ['통화 중이에요', 'Gaplashyapti (band).']],
      sentences: [['문자를 보내요', ['문자를', '보내요'], 'Xabar yuboraman.'], ['답장이 없어요', ['답장이', '없어요'], 'Javob yo‘q.']],
      dialog: [['A', '뭐 해요?', 'Nima qilyapsiz?'], ['B', '어머니께 전화해요', 'Onamga qo‘ng‘iroq qilyapman.'], ['A', '통화 중이에요?', 'Telefonda gaplashyapsizmi?']],
      writing: [['Yozing: Xabar yuboraman.', ['문자를 보내요']], ['Yozing: Javob yo‘q.', ['답장이 없어요']]],
    }),
  ],
};
