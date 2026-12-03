import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT29: LangModule = {
  id: 'tr.u29', titleUz: '29-unit: Uy ijarasi va kommunal', descUz: 'Uy qidirish, uy egasi bilan gaplashish, kommunal to‘lovlar va ta’mir.',
  lessons: [
    mk({
      id: 'tr.u29l1', titleUz: 'Uy qidirish', canDoUz: 'ijaraga uy so‘ray olasiz va asosiy shartlarni bilib ola olasiz', minutes: 9,
      blocks: [{ title: 'Kiralık ev', body: ['kiralık — ijaraga beriladigan, satılık — sotiladigan, ev sahibi — uy egasi, emlakçı — rieltor (uy-joy agenti).', 'depozito — garov puli, eşyalı — jihozlangan, eşyasız — jihozsiz.', 'Kira ne kadar? Depozito var mı? Eşyalı mı? Ne zaman taşınabilirim? — Qachon ko‘chib kela olaman? (taşınmak — ko‘chmoq).'] }, { title: 'Bilasizmi?', body: ['Turkiyada ijara shartnomasida odatda bir-ikki oylik garov puli (depozito) olinadi va ko‘chib ketganda, uy buzilmagan bo‘lsa, qaytariladi.'] }],
      cards: [['kiralık', 'ijaraga'], ['satılık', 'sotiladigan'], ['ev sahibi', 'uy egasi'], ['emlakçı', 'rieltor'], ['depozito', 'garov puli'], ['eşyalı', 'jihozlangan'], ['eşyasız', 'jihozsiz'], ['taşınmak', 'ko‘chmoq'], ['Kiralık daire arıyorum.', 'Ijaraga kvartira qidiryapman.'], ['Depozito var mı?', 'Garov puli bormi?'], ['Ne zaman taşınabilirim?', 'Qachon ko‘chib kela olaman?'], ['Ev eşyalı mı?', 'Uy jihozlanganmi?']],
      sentences: [['Kiralık daire arıyorum.', ['Kiralık', 'daire', 'arıyorum.'], 'Ijaraga kvartira qidiryapman.'], ['Ne zaman taşınabilirim?', ['Ne', 'zaman', 'taşınabilirim?'], 'Qachon ko‘chib kela olaman?']],
      dialog: [['A', 'Merhaba, kiralık daire arıyorum.', 'Salom, ijaraga kvartira qidiryapman.'], ['B', 'İki odalı bir daire var. Kira on beş bin lira.', 'Ikki xonali kvartira bor. Ijara o‘n besh ming lira.'], ['A', 'Eşyalı mı? Depozito var mı?', 'Jihozlanganmi? Garov puli bormi?'], ['B', 'Eşyalı. Depozito bir aylık kira.', 'Jihozlangan. Garov puli — bir oylik ijara.']],
      writing: [['Turkcha «Ijaraga kvartira qidiryapman» deb yozing', 'Kiralık daire arıyorum'], ['Turkcha «Qachon ko‘chib kela olaman» deb yozing', 'Ne zaman taşınabilirim'], ['Turkcha «uy egasi» deb yozing', 'ev sahibi']],
    }),
    mk({
      id: 'tr.u29l2', titleUz: 'Kommunal to‘lovlar', canDoUz: 'elektr, suv, gaz va internet to‘lovlari haqida gapira olasiz', minutes: 9,
      blocks: [{ title: 'Faturalar', body: ['fatura — hisob (kommunal), elektrik — elektr, su faturası — suv hisobi, doğalgaz — tabiiy gaz, internet — internet.', 'Faturalar dahil mi? — Kommunal to‘lovlar ichidami? (dahil — ichida, kirgan). aidat — uy-joy xizmat to‘lovi.', 'Faturayı ödedim — Hisobni to‘ladim. Son ödeme tarihi — oxirgi to‘lov sanasi.'] }],
      cards: [['fatura', 'hisob (kommunal)'], ['elektrik', 'elektr'], ['doğalgaz', 'tabiiy gaz'], ['internet', 'internet'], ['dahil', 'ichida, kiritilgan'], ['Faturalar dahil mi?', 'Kommunal to‘lovlar ichidami?'], ['aidat', 'uy-joy xizmat to‘lovi'], ['Faturayı ödedim.', 'Hisobni to‘ladim.'], ['son ödeme tarihi', 'oxirgi to‘lov sanasi'], ['tarih', 'sana'], ['Elektrik faturası çok yüksek.', 'Elektr hisobi juda baland.'], ['yüksek', 'baland, yuqori'], ['ayrı', 'alohida']],
      sentences: [['Faturalar dahil mi?', ['Faturalar', 'dahil', 'mi?'], 'Kommunal to‘lovlar ichidami?'], ['Elektrik faturası çok yüksek.', ['Elektrik', 'faturası', 'çok', 'yüksek.'], 'Elektr hisobi juda baland.']],
      dialog: [['A', 'Kiraya faturalar dahil mi?', 'Ijaraga kommunal to‘lovlar kiradimi?'], ['B', 'Hayır, elektrik ve doğalgaz ayrı.', 'Yo‘q, elektr va gaz alohida.'], ['A', 'İnternet var mı?', 'Internet bormi?'], ['B', 'Var, aidat ile birlikte.', 'Bor, uy-joy xizmat to‘lovi bilan birga.']],
      writing: [['Turkcha «Kommunal to‘lovlar ichidami» deb yozing', 'Faturalar dahil mi'], ['Turkcha «Elektr hisobi juda baland» deb yozing', 'Elektrik faturası çok yüksek'], ['Turkcha «elektr» deb yozing', 'elektrik']],
    }),
    mk({
      id: 'tr.u29l3', titleUz: 'Uyda nosozlik', canDoUz: 'uyda nima buzilganini aytib, ustani chaqira olasiz', minutes: 9,
      blocks: [{ title: 'Arıza ve tamir', body: ['arıza — nosozlik, tamirci — usta, musluk — kran, akıyor — oqyapti: Musluk akıyor — Kran oqyapti.', 'Kalorifer çalışmıyor — Isitish ishlamayapti. Sıcak su yok — Issiq suv yo‘q. elektrik kesildi — elektr o‘chdi.', 'Bir tamirci gönderebilir misiniz? — Usta yubora olasizmi?'] }],
      cards: [['arıza', 'nosozlik'], ['tamirci', 'usta'], ['musluk', 'kran'], ['akıyor', 'oqyapti'], ['Musluk akıyor.', 'Kran oqyapti.'], ['kalorifer', 'isitish (batareya)'], ['Kalorifer çalışmıyor.', 'Isitish ishlamayapti.'], ['Sıcak su yok.', 'Issiq suv yo‘q.'], ['kesildi', 'o‘chdi, uzildi'], ['Elektrik kesildi.', 'Elektr o‘chdi.'], ['Bir tamirci gönderebilir misiniz?', 'Usta yubora olasizmi?']],
      sentences: [['Kalorifer çalışmıyor.', ['Kalorifer', 'çalışmıyor.'], 'Isitish ishlamayapti.'], ['Bir tamirci gönderebilir misiniz?', ['Bir', 'tamirci', 'gönderebilir', 'misiniz?'], 'Usta yubora olasizmi?']],
      dialog: [['A', 'Alo, ev sahibi? Banyoda musluk akıyor.', 'Allo, uy egasimi? Hammomda kran oqyapti.'], ['B', 'Ne zamandan beri?', 'Qachondan beri?'], ['A', 'Dünden beri. Sıcak su da yok.', 'Kechadan beri. Issiq suv ham yo‘q.'], ['B', 'Tamam, yarın bir tamirci göndereceğim.', 'Mayli, ertaga usta yuboraman.']],
      writing: [['Turkcha «Isitish ishlamayapti» deb yozing', 'Kalorifer çalışmıyor'], ['Turkcha «Usta yubora olasizmi» deb yozing', 'Bir tamirci gönderebilir misiniz'], ['Turkcha «usta» deb yozing', 'tamirci']],
    }),
  ],
};
