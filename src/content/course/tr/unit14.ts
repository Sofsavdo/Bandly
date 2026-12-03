import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT14: LangModule = {
  id: 'tr.u14', titleUz: '14-unit: Kecha nima qildingiz?', descUz: 'O‘tgan zamon -dı: «gittim, geldim», savol va inkor.',
  lessons: [
    mk({
      id: 'tr.u14l1', titleUz: 'O‘tgan zamon: -dım', canDoUz: 'kecha nima qilganingizni ayta olasiz: Dün markete gittim', minutes: 9,
      blocks: [{ title: 'Geçmiş zaman: -dı + m', body: ['Negiz + dı/di/du/dü + m = «…dim»: gel → geldim (keldim), al → aldım (oldim), uyu → uyudum (uxladim). O‘zbekchadagi -dim ga juda o‘xshaydi!', 'Jarangsiz undoshdan (p, ç, t, k, s, ş, h, f) keyin -tı/-ti: git → gittim (bordim), iç → içtim (ichdim), çalış → çalıştım (ishladim).', 'dün akşam — kecha kechqurun, geçen hafta — o‘tgan hafta. Ne yaptın? — Nima qilding?'] }, { title: 'Bilasizmi?', body: ['Turkcha o‘tgan zamon -dı o‘zbekchadagi -di bilan deyarli bir xil: geldim — keldim, aldım — oldim, gördüm — ko‘rdim. Bu ikki til qardosh ekanining yaqqol isboti.'] }],
      cards: [['gittim', 'bordim'], ['geldim', 'keldim'], ['yedim', 'yedim'], ['içtim', 'ichdim'], ['çalıştım', 'ishladim'], ['uyudum', 'uxladim'], ['aldım', 'oldim'], ['döndüm', 'qaytdim'], ['dün akşam', 'kecha kechqurun'], ['geçen hafta', 'o‘tgan hafta'], ['Ne yaptın?', 'Nima qilding?'], ['Dün markete gittim.', 'Kecha marketga bordim.']],
      sentences: [['Dün markete gittim.', ['Dün', 'markete', 'gittim.'], 'Kecha marketga bordim.'], ['Geçen hafta çok çalıştım.', ['Geçen', 'hafta', 'çok', 'çalıştım.'], 'O‘tgan hafta ko‘p ishladim.']],
      dialog: [['A', 'Dün ne yaptın?', 'Kecha nima qilding?'], ['B', 'Markete gittim. Ekmek ve süt aldım.', 'Marketga bordim. Non va sut oldim.'], ['A', 'Sonra?', 'Keyin-chi?'], ['B', 'Sonra eve döndüm.', 'Keyin uyga qaytdim.']],
      writing: [['Turkcha «Kecha marketga bordim» deb yozing', 'Dün markete gittim'], ['Turkcha «O‘tgan hafta ko‘p ishladim» deb yozing', 'Geçen hafta çok çalıştım'], ['Turkcha «keldim» deb yozing', 'geldim'], ['Turkcha «oldim» deb yozing', 'aldım']],
    }),
    mk({
      id: 'tr.u14l2', titleUz: 'Qachon keldingiz?', canDoUz: 'o‘tgan zamonni barcha shaxslarda ishlata olasiz va «qachon?» deb so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Shaxslar va savol', body: ['geldim (keldim), geldin (kelding), geldi (keldi), geldik (keldik), geldiniz (keldingiz), geldiler (keldilar).', 'Savol: geldi mi? — keldimi? Ne zaman geldiniz? — Qachon keldingiz?', 'yıl — yil, önce — oldin: İki yıl önce geldim — Ikki yil oldin keldim. Türkiye\'ye — Turkiyaga.'] }],
      cards: [['geldin', 'kelding'], ['geldi', 'keldi'], ['geldik', 'keldik'], ['geldiniz', 'keldingiz'], ['geldiler', 'keldilar'], ['ne zaman', 'qachon'], ['yıl', 'yil'], ['Ne zaman geldiniz?', 'Qachon keldingiz?'], ['Türkiye\'ye ne zaman geldiniz?', 'Turkiyaga qachon keldingiz?'], ['İki yıl önce geldim.', 'Ikki yil oldin keldim.'], ['Geldi mi?', 'Keldimi?']],
      sentences: [['İki yıl önce geldim.', ['İki', 'yıl', 'önce', 'geldim.'], 'Ikki yil oldin keldim.'], ['Ne zaman geldiniz?', ['Ne', 'zaman', 'geldiniz?'], 'Qachon keldingiz?']],
      dialog: [['A', 'Türkiye\'ye ne zaman geldiniz?', 'Turkiyaga qachon keldingiz?'], ['B', 'Bir yıl önce geldim.', 'Bir yil oldin keldim.'], ['A', 'Eşiniz de geldi mi?', 'Turmush o‘rtog‘ingiz ham keldimi?'], ['B', 'Hayır, eşim Özbekistan\'da.', 'Yo‘q, turmush o‘rtog‘im O‘zbekistonda.']],
      writing: [['Turkcha «Ikki yil oldin keldim» deb yozing', 'İki yıl önce geldim'], ['Turkcha «Qachon keldingiz» deb yozing', 'Ne zaman geldiniz'], ['Turkcha «qachon» deb yozing', 'ne zaman']],
    }),
    mk({
      id: 'tr.u14l3', titleUz: 'Dam olish kunlari', canDoUz: 'dam olish kunlarini qanday o‘tkazganingizni aytib bera olasiz; inkor shaklini ishlata olasiz', minutes: 9,
      blocks: [{ title: 'Inkor: -medi', body: ['Inkor: negiz + me/ma + di: gitmedim — bormadim, görmedim — ko‘rmadim, gelmedi — kelmadi.', 'görmek — ko‘rmoq: gördüm — ko‘rdim. sinema — kinoteatr, film — film.', 'kalmak — qolmoq: Evde kaldım — Uyda qoldim. Hafta sonu ne yaptın? — Dam olish kunlari nima qilding?'] }],
      cards: [['gitmedim', 'bormadim'], ['görmek', 'ko‘rmoq'], ['gördüm', 'ko‘rdim'], ['görmedim', 'ko‘rmadim'], ['film', 'film'], ['sinema', 'kinoteatr'], ['kalmak', 'qolmoq'], ['Evde kaldım.', 'Uyda qoldim.'], ['Hafta sonu ne yaptın?', 'Dam olish kunlari nima qilding?'], ['Sinemaya gittim.', 'Kinoga bordim.'], ['Bugün işe gitmedim.', 'Bugun ishga bormadim.']],
      sentences: [['Hafta sonu sinemaya gittim.', ['Hafta', 'sonu', 'sinemaya', 'gittim.'], 'Dam olish kunlari kinoga bordim.'], ['Bugün işe gitmedim.', ['Bugün', 'işe', 'gitmedim.'], 'Bugun ishga bormadim.']],
      dialog: [['A', 'Hafta sonu ne yaptın?', 'Dam olish kunlari nima qilding?'], ['B', 'Evde kaldım. Sen?', 'Uyda qoldim. Sen-chi?'], ['A', 'Sinemaya gittim. Güzel bir film gördüm.', 'Kinoga bordim. Yaxshi bir film ko‘rdim.'], ['B', 'Güzel!', 'Zo‘r!']],
      writing: [['Turkcha «Dam olish kunlari kinoga bordim» deb yozing', 'Hafta sonu sinemaya gittim'], ['Turkcha «Bugun ishga bormadim» deb yozing', 'Bugün işe gitmedim'], ['Turkcha «ko‘rdim» deb yozing', 'gördüm']],
    }),
  ],
};
