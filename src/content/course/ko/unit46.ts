import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT46: LangModule = {
  id: 'ko.u46', titleUz: '18-unit: Tashqi ko‘rinish va xarakter', descUz: 'Odamni tasvirlash: bo‘y, soch, ko‘z; xarakter: mehribon, aqlli, mehnatsevar.',
  lessons: [
    mk({
      id: 'ko.u46l1', titleUz: 'Tashqi ko‘rinish', canDoUz: 'odamning tashqi ko‘rinishini ayta olasiz: 키가 커요, 머리가 길어요', minutes: 8,
      blocks: [{ title: 'Ko‘rinish', body: ['키 (bo‘y), 머리카락 (soch), 눈 (ko‘z), 길어요 (uzun), 짧아요 (qisqa), 젊어요 (yosh), 날씬해요 (ozg‘in, kelishgan), 말랐어요 (oriq).', 'Qolip: ega + 은/는 + narsa + 이/가 + sifat: 동생은 키가 커요 — «ukamning bo‘yi baland».'] }],
      cards: [['키', 'bo‘y'], ['머리카락', 'soch'], ['눈', 'ko‘z'], ['길어요', 'uzun'], ['짧아요', 'qisqa'], ['젊어요', 'yosh'], ['날씬해요', 'kelishgan'], ['키가 커요', 'Bo‘yi baland.'], ['키가 작아요', 'Bo‘yi past.'], ['머리가 길어요', 'Sochi uzun.'], ['머리가 짧아요', 'Sochi qisqa.'], ['눈이 커요', 'Ko‘zi katta.']],
      sentences: [['동생은 키가 커요', ['동생은', '키가', '커요'], 'Ukamning bo‘yi baland.'], ['저는 머리가 짧아요', ['저는', '머리가', '짧아요'], 'Mening sochim qisqa.']],
      dialog: [['A', '동생은 어때요?', 'Ukangiz qanday?'], ['B', '동생은 키가 커요', 'Ukamning bo‘yi baland.'], ['A', '머리가 길어요?', 'Sochi uzunmi?']],
      writing: [['Yozing: Ukamning bo‘yi baland.', ['동생은 키가 커요']], ['Yozing: Mening sochim qisqa.', ['저는 머리가 짧아요']]],
    }),
    mk({
      id: 'ko.u46l2', titleUz: 'Xarakter', canDoUz: 'odamning xarakterini ayta olasiz: 착해요, 친절해요, 똑똑해요', minutes: 8,
      blocks: [{ title: 'Xarakter', body: ['착하다 → 착해요 (yaxshi niyatli), 친절하다 → 친절해요 (mehribon), 똑똑하다 → 똑똑해요 (aqlli), 조용하다 → 조용해요 (jim), 부지런하다 → 부지런해요 (mehnatsevar), 게으르다 → 게을러요 (dangasa), 정직하다 → 정직해요 (halol).', '«성격이 좋아요» — xarakteri yaxshi.'] }],
      cards: [['착해요', 'yaxshi niyatli'], ['친절해요', 'mehribon'], ['똑똑해요', 'aqlli'], ['조용해요', 'jim, osoyishta'], ['부지런해요', 'mehnatsevar'], ['게을러요', 'dangasa'], ['정직해요', 'halol'], ['성격', 'xarakter'], ['성격이 좋아요', 'Xarakteri yaxshi.'], ['친구는 친절해요', 'Do‘stim mehribon.'], ['사장님은 정직해요', 'Boshliq halol.']],
      sentences: [['친구는 친절해요', ['친구는', '친절해요'], 'Do‘stim mehribon.'], ['성격이 좋아요', ['성격이', '좋아요'], 'Xarakteri yaxshi.']],
      dialog: [['A', '친구는 어때요?', 'Do‘stingiz qanday?'], ['B', '친구는 친절해요', 'Do‘stim mehribon.'], ['A', '성격이 좋아요?', 'Xarakteri yaxshimi?']],
      writing: [['Yozing: Do‘stim mehribon.', ['친구는 친절해요']], ['Yozing: Xarakteri yaxshi.', ['성격이 좋아요']]],
    }),
    mk({
      id: 'ko.u46l3', titleUz: 'Odamni tasvirlash', canDoUz: 'odamni ikki-uch belgisi bilan tasvirlay olasiz: 키가 크고 친절해요', minutes: 8,
      blocks: [{ title: '-고 bilan', body: ['Ikki belgini -고 bilan bog‘laysiz (18-unit dagi kabi): 키가 크고 착해요 (bo‘yi baland va yaxshi niyatli). 똑똑하고 부지런해요 (aqlli va mehnatsevar).', 'Savol: 어떤 사람이에요? (u qanday odam?)'] }],
      cards: [['어떤 사람이에요?', 'U qanday odam?'], ['키가 크고 착해요', 'Bo‘yi baland va yaxshi niyatli.'], ['똑똑하고 부지런해요', 'Aqlli va mehnatsevar.'], ['머리가 짧고 젊어요', 'Sochi qisqa va yosh.'], ['조용하고 친절해요', 'Jim va mehribon.'], ['동생은 키가 크고 날씬해요', 'Ukam bo‘yi baland va kelishgan.']],
      sentences: [['키가 크고 착해요', ['키가', '크고', '착해요'], 'Bo‘yi baland va yaxshi niyatli.'], ['똑똑하고 부지런해요', ['똑똑하고', '부지런해요'], 'Aqlli va mehnatsevar.']],
      dialog: [['A', '어떤 사람이에요?', 'U qanday odam?'], ['B', '키가 크고 착해요', 'Bo‘yi baland va yaxshi niyatli.'], ['A', '똑똑하고 부지런해요?', 'Aqlli va mehnatsevarmi?']],
      writing: [['Yozing: Bo‘yi baland va yaxshi niyatli.', ['키가 크고 착해요']], ['Yozing: Aqlli va mehnatsevar.', ['똑똑하고 부지런해요']]],
    }),
  ],
};
