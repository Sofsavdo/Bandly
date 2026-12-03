import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT45: LangModule = {
  id: 'tr.u45', titleUz: '45-unit: Taxmin va ehtimol', descUz: 'galiba, herhalde, -miş olmalı, -ebilir, sanırım, -dır.',
  lessons: [
    mk({
      id: 'tr.u45l1', titleUz: 'Shekilli: galiba, olmalı', canDoUz: 'aniq bilmagan narsangizni taxmin sifatida ayta olasiz', minutes: 9,
      blocks: [{ title: 'Taxmin', body: ['galiba — shekilli, herhalde — ehtimol, belki — balki. Galiba yağmur yağacak — Shekilli yomg‘ir yog‘adi.', '-miş olmalı = “…gan bo‘lsa kerak”: İşe gitmiş olmalı. -iyor olmalı = “…yotgan bo‘lsa kerak”: Evde uyuyor olmalı.'] }, { title: 'Bilasizmi?', body: ['Turklar to‘g‘ridan-to‘g‘ri «bilmayman» deyish o‘rniga ko‘pincha yumshoq taxmin so‘zlarini qo‘llaydi: galiba, herhalde, sanırım (o‘ylashimcha). Bu muloyimlik belgisi hisoblanadi, ayniqsa ish joyida va notanish odam bilan gaplashganda.'] }],
      cards: [['galiba', 'shekilli'], ['Galiba yağmur yağacak.', 'Shekilli yomg‘ir yog‘adi.'], ['herhalde', 'ehtimol'], ['Herhalde yoruldun.', 'Charchagandirsan.'], ['olmalı', 'bo‘lsa kerak'], ['İşe gitmiş olmalı.', 'Ishga ketgan bo‘lsa kerak.'], ['Evde uyuyor olmalı.', 'Uyda uxlayotgan bo‘lsa kerak.'], ['belki', 'balki'], ['Belki yarın gelir.', 'Balki ertaga kelar.'], ['emin', 'ishonchi komil'], ['Emin değilim.', 'Aniq bilmayman.']],
      sentences: [['Galiba yağmur yağacak.', ['Galiba', 'yağmur', 'yağacak.'], 'Shekilli yomg‘ir yog‘adi.'], ['İşe gitmiş olmalı.', ['İşe', 'gitmiş', 'olmalı.'], 'Ishga ketgan bo‘lsa kerak.']],
      dialog: [['A', 'Ali nerede? Telefonu açmıyor.', 'Ali qayerda? Telefonni ko‘tarmayapti.'], ['B', 'Emin değilim. İşe gitmiş olmalı.', 'Aniq bilmayman. Ishga ketgan bo‘lsa kerak.'], ['A', 'Belki evde uyuyor.', 'Balki uyda uxlayotgandir.'], ['B', 'Herhalde. Akşam tekrar ara.', 'Ehtimol. Kechqurun qayta qo‘ng‘iroq qil.']],
      writing: [['Turkcha «Shekilli yomg‘ir yog‘adi» deb yozing', 'Galiba yağmur yağacak'], ['Turkcha «Aniq bilmayman» deb yozing', 'Emin değilim']],
    }),
    mk({
      id: 'tr.u45l2', titleUz: 'Mumkin: -ebilir, sanırım', canDoUz: 'bo‘lishi mumkin bo‘lgan narsani ayta olasiz', minutes: 9,
      blocks: [{ title: '-ebilir (ehtimol)', body: ['-ebilir faqat “qila oladi” emas, “bo‘lishi mumkin” ham: Yarın kar yağabilir — Ertaga qor yog‘ishi mumkin. Inkor: -meyebilir — …masligi mumkin.', 'sanırım — o‘ylashimcha, büyük ihtimalle — katta ehtimol bilan.'] }],
      cards: [['olabilir', 'bo‘lishi mumkin'], ['Yarın kar yağabilir.', 'Ertaga qor yog‘ishi mumkin.'], ['Otobüs geç gelebilir.', 'Avtobus kech kelishi mumkin.'], ['gelmeyebilir', 'kelmasligi mumkin'], ['Ali bugün gelmeyebilir.', 'Ali bugun kelmasligi mumkin.'], ['sanırım', 'o‘ylashimcha'], ['haklı', 'haq'], ['Sanırım haklısın.', 'O‘ylashimcha, haqsan.'], ['ihtimal', 'ehtimol'], ['Büyük ihtimalle geç kalacağım.', 'Katta ehtimol bilan kechikaman.'], ['piknik', 'piknik']],
      sentences: [['Otobüs geç gelebilir.', ['Otobüs', 'geç', 'gelebilir.'], 'Avtobus kech kelishi mumkin.'], ['Sanırım haklısın.', ['Sanırım', 'haklısın.'], 'O‘ylashimcha, haqsan.']],
      dialog: [['A', 'Yarın piknik yapalım mı?', 'Ertaga piknik qilamizmi?'], ['B', 'Bilmiyorum. Yarın kar yağabilir.', 'Bilmayman. Ertaga qor yog‘ishi mumkin.'], ['A', 'Sanırım haklısın. Gelecek hafta yapalım.', 'O‘ylashimcha, haqsan. Kelasi hafta qilaylik.'], ['B', 'Olur.', 'Mayli.']],
      writing: [['Turkcha «Avtobus kech kelishi mumkin» deb yozing', 'Otobüs geç gelebilir'], ['Turkcha «O‘ylashimcha haqsan» deb yozing', 'Sanırım haklısın']],
    }),
    mk({
      id: 'tr.u45l3', titleUz: 'Ehtimol va ishonch: -dır, kesin', canDoUz: 'taxmin va aniq narsani farqlab ayta olasiz', minutes: 9,
      blocks: [{ title: '-dır taxmin ma’nosida', body: ['So‘zlashuvda -dır/-dir ko‘pincha taxminni bildiradi: Ali şimdi evdedir — Ali hozir uyda bo‘lsa kerak. Yorgunsundur — Charchagandirsan.', 'Aniq: kesin — aniq, mutlaka — albatta: Kesin gelecek — Aniq keladi.'] }],
      cards: [['evdedir', 'uydadir (ehtimol)'], ['Ali şimdi evdedir.', 'Ali hozir uyda bo‘lsa kerak.'], ['yorgunsundur', 'charchagandirsan'], ['bütün gün', 'kun bo‘yi'], ['Bütün gün çalıştın, yorgunsundur.', 'Kun bo‘yi ishlading, charchagandirsan.'], ['kesin', 'aniq'], ['Kesin gelecek.', 'Aniq keladi.'], ['mutlaka', 'albatta'], ['Mutlaka doktora git.', 'Albatta shifokorga bor.'], ['tahmin etmek', 'taxmin qilmoq'], ['Tahmin ediyorum.', 'Taxmin qilyapman.']],
      sentences: [['Ali şimdi evdedir.', ['Ali', 'şimdi', 'evdedir.'], 'Ali hozir uyda bo‘lsa kerak.'], ['Mutlaka doktora git.', ['Mutlaka', 'doktora', 'git.'], 'Albatta shifokorga bor.']],
      dialog: [['A', 'Bütün gün çalıştın, yorgunsundur.', 'Kun bo‘yi ishlading, charchagandirsan.'], ['B', 'Evet, çok yorgunum.', 'Ha, juda charchadim.'], ['A', 'Ali nerede?', 'Ali qayerda?'], ['B', 'Bilmiyorum, şimdi evdedir. Ama yarın kesin gelecek.', 'Bilmayman, hozir uyda bo‘lsa kerak. Lekin ertaga aniq keladi.']],
      writing: [['Turkcha «Aniq keladi» deb yozing', 'Kesin gelecek'], ['Turkcha «Albatta shifokorga bor» deb yozing', 'Mutlaka doktora git']],
    }),
  ],
};
