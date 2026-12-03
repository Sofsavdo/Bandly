import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT48: LangModule = {
  id: 'ko.u48', titleUz: '48-unit: Aeroport va sayohat', descUz: 'Samolyot, pasport, viza, bagaj; reys kechikishi; bilet bron va bekor qilish.',
  lessons: [
    mk({
      id: 'ko.u48l1', titleUz: 'Aeroportda', canDoUz: 'aeroport so‘zlarini ishlata olasiz', minutes: 8,
      blocks: [{ title: 'Aeroport', body: ['비행기 (samolyot), 공항 (aeroport), 여권 (pasport), 비자 (viza), 수하물 (bagaj), 탑승 (samolyotga chiqish), 출발 (jo‘nash), 도착 (kelish), 지연 (kechikish).', '«여권을 보여 주세요» — pasportingizni ko‘rsating. «비자가 필요해요» — viza kerak.'] }],
      cards: [['비행기', 'samolyot'], ['공항', 'aeroport'], ['여권', 'pasport'], ['비자', 'viza'], ['수하물', 'bagaj'], ['탑승', 'samolyotga chiqish'], ['출발', 'jo‘nash'], ['도착', 'kelish'], ['지연', 'kechikish'], ['여권을 보여 주세요', 'Pasportingizni ko‘rsating.'], ['비자가 필요해요', 'Viza kerak.']],
      sentences: [['여권을 보여 주세요', ['여권을', '보여', '주세요'], 'Pasportingizni ko‘rsating.'], ['비자가 필요해요', ['비자가', '필요해요'], 'Viza kerak.']],
      dialog: [['A', '여권을 보여 주세요', 'Pasportingizni ko‘rsating.'], ['B', '여기 있어요', 'Mana.'], ['A', '비자가 필요해요', 'Viza kerak.']],
      writing: [['Yozing: Pasportingizni ko‘rsating.', ['여권을 보여 주세요']], ['Yozing: Viza kerak.', ['비자가 필요해요']]],
    }),
    mk({
      id: 'ko.u48l2', titleUz: 'Reys va bagaj', canDoUz: 'reys va bagaj haqida so‘ray olasiz: 비행기가 지연됐어요, 수하물이 안 왔어요', minutes: 8,
      blocks: [{ title: 'Reys', body: ['Reys kechikdi: 비행기가 지연됐어요. Jo‘nash vaqti: 출발은 열 시예요. Bagaj: 수하물을 찾아요 (bagajni olaman), 수하물이 안 왔어요 (bagaj kelmadi).', 'Savol: 몇 번 게이트예요? (qaysi gate?) 수하물은 어디에서 찾아요? (bagajni qayerdan olaman?)'] }],
      cards: [['게이트', 'gate, chiqish eshigi'], ['몇 번 게이트예요?', 'Nechanchi gate?'], ['비행기가 지연됐어요', 'Samolyot kechikdi.'], ['출발은 열 시예요', 'Jo‘nash soat o‘nda.'], ['수하물을 찾아요', 'Bagajni olaman.'], ['수하물이 안 왔어요', 'Bagaj kelmadi.'], ['수하물은 어디에서 찾아요?', 'Bagajni qayerdan olaman?']],
      sentences: [['비행기가 지연됐어요', ['비행기가', '지연됐어요'], 'Samolyot kechikdi.'], ['수하물이 안 왔어요', ['수하물이', '안', '왔어요'], 'Bagaj kelmadi.']],
      dialog: [['A', '몇 번 게이트예요?', 'Nechanchi gate?'], ['B', '십 번 게이트예요', '10-gate.'], ['A', '비행기가 지연됐어요?', 'Samolyot kechikdimi?']],
      writing: [['Yozing: Samolyot kechikdi.', ['비행기가 지연됐어요']], ['Yozing: Bagaj kelmadi.', ['수하물이 안 왔어요']]],
    }),
    mk({
      id: 'ko.u48l3', titleUz: 'Bilet va bron', canDoUz: 'bilet bron qilish va bekor qilishni ayta olasiz: 예약해요, 취소해요', minutes: 8,
      blocks: [{ title: 'Bron', body: ['표 (bilet), 기차표 (poyezd chiptasi), 예약 (bron), 예약하다 → 예약해요, 취소 (bekor), 취소하다 → 취소해요, 변경 (o‘zgartirish), 편도 (bir tomonga), 왕복 (borish-qaytish).', 'Qolip: 왕복 표 한 장 주세요 (borish-qaytish bir bilet bering). 예약을 취소해요.'] }],
      cards: [['표', 'bilet'], ['기차표', 'poyezd chiptasi'], ['예약', 'bron'], ['취소', 'bekor qilish'], ['변경', 'o‘zgartirish'], ['편도', 'bir tomonga'], ['왕복', 'borish-qaytish'], ['왕복 표 한 장 주세요', 'Borish-qaytish uchun bitta bilet bering.'], ['예약해요', 'Bron qilaman.'], ['예약을 취소해요', 'Bronni bekor qilaman.']],
      sentences: [['왕복 표 한 장 주세요', ['왕복', '표', '한', '장', '주세요'], 'Borish-qaytish uchun bitta bilet bering.'], ['예약을 취소해요', ['예약을', '취소해요'], 'Bronni bekor qilaman.']],
      dialog: [['A', '어떤 표를 드릴까요?', 'Qanday bilet beray?'], ['B', '왕복 표 한 장 주세요', 'Borish-qaytish uchun bitta bilet bering.'], ['A', '예약을 취소해요?', 'Bronni bekor qilasizmi?']],
      writing: [['Yozing: Borish-qaytish uchun bitta bilet bering.', ['왕복 표 한 장 주세요']], ['Yozing: Bronni bekor qilaman.', ['예약을 취소해요']]],
    }),
  ],
};
