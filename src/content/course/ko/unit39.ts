import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT39: LangModule = {
  id: 'ko.u39', titleUz: '16-unit: Uy jihozlari va kundalik buyumlar', descUz: 'Uydagi jihozlar, idish-tovoq va shaxsiy buyumlar.',
  lessons: [
    mk({
      id: 'ko.u39l1', titleUz: 'Uy jihozlari', canDoUz: 'uydagi jihozlarni nomlay olasiz', minutes: 8,
      blocks: [{ title: 'Uydagi narsalar', body: ['냉장고 (muzlatgich), 세탁기 (kir yuvish mashinasi), 텔레비전 (televizor), 침대 (karavot), 에어컨 (konditsioner), 선풍기 (ventilyator), 가스레인지 (gaz plita), 전자레인지 (mikroto‘lqinli pech), 옷장 (shkaf).', '«…이/가 고장 났어요» (buzildi): 냉장고가 고장 났어요.'] }],
      cards: [['냉장고', 'muzlatgich'], ['세탁기', 'kir yuvish mashinasi'], ['텔레비전', 'televizor'], ['침대', 'karavot'], ['에어컨', 'konditsioner'], ['선풍기', 'ventilyator'], ['가스레인지', 'gaz plita'], ['전자레인지', 'mikroto‘lqinli pech'], ['옷장', 'kiyim shkafi'], ['냉장고가 커요', 'Muzlatgich katta.'], ['세탁기가 고장 났어요', 'Kir yuvish mashinasi buzildi.']],
      sentences: [['냉장고가 커요', ['냉장고가', '커요'], 'Muzlatgich katta.'], ['세탁기가 고장 났어요', ['세탁기가', '고장', '났어요'], 'Kir yuvish mashinasi buzildi.']],
      dialog: [['A', '냉장고가 어때요?', 'Muzlatgich qanday?'], ['B', '냉장고가 커요', 'Muzlatgich katta.'], ['A', '세탁기가 고장 났어요', 'Kir yuvish mashinasi buzildi.']],
      writing: [['Yozing: Muzlatgich katta.', ['냉장고가 커요']], ['Yozing: Kir yuvish mashinasi buzildi.', ['세탁기가 고장 났어요']]],
    }),
    mk({
      id: 'ko.u39l2', titleUz: 'Idish-tovoq', canDoUz: 'stol buyumlarini nomlay olasiz: 컵, 접시, 숟가락, 젓가락', minutes: 8,
      blocks: [{ title: 'Oshxona buyumlari', body: ['컵 (piyola, stakan), 접시 (likopcha), 숟가락 (qoshiq), 젓가락 (cho‘p), 칼 (pichoq), 냄비 (kostryulka), 프라이팬 (tova), 주전자 (choynak), 그릇 (idish).', 'So‘rash: 숟가락 주세요 — qoshiq bering. 젓가락도 주세요 — cho‘pni ham bering.'] }],
      cards: [['컵', 'piyola, stakan'], ['접시', 'likopcha'], ['숟가락', 'qoshiq'], ['젓가락', 'cho‘p'], ['칼', 'pichoq'], ['냄비', 'kostryulka'], ['프라이팬', 'tova'], ['주전자', 'choynak'], ['그릇', 'idish'], ['숟가락 주세요', 'Qoshiq bering.'], ['젓가락도 주세요', 'Cho‘pni ham bering.']],
      sentences: [['숟가락 주세요', ['숟가락', '주세요'], 'Qoshiq bering.'], ['젓가락도 주세요', ['젓가락도', '주세요'], 'Cho‘pni ham bering.']],
      dialog: [['A', '뭐 드릴까요?', 'Nima beray?'], ['B', '숟가락 주세요', 'Qoshiq bering.'], ['A', '젓가락도 주세요', 'Cho‘pni ham bering.']],
      writing: [['Yozing: Qoshiq bering.', ['숟가락 주세요']], ['Yozing: Cho‘pni ham bering.', ['젓가락도 주세요']]],
    }),
    mk({
      id: 'ko.u39l3', titleUz: 'Kundalik buyumlar', canDoUz: 'shaxsiy buyumlarni nomlay olasiz: 비누, 수건, 칫솔', minutes: 8,
      blocks: [{ title: 'Hammom va shaxsiy narsalar', body: ['비누 (sovun), 수건 (sochiq), 칫솔 (tish cho‘tkasi), 치약 (tish pastasi), 샴푸 (shampun), 빗 (taroq), 면도기 (ustara), 휴지 (tualet qog‘ozi).', '«수건이 필요해요» — sochiq kerak. 필요해요 = kerak (21-unitdagi -아/어야 해요 dan farqli, bu otdan keyin).'] }],
      cards: [['비누', 'sovun'], ['수건', 'sochiq'], ['칫솔', 'tish cho‘tkasi'], ['치약', 'tish pastasi'], ['샴푸', 'shampun'], ['빗', 'taroq'], ['면도기', 'ustara'], ['휴지', 'tualet qog‘ozi'], ['수건이 필요해요', 'Sochiq kerak.'], ['비누가 없어요', 'Sovun yo‘q.'], ['칫솔이 있어요', 'Tish cho‘tkasi bor.']],
      sentences: [['수건이 필요해요', ['수건이', '필요해요'], 'Sochiq kerak.'], ['비누가 없어요', ['비누가', '없어요'], 'Sovun yo‘q.']],
      dialog: [['A', '뭐가 필요해요?', 'Nima kerak?'], ['B', '수건이 필요해요', 'Sochiq kerak.'], ['A', '비누가 없어요', 'Sovun yo‘q.']],
      writing: [['Yozing: Sochiq kerak.', ['수건이 필요해요']], ['Yozing: Sovun yo‘q.', ['비누가 없어요']]],
    }),
  ],
};
