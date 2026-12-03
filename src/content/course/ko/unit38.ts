import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT38: LangModule = {
  id: 'ko.u38', titleUz: '15-unit: Shahar joylari 2', descUz: 'Kutubxona, universitet, muzey, bog‘, hovuz, politsiya: shahardagi ko‘proq joylar.',
  lessons: [
    mk({
      id: 'ko.u38l1', titleUz: 'Shahardagi joylar', canDoUz: 'ko‘proq joylarni nomlay olasiz va qayerda ekanini ayta olasiz', minutes: 8,
      blocks: [{ title: 'Joylar', body: ['도서관 (kutubxona), 대학교 (universitet), 박물관 (muzey), 극장 (teatr), 공원 (bog‘), 수영장 (hovuz), 경찰서 (politsiya), 시청 (shahar hokimiyati), 우체국, 주유소 (yoqilg‘i quyish).', '«…에 있어요» — …da bor: 도서관이 가까워요 (kutubxona yaqin).'] }],
      cards: [['도서관', 'kutubxona'], ['대학교', 'universitet'], ['박물관', 'muzey'], ['극장', 'teatr'], ['공원', 'bog‘, park'], ['수영장', 'hovuz'], ['경찰서', 'politsiya bo‘limi'], ['시청', 'shahar hokimiyati'], ['주유소', 'yoqilg‘i quyish shoxobchasi'], ['도서관이 가까워요', 'Kutubxona yaqin.'], ['공원이 멀어요', 'Bog‘ uzoq.']],
      sentences: [['도서관이 가까워요', ['도서관이', '가까워요'], 'Kutubxona yaqin.'], ['공원이 멀어요', ['공원이', '멀어요'], 'Bog‘ uzoq.']],
      dialog: [['A', '도서관이 어디예요?', 'Kutubxona qayerda?'], ['B', '도서관이 가까워요', 'Kutubxona yaqin.'], ['A', '공원은 멀어요', 'Bog‘ esa uzoq.']],
      writing: [['Yozing: Kutubxona yaqin.', ['도서관이 가까워요']], ['Yozing: Bog‘ uzoq.', ['공원이 멀어요']]],
    }),
    mk({
      id: 'ko.u38l2', titleUz: 'Qayerga borasiz?', canDoUz: 'qayerga borishingizni ayta olasiz: 도서관에 가요, 공원에 가요', minutes: 8,
      blocks: [{ title: 'Joy + 에 가요', body: ['Yo‘nalish: joy + 에 + 가요 / 와요: 도서관에 가요 (kutubxonaga boraman), 공원에 가요, 박물관에 가요, 경찰서에 가요.', 'Savol: 어디에 가요? (qayerga borasiz?). Sababi: 책을 빌리러 가요 (kitob olgani boraman) — 33-unitdagi -(으)러.'] }],
      cards: [['어디에 가요?', 'Qayerga borasiz?'], ['도서관에 가요', 'Kutubxonaga boraman.'], ['공원에 가요', 'Bog‘ga boraman.'], ['박물관에 가요', 'Muzeyga boraman.'], ['극장에 가요', 'Teatrga boraman.'], ['수영장에 가요', 'Hovuzga boraman.'], ['경찰서에 가요', 'Politsiyaga boraman.'], ['시청에 가요', 'Hokimiyatga boraman.'], ['주유소에 가요', 'Yoqilg‘i quyishga boraman.']],
      sentences: [['도서관에 가요', ['도서관에', '가요'], 'Kutubxonaga boraman.'], ['박물관에 가요', ['박물관에', '가요'], 'Muzeyga boraman.']],
      dialog: [['A', '어디에 가요?', 'Qayerga borasiz?'], ['B', '공원에 가요', 'Bog‘ga boraman.'], ['A', '수영장에 가요?', 'Hovuzga borasizmi?']],
      writing: [['Yozing: Kutubxonaga boraman.', ['도서관에 가요']], ['Yozing: Muzeyga boraman.', ['박물관에 가요']]],
    }),
    mk({
      id: 'ko.u38l3', titleUz: 'Yo‘l va mo‘ljal', canDoUz: 'mo‘ljallarni ayta olasiz: 신호등, 횡단보도, 사거리', minutes: 8,
      blocks: [{ title: 'Ko‘cha', body: ['신호등 (svetofor), 횡단보도 (piyodalar o‘tish joyi), 사거리 (chorraha), 인도 (yo‘lak), 골목 (tor ko‘cha), 다리 (ko‘prik), 길 (yo‘l).', 'Qolip: 신호등에서 오른쪽 — svetoforda o‘ngga. 사거리에서 왼쪽 — chorrahada chapga.'] }],
      cards: [['신호등', 'svetofor'], ['횡단보도', 'piyodalar o‘tish joyi'], ['사거리', 'chorraha'], ['인도', 'yo‘lak'], ['골목', 'tor ko‘cha'], ['다리', 'ko‘prik'], ['신호등에서 오른쪽', 'Svetoforda o‘ngga.'], ['사거리에서 왼쪽', 'Chorrahada chapga.'], ['횡단보도가 있어요', 'O‘tish joyi bor.'], ['길이 멀어요', 'Yo‘l uzoq.']],
      sentences: [['신호등에서 오른쪽', ['신호등에서', '오른쪽'], 'Svetoforda o‘ngga.'], ['사거리에서 왼쪽', ['사거리에서', '왼쪽'], 'Chorrahada chapga.']],
      dialog: [['A', '횡단보도가 어디예요?', 'O‘tish joyi qayerda?'], ['B', '신호등에서 오른쪽', 'Svetoforda o‘ngga.'], ['A', '사거리에서 왼쪽', 'Chorrahada chapga.']],
      writing: [['Yozing: Svetoforda o‘ngga.', ['신호등에서 오른쪽']], ['Yozing: Chorrahada chapga.', ['사거리에서 왼쪽']]],
    }),
  ],
};
