import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT25: LangModule = {
  id: 'tr.u25', titleUz: '25-unit: O‘tmishni hikoya qilish', descUz: 'O‘tgan davomli zamon (-iyordu), eshitilgan o‘tgan zamon (-miş) va «edi» (-di).',
  lessons: [
    mk({
      id: 'tr.u25l1', titleUz: '…yotgan edim: -iyordum', canDoUz: 'o‘tmishda davom etgan ishni ayta olasiz: Televizyon izliyordum', minutes: 9,
      blocks: [{ title: '-(ı)yordu', body: ['-iyor + du + shaxs: izliyordum (tomosha qilayotgan edim), çalışıyordun, yağıyordu, gidiyorduk.', 'Ko‘pincha boshqa voqea bilan: Sen aradığında yemek yiyordum — Sen qo‘ng‘iroq qilganingda ovqat yeyayotgan edim.', 'izlemek — tomosha qilmoq, televizyon izlemek — televizor ko‘rmoq.'] }, { title: 'Bilasizmi?', body: ['Turk ertaklari «Bir varmış, bir yokmuş» deb boshlanadi — o‘zbekcha «Bor ekan, yo‘q ekan» bilan aynan bir xil! Bu -miş shaklining eng mashhur misoli.'] }],
      cards: [['izlemek', 'tomosha qilmoq'], ['izliyordum', 'tomosha qilayotgan edim'], ['yiyordum', 'yeyayotgan edim'], ['yağıyordu', 'yog‘ayotgan edi'], ['çalışıyordun', 'ishlayotgan eding'], ['Dün akşam ne yapıyordun?', 'Kecha kechqurun nima qilayotgan eding?'], ['Televizyon izliyordum.', 'Televizor ko‘rayotgan edim.'], ['Dün yağmur yağıyordu.', 'Kecha yomg‘ir yog‘ayotgan edi.'], ['aradığında', 'qo‘ng‘iroq qilganingda'], ['Sen aradığında yemek yiyordum.', 'Sen qo‘ng‘iroq qilganingda ovqat yeyayotgan edim.'], ['uyuyordum', 'uxlayotgan edim']],
      sentences: [['Televizyon izliyordum.', ['Televizyon', 'izliyordum.'], 'Televizor ko‘rayotgan edim.'], ['Dün yağmur yağıyordu.', ['Dün', 'yağmur', 'yağıyordu.'], 'Kecha yomg‘ir yog‘ayotgan edi.']],
      dialog: [['A', 'Dün akşam seni aradım. Neredeydin?', 'Kecha kechqurun senga qo‘ng‘iroq qildim. Qayerda eding?'], ['B', 'Evdeydim. Uyuyordum.', 'Uyda edim. Uxlayotgan edim.'], ['A', 'Saat sekizde mi?', 'Soat sakkizdami?'], ['B', 'Evet, çok yorgundum.', 'Ha, juda charchagan edim.']],
      writing: [['Turkcha «Televizor ko‘rayotgan edim» deb yozing', 'Televizyon izliyordum'], ['Turkcha «Kecha yomg‘ir yog‘ayotgan edi» deb yozing', 'Dün yağmur yağıyordu'], ['Turkcha «tomosha qilmoq» deb yozing', 'izlemek']],
    }),
    mk({
      id: 'tr.u25l2', titleUz: '…di: -dı (ot va sifat bilan)', canDoUz: 'o‘tmishdagi holatni ayta olasiz: Evdeydim, Hava soğuktu', minutes: 9,
      blocks: [{ title: 'idi: -(y)dı', body: ['Ot/sifat + (y)dı + shaxs: evde → evdeydim (uyda edim), yorgun → yorgundum (charchagan edim), soğuk → soğuktu (sovuq edi).', 'Savol: Neredeydin? — Qayerda eding? Hasta mıydın? — Kasalmiding?', 'Inkor: değildi — emas edi: Ev pahalı değildi — Uy qimmat emas edi.'] }],
      cards: [['evdeydim', 'uyda edim'], ['neredeydin', 'qayerda eding'], ['yorgundum', 'charchagan edim'], ['soğuktu', 'sovuq edi'], ['güzeldi', 'chiroyli edi'], ['değildi', 'emas edi'], ['Hava çok soğuktu.', 'Havo juda sovuq edi.'], ['Film güzeldi.', 'Film yaxshi edi.'], ['Ev pahalı değildi.', 'Uy qimmat emas edi.'], ['çocukken', 'bolaligimda'], ['Çocukken köyde yaşıyordum.', 'Bolaligimda qishloqda yashardim.'], ['köy', 'qishloq'], ['otel', 'mehmonxona']],
      sentences: [['Hava çok soğuktu.', ['Hava', 'çok', 'soğuktu.'], 'Havo juda sovuq edi.'], ['Çocukken köyde yaşıyordum.', ['Çocukken', 'köyde', 'yaşıyordum.'], 'Bolaligimda qishloqda yashardim.']],
      dialog: [['A', 'Tatil nasıldı?', 'Ta’til qanday o‘tdi?'], ['B', 'Çok güzeldi ama hava soğuktu.', 'Juda yaxshi edi, lekin havo sovuq edi.'], ['A', 'Otel pahalı mıydı?', 'Mehmonxona qimmatmidi?'], ['B', 'Hayır, pahalı değildi.', 'Yo‘q, qimmat emas edi.']],
      writing: [['Turkcha «Havo juda sovuq edi» deb yozing', 'Hava çok soğuktu'], ['Turkcha «Bolaligimda qishloqda yashardim» deb yozing', 'Çocukken köyde yaşıyordum'], ['Turkcha «qishloq» deb yozing', 'köy']],
    }),
    mk({
      id: 'tr.u25l3', titleUz: 'Eshitdim: -miş', canDoUz: 'boshqalardan eshitgan yangiligingizni ayta olasiz: Ali hastaymış', minutes: 9,
      blocks: [{ title: '-mış / -miş', body: ['Eshitilgan yoki keyin bilingan o‘tgan zamon: Ali hastaymış — Ali kasal ekan (eshitdim). Ahmet Bey gelmiş — Ahmet janob kelibdi.', 'Fe’l + miş: gelmiş (kelibdi), gitmiş (ketibdi), evlenmiş (uylanibdi). Ot + (y)mış: hastaymış (kasal ekan).', 'duydum ki — eshitdimki: Duydum ki yeni bir iş bulmuşsun — Eshitdimki, yangi ish topibsan (bulmak — topmoq).'] }],
      cards: [['gelmiş', 'kelibdi'], ['gitmiş', 'ketibdi'], ['Ali hastaymış.', 'Ali kasal ekan.'], ['duymak', 'eshitmoq'], ['duydum', 'eshitdim'], ['bulmak', 'topmoq'], ['bulmuşsun', 'topibsan'], ['evlenmek', 'uylanmoq, turmushga chiqmoq'], ['evlenmiş', 'uylanibdi'], ['Mehmet evlenmiş.', 'Mehmet uylanibdi.'], ['Gerçekten mi?', 'Rostdanmi?']],
      sentences: [['Ali hastaymış.', ['Ali', 'hastaymış.'], 'Ali kasal ekan.'], ['Mehmet evlenmiş.', ['Mehmet', 'evlenmiş.'], 'Mehmet uylanibdi.']],
      dialog: [['A', 'Duydun mu? Mehmet evlenmiş.', 'Eshitdingmi? Mehmet uylanibdi.'], ['B', 'Gerçekten mi? Ne zaman?', 'Rostdanmi? Qachon?'], ['A', 'Geçen hafta. Yeni bir iş de bulmuş.', 'O‘tgan hafta. Yangi ish ham topibdi.'], ['B', 'Harika!', 'Ajoyib!']],
      writing: [['Turkcha «Ali kasal ekan» deb yozing', 'Ali hastaymış'], ['Turkcha «Mehmet uylanibdi» deb yozing', 'Mehmet evlenmiş'], ['Turkcha «eshitmoq» deb yozing', 'duymak']],
    }),
  ],
};
