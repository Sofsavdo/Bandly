import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT41: LangModule = {
  id: 'tr.u41', titleUz: '41-unit: Vaqt bog‘lovchilari', descUz: '-ken (…yotganda), -ince (…gach), -dikçe (…gan sari), -ene kadar (…guncha).',
  lessons: [
    mk({
      id: 'tr.u41l1', titleUz: '…yotganda: -ken', canDoUz: 'bir vaqtda bo‘lgan ikki ishni ayta olasiz', minutes: 9,
      blocks: [{ title: '-ken', body: ['Hozirgi-kelasi zamon shakli + -ken: yürür → yürürken (yurib ketayotganda), çalışır → çalışırken (ishlayotganda). Ot bilan: çocuk → çocukken (bolaligimda).', 'Yolda yürürken telefon çaldı — Yo‘lda ketayotganimda telefon jiringladi.'] }, { title: 'Bilasizmi?', body: ['-ken qo‘shimchasi o‘zbekchadagi «…yotganda» yoki «…ekanida» ga juda o‘xshaydi va unli uyg‘unligiga bo‘ysunmaydi: har doim -ken bo‘lib qoladi (yürürken, okurken, çocukken). Bu turk grammatikasidagi kam uchraydigan istisnolardan biri.'] }],
      cards: [['düşmek', 'tushib ketmoq'], ['yürürken', 'yurib ketayotganda'], ['Yolda yürürken telefon çaldı.', 'Yo‘lda ketayotganimda telefon jiringladi.'], ['çocukken', 'bolaligimda'], ['köy', 'qishloq'], ['Çocukken köyde yaşıyordum.', 'Bolaligimda qishloqda yashardim.'], ['yemek yaparken', 'ovqat pishirayotganda'], ['Ben yemek yaparken o televizyon izliyordu.', 'Men ovqat pishirayotganimda u televizor ko‘rayotgan edi.'], ['çalışırken', 'ishlayotganda'], ['Çalışırken müzik dinlerim.', 'Ishlayotganimda musiqa tinglayman.'], ['araba kullanırken', 'mashina haydayotganda'], ['Araba kullanırken telefonla konuşma.', 'Mashina haydayotganda telefonda gaplashma.']],
      sentences: [['Çocukken köyde yaşıyordum.', ['Çocukken', 'köyde', 'yaşıyordum.'], 'Bolaligimda qishloqda yashardim.'], ['Çalışırken müzik dinlerim.', ['Çalışırken', 'müzik', 'dinlerim.'], 'Ishlayotganimda musiqa tinglayman.']],
      dialog: [['A', 'Dün ne oldu?', 'Kecha nima bo‘ldi?'], ['B', 'Yolda yürürken telefonum düştü.', 'Yo‘lda ketayotganimda telefonim tushib ketdi.'], ['A', 'Kırıldı mı?', 'Sindimi?'], ['B', 'Hayır, bir şey olmadı.', 'Yo‘q, hech narsa bo‘lmadi.']],
      writing: [['Turkcha «Bolaligimda qishloqda yashardim» deb yozing', 'Çocukken köyde yaşıyordum'], ['Turkcha «Ishlayotganimda musiqa tinglayman» deb yozing', 'Çalışırken müzik dinlerim']],
    }),
    mk({
      id: 'tr.u41l2', titleUz: '…gach: -ince', canDoUz: 'bir ish tugagach boshqasi boshlanishini ayta olasiz', minutes: 9,
      blocks: [{ title: '-ınca / -ince / -unca / -ünce', body: ['Fe’l o‘zagi + -ince: gel → gelince (kelgach), duy → duyunca (eshitgach), bit → bitince (tugagach).', 'Eve gelince seni ararım — Uyga kelgach senga qo‘ng‘iroq qilaman. Haberi duyunca çok sevindim — Xabarni eshitib juda xursand bo‘ldim.'] }],
      cards: [['gelince', 'kelgach'], ['Eve gelince seni ararım.', 'Uyga kelgach senga qo‘ng‘iroq qilaman.'], ['duyunca', 'eshitgach'], ['sevinmek', 'xursand bo‘lmoq'], ['Haberi duyunca çok sevindim.', 'Xabarni eshitib juda xursand bo‘ldim.'], ['durmak', 'to‘xtamoq'], ['Yağmur durunca çıkarız.', 'Yomg‘ir to‘xtagach chiqamiz.'], ['bitince', 'tugagach'], ['İş bitince eve gidiyorum.', 'Ish tugagach uyga ketaman.'], ['görünce', 'ko‘rgach'], ['Seni görünce tanımadım.', 'Seni ko‘rib tanimadim.']],
      sentences: [['Eve gelince seni ararım.', ['Eve', 'gelince', 'seni', 'ararım.'], 'Uyga kelgach senga qo‘ng‘iroq qilaman.'], ['Yağmur durunca çıkarız.', ['Yağmur', 'durunca', 'çıkarız.'], 'Yomg‘ir to‘xtagach chiqamiz.']],
      dialog: [['A', 'Akşam görüşelim mi?', 'Kechqurun ko‘rishamizmi?'], ['B', 'Olur. İş bitince seni ararım.', 'Mayli. Ish tugagach senga qo‘ng‘iroq qilaman.'], ['A', 'Yağmur yağarsa?', 'Yomg‘ir yog‘sa-chi?'], ['B', 'Yağmur durunca çıkarız.', 'Yomg‘ir to‘xtagach chiqamiz.']],
      writing: [['Turkcha «Uyga kelgach senga qo‘ng‘iroq qilaman» deb yozing', 'Eve gelince seni ararım'], ['Turkcha «Yomg‘ir to‘xtagach chiqamiz» deb yozing', 'Yağmur durunca çıkarız']],
    }),
    mk({
      id: 'tr.u41l3', titleUz: '…gan sari va …guncha: -dikçe, -ene kadar', canDoUz: 'jarayon va chegara vaqtni ayta olasiz', minutes: 9,
      blocks: [{ title: '-dıkça va -e kadar', body: ['-dıkça/-dikçe = “…gan sari”: konuştukça (gapirgan sari), okudukça (o‘qigan sari).', '-(y)ene kadar = “…guncha”: sen gelene kadar (sen kelguncha), iş bitene kadar (ish tugaguncha). Ot bilan: sabaha kadar (tonggacha).'] }],
      cards: [['konuştukça', 'gapirgan sari'], ['kolaylaşmak', 'osonlashmoq'], ['Türkçe konuştukça kolaylaşıyor.', 'Turkcha gapirgan sari osonlashyapti.'], ['okudukça', 'o‘qigan sari'], ['Okudukça daha çok öğreniyorum.', 'O‘qigan sari ko‘proq o‘rganyapman.'], ['gelene kadar', 'kelguncha'], ['Sen gelene kadar bekleyeceğim.', 'Sen kelguncha kutaman.'], ['bitene kadar', 'tugaguncha'], ['İş bitene kadar buradayım.', 'Ish tugaguncha shu yerdaman.'], ['sabaha kadar', 'tonggacha'], ['zamanla', 'vaqt o‘tishi bilan']],
      sentences: [['Sen gelene kadar bekleyeceğim.', ['Sen', 'gelene', 'kadar', 'bekleyeceğim.'], 'Sen kelguncha kutaman.'], ['Türkçe konuştukça kolaylaşıyor.', ['Türkçe', 'konuştukça', 'kolaylaşıyor.'], 'Turkcha gapirgan sari osonlashyapti.']],
      dialog: [['A', 'Türkçe zor mu?', 'Turk tili qiyinmi?'], ['B', 'Başta zordu ama konuştukça kolaylaşıyor.', 'Boshida qiyin edi, lekin gapirgan sari osonlashyapti.'], ['A', 'Ben de okudukça daha çok öğreniyorum.', 'Men ham o‘qigan sari ko‘proq o‘rganyapman.'], ['B', 'Zamanla daha iyi olacak.', 'Vaqt o‘tishi bilan yanada yaxshi bo‘ladi.']],
      writing: [['Turkcha «Sen kelguncha kutaman» deb yozing', 'Sen gelene kadar bekleyeceğim'], ['Turkcha «Turkcha gapirgan sari osonlashyapti» deb yozing', 'Türkçe konuştukça kolaylaşıyor']],
    }),
  ],
};
