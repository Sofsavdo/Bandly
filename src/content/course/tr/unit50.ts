import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT50: LangModule = {
  id: 'tr.u50', titleUz: '50-unit: Ravishdoshlar: -arak, -ip, -madan', descUz: 'Harakatni qanday bajarilganini, ketma-ketlikni va “…masdan” ni aytish.',
  lessons: [
    mk({
      id: 'tr.u50l1', titleUz: '…ib, …gan holda: -arak', canDoUz: 'harakat qanday usulda bajarilganini ayta olasiz', minutes: 9,
      blocks: [{ title: '-arak / -erek', body: ['Fe’l + -arak = “…ib, …gan holda”: Koşarak geldi — Yugurib keldi. Gülerek konuştu — Kulib gapirdi.', 'Usul: Otobüse binerek işe gidiyorum — Avtobusga chiqib ishga boraman.'] }, { title: 'Bilasizmi?', body: ['Turk tilida -arak va -ip ikkalasi ham “…ib” deb tarjima qilinadi, lekin farqi bor: -arak harakatning usulini (qanday?), -ip esa ketma-ketlikni (avval, keyin) bildiradi. Yazarak öğreniyorum — yozib o‘rganyapman (usul); Yazıp gönderdim — yozdim-da yubordim (ketma-ketlik).'] }],
      cards: [['koşarak', 'yugurib'], ['Koşarak geldi.', 'Yugurib keldi.'], ['gülerek', 'kulib'], ['Gülerek konuştu.', 'Kulib gapirdi.'], ['binerek', 'minib, chiqib (transportga)'], ['Otobüse binerek işe gidiyorum.', 'Avtobusga chiqib ishga boraman.'], ['yazarak', 'yozib'], ['Yazarak öğreniyorum.', 'Yozib o‘rganyapman.'], ['dinleyerek', 'tinglab'], ['Müzik dinleyerek çalışıyorum.', 'Musiqa tinglab ishlayapman.'], ['Nasıl öğreniyorsun?', 'Qanday o‘rganyapsan?']],
      sentences: [['Koşarak geldi.', ['Koşarak', 'geldi.'], 'Yugurib keldi.'], ['Otobüse binerek işe gidiyorum.', ['Otobüse', 'binerek', 'işe', 'gidiyorum.'], 'Avtobusga chiqib ishga boraman.']],
      dialog: [['A', 'Türkçeyi nasıl öğreniyorsun?', 'Turkchani qanday o‘rganyapsan?'], ['B', 'Yazarak öğreniyorum.', 'Yozib o‘rganyapman.'], ['A', 'Ben de müzik dinleyerek çalışıyorum.', 'Men ham musiqa tinglab shug‘ullanaman.'], ['B', 'Güzel fikir!', 'Yaxshi fikr!']],
      writing: [['Turkcha «Yugurib keldi» deb yozing', 'Koşarak geldi'], ['Turkcha «Yozib o‘rganyapman» deb yozing', 'Yazarak öğreniyorum']],
    }),
    mk({
      id: 'tr.u50l2', titleUz: '…ib (ketma-ket): -ip', canDoUz: 'ikki harakatni ketma-ket bog‘lay olasiz', minutes: 9,
      blocks: [{ title: '-ıp / -ip / -up / -üp', body: ['Ikki harakat ketma-ket, zamon oxirgi fe’lda: Eve gidip dinlendim — Uyga borib dam oldim. Markete uğrayıp ekmek aldım.', 'Inkor oxirgi fe’lda: Yemek yiyip uyumadım — ovqat yeb, uxlamadim (inkor faqat uxlashga).'] }],
      cards: [['gidip', 'borib'], ['Eve gidip dinlendim.', 'Uyga borib dam oldim.'], ['uğramak', 'kirib o‘tmoq'], ['Markete uğrayıp ekmek aldım.', 'Do‘konga kirib non oldim.'], ['oturup', 'o‘tirib'], ['Oturup konuşalım.', 'O‘tirib gaplashaylik.'], ['kalkıp', 'turib'], ['Sabah kalkıp koşuya çıkıyorum.', 'Ertalab turib yugurishga chiqaman.'], ['koşu', 'yugurish'], ['yazıp göndermek', 'yozib yubormoq'], ['Mesajı yazıp gönderdim.', 'Xabarni yozib yubordim.']],
      sentences: [['Eve gidip dinlendim.', ['Eve', 'gidip', 'dinlendim.'], 'Uyga borib dam oldim.'], ['Mesajı yazıp gönderdim.', ['Mesajı', 'yazıp', 'gönderdim.'], 'Xabarni yozib yubordim.']],
      dialog: [['A', 'İşten sonra ne yaptın?', 'Ishdan keyin nima qilding?'], ['B', 'Markete uğrayıp ekmek aldım. Sonra eve gidip dinlendim.', 'Do‘konga kirib non oldim. Keyin uyga borib dam oldim.'], ['A', 'Yarın görüşelim mi?', 'Ertaga ko‘rishamizmi?'], ['B', 'Olur, oturup konuşalım.', 'Mayli, o‘tirib gaplashaylik.']],
      writing: [['Turkcha «Uyga borib dam oldim» deb yozing', 'Eve gidip dinlendim'], ['Turkcha «Xabarni yozib yubordim» deb yozing', 'Mesajı yazıp gönderdim']],
    }),
    mk({
      id: 'tr.u50l3', titleUz: '…masdan: -madan', canDoUz: 'biror ishni qilmasdan boshqasini qilganini ayta olasiz', minutes: 9,
      blocks: [{ title: '-madan / -meden', body: ['Fe’l + -madan = “…masdan”: Kahvaltı yapmadan çıktım — Nonushta qilmasdan chiqdim.', 'Ogohlantirish: Sormadan almayın — So‘ramasdan olmang. Düşünmeden konuşma — O‘ylamasdan gapirma.'] }],
      cards: [['yapmadan', 'qilmasdan'], ['Kahvaltı yapmadan çıktım.', 'Nonushta qilmasdan chiqdim.'], ['sormadan', 'so‘ramasdan'], ['Sormadan almayın.', 'So‘ramasdan olmang.'], ['düşünmeden', 'o‘ylamasdan'], ['Düşünmeden konuşma.', 'O‘ylamasdan gapirma.'], ['haber vermeden', 'xabar bermasdan'], ['Haber vermeden gelmeyin.', 'Xabar bermasdan kelmang.'], ['okumadan', 'o‘qimasdan'], ['Sözleşmeyi okumadan imzalama.', 'Shartnomani o‘qimasdan imzolama.'], ['imzalamak', 'imzolamoq']],
      sentences: [['Kahvaltı yapmadan çıktım.', ['Kahvaltı', 'yapmadan', 'çıktım.'], 'Nonushta qilmasdan chiqdim.'], ['Sözleşmeyi okumadan imzalama.', ['Sözleşmeyi', 'okumadan', 'imzalama.'], 'Shartnomani o‘qimasdan imzolama.']],
      dialog: [['A', 'Çok açım. Kahvaltı yapmadan çıktım.', 'Juda ochman. Nonushta qilmasdan chiqdim.'], ['B', 'Gel, bir şey yiyelim.', 'Yur, biror narsa yeymiz.'], ['A', 'Yeni işte sözleşme verdiler.', 'Yangi ishda shartnoma berishdi.'], ['B', 'Sözleşmeyi okumadan imzalama.', 'Shartnomani o‘qimasdan imzolama.']],
      writing: [['Turkcha «Nonushta qilmasdan chiqdim» deb yozing', 'Kahvaltı yapmadan çıktım'], ['Turkcha «O‘ylamasdan gapirma» deb yozing', 'Düşünmeden konuşma']],
    }),
  ],
};
