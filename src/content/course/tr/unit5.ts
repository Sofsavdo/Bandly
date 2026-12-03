import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT5: LangModule = {
  id: 'tr.u5', titleUz: '5-unit: Ovqat va ichimlik', descUz: 'Ovqat nomlari, «istiyorum» (xohlayman) va restoranda buyurtma berish.',
  lessons: [
    mk({
      id: 'tr.u5l1', titleUz: 'Ovqat va ichimliklar', canDoUz: 'asosiy ovqat va ichimliklarni nomlay olasiz va oddiy buyurtma bera olasiz', minutes: 9,
      blocks: [{ title: 'Yemek — ovqat', body: ['ekmek — non, peynir — pishloq, yumurta — tuxum, et — go‘sht, tavuk — tovuq, pilav — palov (guruch), meyve — meva, sebze — sabzavot, kahve — qahva.', 'Ne istersiniz? — Nima xohlaysiz? (ofitsiant yoki sotuvchi so‘raydi). Javob: Bir kahve lütfen — Bitta qahva, iltimos.', 've — va: çay ve ekmek — choy va non.'] }, { title: 'Bilasizmi?', body: ['Turkiyada choy — eng ko‘p ichiladigan ichimlik: u kichik lola shaklidagi stakanda ichiladi. Turk qahvasi madaniyati esa YUNESKO nomoddiy madaniy merosi ro‘yxatiga kiritilgan.'] }],
      cards: [['ekmek', 'non'], ['kahve', 'qahva'], ['peynir', 'pishloq'], ['yumurta', 'tuxum'], ['et', 'go‘sht'], ['tavuk', 'tovuq'], ['pilav', 'palov, guruch'], ['meyve', 'meva'], ['elma', 'olma'], ['sebze', 'sabzavot'], ['ve', 'va'], ['Ne istersiniz?', 'Nima xohlaysiz?'], ['Bir kahve lütfen.', 'Bitta qahva, iltimos.']],
      sentences: [['Bir kahve lütfen.', ['Bir', 'kahve', 'lütfen.'], 'Bitta qahva, iltimos.'], ['Çay ve ekmek lütfen.', ['Çay', 've', 'ekmek', 'lütfen.'], 'Choy va non, iltimos.']],
      dialog: [['A', 'Ne istersiniz?', 'Nima xohlaysiz?'], ['B', 'Bir çay lütfen.', 'Bitta choy, iltimos.'], ['A', 'Ekmek?', 'Non-chi?'], ['B', 'Evet, ekmek ve peynir lütfen.', 'Ha, non va pishloq, iltimos.']],
      writing: [['Turkcha «Bitta qahva, iltimos» deb yozing', 'Bir kahve lütfen'], ['Turkcha «Choy va non, iltimos» deb yozing', 'Çay ve ekmek lütfen'], ['Turkcha «non» deb yozing', 'ekmek'], ['Turkcha «go‘sht» deb yozing', 'et']],
    }),
    mk({
      id: 'tr.u5l2', titleUz: 'Xohlayman: istiyorum', canDoUz: 'nima xohlashingizni va xohlamasligingizni ayta olasiz; qornim och / to‘q deya olasiz', minutes: 9,
      blocks: [{ title: 'istiyorum / istemiyorum', body: ['istiyorum — xohlayman, istemiyorum — xohlamayman. Savol: istiyor musunuz? — xohlaysizmi?', 'Açım — qornim och, Tokum — to‘qman, Susadım — chanqadim.', 'Ovqat odobi: Afiyet olsun — Osh bo‘lsin, yoqimli ishtaha (ovqat oldidan yoki keyin). Ellerinize sağlık — Qo‘lingiz dard ko‘rmasin (ovqat pishirgan kishiga).'] }],
      cards: [['istiyorum', 'xohlayman'], ['istemiyorum', 'xohlamayman'], ['istiyor musunuz?', 'xohlaysizmi?'], ['Su istiyorum.', 'Suv xohlayman.'], ['Çay istiyor musunuz?', 'Choy xohlaysizmi?'], ['Açım.', 'Qornim och.'], ['Çok açım.', 'Qornim juda och.'], ['Susadım.', 'Chanqadim.'], ['Tokum.', 'To‘qman.'], ['Afiyet olsun.', 'Osh bo‘lsin! (Yoqimli ishtaha)'], ['Ellerinize sağlık.', 'Qo‘lingiz dard ko‘rmasin.']],
      sentences: [['Su istiyorum.', ['Su', 'istiyorum.'], 'Suv xohlayman.'], ['Çay istemiyorum.', ['Çay', 'istemiyorum.'], 'Choy xohlamayman.']],
      dialog: [['A', 'Çay istiyor musunuz?', 'Choy xohlaysizmi?'], ['B', 'Hayır, teşekkürler. Su istiyorum.', 'Yo‘q, rahmat. Suv xohlayman.'], ['A', 'Ekmek istiyor musunuz?', 'Non xohlaysizmi?'], ['B', 'Evet, çok açım.', 'Ha, qornim juda och.']],
      writing: [['Turkcha «Suv xohlayman» deb yozing', 'Su istiyorum'], ['Turkcha «Choy xohlamayman» deb yozing', 'Çay istemiyorum'], ['Turkcha «Chanqadim» deb yozing', 'Susadım']],
    }),
    mk({
      id: 'tr.u5l3', titleUz: 'Restoranda', canDoUz: 'restoranda ovqat buyurtma qila olasiz va hisobni so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Lokantada', body: ['lokanta — oshxona (restoran), garson — ofitsiant, menü — menyu, hesap — hisob.', 'çorba — sho‘rva, kebap — kabob, salata — salat, tatlı — shirinlik.', 'Hesap lütfen — Hisobni bering. Çok lezzetli — Juda mazali.'] }],
      cards: [['lokanta', 'oshxona, restoran'], ['menü', 'menyu'], ['garson', 'ofitsiant'], ['hesap', 'hisob'], ['Hesap lütfen.', 'Hisobni bering, iltimos.'], ['çorba', 'sho‘rva'], ['kebap', 'kabob'], ['salata', 'salat'], ['tatlı', 'shirinlik'], ['Çok lezzetli.', 'Juda mazali.'], ['Bir çorba ve bir kebap lütfen.', 'Bitta sho‘rva va bitta kabob, iltimos.']],
      sentences: [['Hesap lütfen.', ['Hesap', 'lütfen.'], 'Hisobni bering, iltimos.'], ['Çok lezzetli.', ['Çok', 'lezzetli.'], 'Juda mazali.']],
      dialog: [['A', 'Ne istersiniz?', 'Nima xohlaysiz?'], ['B', 'Bir çorba ve bir kebap lütfen.', 'Bitta sho‘rva va bitta kabob, iltimos.'], ['A', 'Tatlı istiyor musunuz?', 'Shirinlik xohlaysizmi?'], ['B', 'Hayır, teşekkürler. Hesap lütfen.', 'Yo‘q, rahmat. Hisobni bering.']],
      writing: [['Turkcha «Hisobni bering, iltimos» deb yozing', 'Hesap lütfen'], ['Turkcha «Juda mazali» deb yozing', 'Çok lezzetli'], ['Turkcha «sho‘rva» deb yozing', 'çorba']],
    }),
  ],
};
