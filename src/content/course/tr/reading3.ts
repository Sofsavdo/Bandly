import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const READ3: LangModule = {
  id: 'tr.r3', titleUz: 'O‘qish: uzunroq matnlar (B1)', descUz: 'Rasmiy e’lon, xat va qisqa maqola: asosiy fikr, sabab va tafsilotni topish.',
  lessons: [
    mk({
      id: 'tr.r3l1', titleUz: 'Rasmiy e’lonlar', canDoUz: 'ish joyi, bank va idora e’lonlaridagi asosiy fikrni topa olasiz', minutes: 10,
      blocks: [{ title: 'Uzun matnni o‘qish', body: ['B1 matnlari bir necha gapdan iborat. Avval birinchi gapni o‘qing — kimga va nima haqida ekanini aytadi. Keyin vaqt va sabab so‘zlarini qidiring: nedeniyle (sababli), -dığı için, artık (endi).', 'Rasmiy e’lonlar ko‘pincha «Değerli…» (Hurmatli…) bilan boshlanadi va majhul nisbatda yoziladi: yapılacak (qilinadi), verilmeyecek (berilmaydi).'] }],
      cards: [['verilmek', 'berilmoq'], ['duyuru', 'e’lon'], ['değerli', 'hurmatli'], ['çalışanlar', 'xodimlar'], ['bakım', 'texnik ko‘rik'], ['nedeniyle', 'sababli'], ['hizmet', 'xizmat'], ['geçici olarak', 'vaqtincha'], ['müşteri', 'mijoz'], ['normal', 'odatdagi'], ['artık', 'endi, bundan buyon'], ['sistem', 'tizim'], ['kontrol', 'tekshiruv']],
      sentences: [['Bakım nedeniyle hizmet verilmeyecek.', ['Bakım', 'nedeniyle', 'hizmet', 'verilmeyecek.'], 'Texnik ko‘rik sababli xizmat ko‘rsatilmaydi.']],
      dialog: [['A', 'Duyuruyu okudun mu?', 'E’lonni o‘qidingmi?'], ['B', 'Evet, pazartesi fabrika kapalı olacak.', 'Ha, dushanba zavod yopiq bo‘ladi.'], ['A', 'Neden?', 'Nega?'], ['B', 'Makine bakımı nedeniyle.', 'Uskunalar ko‘rigi sababli.']],
      writing: [['Turkcha «e’lon» deb yozing', 'duyuru'], ['Turkcha «mijoz» deb yozing', 'müşteri']],
      passages: [
        ['Değerli çalışanlar, pazartesi günü makine bakımı nedeniyle fabrika kapalı olacak. Salı günü normal çalışmaya devam edeceğiz.', 'Hurmatli xodimlar, dushanba kuni uskunalar ko‘rigi sababli zavod yopiq bo‘ladi. Seshanba kuni odatdagidek ishni davom ettiramiz.', 'Nega dushanba kuni zavod yopiq?', ['Bayram bo‘lgani uchun', 'Uskunalar ko‘rigi uchun', 'Yomg‘ir yog‘gani uchun', 'Ishchilar kam bo‘lgani uchun'], 1],
        ['Göç idaresi duyurusu: İkamet izni başvuruları artık sadece internetten yapılacak. Randevu almadan gelmeyin.', 'Migratsiya idorasi e’loni: yashash ruxsatnomasi arizalari endi faqat internet orqali qabul qilinadi. Vaqtga yozilmasdan kelmang.', 'Endi ariza qanday beriladi?', ['Faqat internet orqali', 'Pochta orqali', 'Telefon orqali', 'Idoraga to‘g‘ridan-to‘g‘ri borib'], 0],
        ['Değerli müşterilerimiz, sistem bakımı nedeniyle internet bankacılığı cumartesi gece geçici olarak hizmet veremeyecek.', 'Hurmatli mijozlarimiz, tizimga texnik xizmat sababli internet-banking shanba kechasi vaqtincha ishlamaydi.', 'Internet-banking qachon ishlamaydi?', ['Juma kechasi', 'Shanba kechasi', 'Yakshanba ertalab', 'Dushanba kuni'], 1],
        ['Cumartesi günü parkta ücretsiz doktor kontrolü var. Herkes gelebilir.', 'Shanba kuni parkda bepul tibbiy ko‘rik bor. Hamma kelishi mumkin.', 'Shanba kuni parkda nima bor?', ['Konsert', 'Bepul tibbiy ko‘rik', 'Bozor', 'Sport musobaqasi'], 1],
      ],
    }),
    mk({
      id: 'tr.r3l2', titleUz: 'Xat va qisqa maqola', canDoUz: 'shaxsiy xat va maqoladagi fikr va sababni tushuna olasiz', minutes: 10,
      blocks: [{ title: 'Fikr va sabab', body: ['Xatda yozuvchining rejasi (-mek istiyorum, düşünüyorum) va hissi (özledim, alıştım) muhim. Shularni topsangiz, savolga javob tayyor.', 'Maqolada -e göre (…ga ko‘ra) manbani, için va çünkü esa sababni ko‘rsatadi.'] }],
      cards: [['sevgili', 'aziz, qadrli'], ['özlemek', 'sog‘inmoq'], ['Seni çok özledim.', 'Seni juda sog‘indim.'], ['alışmak', 'ko‘nikmoq'], ['araştırma', 'tadqiqot'], ['yabancı', 'chet ellik'], ['sayı', 'son, miqdor'], ['birçok', 'ko‘plab'], ['sağlık', 'sog‘liq'], ['spor yapmak', 'sport bilan shug‘ullanmoq'], ['mektup', 'xat'], ['deniz', 'dengiz']],
      sentences: [['Seni çok özledim.', ['Seni', 'çok', 'özledim.'], 'Seni juda sog‘indim.']],
      dialog: [['A', 'Mektubu okudun mu?', 'Xatni o‘qidingmi?'], ['B', 'Evet, annemden. Beni çok özlemiş.', 'Ha, onamdan. Meni juda sog‘inibdi.'], ['A', 'Yakında gidecek misin?', 'Yaqinda borasanmi?'], ['B', 'Bayramda gideceğim.', 'Bayramda boraman.']],
      writing: [['Turkcha «Seni juda sog‘indim» deb yozing', 'Seni çok özledim']],
      passages: [
        ['Sevgili annem, burada işim iyi gidiyor. Başta zordu ama artık alıştım. Bayramda eve gelmeyi düşünüyorum.', 'Aziz onajonim, bu yerda ishim yaxshi ketyapti. Boshida qiyin edi, lekin endi ko‘nikdim. Bayramda uyga kelishni o‘ylayapman.', 'Yozuvchi bayramda nima qilmoqchi?', ['Ishni almashtirmoqchi', 'Uyga bormoqchi', 'Ko‘chmoqchi', 'Kursga yozilmoqchi'], 1],
        ['Araştırmaya göre son yıllarda Türkçe öğrenen yabancıların sayısı arttı. Birçok kişi iş bulmak için Türkçe öğreniyor.', 'Tadqiqotga ko‘ra so‘nggi yillarda turk tilini o‘rganayotgan chet elliklar soni oshdi. Ko‘plab odamlar ish topish uchun turk tilini o‘rganyapti.', 'Ko‘pchilik nima uchun turk tilini o‘rganadi?', ['Sayohat uchun', 'Ish topish uchun', 'Maktab uchun', 'Kino ko‘rish uchun'], 1],
        ['Ben sağlığım için her sabah spor yapıyorum. Spora başladıktan sonra daha iyi uyumaya başladım.', 'Men sog‘ligim uchun har kuni ertalab sport bilan shug‘ullanaman. Sportni boshlaganimdan keyin yaxshiroq uxlay boshladim.', 'Sportdan keyin nima o‘zgardi?', ['Ko‘proq yeydigan bo‘ldi', 'Yaxshiroq uxlay boshladi', 'Kech turadigan bo‘ldi', 'Ishni almashtirdi'], 1],
        ['Hava durumuna göre hafta sonu fırtına bekleniyor. Lütfen denize girmeyin.', 'Ob-havo ma’lumotiga ko‘ra dam olish kunlari bo‘ron kutilmoqda. Iltimos, dengizga tushmang.', 'Dam olish kunlari nima qilmaslik kerak?', ['Dengizga tushish', 'Uyda qolish', 'Ishga borish', 'Kitob o‘qish'], 0],
      ],
    }),
  ],
};
