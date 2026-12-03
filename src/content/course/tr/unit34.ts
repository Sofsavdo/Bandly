import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT34: LangModule = {
  id: 'tr.u34', titleUz: '34-unit: Tashqi ko‘rinish va xarakter', descUz: 'Odamni tasvirlash: bo‘y, soch, ko‘z, kiyim va xarakter.',
  lessons: [
    mk({
      id: 'tr.u34l1', titleUz: 'Qanday ko‘rinadi?', canDoUz: 'odamning tashqi ko‘rinishini tasvirlay olasiz', minutes: 9,
      blocks: [{ title: 'Tasvirlash', body: ['Boyu uzun — bo‘yi baland, boyu kısa — bo‘yi past. Saçı siyah — sochi qora. Gözleri mavi — ko‘zlari ko‘k.', 'Nasıl biri? — Qanday odam? Gözlük takıyor — ko‘zoynak taqadi. Sakallı — soqolli.'] }, { title: 'Bilasizmi?', body: ['Turk tilida «boy» so‘zi o‘zbekcha «bo‘y» bilan bir xil ma’noda: «Boyun kaç?» — «Bo‘ying necha?». Ko‘p turk va o‘zbek so‘zlari bir ildizdan, faqat talaffuz biroz boshqacha.'] }],
      cards: [['boy', 'bo‘y'], ['saç', 'soch'], ['göz', 'ko‘z'], ['uzun boylu', 'bo‘yi baland'], ['kısa boylu', 'bo‘yi past'], ['zayıf', 'ozg‘in'], ['şişman', 'semiz'], ['sarışın', 'sariq sochli'], ['esmer', 'qorachadan kelgan'], ['gözlük', 'ko‘zoynak'], ['takmak', 'taqmoq'], ['sakal', 'soqol'], ['Nasıl biri?', 'Qanday odam?']],
      sentences: [['Abim uzun boylu ve zayıf.', ['Abim', 'uzun', 'boylu', 've', 'zayıf.'], 'Akam bo‘yi baland va ozg‘in.'], ['Ayşe gözlük takıyor.', ['Ayşe', 'gözlük', 'takıyor.'], 'Ayshe ko‘zoynak taqadi.']],
      dialog: [['A', 'Yeni öğretmen nasıl biri?', 'Yangi o‘qituvchi qanday odam?'], ['B', 'Uzun boylu, esmer. Gözlük takıyor.', 'Bo‘yi baland, qorachadan kelgan. Ko‘zoynak taqadi.'], ['A', 'Sakalı var mı?', 'Soqoli bormi?'], ['B', 'Evet, küçük bir sakalı var.', 'Ha, kichkina soqoli bor.']],
      writing: [['Turkcha «Akam bo‘yi baland va ozg‘in» deb yozing', 'Abim uzun boylu ve zayıf'], ['Turkcha «Ayshe ko‘zoynak taqadi» deb yozing', 'Ayşe gözlük takıyor'], ['Turkcha «soch» deb yozing', 'saç']],
    }),
    mk({
      id: 'tr.u34l2', titleUz: 'Xarakter', canDoUz: 'odamning xarakterini bir necha so‘z bilan ayta olasiz', minutes: 9,
      blocks: [{ title: 'Xarakter sifatlari', body: ['iyi kalpli — mehribon, komik — kulgili, ciddi — jiddiy, utangaç — uyatchan, sabırlı — sabrli, sinirli — jahldor.', 'O çok sabırlı biri — U juda sabrli odam. -lı/-li — …li: sabır → sabırlı, sinir → sinirli.'] }],
      cards: [['karakter', 'xarakter'], ['iyi kalpli', 'mehribon'], ['komik', 'kulgili'], ['ciddi', 'jiddiy'], ['utangaç', 'uyatchan'], ['sabırlı', 'sabrli'], ['sinirli', 'jahldor'], ['tembel', 'dangasa'], ['dürüst', 'halol'], ['akıllı', 'aqlli'], ['konuşkan', 'gapdon, ko‘p gapiradigan'], ['sessiz', 'kamgap'], ['O çok iyi kalpli biri.', 'U juda mehribon odam.']],
      sentences: [['Patronum ciddi ama dürüst.', ['Patronum', 'ciddi', 'ama', 'dürüst.'], 'Xo‘jayinim jiddiy, lekin halol.'], ['Kardeşim çok konuşkan.', ['Kardeşim', 'çok', 'konuşkan.'], 'Ukam juda gapdon.']],
      dialog: [['A', 'Yeni iş arkadaşın nasıl?', 'Yangi hamkasbing qanday?'], ['B', 'Çok iyi kalpli ve komik.', 'Juda mehribon va kulgili.'], ['A', 'Patronun?', 'Xo‘jayining-chi?'], ['B', 'Biraz sinirli ama dürüst.', 'Biroz jahldor, lekin halol.']],
      writing: [['Turkcha «Xo‘jayinim jiddiy, lekin halol» deb yozing', 'Patronum ciddi ama dürüst'], ['Turkcha «Ukam juda gapdon» deb yozing', 'Kardeşim çok konuşkan'], ['Turkcha «dangasa» deb yozing', 'tembel']],
    }),
    mk({
      id: 'tr.u34l3', titleUz: 'Kim u? Tasvirlab bering', canDoUz: 'tanishingizni boshqa odamga tasvirlab bera olasiz', minutes: 9,
      blocks: [{ title: 'Kiyim bilan tasvirlash', body: ['Kırmızı elbiseli kadın — qizil ko‘ylakli ayol. Siyah ceketli adam — qora kurtkali erkak.', 'kadın — ayol, erkek — erkak, yaşlı — keksa, genç — yosh, orta yaşlı — o‘rta yoshli.'] }],
      cards: [['kadın', 'ayol'], ['erkek', 'erkak'], ['yaşlı', 'keksa'], ['orta yaşlı', 'o‘rta yoshli'], ['ceket', 'kurtka, pidjak'], ['elbiseli', 'ko‘ylakli'], ['ceketli', 'kurtkali'], ['benzemek', 'o‘xshamoq'], ['Annene benziyorsun.', 'Onangga o‘xshaysan.'], ['tanımak', 'tanimoq'], ['Kırmızı elbiseli kadın kim?', 'Qizil ko‘ylakli ayol kim?'], ['tarif etmek', 'tasvirlamoq']],
      sentences: [['Kırmızı elbiseli kadın kim?', ['Kırmızı', 'elbiseli', 'kadın', 'kim?'], 'Qizil ko‘ylakli ayol kim?'], ['Annene çok benziyorsun.', ['Annene', 'çok', 'benziyorsun.'], 'Onangga juda o‘xshaysan.']],
      dialog: [['A', 'Kırmızı elbiseli kadın kim?', 'Qizil ko‘ylakli ayol kim?'], ['B', 'O benim ablam. Yanındaki siyah ceketli erkek de eşi.', 'U mening opam. Yonidagi qora kurtkali erkak — eri.'], ['A', 'Ablan annene çok benziyor.', 'Opang onangga juda o‘xshaydi.'], ['B', 'Evet, herkes öyle söylüyor.', 'Ha, hamma shunday deydi.']],
      writing: [['Turkcha «Qizil ko‘ylakli ayol kim» deb yozing', 'Kırmızı elbiseli kadın kim'], ['Turkcha «Onangga juda o‘xshaysan» deb yozing', 'Annene çok benziyorsun'], ['Turkcha «ayol» deb yozing', 'kadın']],
    }),
  ],
};
