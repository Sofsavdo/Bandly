import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT41: LangModule = {
  id: 'ko.u41', titleUz: '43-unit: Ko‘p ishlatiladigan fe’llar', descUz: 'Ochmoq, yopmoq, sotib olmoq, sotmoq, kutmoq, izlamoq, yo‘qotmoq, qarz olmoq.',
  lessons: [
    mk({
      id: 'ko.u41l1', titleUz: 'Ochmoq va yopmoq', canDoUz: 'oddiy harakat fe’llarini ayta olasiz: 열어요, 닫아요, 켜요, 꺼요', minutes: 8,
      blocks: [{ title: 'Fe’llar', body: ['열다 → 열어요 (ochaman), 닫다 → 닫아요 (yopaman), 켜다 → 켜요 (yoqaman), 끄다 → 꺼요 (o‘chiraman), 들다 → 들어요 (ko‘taraman), 놓다 → 놓아요 (qo‘yaman).', 'Qolip: 문을 열어요 (eshikni ochaman), 불을 꺼요 (chiroqni o‘chiraman).'] }],
      cards: [['열어요', 'ochaman'], ['닫아요', 'yopaman'], ['켜요', 'yoqaman'], ['꺼요', 'o‘chiraman'], ['들어요', 'ko‘taraman'], ['놓아요', 'qo‘yaman'], ['문을 열어요', 'Eshikni ochaman.'], ['창문을 닫아요', 'Oynani yopaman.'], ['불을 켜요', 'Chiroqni yoqaman.'], ['불을 꺼요', 'Chiroqni o‘chiraman.']],
      sentences: [['문을 열어요', ['문을', '열어요'], 'Eshikni ochaman.'], ['불을 꺼요', ['불을', '꺼요'], 'Chiroqni o‘chiraman.']],
      dialog: [['A', '뭐 해요?', 'Nima qilyapsiz?'], ['B', '문을 열어요', 'Eshikni ochyapman.'], ['A', '불을 꺼요?', 'Chiroqni o‘chirasizmi?']],
      writing: [['Yozing: Eshikni ochaman.', ['문을 열어요']], ['Yozing: Chiroqni o‘chiraman.', ['불을 꺼요']]],
    }),
    mk({
      id: 'ko.u41l2', titleUz: 'Sotib olmoq, sotmoq, kutmoq', canDoUz: 'savdo va kutish fe’llarini ishlata olasiz', minutes: 8,
      blocks: [{ title: 'Savdo fe’llari', body: ['사다 → 사요 (sotib olaman), 팔다 → 팔아요 (sotaman), 기다리다 → 기다려요 (kutaman), 찾다 → 찾아요 (qidiraman, topaman), 빌리다 → 빌려요 (qarz olaman), 잃어버리다 → 잃어버렸어요 (yo‘qotdim).', 'Qolip: 가방을 사요, 버스를 기다려요, 열쇠를 찾아요.'] }],
      cards: [['팔아요', 'sotaman'], ['기다려요', 'kutaman'], ['찾아요', 'qidiraman'], ['빌려요', 'qarz olaman'], ['잃어버렸어요', 'yo‘qotdim'], ['가방을 사요', 'Sumka sotib olaman.'], ['버스를 기다려요', 'Avtobus kutaman.'], ['열쇠를 찾아요', 'Kalitni qidiraman.'], ['지갑을 잃어버렸어요', 'Hamyonni yo‘qotdim.'], ['책을 빌려요', 'Kitob qarz olaman.']],
      sentences: [['버스를 기다려요', ['버스를', '기다려요'], 'Avtobus kutaman.'], ['열쇠를 찾아요', ['열쇠를', '찾아요'], 'Kalitni qidiraman.']],
      dialog: [['A', '뭐 해요?', 'Nima qilyapsiz?'], ['B', '열쇠를 찾아요', 'Kalitni qidiryapman.'], ['A', '지갑을 잃어버렸어요?', 'Hamyonni yo‘qotdingizmi?']],
      writing: [['Yozing: Avtobus kutaman.', ['버스를 기다려요']], ['Yozing: Kalitni qidiraman.', ['열쇠를 찾아요']]],
    }),
    mk({
      id: 'ko.u41l3', titleUz: 'Berish va olish', canDoUz: 'berish-olish fe’llarini ayta olasiz: 줘요, 받아요, 보내요, 가져와요', minutes: 8,
      blocks: [{ title: 'Berish-olish', body: ['주다 → 줘요 (beraman), 받다 → 받아요 (olaman, qabul qilaman), 보내다 → 보내요 (yuboraman), 가져오다 → 가져와요 (olib kelaman), 돌려주다 → 돌려줘요 (qaytarib beraman).', 'Qolip: 선물을 줘요 (sovg‘a beraman), 편지를 받아요 (xat olaman), 돈을 돌려줘요 (pulni qaytaraman).'] }],
      cards: [['줘요', 'beraman'], ['받아요', 'olaman, qabul qilaman'], ['가져와요', 'olib kelaman'], ['돌려줘요', 'qaytarib beraman'], ['선물을 줘요', 'Sovg‘a beraman.'], ['편지를 받아요', 'Xat olaman.'], ['돈을 돌려줘요', 'Pulni qaytaraman.'], ['책을 가져와요', 'Kitobni olib kelaman.']],
      sentences: [['선물을 줘요', ['선물을', '줘요'], 'Sovg‘a beraman.'], ['편지를 받아요', ['편지를', '받아요'], 'Xat olaman.']],
      dialog: [['A', '뭐 해요?', 'Nima qilyapsiz?'], ['B', '편지를 받아요', 'Xat olyapman.'], ['A', '돈을 돌려줘요?', 'Pulni qaytarasizmi?']],
      writing: [['Yozing: Sovg‘a beraman.', ['선물을 줘요']], ['Yozing: Xat olaman.', ['편지를 받아요']]],
    }),
  ],
};
