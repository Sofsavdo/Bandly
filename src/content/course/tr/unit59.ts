import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT59: LangModule = {
  id: 'tr.u59', titleUz: '59-unit: Taqdimot va bahs', descUz: 'Grafikni tasvirlash, dalil keltirish va taqdimot tuzilishi.',
  lessons: [
    mk({
      id: 'tr.u59l1', titleUz: 'Grafikni tasvirlash', canDoUz: 'grafikdagi o‘sish va pasayishni aniq ayta olasiz', minutes: 9,
      blocks: [{ title: 'Grafik', body: ['Grafik … gösteriyor — Grafik … ni ko‘rsatyapti. Oran yüzde ondan yüzde yirmiye çıktı — Ulush o‘n foizdan yigirma foizga chiqdi.', 'Pasayish: belirgin şekilde düştü — sezilarli kamaydi. Qiyos: geçen yıla göre — o‘tgan yilga nisbatan.'] }, { title: 'Bilasizmi?', body: ['Turk tilida foiz raqamdan oldin aytiladi: “yüzde yirmi” — “foiz yigirma”, ya’ni 20 %. Yozuvda ham belgi oldinda turadi: %20. Bu o‘zbek va rus tilidagi tartibning aksi.'] }],
      cards: [['grafik', 'grafik'], ['göstermek', 'ko‘rsatmoq'], ['Grafik Türkçe öğrenenlerin sayısını gösteriyor.', 'Grafik turk tilini o‘rganuvchilar sonini ko‘rsatyapti.'], ['oran', 'ulush, nisbat'], ['yüzde', 'foiz'], ['Oran yüzde ondan yüzde yirmiye çıktı.', 'Ulush o‘n foizdan yigirma foizga chiqdi.'], ['belirgin şekilde', 'sezilarli darajada'], ['Sayı belirgin şekilde düştü.', 'Son sezilarli kamaydi.'], ['geçen yıla göre', 'o‘tgan yilga nisbatan'], ['Geçen yıla göre daha fazla.', 'O‘tgan yilga nisbatan ko‘proq.'], ['Grafik neyi gösteriyor?', 'Grafik nimani ko‘rsatyapti?']],
      sentences: [['Sayı belirgin şekilde düştü.', ['Sayı', 'belirgin', 'şekilde', 'düştü.'], 'Son sezilarli kamaydi.'], ['Geçen yıla göre daha fazla.', ['Geçen', 'yıla', 'göre', 'daha', 'fazla.'], 'O‘tgan yilga nisbatan ko‘proq.']],
      dialog: [['A', 'Grafik neyi gösteriyor?', 'Grafik nimani ko‘rsatyapti?'], ['B', 'Grafik Türkçe öğrenenlerin sayısını gösteriyor.', 'Grafik turk tilini o‘rganuvchilar sonini ko‘rsatyapti.'], ['A', 'Sayı arttı mı?', 'Son oshdimi?'], ['B', 'Evet, oran yüzde ondan yüzde yirmiye çıktı.', 'Ha, ulush o‘n foizdan yigirma foizga chiqdi.']],
      writing: [['Turkcha «Son sezilarli kamaydi» deb yozing', 'Sayı belirgin şekilde düştü'], ['Turkcha «O‘tgan yilga nisbatan ko‘proq» deb yozing', 'Geçen yıla göre daha fazla']],
    }),
    mk({
      id: 'tr.u59l2', titleUz: 'Dalil keltirish', canDoUz: 'tarafdor va qarshi dalillarni keltira olasiz', minutes: 9,
      blocks: [{ title: 'Kanıt', body: ['Bunun lehine bir argüman şu: … — Uning foydasiga bir dalil shu: … Aleyhine — qarshi: Buna karşı olarak şunu söyleyebiliriz …', 'Qisman rozilik: Haklısınız ama … Rad: Bu beni ikna etmiyor — Bu meni ishontirmaydi.'] }],
      cards: [['argüman', 'dalil'], ['lehine', 'foydasiga'], ['aleyhine', 'qarshi'], ['Bunun lehine bir argüman var.', 'Uning foydasiga bir dalil bor.'], ['ikna etmek', 'ishontirmoq'], ['Bu beni ikna etmiyor.', 'Bu meni ishontirmaydi.'], ['evden çalışmak', 'uydan ishlash'], ['Evden çalışmak zaman kazandırır.', 'Uydan ishlash vaqtni tejaydi.'], ['kazandırmak', 'yutuq bermoq, tejatmoq'], ['Haklısınız ama insan yalnız kalabilir.', 'Haqsiz, lekin odam yolg‘iz qolishi mumkin.'], ['Yarın devam edelim.', 'Ertaga davom ettiraylik.']],
      sentences: [['Bu beni ikna etmiyor.', ['Bu', 'beni', 'ikna', 'etmiyor.'], 'Bu meni ishontirmaydi.'], ['Evden çalışmak zaman kazandırır.', ['Evden', 'çalışmak', 'zaman', 'kazandırır.'], 'Uydan ishlash vaqtni tejaydi.']],
      dialog: [['A', 'Evden çalışmak zaman kazandırır. Bunun lehine bir argüman var.', 'Uydan ishlash vaqtni tejaydi. Uning foydasiga bir dalil bor.'], ['B', 'Haklısınız ama insan yalnız kalabilir.', 'Haqsiz, lekin odam yolg‘iz qolishi mumkin.'], ['A', 'Bu beni ikna etmiyor.', 'Bu meni ishontirmaydi.'], ['B', 'Tamam, yarın devam edelim.', 'Xo‘p, ertaga davom ettiraylik.']],
      writing: [['Turkcha «Bu meni ishontirmaydi» deb yozing', 'Bu beni ikna etmiyor'], ['Turkcha «Uydan ishlash vaqtni tejaydi» deb yozing', 'Evden çalışmak zaman kazandırır']],
    }),
    mk({
      id: 'tr.u59l3', titleUz: 'Taqdimot tuzilishi', canDoUz: 'qisqa taqdimotni boshlab, tuzib va yakunlay olasiz', minutes: 9,
      blocks: [{ title: 'Sunum', body: ['Boshlash: Bugün size … hakkında bilgi vereceğim. Öncelikle konuyu tanıtmak istiyorum.', 'Davomi: Ardından avantaj ve dezavantajlardan bahsedeceğim. Yakun: Son olarak kendi görüşümü söylemek istiyorum. Dinlediğiniz için teşekkürler.'] }],
      cards: [['sunum', 'taqdimot'], ['Bugün size bu konu hakkında bilgi vereceğim.', 'Bugun sizga bu mavzu haqida ma’lumot beraman.'], ['öncelikle', 'avvalo'], ['tanıtmak', 'tanishtirmoq'], ['Öncelikle konuyu tanıtmak istiyorum.', 'Avvalo mavzuni tanishtirmoqchiman.'], ['ardından', 'so‘ngra'], ['son olarak', 'va nihoyat'], ['Son olarak kendi görüşümü söylemek istiyorum.', 'Va nihoyat, o‘z fikrimni aytmoqchiman.'], ['görüş', 'fikr, nuqtai nazar'], ['Dinlediğiniz için teşekkürler.', 'Tinglaganingiz uchun rahmat.'], ['Sorunuz var mı?', 'Savolingiz bormi?']],
      sentences: [['Öncelikle konuyu tanıtmak istiyorum.', ['Öncelikle', 'konuyu', 'tanıtmak', 'istiyorum.'], 'Avvalo mavzuni tanishtirmoqchiman.'], ['Dinlediğiniz için teşekkürler.', ['Dinlediğiniz', 'için', 'teşekkürler.'], 'Tinglaganingiz uchun rahmat.']],
      dialog: [['A', 'Son olarak kendi görüşümü söylemek istiyorum. Dinlediğiniz için teşekkürler.', 'Va nihoyat, o‘z fikrimni aytmoqchiman. Tinglaganingiz uchun rahmat.'], ['B', 'Teşekkürler! Bir sorum var.', 'Rahmat! Bir savolim bor.'], ['A', 'Buyurun. Başka sorunuz var mı?', 'Marhamat. Yana savolingiz bormi?'], ['B', 'Hayır. Çok güzel bir sunumdu.', 'Yo‘q. Juda yaxshi taqdimot bo‘ldi.']],
      writing: [['Turkcha «Tinglaganingiz uchun rahmat» deb yozing', 'Dinlediğiniz için teşekkürler'], ['Turkcha «Avvalo mavzuni tanishtirmoqchiman» deb yozing', 'Öncelikle konuyu tanıtmak istiyorum']],
    }),
  ],
};
