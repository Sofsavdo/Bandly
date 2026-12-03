import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT40: LangModule = {
  id: 'ko.u40', titleUz: '17-unit: Hayvonlar va tabiat', descUz: 'Hayvonlar, daraxt, daryo, tog‘, dengiz: tabiat haqida oddiy gaplar.',
  lessons: [
    mk({
      id: 'ko.u40l1', titleUz: 'Hayvonlar', canDoUz: 'hayvonlarni nomlay olasiz: 개, 고양이, 말', minutes: 8,
      blocks: [{ title: 'Hayvonlar', body: ['개 (it), 고양이 (mushuk), 말 (ot), 양 (qo‘y), 염소 (echki), 새 (qush), 물고기 (baliq), 호랑이 (yo‘lbars), 곰 (ayiq), 늑대 (bo‘ri), 낙타 (tuya).', '«개가 있어요» — itim bor. «고양이를 좋아해요» — mushukni yaxshi ko‘raman.'] }],
      cards: [['개', 'it'], ['고양이', 'mushuk'], ['말', 'ot'], ['양', 'qo‘y'], ['염소', 'echki'], ['새', 'qush'], ['물고기', 'baliq'], ['곰', 'ayiq'], ['늑대', 'bo‘ri'], ['낙타', 'tuya'], ['개가 있어요', 'Itim bor.'], ['고양이를 좋아해요', 'Mushukni yaxshi ko‘raman.']],
      sentences: [['개가 있어요', ['개가', '있어요'], 'Itim bor.'], ['고양이를 좋아해요', ['고양이를', '좋아해요'], 'Mushukni yaxshi ko‘raman.']],
      dialog: [['A', '개가 있어요?', 'Itingiz bormi?'], ['B', '개가 있어요. 고양이도 좋아해요', 'Itim bor. Mushukni ham yaxshi ko‘raman.'], ['A', '저도 고양이를 좋아해요', 'Men ham mushukni yaxshi ko‘raman.']],
      writing: [['Yozing: Itim bor.', ['개가 있어요']], ['Yozing: Mushukni yaxshi ko‘raman.', ['고양이를 좋아해요']]],
    }),
    mk({
      id: 'ko.u40l2', titleUz: 'Tabiat', canDoUz: 'tabiat ob’ektlarini nomlay olasiz: 나무, 꽃, 강, 산, 바다', minutes: 8,
      blocks: [{ title: 'Tabiat so‘zlari', body: ['나무 (daraxt), 꽃 (gul), 강 (daryo), 산 (tog‘), 바다 (dengiz), 호수 (ko‘l), 숲 (o‘rmon), 하늘 (osmon), 달 (oy), 별 (yulduz), 들 (dala).', '«산에 가요» — tog‘ga boraman. «강이 예뻐요» — daryo chiroyli.'] }],
      cards: [['나무', 'daraxt'], ['꽃', 'gul'], ['강', 'daryo'], ['산', 'tog‘'], ['바다', 'dengiz'], ['호수', 'ko‘l'], ['숲', 'o‘rmon'], ['하늘', 'osmon'], ['달', 'oy'], ['별', 'yulduz'], ['산에 가요', 'Tog‘ga boraman.'], ['강이 예뻐요', 'Daryo chiroyli.']],
      sentences: [['산에 가요', ['산에', '가요'], 'Tog‘ga boraman.'], ['강이 예뻐요', ['강이', '예뻐요'], 'Daryo chiroyli.']],
      dialog: [['A', '어디에 가요?', 'Qayerga borasiz?'], ['B', '산에 가요', 'Tog‘ga boraman.'], ['A', '강이 예뻐요', 'Daryo chiroyli.']],
      writing: [['Yozing: Tog‘ga boraman.', ['산에 가요']], ['Yozing: Daryo chiroyli.', ['강이 예뻐요']]],
    }),
    mk({
      id: 'ko.u40l3', titleUz: 'Bog‘ va ferma', canDoUz: 'ferma ishlarini ayta olasiz: 꽃에 물을 줘요, 소에게 먹이를 줘요', minutes: 8,
      blocks: [{ title: 'Ferma fe’llari', body: ['심다 → 심어요 (ekaman), 주다 → 줘요 (beraman, sug‘oraman), 따다 → 따요 (uzaman), 기르다 → 길러요 (boqaman, o‘stiraman).', 'Qolip: 꽃에 물을 줘요 (gulga suv beraman). 사과를 따요 (olma uzaman). 닭을 길러요 (tovuq boqaman).'] }],
      cards: [['심어요', 'ekaman'], ['따요', 'uzaman'], ['길러요', 'boqaman, o‘stiraman'], ['먹이', 'em-xashak'], ['꽃에 물을 줘요', 'Gulga suv beraman.'], ['나무를 심어요', 'Daraxt ekaman.'], ['사과를 따요', 'Olma uzaman.'], ['닭을 길러요', 'Tovuq boqaman.'], ['소에게 먹이를 줘요', 'Sigirga em beraman.']],
      sentences: [['꽃에 물을 줘요', ['꽃에', '물을', '줘요'], 'Gulga suv beraman.'], ['사과를 따요', ['사과를', '따요'], 'Olma uzaman.']],
      dialog: [['A', '뭐 해요?', 'Nima qilyapsiz?'], ['B', '꽃에 물을 줘요', 'Gulga suv beryapman.'], ['A', '사과를 따요?', 'Olma uzasizmi?']],
      writing: [['Yozing: Gulga suv beraman.', ['꽃에 물을 줘요']], ['Yozing: Olma uzaman.', ['사과를 따요']]],
    }),
  ],
};
