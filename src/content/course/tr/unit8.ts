import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT8: LangModule = {
  id: 'tr.u8', titleUz: '8-unit: Vaqt va kun tartibi', descUz: 'Soat, hafta kunlari va kundalik tartib.',
  lessons: [
    mk({
      id: 'tr.u8l1', titleUz: 'Soat necha?', canDoUz: 'soatni ayta olasiz va biror ish soat nechada bo‘lishini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Saat kaç?', body: ['Saat kaç? — Soat necha? Saat üç — Soat uch. buçuk — yarim: Saat iki buçuk — Soat ikki yarim.', 'Saat kaçta? — Soat nechada? Javob: saat sekizde (sakkizda) — -de/-da qo‘shimchasi bilan.', 'sabah — ertalab, öğle — tush, akşam — kechqurun. dakika — daqiqa, çeyrek — chorak.'] }, { title: 'Bilasizmi?', body: ['«Pazar» so‘zi turkchada ham «yakshanba», ham «bozor» degani: qadimda yakshanba bozor kuni bo‘lgan. «Cuma» (juma) esa o‘zbekchadagi «juma» bilan bir xil.'] }],
      cards: [['saat', 'soat'], ['Saat kaç?', 'Soat necha?'], ['Saat üç.', 'Soat uch.'], ['buçuk', 'yarim'], ['Saat iki buçuk.', 'Soat ikki yarim.'], ['çeyrek', 'chorak'], ['dakika', 'daqiqa'], ['Saat kaçta?', 'Soat nechada?'], ['Saat sekizde.', 'Soat sakkizda.'], ['sabah', 'ertalab'], ['öğle', 'tush'], ['akşam', 'kechqurun']],
      sentences: [['Saat iki buçuk.', ['Saat', 'iki', 'buçuk.'], 'Soat ikki yarim.'], ['Sabah saat sekizde kalkıyorum.', ['Sabah', 'saat', 'sekizde', 'kalkıyorum.'], 'Ertalab soat sakkizda turaman.']],
      dialog: [['A', 'Saat kaç?', 'Soat necha?'], ['B', 'Saat dokuz buçuk.', 'Soat to‘qqiz yarim.'], ['A', 'İşe saat kaçta gidiyorsun?', 'Ishga soat nechada ketasan?'], ['B', 'Saat onda.', 'Soat o‘nda.']],
      writing: [['Turkcha «Soat ikki yarim» deb yozing', 'Saat iki buçuk'], ['Turkcha «Ertalab soat sakkizda turaman» deb yozing', 'Sabah saat sekizde kalkıyorum'], ['Turkcha «Soat necha?» deb yozing', 'Saat kaç']],
    }),
    mk({
      id: 'tr.u8l2', titleUz: 'Hafta kunlari', canDoUz: 'hafta kunlarini ayta olasiz: bugün, yarın, dün', minutes: 9,
      blocks: [{ title: 'Günler', body: ['pazartesi (dushanba), salı (seshanba), çarşamba (chorshanba), perşembe (payshanba), cuma (juma), cumartesi (shanba), pazar (yakshanba).', 'Gap ichida kun nomlari kichik harf bilan yoziladi. bugün — bugun, yarın — ertaga, dün — kecha.', 'Bugün hangi gün? — Bugun qaysi kun? hafta sonu — dam olish kunlari.'] }],
      cards: [['pazartesi', 'dushanba'], ['salı', 'seshanba'], ['çarşamba', 'chorshanba'], ['perşembe', 'payshanba'], ['cuma', 'juma'], ['cumartesi', 'shanba'], ['pazar', 'yakshanba'], ['hafta', 'hafta'], ['hafta sonu', 'dam olish kunlari'], ['yarın', 'ertaga'], ['dün', 'kecha'], ['Bugün hangi gün?', 'Bugun qaysi kun?']],
      sentences: [['Bugün pazartesi.', ['Bugün', 'pazartesi.'], 'Bugun dushanba.'], ['Yarın cuma.', ['Yarın', 'cuma.'], 'Ertaga juma.']],
      dialog: [['A', 'Bugün hangi gün?', 'Bugun qaysi kun?'], ['B', 'Bugün çarşamba.', 'Bugun chorshanba.'], ['A', 'Cuma çalışıyor musun?', 'Juma kuni ishlaysanmi?'], ['B', 'Evet, cuma ve cumartesi çalışıyorum.', 'Ha, juma va shanba ishlayman.']],
      writing: [['Turkcha «Bugun dushanba» deb yozing', 'Bugün pazartesi'], ['Turkcha «Ertaga juma» deb yozing', 'Yarın cuma'], ['Turkcha «ertaga» deb yozing', 'yarın'], ['Turkcha «juma» deb yozing', 'cuma']],
    }),
    mk({
      id: 'tr.u8l3', titleUz: 'Kun tartibi', canDoUz: 'kundalik tartibingizni ketma-ket aytib bera olasiz', minutes: 9,
      blocks: [{ title: 'Günlük program', body: ['her gün — har kuni, önce — oldin, sonra — keyin.', 'kahvaltı — nonushta: Kahvaltı yapıyorum — Nonushta qilyapman. öğle yemeği — tushlik, akşam yemeği — kechki ovqat.', 'uyumak — uxlamoq, dönmek — qaytmoq: Eve dönüyorum — Uyga qaytaman.'] }],
      cards: [['her gün', 'har kuni'], ['önce', 'oldin'], ['sonra', 'keyin'], ['kahvaltı', 'nonushta'], ['Kahvaltı yapıyorum.', 'Nonushta qilyapman.'], ['öğle yemeği', 'tushlik'], ['akşam yemeği', 'kechki ovqat'], ['uyumak', 'uxlamoq'], ['Saat on birde uyuyorum.', 'Soat o‘n birda uxlayman.'], ['dönmek', 'qaytmoq'], ['Eve dönüyorum.', 'Uyga qaytaman.']],
      sentences: [['Her gün kahvaltı yapıyorum.', ['Her', 'gün', 'kahvaltı', 'yapıyorum.'], 'Har kuni nonushta qilaman.'], ['Sonra işe gidiyorum.', ['Sonra', 'işe', 'gidiyorum.'], 'Keyin ishga ketaman.']],
      dialog: [['A', 'Sabah ne yapıyorsun?', 'Ertalab nima qilasan?'], ['B', 'Saat yedide kalkıyorum. Kahvaltı yapıyorum.', 'Soat yettida turaman. Nonushta qilaman.'], ['A', 'Sonra?', 'Keyin-chi?'], ['B', 'Sonra işe gidiyorum.', 'Keyin ishga ketaman.']],
      writing: [['Turkcha «Har kuni nonushta qilaman» deb yozing', 'Her gün kahvaltı yapıyorum'], ['Turkcha «Keyin ishga ketaman» deb yozing', 'Sonra işe gidiyorum'], ['Turkcha «nonushta» deb yozing', 'kahvaltı']],
    }),
  ],
};
