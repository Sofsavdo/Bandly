import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT50: LangModule = {
  id: 'ko.u50', titleUz: '50-unit: Uy yumushlari va tozalik', descUz: 'Tozalash, idish yuvish, kir yuvish, chiqindi ajratish.',
  lessons: [
    mk({
      id: 'ko.u50l1', titleUz: 'Uy yumushlari', canDoUz: 'uy yumushlarini ayta olasiz: 청소해요, 설거지해요, 빨래해요', minutes: 8,
      blocks: [{ title: 'Yumushlar', body: ['청소 (tozalash) → 청소해요, 설거지 (idish yuvish) → 설거지해요, 빨래 (kir yuvish) → 빨래해요, 요리 → 요리해요, 정리 (tartibga solish) → 정리해요, 다림질 (dazmollash).', 'Qolip: 방을 청소해요 (xonani tozalayman). 매일 설거지해요.'] }],
      cards: [['청소', 'tozalash'], ['설거지', 'idish yuvish'], ['빨래', 'kir yuvish'], ['정리', 'tartibga solish'], ['다림질', 'dazmollash'], ['청소해요', 'Tozalayman.'], ['설거지해요', 'Idish yuvaman.'], ['빨래해요', 'Kir yuvaman.'], ['방을 청소해요', 'Xonani tozalayman.'], ['방을 정리해요', 'Xonani tartibga solaman.']],
      sentences: [['방을 청소해요', ['방을', '청소해요'], 'Xonani tozalayman.'], ['주말에 빨래해요', ['주말에', '빨래해요'], 'Dam olish kunlari kir yuvaman.']],
      dialog: [['A', '주말에 뭐 해요?', 'Dam olish kunlari nima qilasiz?'], ['B', '방을 청소해요', 'Xonani tozalayman.'], ['A', '빨래도 해요', 'Kir ham yuvaman.']],
      writing: [['Yozing: Xonani tozalayman.', ['방을 청소해요']], ['Yozing: Dam olish kunlari kir yuvaman.', ['주말에 빨래해요']]],
    }),
    mk({
      id: 'ko.u50l2', titleUz: 'Chiqindi', canDoUz: 'chiqindini to‘g‘ri tashlashni ayta olasiz: 쓰레기를 버려요, 분리수거해요', minutes: 8,
      blocks: [{ title: 'Chiqindi', body: ['쓰레기 (chiqindi), 쓰레기통 (axlat qutisi), 분리수거 (turlarga ajratish), 재활용 (qayta ishlash), 음식물 쓰레기 (ovqat chiqindisi), 버리다 → 버려요 (tashlayman), 종량제 봉투 (to‘lovli chiqindi xaltasi).', 'Koreyada chiqindi ajratiladi: 플라스틱, 유리, 종이, 캔.'] }],
      cards: [['쓰레기', 'chiqindi'], ['쓰레기통', 'axlat qutisi'], ['분리수거', 'turlarga ajratish'], ['재활용', 'qayta ishlash'], ['음식물 쓰레기', 'ovqat chiqindisi'], ['봉투', 'xalta'], ['쓰레기를 버려요', 'Chiqindini tashlayman.'], ['분리수거해요', 'Chiqindini ajrataman.'], ['쓰레기통이 어디예요?', 'Axlat qutisi qayerda?']],
      sentences: [['쓰레기를 버려요', ['쓰레기를', '버려요'], 'Chiqindini tashlayman.'], ['쓰레기를 분리수거해요', ['쓰레기를', '분리수거해요'], 'Chiqindini ajrataman.']],
      dialog: [['A', '쓰레기통이 어디예요?', 'Axlat qutisi qayerda?'], ['B', '저기 있어요', 'U yerda.'], ['A', '분리수거해요', 'Chiqindini ajrating.']],
      writing: [['Yozing: Chiqindini tashlayman.', ['쓰레기를 버려요']], ['Yozing: Chiqindini ajrataman.', ['쓰레기를 분리수거해요']]],
    }),
    mk({
      id: 'ko.u50l3', titleUz: 'Toza va iflos', canDoUz: 'toza-ifloslikni ayta olasiz: 깨끗해요, 더러워요, 청소 도구', minutes: 8,
      blocks: [{ title: 'Tozalik', body: ['깨끗하다 → 깨끗해요 (toza), 더럽다 → 더러워요 (iflos), 청소기 (changyutgich), 걸레 (lattа), 빗자루 (supurgi), 세제 (yuvish vositasi), 물 (suv), 비누.', 'Qolip: 방이 깨끗해요 (xona toza). 화장실이 더러워요 (hojatxona iflos).'] }],
      cards: [['깨끗해요', 'toza'], ['더러워요', 'iflos'], ['청소기', 'changyutgich'], ['걸레', 'latta'], ['빗자루', 'supurgi'], ['세제', 'yuvish vositasi'], ['방이 깨끗해요', 'Xona toza.'], ['화장실이 더러워요', 'Hojatxona iflos.'], ['청소기를 써요', 'Changyutgich ishlataman.']],
      sentences: [['방이 깨끗해요', ['방이', '깨끗해요'], 'Xona toza.'], ['화장실이 더러워요', ['화장실이', '더러워요'], 'Hojatxona iflos.']],
      dialog: [['A', '방이 어때요?', 'Xona qanday?'], ['B', '방이 깨끗해요', 'Xona toza.'], ['A', '화장실이 더러워요?', 'Hojatxona iflosmi?']],
      writing: [['Yozing: Xona toza.', ['방이 깨끗해요']], ['Yozing: Hojatxona iflos.', ['화장실이 더러워요']]],
    }),
  ],
};
