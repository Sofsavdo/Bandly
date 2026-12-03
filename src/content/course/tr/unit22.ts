import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT22: LangModule = {
  id: 'tr.u22', titleUz: '22-unit: Qayerdan, qayerga, kim bilan', descUz: 'Kelishiklar: -den (dan), -e (ga), -de (da), -i (ni) va ile (bilan).',
  lessons: [
    mk({
      id: 'tr.u22l1', titleUz: 'Qayerdan? -den / -dan', canDoUz: 'qayerdan kelayotganingizni va qachondan beri ekanini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Ayrılma hali: -den / -dan / -ten / -tan', body: ['Nereden? — Qayerdan? İşten geliyorum — Ishdan kelyapman. Evden çıkıyorum — Uydan chiqyapman (çıkmak — chiqmoq).', 'Jarangsiz undoshdan keyin -ten/-tan: iş → işten, market → marketten, Taşkent → Taşkent\'ten.', 'Vaqt: saat beşten sonra — soat beshdan keyin, -den beri — …dan beri: iki yıldan beri — ikki yildan beri.'] }, { title: 'Bilasizmi?', body: ['Turkcha kelishiklar o‘zbekchaga juda o‘xshaydi: -den = -dan, -e = -ga, -de = -da, -i = -ni. Gap tartibi ham bir xil: Evden işe gidiyorum — Uydan ishga ketyapman.'] }],
      cards: [['nereden', 'qayerdan'], ['Nereden geliyorsun?', 'Qayerdan kelyapsan?'], ['İşten geliyorum.', 'Ishdan kelyapman.'], ['çıkmak', 'chiqmoq'], ['Evden çıkıyorum.', 'Uydan chiqyapman.'], ['Taşkent\'ten', 'Toshkentdan'], ['-den beri', '…dan beri'], ['İki yıldan beri buradayım.', 'Ikki yildan beri shu yerdaman.'], ['saat beşten sonra', 'soat beshdan keyin'], ['Ben Taşkent\'ten geldim.', 'Men Toshkentdan keldim.'], ['havalimanından', 'aeroportdan']],
      sentences: [['İşten geliyorum.', ['İşten', 'geliyorum.'], 'Ishdan kelyapman.'], ['İki yıldan beri buradayım.', ['İki', 'yıldan', 'beri', 'buradayım.'], 'Ikki yildan beri shu yerdaman.']],
      dialog: [['A', 'Nereden geliyorsun?', 'Qayerdan kelyapsan?'], ['B', 'İşten geliyorum. Çok yorgunum.', 'Ishdan kelyapman. Juda charchaganman.'], ['A', 'Ne zamandan beri bu işte çalışıyorsun?', 'Qachondan beri bu ishda ishlaysan?'], ['B', 'İki yıldan beri.', 'Ikki yildan beri.']],
      writing: [['Turkcha «Ishdan kelyapman» deb yozing', 'İşten geliyorum'], ['Turkcha «Ikki yildan beri shu yerdaman» deb yozing', 'İki yıldan beri buradayım'], ['Turkcha «qayerdan» deb yozing', 'nereden']],
    }),
    mk({
      id: 'tr.u22l2', titleUz: 'Kimni? Nimani? -i va -e', canDoUz: 'tushum (-i) va jo‘nalish (-e) kelishiklarini to‘g‘ri ishlata olasiz', minutes: 9,
      blocks: [{ title: 'Belirtme (-ı) va yönelme (-e) hali', body: ['-ı/-i/-u/-ü — aniq narsa («…ni»): Kitabı okudum — Kitobni o‘qidim. Seni seviyorum — Seni yaxshi ko‘raman. Aniq bo‘lmasa qo‘shimchasiz: Kitap okudum — Kitob o‘qidim.', '-e/-a — kimga, qayerga: Anneme telefon ettim — Onamga qo‘ng‘iroq qildim. Ali\'ye mesaj attım — Aliga xabar yubordim.', 'Olmoshlar: beni (meni), seni (seni), onu (uni); bana (menga), sana (senga), ona (unga).'] }],
      cards: [['beni', 'meni'], ['seni', 'seni'], ['onu', 'uni'], ['ona', 'unga'], ['Kitabı okudum.', 'Kitobni o‘qidim.'], ['Seni seviyorum.', 'Seni yaxshi ko‘raman.'], ['telefon etmek', 'qo‘ng‘iroq qilmoq'], ['mesaj atmak', 'xabar yubormoq'], ['Anneme telefon ettim.', 'Onamga qo‘ng‘iroq qildim.'], ['Ali\'ye mesaj attım.', 'Aliga xabar yubordim.'], ['Onu tanıyor musun?', 'Uni taniysanmi?'], ['tanımak', 'tanimoq'], ['Beni bekle.', 'Meni kut.']],
      sentences: [['Anneme telefon ettim.', ['Anneme', 'telefon', 'ettim.'], 'Onamga qo‘ng‘iroq qildim.'], ['Onu tanıyor musun?', ['Onu', 'tanıyor', 'musun?'], 'Uni taniysanmi?']],
      dialog: [['A', 'Mehmet\'i tanıyor musun?', 'Mehmetni taniysanmi?'], ['B', 'Evet, onu tanıyorum. Dün ona mesaj attım.', 'Ha, uni taniyman. Kecha unga xabar yubordim.'], ['A', 'Ne zaman geliyor?', 'Qachon keladi?'], ['B', 'Bilmiyorum. Beni bekle, ona telefon edeceğim.', 'Bilmayman. Meni kut, unga qo‘ng‘iroq qilaman.']],
      writing: [['Turkcha «Onamga qo‘ng‘iroq qildim» deb yozing', 'Anneme telefon ettim'], ['Turkcha «Uni taniysanmi» deb yozing', 'Onu tanıyor musun'], ['Turkcha «meni» deb yozing', 'beni'], ['Turkcha «unga» deb yozing', 'ona']],
    }),
    mk({
      id: 'tr.u22l3', titleUz: 'Kim bilan? ile', canDoUz: 'kim bilan va nima bilan biror ish qilishingizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'ile / -le / -la', body: ['ile — bilan: Ali ile — Ali bilan. Qisqa shakli qo‘shimcha: Ali\'yle, arkadaşımla (do‘stim bilan), kalemle (ruchka bilan).', 'Olmoshlar: benimle — men bilan, seninle — sen bilan, onunla — u bilan, bizimle — biz bilan.', 'Kiminle? — Kim bilan? Kiminle yaşıyorsun? — Kim bilan yashaysan? yalnız — yolg‘iz.'] }],
      cards: [['ile', 'bilan'], ['kiminle', 'kim bilan'], ['benimle', 'men bilan'], ['seninle', 'sen bilan'], ['onunla', 'u bilan'], ['arkadaşımla', 'do‘stim bilan'], ['yalnız', 'yolg‘iz'], ['Kiminle yaşıyorsun?', 'Kim bilan yashaysan?'], ['Arkadaşımla yaşıyorum.', 'Do‘stim bilan yashayman.'], ['Benimle gelir misin?', 'Men bilan kelasanmi?'], ['Kalemle yazın.', 'Ruchka bilan yozing.'], ['yazmak', 'yozmoq']],
      sentences: [['Arkadaşımla yaşıyorum.', ['Arkadaşımla', 'yaşıyorum.'], 'Do‘stim bilan yashayman.'], ['Benimle gelir misin?', ['Benimle', 'gelir', 'misin?'], 'Men bilan kelasanmi?']],
      dialog: [['A', 'Kiminle yaşıyorsun?', 'Kim bilan yashaysan?'], ['B', 'İki arkadaşımla yaşıyorum. Sen?', 'Ikki do‘stim bilan yashayman. Sen-chi?'], ['A', 'Ben yalnız yaşıyorum.', 'Men yolg‘iz yashayman.'], ['B', 'Yarın benimle markete gelir misin?', 'Ertaga men bilan marketga kelasanmi?']],
      writing: [['Turkcha «Do‘stim bilan yashayman» deb yozing', 'Arkadaşımla yaşıyorum'], ['Turkcha «Men bilan kelasanmi» deb yozing', 'Benimle gelir misin'], ['Turkcha «yolg‘iz» deb yozing', 'yalnız']],
    }),
  ],
};
