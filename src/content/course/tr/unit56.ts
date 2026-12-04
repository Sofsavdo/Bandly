import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT56: LangModule = {
  id: 'tr.u56', titleUz: '56-unit: Ish hayoti (B2)', descUz: 'Ish suhbati, maosh bo‘yicha muzokara va jamoadagi nizoni hal qilish.',
  lessons: [
    mk({
      id: 'tr.u56l1', titleUz: 'Ish suhbati', canDoUz: 'ish suhbatida o‘zingiz va tajribangiz haqida gapira olasiz', minutes: 9,
      blocks: [{ title: 'İş görüşmesi', body: ['Kendinizden bahseder misiniz? — O‘zingiz haqingizda gapirib bera olasizmi? Üç yıllık deneyimim var — Uch yillik tajribam bor.', 'Güçlü yönlerim — kuchli tomonlarim, zayıf yönlerim — kuchsiz tomonlarim. Neden bu pozisyon? — Nega aynan shu lavozim?'] }, { title: 'Bilasizmi?', body: ['Turkiyada ish suhbatida “Kendinizden bahseder misiniz?” deyarli har doim birinchi savol bo‘ladi. Javob 1–2 daqiqa: ta’lim, tajriba va nega aynan shu ishga kelganingiz. Oila va shaxsiy hayot haqida ko‘p gapirish odatiy emas.'] }],
      cards: [['lojistik', 'logistika'], ['iş görüşmesi', 'ish suhbati'], ['bahsetmek', 'gapirib bermoq'], ['Kendinizden bahseder misiniz?', 'O‘zingiz haqingizda gapirib bera olasizmi?'], ['deneyim', 'tajriba'], ['Üç yıllık deneyimim var.', 'Uch yillik tajribam bor.'], ['güçlü yön', 'kuchli tomon'], ['Güçlü yönüm takım çalışması.', 'Kuchli tomonim — jamoada ishlash.'], ['takım çalışması', 'jamoaviy ish'], ['pozisyon', 'lavozim'], ['Neden bu pozisyonu istiyorsunuz?', 'Nega aynan shu lavozimni xohlaysiz?'], ['kendimi geliştirmek', 'o‘zimni rivojlantirmoq'], ['Kendimi geliştirmek istiyorum.', 'O‘zimni rivojlantirmoqchiman.']],
      sentences: [['Üç yıllık deneyimim var.', ['Üç', 'yıllık', 'deneyimim', 'var.'], 'Uch yillik tajribam bor.'], ['Kendimi geliştirmek istiyorum.', ['Kendimi', 'geliştirmek', 'istiyorum.'], 'O‘zimni rivojlantirmoqchiman.']],
      dialog: [['A', 'Kendinizden bahseder misiniz?', 'O‘zingiz haqingizda gapirib bera olasizmi?'], ['B', 'Lojistik alanında üç yıllık deneyimim var.', 'Logistika sohasida uch yillik tajribam bor.'], ['A', 'Neden bu pozisyonu istiyorsunuz?', 'Nega aynan shu lavozimni xohlaysiz?'], ['B', 'Kendimi geliştirmek istiyorum. Güçlü yönüm takım çalışması.', 'O‘zimni rivojlantirmoqchiman. Kuchli tomonim — jamoada ishlash.']],
      writing: [['Turkcha «Uch yillik tajribam bor» deb yozing', 'Üç yıllık deneyimim var'], ['Turkcha «O‘zimni rivojlantirmoqchiman» deb yozing', 'Kendimi geliştirmek istiyorum']],
    }),
    mk({
      id: 'tr.u56l2', titleUz: 'Maosh bo‘yicha muzokara', canDoUz: 'maosh oshirishni asoslab so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Maaş pazarlığı', body: ['Maaş beklentiniz nedir? — Qancha maosh kutyapsiz? Net otuz bin lira bekliyorum — Qo‘lga o‘ttiz ming lira kutyapman.', 'Zam istemek — maosh oshirishni so‘ramoq: Zam konusunda konuşmak istiyorum. Dalil: Performansım arttı.'] }],
      cards: [['sorumluluk', 'mas’uliyat'], ['maaş beklentisi', 'kutilayotgan maosh'], ['Maaş beklentiniz nedir?', 'Qancha maosh kutyapsiz?'], ['net', 'qo‘lga (soliqdan keyin)'], ['Net otuz bin lira bekliyorum.', 'Qo‘lga o‘ttiz ming lira kutyapman.'], ['zam', 'maosh oshishi'], ['Zam konusunda konuşmak istiyorum.', 'Maosh oshirish haqida gaplashmoqchiman.'], ['performans', 'ish natijasi'], ['Performansım arttı.', 'Ish natijam oshdi.'], ['makul', 'oqilona, munosib'], ['Bu teklif makul.', 'Bu taklif munosib.'], ['yan haklar', 'qo‘shimcha imtiyozlar']],
      sentences: [['Zam konusunda konuşmak istiyorum.', ['Zam', 'konusunda', 'konuşmak', 'istiyorum.'], 'Maosh oshirish haqida gaplashmoqchiman.'], ['Bu teklif makul.', ['Bu', 'teklif', 'makul.'], 'Bu taklif munosib.']],
      dialog: [['A', 'Zam konusunda konuşmak istiyorum.', 'Maosh oshirish haqida gaplashmoqchiman.'], ['B', 'Neden?', 'Nega?'], ['A', 'Performansım arttı ve sorumluluğum çoğaldı.', 'Ish natijam oshdi va mas’uliyatim ko‘paydi.'], ['B', 'Haklısınız. Bu makul bir talep.', 'Haqsiz. Bu munosib talab.']],
      writing: [['Turkcha «Maosh oshirish haqida gaplashmoqchiman» deb yozing', 'Zam konusunda konuşmak istiyorum'], ['Turkcha «Bu taklif munosib» deb yozing', 'Bu teklif makul']],
    }),
    mk({
      id: 'tr.u56l3', titleUz: 'Jamoadagi nizo', canDoUz: 'muammoni muloyim aytib, birgalikda yechim taklif qila olasiz', minutes: 9,
      blocks: [{ title: 'Çatışma', body: ['Muloyim boshlash: Şikâyet etmek istemiyorum ama … — Shikoyat qilmoqchi emasman, lekin … Muammo: İşler eşit dağıtılmıyor.', 'Yechim: Bunu konuşarak çözelim — Buni gaplashib hal qilaylik. Bir yanlış anlaşılma oldu — Tushunmovchilik bo‘ldi.'] }],
      cards: [['çatışma', 'nizo'], ['yanlış anlaşılma', 'tushunmovchilik'], ['Bir yanlış anlaşılma oldu.', 'Tushunmovchilik bo‘ldi.'], ['şikâyet etmek', 'shikoyat qilmoq'], ['eşit', 'teng'], ['dağıtılmak', 'taqsimlanmoq'], ['Şikâyet etmek istemiyorum ama işler eşit dağıtılmıyor.', 'Shikoyat qilmoqchi emasman, lekin ishlar teng taqsimlanmayapti.'], ['çözmek', 'hal qilmoq'], ['Bunu konuşarak çözelim.', 'Buni gaplashib hal qilaylik.'], ['birlikte', 'birgalikda'], ['Birlikte bir çözüm bulalım.', 'Birgalikda yechim topaylik.'], ['çözüm', 'yechim']],
      sentences: [['Bir yanlış anlaşılma oldu.', ['Bir', 'yanlış', 'anlaşılma', 'oldu.'], 'Tushunmovchilik bo‘ldi.'], ['Birlikte bir çözüm bulalım.', ['Birlikte', 'bir', 'çözüm', 'bulalım.'], 'Birgalikda yechim topaylik.']],
      dialog: [['A', 'Şikâyet etmek istemiyorum ama işler eşit dağıtılmıyor.', 'Shikoyat qilmoqchi emasman, lekin ishlar teng taqsimlanmayapti.'], ['B', 'Bunu konuşarak çözelim.', 'Buni gaplashib hal qilaylik.'], ['A', 'Belki bir yanlış anlaşılma oldu.', 'Balki tushunmovchilik bo‘lgandir.'], ['B', 'Birlikte bir çözüm bulalım.', 'Birgalikda yechim topaylik.']],
      writing: [['Turkcha «Tushunmovchilik bo‘ldi» deb yozing', 'Bir yanlış anlaşılma oldu'], ['Turkcha «Birgalikda yechim topaylik» deb yozing', 'Birlikte bir çözüm bulalım']],
    }),
  ],
};
