import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT16: LangModule = {
  id: 'tr.u16', titleUz: '16-unit: Yordam so‘rash', descUz: 'Tushunmaganda so‘rash, telefonda gaplashish va favqulodda holatlar.',
  lessons: [
    mk({
      id: 'tr.u16l1', titleUz: 'Tushunmadim!', canDoUz: 'tushunmaganingizda sekinroq gapirishni yoki qaytarishni so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Yardım — yordam', body: ['Tekrar eder misiniz? — Qaytara olasizmi? Daha yavaş konuşur musunuz? — Sekinroq gapira olasizmi? (yavaş — sekin, hızlı — tez).', 'Bu kelime ne demek? — Bu so‘z nima degani? Nasıl yazılıyor? — Qanday yoziladi?', 'Yardım eder misiniz? — Yordam bera olasizmi? şimdi — hozir: Şimdi anlıyorum — Hozir tushunyapman.'] }, { title: 'Bilasizmi?', body: ['Turkiyada barcha favqulodda holatlar uchun bitta raqam bor — 112 (tez yordam, politsiya, o‘t o‘chiruvchilar). Uni telefoningizga yozib qo‘ying.'] }],
      cards: [['Anlıyorum.', 'Tushunyapman.'], ['Tekrar eder misiniz?', 'Qaytara olasizmi?'], ['yavaş', 'sekin'], ['hızlı', 'tez'], ['Daha yavaş konuşur musunuz?', 'Sekinroq gapira olasizmi?'], ['kelime', 'so‘z'], ['Bu kelime ne demek?', 'Bu so‘z nima degani?'], ['Nasıl yazılıyor?', 'Qanday yoziladi?'], ['yardım', 'yordam'], ['Yardım eder misiniz?', 'Yordam bera olasizmi?'], ['şimdi', 'hozir']],
      sentences: [['Daha yavaş konuşur musunuz?', ['Daha', 'yavaş', 'konuşur', 'musunuz?'], 'Sekinroq gapira olasizmi?'], ['Bu kelime ne demek?', ['Bu', 'kelime', 'ne', 'demek?'], 'Bu so‘z nima degani?']],
      dialog: [['A', 'Türkçe biliyor musunuz?', 'Turkcha bilasizmi?'], ['B', 'Biraz biliyorum. Daha yavaş konuşur musunuz?', 'Biroz bilaman. Sekinroq gapira olasizmi?'], ['A', 'Tabii. Anlıyor musunuz?', 'Albatta. Tushunyapsizmi?'], ['B', 'Evet, şimdi anlıyorum.', 'Ha, hozir tushunyapman.']],
      writing: [['Turkcha «Sekinroq gapira olasizmi» deb yozing', 'Daha yavaş konuşur musunuz'], ['Turkcha «Bu so‘z nima degani» deb yozing', 'Bu kelime ne demek'], ['Turkcha «so‘z» deb yozing', 'kelime'], ['Turkcha «yordam» deb yozing', 'yardım']],
    }),
    mk({
      id: 'tr.u16l2', titleUz: 'Telefonda', canDoUz: 'telefonda o‘zingizni tanishtira olasiz va kerakli odamni so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Telefonda konuşmak', body: ['Alo — Allo. Kim arıyor? — Kim qo‘ng‘iroq qilyapti? (aramak — qo‘ng‘iroq qilmoq). Javob: Ben Ali — Men Aliman.', 'Hurmat bilan murojaat: ism + Bey (janob), ism + Hanım (xonim): Ahmet Bey, Ayşe Hanım.', 'Bir dakika lütfen — Bir daqiqa, iltimos. Sonra arayın — Keyinroq qo‘ng‘iroq qiling. meşgul — band, mesaj — xabar.'] }],
      cards: [['Alo', 'allo'], ['aramak', 'qo‘ng‘iroq qilmoq'], ['Kim arıyor?', 'Kim qo‘ng‘iroq qilyapti?'], ['Bey', 'janob'], ['Hanım', 'xonim'], ['Ahmet Bey orada mı?', 'Ahmet janob u yerdami?'], ['Bir dakika lütfen.', 'Bir daqiqa, iltimos.'], ['Sonra arayın.', 'Keyinroq qo‘ng‘iroq qiling.'], ['meşgul', 'band'], ['mesaj', 'xabar'], ['Mesaj atın.', 'Xabar yuboring.']],
      sentences: [['Bir dakika lütfen.', ['Bir', 'dakika', 'lütfen.'], 'Bir daqiqa, iltimos.'], ['Ahmet Bey burada değil.', ['Ahmet', 'Bey', 'burada', 'değil.'], 'Ahmet janob bu yerda emas.']],
      dialog: [['A', 'Alo, Ahmet Bey orada mı?', 'Allo, Ahmet janob u yerdami?'], ['B', 'Kim arıyor?', 'Kim qo‘ng‘iroq qilyapti?'], ['A', 'Ben Ali.', 'Men Aliman.'], ['B', 'Ahmet Bey burada değil. Sonra arayın.', 'Ahmet janob bu yerda emas. Keyinroq qo‘ng‘iroq qiling.']],
      writing: [['Turkcha «Bir daqiqa, iltimos» deb yozing', 'Bir dakika lütfen'], ['Turkcha «Ahmet janob bu yerda emas» deb yozing', 'Ahmet Bey burada değil'], ['Turkcha «band» deb yozing', 'meşgul']],
    }),
    mk({
      id: 'tr.u16l3', titleUz: 'Favqulodda holat', canDoUz: 'yordam chaqira olasiz va hujjatingizni yo‘qotganingizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Acil durum', body: ['İmdat! — Yordam bering! polis — politsiya, ambulans — tez yordam, itfaiye — o‘t o‘chiruvchilar. Hammasi uchun bitta raqam: 112.', 'çağırmak — chaqirmoq: Ambulans çağırın! — Tez yordam chaqiring! hemen — darhol.', 'Kayboldum — Adashib qoldim. kaybetmek — yo‘qotmoq: Pasaportumu kaybettim — Pasportimni yo‘qotdim. Ne oldu? — Nima bo‘ldi?'] }],
      cards: [['İmdat!', 'Yordam bering!'], ['polis', 'politsiya'], ['ambulans', 'tez yordam'], ['itfaiye', 'o‘t o‘chiruvchilar'], ['çağırmak', 'chaqirmoq'], ['Ambulans çağırın!', 'Tez yordam chaqiring!'], ['hemen', 'darhol'], ['Ne oldu?', 'Nima bo‘ldi?'], ['Kayboldum.', 'Adashib qoldim.'], ['pasaport', 'pasport'], ['kaybetmek', 'yo‘qotmoq'], ['Pasaportumu kaybettim.', 'Pasportimni yo‘qotdim.']],
      sentences: [['Pasaportumu kaybettim.', ['Pasaportumu', 'kaybettim.'], 'Pasportimni yo‘qotdim.'], ['Ambulans çağırın!', ['Ambulans', 'çağırın!'], 'Tez yordam chaqiring!']],
      dialog: [['A', 'İmdat!', 'Yordam bering!'], ['B', 'Ne oldu?', 'Nima bo‘ldi?'], ['A', 'Arkadaşım hasta. Ambulans çağırın!', 'Do‘stim kasal. Tez yordam chaqiring!'], ['B', 'Tamam, hemen arıyorum.', 'Mayli, darhol qo‘ng‘iroq qilyapman.']],
      writing: [['Turkcha «Pasportimni yo‘qotdim» deb yozing', 'Pasaportumu kaybettim'], ['Turkcha «Tez yordam chaqiring» deb yozing', 'Ambulans çağırın'], ['Turkcha «politsiya» deb yozing', 'polis']],
    }),
  ],
};
