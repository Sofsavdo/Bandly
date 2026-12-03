import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT47: LangModule = {
  id: 'ko.u47', titleUz: '19-unit: Sport va faol dam', descUz: 'Sport turlari, «futbol o‘ynayman», o‘yin, g‘alaba-mag‘lubiyat.',
  lessons: [
    mk({
      id: 'ko.u47l1', titleUz: 'Sport turlari', canDoUz: 'sport turlarini nomlay olasiz', minutes: 8,
      blocks: [{ title: 'Sport', body: ['농구 (basketbol), 수영 (suzish), 달리기 (yugurish), 등산 (tog‘ga chiqish), 자전거 (velosiped), 태권도 (taekvondo), 배구 (voleybol), 탁구 (stol tennisi), 게임 (o‘yin).', '«…을/를 좋아해요» (28-unitda): 수영을 좋아해요, 농구를 좋아해요.'] }],
      cards: [['농구', 'basketbol'], ['수영', 'suzish'], ['달리기', 'yugurish'], ['등산', 'tog‘ga chiqish'], ['자전거', 'velosiped'], ['태권도', 'taekvondo'], ['배구', 'voleybol'], ['탁구', 'stol tennisi'], ['게임', 'o‘yin (kompyuter)'], ['수영을 좋아해요', 'Suzishni yaxshi ko‘raman.'], ['농구를 좋아해요', 'Basketbolni yaxshi ko‘raman.']],
      sentences: [['수영을 좋아해요', ['수영을', '좋아해요'], 'Suzishni yaxshi ko‘raman.'], ['농구를 좋아해요', ['농구를', '좋아해요'], 'Basketbolni yaxshi ko‘raman.']],
      dialog: [['A', '운동을 좋아해요?', 'Sportni yaxshi ko‘rasizmi?'], ['B', '네, 수영을 좋아해요', 'Ha, suzishni yaxshi ko‘raman.'], ['A', '농구를 좋아해요?', 'Basketbolni yaxshi ko‘rasizmi?']],
      writing: [['Yozing: Suzishni yaxshi ko‘raman.', ['수영을 좋아해요']], ['Yozing: Basketbolni yaxshi ko‘raman.', ['농구를 좋아해요']]],
    }),
    mk({
      id: 'ko.u47l2', titleUz: 'Sport bilan shug‘ullanish', canDoUz: 'qanday sport bilan shug‘ullanishingizni ayta olasiz: 수영을 해요, 등산을 가요', minutes: 8,
      blocks: [{ title: '해요 va 가요', body: ['Sport ko‘pincha «ot + 을/를 + 해요»: 농구를 해요, 탁구를 해요, 게임을 해요. Tog‘ga: 등산을 가요. Velosiped: 자전거를 타요 (minaman).', 'Savol: 무슨 운동을 해요? (qanday sport bilan shug‘ullanasiz?)'] }],
      cards: [['무슨 운동을 해요?', 'Qanday sport bilan shug‘ullanasiz?'], ['농구를 해요', 'Basketbol o‘ynayman.'], ['탁구를 해요', 'Stol tennisi o‘ynayman.'], ['게임을 해요', 'O‘yin o‘ynayman.'], ['등산을 가요', 'Tog‘ga chiqaman.'], ['자전거를 타요', 'Velosiped minaman.'], ['주말에 등산을 가요', 'Dam olish kunlari tog‘ga chiqaman.']],
      sentences: [['농구를 해요', ['농구를', '해요'], 'Basketbol o‘ynayman.'], ['자전거를 타요', ['자전거를', '타요'], 'Velosiped minaman.']],
      dialog: [['A', '무슨 운동을 해요?', 'Qanday sport bilan shug‘ullanasiz?'], ['B', '농구를 해요', 'Basketbol o‘ynayman.'], ['A', '주말에 등산을 가요?', 'Dam olish kunlari tog‘ga chiqasizmi?']],
      writing: [['Yozing: Basketbol o‘ynayman.', ['농구를 해요']], ['Yozing: Velosiped minaman.', ['자전거를 타요']]],
    }),
    mk({
      id: 'ko.u47l3', titleUz: 'O‘yin va g‘alaba', canDoUz: 'o‘yin natijasini ayta olasiz: 경기가 있어요, 이겼어요, 졌어요', minutes: 8,
      blocks: [{ title: 'Musobaqa', body: ['경기 (o‘yin, musobaqa), 팀 (jamoa), 이기다 → 이겼어요 (yutdim), 지다 → 졌어요 (yutqazdim), 응원하다 → 응원해요 (qo‘llab-quvvatlayman), 점수 (hisob), 선수 (o‘yinchi).', 'Qolip: 오늘 경기가 있어요. 우리 팀이 이겼어요.'] }],
      cards: [['경기', 'o‘yin, musobaqa'], ['팀', 'jamoa'], ['이겼어요', 'yutdi'], ['졌어요', 'yutqazdi'], ['응원해요', 'qo‘llab-quvvatlayman'], ['점수', 'hisob'], ['선수', 'o‘yinchi'], ['오늘 경기가 있어요', 'Bugun o‘yin bor.'], ['우리 팀이 이겼어요', 'Jamoamiz yutdi.'], ['우리 팀을 응원해요', 'Jamoamizni qo‘llab-quvvatlayman.']],
      sentences: [['오늘 경기가 있어요', ['오늘', '경기가', '있어요'], 'Bugun o‘yin bor.'], ['우리 팀이 이겼어요', ['우리', '팀이', '이겼어요'], 'Jamoamiz yutdi.']],
      dialog: [['A', '오늘 경기가 있어요?', 'Bugun o‘yin bormi?'], ['B', '네, 우리 팀을 응원해요', 'Ha, jamoamizni qo‘llab-quvvatlayman.'], ['A', '우리 팀이 이겼어요', 'Jamoamiz yutdi.']],
      writing: [['Yozing: Bugun o‘yin bor.', ['오늘 경기가 있어요']], ['Yozing: Jamoamiz yutdi.', ['우리 팀이 이겼어요']]],
    }),
  ],
};
