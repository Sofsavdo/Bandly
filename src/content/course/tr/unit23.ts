import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT23: LangModule = {
  id: 'tr.u23', titleUz: '23-unit: Gaplarni bog‘lash', descUz: 'ama, fakat, çünkü, bu yüzden, ya da, hem … hem de; «…dan oldin / keyin».',
  lessons: [
    mk({
      id: 'tr.u23l1', titleUz: 'Lekin, chunki, shuning uchun', canDoUz: 'ikki fikrni bog‘lay olasiz va sababini ayta olasiz', minutes: 9,
      blocks: [{ title: 'ama, fakat, çünkü, bu yüzden', body: ['ama / fakat — lekin: Ev güzel ama pahalı — Uy chiroyli, lekin qimmat.', 'çünkü — chunki: Gelemem çünkü hastayım. bu yüzden — shuning uchun: Hastayım, bu yüzden gelemem — Kasalman, shuning uchun kela olmayman.', 'ayrıca — bundan tashqari, yine de — baribir.'] }, { title: 'Bilasizmi?', body: ['Diqqat, «yolg‘on do‘st»: turkcha «fakat» — «lekin», o‘zbekcha «faqat» esa «faqat, yolg‘iz» degani. Ikkalasi ham arabcha so‘zdan kelgan, lekin ma’nosi farq qiladi.'] }],
      cards: [['fakat', 'lekin'], ['bu yüzden', 'shuning uchun'], ['ayrıca', 'bundan tashqari'], ['yine de', 'baribir'], ['Ev güzel ama pahalı.', 'Uy chiroyli, lekin qimmat.'], ['Hastayım, bu yüzden gelemem.', 'Kasalman, shuning uchun kela olmayman.'], ['Yorgunum ama yine de çalışacağım.', 'Charchaganman, lekin baribir ishlayman.'], ['iş çok', 'ish ko‘p'], ['para', 'pul'], ['Param yok, bu yüzden almıyorum.', 'Pulim yo‘q, shuning uchun olmayman.'], ['param', 'pulim']],
      sentences: [['Ev güzel ama pahalı.', ['Ev', 'güzel', 'ama', 'pahalı.'], 'Uy chiroyli, lekin qimmat.'], ['Hastayım, bu yüzden gelemem.', ['Hastayım,', 'bu', 'yüzden', 'gelemem.'], 'Kasalman, shuning uchun kela olmayman.']],
      dialog: [['A', 'Bu ayakkabıyı alacak mısın?', 'Bu poyabzalni olasanmi?'], ['B', 'Hayır. Güzel ama çok pahalı.', 'Yo‘q. Chiroyli, lekin juda qimmat.'], ['A', 'İndirim var. Yine de almıyor musun?', 'Chegirma bor. Baribir olmaysanmi?'], ['B', 'Param yok, bu yüzden almıyorum.', 'Pulim yo‘q, shuning uchun olmayman.']],
      writing: [['Turkcha «Uy chiroyli, lekin qimmat» deb yozing', 'Ev güzel ama pahalı'], ['Turkcha «Kasalman, shuning uchun kela olmayman» deb yozing', 'Hastayım, bu yüzden gelemem'], ['Turkcha «pul» deb yozing', 'para'], ['Turkcha «shuning uchun» deb yozing', 'bu yüzden']],
    }),
    mk({
      id: 'tr.u23l2', titleUz: 'Yoki va ham … ham', canDoUz: 'tanlov taklif qila olasiz va ikki narsani birga ayta olasiz', minutes: 9,
      blocks: [{ title: 'ya da, veya, hem … hem de, ne … ne de', body: ['ya da / veya — yoki: Çay ya da kahve? — Choymi yoki qahva?', 'hem … hem de — ham …, ham …: Hem çalışıyorum hem de okuyorum — Ham ishlayman, ham o‘qiyman.', 'ne … ne de — na …, na …: Ne çay ne de kahve içerim — Na choy, na qahva ichaman.'] }],
      cards: [['ya da', 'yoki'], ['veya', 'yoki'], ['Çay ya da kahve?', 'Choymi yoki qahva?'], ['hem … hem de', 'ham …, ham …'], ['Hem çalışıyorum hem de okuyorum.', 'Ham ishlayman, ham o‘qiyman.'], ['ne … ne de', 'na …, na …'], ['Ne çay ne de kahve içerim.', 'Na choy, na qahva ichaman.'], ['meyve suyu', 'meva sharbati'], ['Su veya meyve suyu.', 'Suv yoki meva sharbati.'], ['ikisi de', 'ikkalasi ham'], ['İkisi de olur.', 'Ikkalasi ham bo‘ladi.'], ['portakal', 'apelsin']],
      sentences: [['Hem çalışıyorum hem de okuyorum.', ['Hem', 'çalışıyorum', 'hem', 'de', 'okuyorum.'], 'Ham ishlayman, ham o‘qiyman.'], ['Çay ya da kahve?', ['Çay', 'ya', 'da', 'kahve?'], 'Choymi yoki qahva?']],
      dialog: [['A', 'Ne içersin? Çay ya da kahve?', 'Nima ichasan? Choymi yoki qahva?'], ['B', 'Ne çay ne de kahve. Meyve suyu var mı?', 'Na choy, na qahva. Meva sharbati bormi?'], ['A', 'Var. Elma ya da portakal?', 'Bor. Olmami yoki apelsin?'], ['B', 'İkisi de olur.', 'Ikkalasi ham bo‘ladi.']],
      writing: [['Turkcha «Ham ishlayman, ham o‘qiyman» deb yozing', 'Hem çalışıyorum hem de okuyorum'], ['Turkcha «Choymi yoki qahva» deb yozing', 'Çay ya da kahve'], ['Turkcha «yoki» deb yozing', ['ya da', 'veya']]],
    }),
    mk({
      id: 'tr.u23l3', titleUz: '…dan oldin, …dan keyin', canDoUz: 'ish-harakatlar tartibini ayta olasiz: işten sonra, yemekten önce', minutes: 9,
      blocks: [{ title: '-den önce, -den sonra; -meden önce, -dikten sonra', body: ['Ot bilan: işten sonra — ishdan keyin, dersten önce — darsdan oldin.', 'Fe’l bilan: -meden önce — …ishdan oldin: Yatmadan önce — Yotishdan oldin. -dikten sonra — …gandan keyin: Yemek yedikten sonra — Ovqat yegandan keyin.', 'Misol: İşe gitmeden önce kahvaltı yaparım — Ishga borishdan oldin nonushta qilaman.'] }],
      cards: [['işten sonra', 'ishdan keyin'], ['dersten önce', 'darsdan oldin'], ['yatmadan önce', 'yotishdan oldin'], ['yedikten sonra', 'yegandan keyin'], ['İşe gitmeden önce kahvaltı yaparım.', 'Ishga borishdan oldin nonushta qilaman.'], ['Yemek yedikten sonra çay içerim.', 'Ovqat yegandan keyin choy ichaman.'], ['dişlerimi fırçalarım', 'tishlarimni yuvaman'], ['Yatmadan önce dişlerimi fırçalarım.', 'Yotishdan oldin tishlarimni yuvaman.'], ['eve geldikten sonra', 'uyga kelgandan keyin']],
      sentences: [['İşe gitmeden önce kahvaltı yaparım.', ['İşe', 'gitmeden', 'önce', 'kahvaltı', 'yaparım.'], 'Ishga borishdan oldin nonushta qilaman.'], ['Yemek yedikten sonra çay içerim.', ['Yemek', 'yedikten', 'sonra', 'çay', 'içerim.'], 'Ovqat yegandan keyin choy ichaman.']],
      dialog: [['A', 'İşten sonra ne yaparsın?', 'Ishdan keyin nima qilasan?'], ['B', 'Eve geldikten sonra yemek yaparım.', 'Uyga kelgandan keyin ovqat pishiraman.'], ['A', 'Yatmadan önce?', 'Yotishdan oldin-chi?'], ['B', 'Biraz kitap okurum.', 'Biroz kitob o‘qiyman.']],
      writing: [['Turkcha «Ishga borishdan oldin nonushta qilaman» deb yozing', 'İşe gitmeden önce kahvaltı yaparım'], ['Turkcha «Ovqat yegandan keyin choy ichaman» deb yozing', 'Yemek yedikten sonra çay içerim'], ['Turkcha «ishdan keyin» deb yozing', 'işten sonra']],
    }),
  ],
};
