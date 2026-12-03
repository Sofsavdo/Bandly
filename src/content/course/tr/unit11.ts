import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT11: LangModule = {
  id: 'tr.u11', titleUz: '11-unit: Uy', descUz: 'Xonalar, uy jihozlari va uydagi ishlar.',
  lessons: [
    mk({
      id: 'tr.u11l1', titleUz: 'Xonalar va ijara', canDoUz: 'uyingiz necha xonaliligini ayta olasiz va ijara narxini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Ev ve oda', body: ['oda — xona, mutfak — oshxona, banyo — hammom, tuvalet — hojatxona, salon — mehmonxona, yatak odası — yotoqxona, balkon — balkon.', 'daire — kvartira, kira — ijara. Kira ne kadar? — Ijara qancha? bin — ming: beş bin lira.', 'Evim üç odalı — Uyim uch xonali (-lı/-li — «…li»).'] }, { title: 'Bilasizmi?', body: ['Turk uylarida ostonada poyabzal yechiladi va mehmonga shippak (terlik) beriladi — xuddi o‘zbek xonadonlaridagidek.'] }],
      cards: [['oda', 'xona'], ['mutfak', 'oshxona'], ['banyo', 'vannaxona, hammom'], ['tuvalet', 'hojatxona'], ['salon', 'mehmonxona (xona)'], ['yatak odası', 'yotoqxona'], ['balkon', 'balkon'], ['daire', 'kvartira'], ['kira', 'ijara'], ['bin', 'ming'], ['Kira ne kadar?', 'Ijara qancha?'], ['Evim üç odalı.', 'Uyim uch xonali.']],
      sentences: [['Evim iki odalı.', ['Evim', 'iki', 'odalı.'], 'Uyim ikki xonali.'], ['Mutfak çok küçük.', ['Mutfak', 'çok', 'küçük.'], 'Oshxona juda kichik.']],
      dialog: [['A', 'Eviniz kaç odalı?', 'Uyingiz necha xonali?'], ['B', 'Üç odalı.', 'Uch xonali.'], ['A', 'Kira ne kadar?', 'Ijara qancha?'], ['B', 'Beş bin lira.', 'Besh ming lira.']],
      writing: [['Turkcha «Uyim ikki xonali» deb yozing', 'Evim iki odalı'], ['Turkcha «Oshxona juda kichik» deb yozing', 'Mutfak çok küçük'], ['Turkcha «oshxona» deb yozing', 'mutfak'], ['Turkcha «ijara» deb yozing', 'kira']],
    }),
    mk({
      id: 'tr.u11l2', titleUz: 'Uy jihozlari', canDoUz: 'uydagi jihozlarni nomlay olasiz va nima buzilganini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Eşyalar — jihozlar', body: ['yatak — karavot, dolap — shkaf, buzdolabı — muzlatgich, çamaşır makinesi — kir yuvish mashinasi, televizyon — televizor, lamba — chiroq, halı — gilam.', 'Odada bir yatak var — Xonada bitta karavot bor. Buzdolabı mutfakta — Muzlatgich oshxonada.', 'bozuk — buzuq: Çamaşır makinesi bozuk. ama — lekin.'] }],
      cards: [['yatak', 'karavot'], ['dolap', 'shkaf'], ['buzdolabı', 'muzlatgich'], ['çamaşır makinesi', 'kir yuvish mashinasi'], ['televizyon', 'televizor'], ['lamba', 'chiroq'], ['halı', 'gilam'], ['bozuk', 'buzuq'], ['ama', 'lekin'], ['Odada bir yatak var.', 'Xonada bitta karavot bor.'], ['Buzdolabı mutfakta.', 'Muzlatgich oshxonada.'], ['Çamaşır makinesi bozuk.', 'Kir yuvish mashinasi buzuq.']],
      sentences: [['Odada bir yatak ve bir dolap var.', ['Odada', 'bir', 'yatak', 've', 'bir', 'dolap', 'var.'], 'Xonada bitta karavot va bitta shkaf bor.'], ['Çamaşır makinesi bozuk.', ['Çamaşır', 'makinesi', 'bozuk.'], 'Kir yuvish mashinasi buzuq.']],
      dialog: [['A', 'Mutfakta buzdolabı var mı?', 'Oshxonada muzlatgich bormi?'], ['B', 'Evet, var.', 'Ha, bor.'], ['A', 'Çamaşır makinesi var mı?', 'Kir yuvish mashinasi bormi?'], ['B', 'Var ama bozuk.', 'Bor, lekin buzuq.']],
      writing: [['Turkcha «Xonada bitta karavot va bitta shkaf bor» deb yozing', 'Odada bir yatak ve bir dolap var'], ['Turkcha «Kir yuvish mashinasi buzuq» deb yozing', 'Çamaşır makinesi bozuk'], ['Turkcha «buzuq» deb yozing', 'bozuk'], ['Turkcha «karavot» deb yozing', 'yatak']],
    }),
    mk({
      id: 'tr.u11l3', titleUz: 'Uydagi ishlar', canDoUz: 'uyda nima ish qilayotganingizni ayta olasiz: Evi temizliyorum, Yemek yapıyorum', minutes: 9,
      blocks: [{ title: 'Ev işleri', body: ['temizlemek — tozalamoq: Evi temizliyorum. yıkamak — yuvmoq: Bulaşık yıkıyorum — Idish yuvyapman.', 'Tushum kelishigi (-ı/-i/-u/-ü, unlidan keyin -yı/-yi): ev → evi (uyni), pencere → pencereyi (derazani), kapı → kapıyı (eshikni).', 'açmak — ochmoq, kapatmak — yopmoq. yemek yapmak — ovqat pishirmoq.'] }],
      cards: [['temizlemek', 'tozalamoq'], ['Evi temizliyorum.', 'Uyni tozalayapman.'], ['yıkamak', 'yuvmoq'], ['bulaşık', 'idish-tovoq'], ['Bulaşık yıkıyorum.', 'Idish yuvyapman.'], ['çamaşır', 'kir'], ['yemek yapmak', 'ovqat pishirmoq'], ['Yemek yapıyorum.', 'Ovqat pishiryapman.'], ['açmak', 'ochmoq'], ['kapatmak', 'yopmoq'], ['Kapıyı kapatın lütfen.', 'Eshikni yoping, iltimos.'], ['Pencereyi açıyorum.', 'Derazani ochyapman.']],
      sentences: [['Bulaşık yıkıyorum.', ['Bulaşık', 'yıkıyorum.'], 'Idish yuvyapman.'], ['Pencereyi açıyorum.', ['Pencereyi', 'açıyorum.'], 'Derazani ochyapman.']],
      dialog: [['A', 'Ne yapıyorsun?', 'Nima qilyapsan?'], ['B', 'Evi temizliyorum. Sen?', 'Uyni tozalayapman. Sen-chi?'], ['A', 'Yemek yapıyorum.', 'Ovqat pishiryapman.'], ['B', 'Güzel!', 'Zo‘r!']],
      writing: [['Turkcha «Idish yuvyapman» deb yozing', 'Bulaşık yıkıyorum'], ['Turkcha «Derazani ochyapman» deb yozing', 'Pencereyi açıyorum'], ['Turkcha «ochmoq» deb yozing', 'açmak']],
    }),
  ],
};
