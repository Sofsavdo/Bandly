import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT13: LangModule = {
  id: 'tr.u13', titleUz: '13-unit: Sog‘liq', descUz: 'Tana a’zolari, «boshim og‘riyapti», shifokor va dorixonada.',
  lessons: [
    mk({
      id: 'tr.u13l1', titleUz: 'Tana a’zolari', canDoUz: 'tana a’zolarini nomlay olasiz', minutes: 9,
      blocks: [{ title: 'Vücut — tana', body: ['baş — bosh, göz — ko‘z, kulak — quloq, burun — burun, ağız — og‘iz, diş — tish, boğaz — tomoq.', 'el — qo‘l (kaft), kol — qo‘l (yelkadan), bacak — oyoq, ayak — oyoq (panja), karın — qorin, sırt — orqa.', 'Egalikda k → ğ: kulak → kulağım (qulog‘im). Ağzınızı açın — Og‘zingizni oching (ağız → ağzı: unli tushadi).'] }, { title: 'Bilasizmi?', body: ['Turkiyada kasal odamga albatta «Geçmiş olsun!» (Tezroq tuzaling!) deyiladi. Kechasi ham ishlaydigan dorixona — «nöbetçi eczane» (navbatchi dorixona).'] }],
      cards: [['baş', 'bosh'], ['kulak', 'quloq'], ['burun', 'burun'], ['ağız', 'og‘iz'], ['diş', 'tish'], ['boğaz', 'tomoq'], ['el', 'qo‘l (kaft)'], ['kol', 'qo‘l'], ['bacak', 'oyoq'], ['ayak', 'oyoq (panja)'], ['karın', 'qorin'], ['sırt', 'orqa'], ['Ağzınızı açın.', 'Og‘zingizni oching.']],
      sentences: [['Bu benim sol elim.', ['Bu', 'benim', 'sol', 'elim.'], 'Bu mening chap qo‘lim.'], ['İki gözüm, iki kulağım var.', ['İki', 'gözüm,', 'iki', 'kulağım', 'var.'], 'Ikki ko‘zim, ikki qulog‘im bor.']],
      dialog: [['A', 'Ağzınızı açın lütfen.', 'Og‘zingizni oching, iltimos.'], ['B', 'Tamam.', 'Mayli.'], ['A', 'Boğazınız kırmızı.', 'Tomog‘ingiz qizil.'], ['B', 'Evet, boğazım çok kırmızı.', 'Ha, tomog‘im juda qizil.']],
      writing: [['Turkcha «Bu mening chap qo‘lim» deb yozing', 'Bu benim sol elim'], ['Turkcha «Ikki ko‘zim, ikki qulog‘im bor» deb yozing', 'İki gözüm, iki kulağım var'], ['Turkcha «bosh» deb yozing', 'baş'], ['Turkcha «tish» deb yozing', 'diş']],
    }),
    mk({
      id: 'tr.u13l2', titleUz: 'Qayeringiz og‘riyapti?', canDoUz: 'qayeringiz og‘riyotganini va o‘zingizni qanday his qilayotganingizni ayta olasiz', minutes: 9,
      blocks: [{ title: '…ağrıyor', body: ['ağrıyor — og‘riyapti: Başım ağrıyor — Boshim og‘riyapti. Dişim ağrıyor — Tishim og‘riyapti.', 'Neyiniz var? — Sizga nima bo‘ldi? hasta — kasal: Hastayım — Kasalman. ateş — isitma: Ateşim var — Isitmam bor.', 'öksürük — yo‘tal, grip — gripp. Kasalga aytiladi: Geçmiş olsun — Tezroq tuzaling.'] }],
      cards: [['ağrıyor', 'og‘riyapti'], ['Başım ağrıyor.', 'Boshim og‘riyapti.'], ['Dişim ağrıyor.', 'Tishim og‘riyapti.'], ['Neyiniz var?', 'Sizga nima bo‘ldi?'], ['hasta', 'kasal'], ['Hastayım.', 'Kasalman.'], ['ateş', 'isitma'], ['Ateşim var.', 'Isitmam bor.'], ['öksürük', 'yo‘tal'], ['grip', 'gripp'], ['Grip oldum.', 'Gripp bo‘lib qoldim.'], ['Geçmiş olsun.', 'Tezroq tuzaling.']],
      sentences: [['Başım çok ağrıyor.', ['Başım', 'çok', 'ağrıyor.'], 'Boshim juda og‘riyapti.'], ['Ateşim var.', ['Ateşim', 'var.'], 'Isitmam bor.']],
      dialog: [['A', 'Neyiniz var?', 'Sizga nima bo‘ldi?'], ['B', 'Başım ağrıyor. Ateşim de var.', 'Boshim og‘riyapti. Isitmam ham bor.'], ['A', 'Geçmiş olsun.', 'Tezroq tuzaling.'], ['B', 'Teşekkür ederim.', 'Rahmat.']],
      writing: [['Turkcha «Boshim juda og‘riyapti» deb yozing', 'Başım çok ağrıyor'], ['Turkcha «Isitmam bor» deb yozing', 'Ateşim var'], ['Turkcha «Kasalman» deb yozing', 'Hastayım']],
    }),
    mk({
      id: 'tr.u13l3', titleUz: 'Shifokorda va dorixonada', canDoUz: 'shifokor qabuliga yozila olasiz va dori qanday ichilishini tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Doktorda', body: ['randevu — qabul vaqti: Randevu istiyorum — Qabulga yozilmoqchiman. muayene — ko‘rik.', 'ilaç — dori, reçete — retsept. günde — kuniga, kez — marta: Günde üç kez — Kuniga uch marta.', 'yemekten önce / sonra — ovqatdan oldin / keyin. Buyruq: için — iching, dinlenin — dam oling.'] }],
      cards: [['ilaç', 'dori'], ['reçete', 'retsept'], ['randevu', 'qabul vaqti'], ['muayene', 'ko‘rik'], ['günde', 'kuniga'], ['kez', 'marta'], ['Günde üç kez.', 'Kuniga uch marta.'], ['yemekten sonra', 'ovqatdan keyin'], ['dinlenmek', 'dam olmoq'], ['Dinlenin.', 'Dam oling.'], ['Randevu istiyorum.', 'Qabulga yozilmoqchiman.'], ['Bu ilacı günde iki kez için.', 'Bu dorini kuniga ikki marta iching.']],
      sentences: [['Randevu istiyorum.', ['Randevu', 'istiyorum.'], 'Qabulga yozilmoqchiman.'], ['Günde üç kez için.', ['Günde', 'üç', 'kez', 'için.'], 'Kuniga uch marta iching.']],
      dialog: [['A', 'Bu ilacı günde iki kez için.', 'Bu dorini kuniga ikki marta iching.'], ['B', 'Yemekten önce mi?', 'Ovqatdan oldinmi?'], ['A', 'Hayır, yemekten sonra.', 'Yo‘q, ovqatdan keyin.'], ['B', 'Tamam, teşekkürler.', 'Mayli, rahmat.']],
      writing: [['Turkcha «Qabulga yozilmoqchiman» deb yozing', 'Randevu istiyorum'], ['Turkcha «Kuniga uch marta iching» deb yozing', 'Günde üç kez için'], ['Turkcha «dori» deb yozing', 'ilaç']],
    }),
  ],
};
