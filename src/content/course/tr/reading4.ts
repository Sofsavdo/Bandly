import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ4: LangModule = {
  id: 'tr.r4', titleUz: 'O‘qish: rasmiy va publitsistik matnlar (B2)', descUz: 'Rasmiy e’lon, shartnoma bandi va gazeta maqolasi: asosiy fikr, shart va sababni topish.',
  lessons: [
    mk({
      id: 'tr.r4l1', titleUz: 'Rasmiy e’lon va bandlar', canDoUz: 'rasmiy matndagi shart, muddat va sababni topa olasiz', minutes: 10,
      blocks: [{ title: 'Resmî metin', body: ['B2 matnlarida -mektedir, -ılmıştır va -dığı takdirde ko‘p uchraydi. Avval fe’lni toping: kim nima qilishi yoki nima qilinganini u aytadi.', 'Savolni o‘qing, keyin matndan muddat, shart yoki sababni qidiring.'] }],
      cards: [['duyuru', 'e’lon'], ['nedeniyle', 'sababli'], ['bakım çalışması', 'texnik ishlar'], ['kesinti', 'uzilish (elektr, suv)'], ['saatleri arasında', 'soatlari orasida'], ['abone', 'abonent'], ['son ödeme tarihi', 'oxirgi to‘lov sanasi'], ['Elektrik kesintisi olacak.', 'Elektr uzilishi bo‘ladi.'], ['Duyuruyu okudun mu?', 'E’lonni o‘qidingmi?'], ['Bakım çalışması nedeniyle.', 'Texnik ishlar sababli.']],
      sentences: [['Elektrik kesintisi olacak.', ['Elektrik', 'kesintisi', 'olacak.'], 'Elektr uzilishi bo‘ladi.']],
      dialog: [['A', 'Duyuruyu okudun mu?', 'E’lonni o‘qidingmi?'], ['B', 'Evet, yarın elektrik kesintisi olacak.', 'Ha, ertaga elektr uzilishi bo‘ladi.'], ['A', 'Neden?', 'Nega?'], ['B', 'Bakım çalışması nedeniyle.', 'Texnik ishlar sababli.']],
      writing: [['Turkcha «Elektr uzilishi bo‘ladi» deb yozing', 'Elektrik kesintisi olacak']],
      passages: [
        ['Duyuru: Bakım çalışması nedeniyle yarın saat dokuz ile on iki saatleri arasında elektrik kesintisi olacaktır.', 'E’lon: Texnik ishlar sababli ertaga soat to‘qqiz bilan o‘n ikki orasida elektr uzilishi bo‘ladi.', 'Elektr qachon uziladi?', ['Bugun kechqurun', 'Ertaga 9 dan 12 gacha', 'Ertaga kechasi', 'Butun hafta'], 1],
        ['Sayın abone, son ödeme tarihine kadar ödeme yapılmadığı takdirde hizmetiniz durdurulacaktır.', 'Hurmatli abonent, oxirgi to‘lov sanasigacha to‘lov qilinmasa, xizmatingiz to‘xtatiladi.', 'To‘lov qilinmasa nima bo‘ladi?', ['Chegirma beriladi', 'Xizmat to‘xtatiladi', 'Hech narsa bo‘lmaydi', 'Hisob yopiladi va pul qaytariladi'], 1],
        ['İkamet izni başvuruları artık sadece randevu ile alınmaktadır. Randevusu olmayan kişiler kabul edilmeyecektir.', 'Yashash ruxsatnomasi arizalari endi faqat oldindan yozilish bilan qabul qilinmoqda. Yozilmagan kishilar qabul qilinmaydi.', 'Kim qabul qilinmaydi?', ['Pasporti borlar', 'Vaqtga yozilmaganlar', 'Talabalar', 'Ishchilar'], 1],
      ],
    }),
    mk({
      id: 'tr.r4l2', titleUz: 'Gazeta maqolasi', canDoUz: 'maqoladagi muammo, sabab va muallif fikrini tushuna olasiz', minutes: 10,
      blocks: [{ title: 'Makale', body: ['Maqolada manba (araştırmaya göre), o‘zgarish (artmaktadır, azalmıştır) va muallif fikri (… düşünüyorum, … gerekiyor) bo‘ladi.', 'Bog‘lovchilarga qarang: bu nedenle (shu sababli), buna rağmen (shunga qaramay), öte yandan (boshqa tomondan).'] }],
      cards: [['yükselmek', 'ko‘tarilmoq'], ['makale', 'maqola'], ['araştırmaya göre', 'tadqiqotga ko‘ra'], ['giderek', 'tobora'], ['yalnızlık', 'yolg‘izlik'], ['kira fiyatları', 'ijara narxlari'], ['şehir dışı', 'shahar tashqarisi'], ['aile', 'oila'], ['Makaleyi okudun mu?', 'Maqolani o‘qidingmi?'], ['Kira fiyatları artmaktadır.', 'Ijara narxlari oshmoqda.']],
      sentences: [['Kira fiyatları artmaktadır.', ['Kira', 'fiyatları', 'artmaktadır.'], 'Ijara narxlari oshmoqda.']],
      dialog: [['A', 'Makaleyi okudun mu?', 'Maqolani o‘qidingmi?'], ['B', 'Evet. Kira fiyatları artmaktadır.', 'Ha. Ijara narxlari oshmoqda.'], ['A', 'İnsanlar ne yapıyor?', 'Odamlar nima qilyapti?'], ['B', 'Birçok aile şehir dışına taşınıyor.', 'Ko‘plab oilalar shahar tashqarisiga ko‘chmoqda.']],
      writing: [['Turkcha «Ijara narxlari oshmoqda» deb yozing', 'Kira fiyatları artmaktadır']],
      passages: [
        ['Araştırmaya göre Türkçe öğrenen yabancıların sayısı giderek artmaktadır. Oran geçen yıla göre belirgin şekilde yükselmiştir.', 'Tadqiqotga ko‘ra turk tilini o‘rganayotgan chet elliklar soni tobora oshmoqda. Ulush o‘tgan yilga nisbatan sezilarli ko‘tarilgan.', 'Tadqiqotga ko‘ra nima o‘zgardi?', ['O‘rganuvchilar ko‘paydi', 'O‘rganuvchilar kamaydi', 'Hech narsa o‘zgarmadi', 'Kurslar yopildi'], 0],
        ['Evden çalışmak zaman kazandırır. Buna rağmen birçok çalışan yalnızlık hissettiğini söylüyor.', 'Uydan ishlash vaqtni tejaydi. Shunga qaramay ko‘plab xodimlar yolg‘izlik his qilayotganini aytmoqda.', 'Uydan ishlashning kamchiligi nima?', ['Ko‘proq xarajat', 'Yolg‘izlik', 'Kamroq maosh', 'Ko‘proq ish'], 1],
        ['Kira fiyatları artmaktadır. Bu nedenle birçok aile şehir dışına taşınmaktadır.', 'Ijara narxlari oshmoqda. Shu sababli ko‘plab oilalar shahar tashqarisiga ko‘chmoqda.', 'Ko‘plab oilalar nima qilmoqda?', ['Shahar tashqarisiga ko‘chmoqda', 'Uy sotib olmoqda', 'Ijara to‘lamayapti', 'Shahar markaziga ko‘chmoqda'], 0],
      ],
    }),
  ],
};
