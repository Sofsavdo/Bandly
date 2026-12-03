import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT7: LangModule = {
  id: 'tr.u7', titleUz: '7-unit: Kundalik ishlar', descUz: 'Hozirgi zamon -iyor: «gidiyorum, çalışıyorum», inkor va savol.',
  lessons: [
    mk({
      id: 'tr.u7l1', titleUz: 'Men … yapman: -iyorum', canDoUz: 'hozir nima qilayotganingizni ayta olasiz: İşe gidiyorum, Çay içiyorum', minutes: 9,
      blocks: [{ title: 'Hozirgi zamon: -(ı)yor + um', body: ['Fe’lning lug‘at shakli -mek/-mak bilan tugaydi: gitmek — bormoq. Negiz: git-, gel-, iç-.', 'Negiz + (ı/i/u/ü)yor + um = «…yapman»: iç → içiyorum (ichyapman), çalış → çalışıyorum (ishlayapman). Unli bilan tugasa, unli tushadi: bekle → bekliyorum.', 'Ba’zi negizlar o‘zgaradi: git → gidiyorum (t → d), ye → yiyorum (yemek yiyorum — ovqat yeyapman).'] }, { title: 'Bilasizmi?', body: ['Turkcha -iyor o‘zbekchadagi -yap- ga o‘xshaydi: geliyorum — kelyapman, çalışıyorum — ishlayapman. Ikkalasi ham hozir davom etayotgan ishni bildiradi.'] }],
      cards: [['kalkmak', 'turmoq'], ['kalkıyorum', 'turaman, turyapman'], ['gitmek', 'bormoq'], ['gidiyorum', 'boryapman, boraman'], ['çalışmak', 'ishlamoq'], ['çalışıyorum', 'ishlayapman'], ['yemek', 'ovqat; yemoq'], ['Yemek yiyorum.', 'Ovqat yeyapman.'], ['içmek', 'ichmoq'], ['içiyorum', 'ichyapman'], ['iş', 'ish'], ['İşe gidiyorum.', 'Ishga ketyapman.'], ['Ne yapıyorsun?', 'Nima qilyapsan?']],
      sentences: [['İşe gidiyorum.', ['İşe', 'gidiyorum.'], 'Ishga ketyapman.'], ['Çay içiyorum.', ['Çay', 'içiyorum.'], 'Choy ichyapman.']],
      dialog: [['A', 'Ne yapıyorsun?', 'Nima qilyapsan?'], ['B', 'Çay içiyorum.', 'Choy ichyapman.'], ['A', 'Ben işe gidiyorum. Hoşça kal!', 'Men ishga ketyapman. Xayr!'], ['B', 'Güle güle!', 'Oq yo‘l!']],
      writing: [['Turkcha «Ishga ketyapman» deb yozing', 'İşe gidiyorum'], ['Turkcha «Choy ichyapman» deb yozing', 'Çay içiyorum'], ['Turkcha «ishlayapman» deb yozing', 'çalışıyorum']],
    }),
    mk({
      id: 'tr.u7l2', titleUz: 'Sen, u, biz, siz, ular', canDoUz: '-iyor shaklini barcha shaxslarda ishlata olasiz', minutes: 9,
      blocks: [{ title: 'Shaxs qo‘shimchalari', body: ['ben geliyorum (kelyapman), sen geliyorsun (kelyapsan), o geliyor (kelyapti), biz geliyoruz (kelyapmiz), siz geliyorsunuz (kelyapsiz), onlar geliyorlar (kelyaptilar).', 'Yo‘nalish -e/-a (-ye/-ya): ev → eve (uyga), market → markete (marketga), okul → okula (maktabga).', 'Nereye gidiyorsunuz? — Qayerga ketyapsiz?'] }],
      cards: [['gelmek', 'kelmoq'], ['geliyorsun', 'kelyapsan'], ['geliyor', 'kelyapti'], ['geliyoruz', 'kelyapmiz'], ['geliyorsunuz', 'kelyapsiz'], ['geliyorlar', 'kelyaptilar'], ['biz', 'biz'], ['onlar', 'ular'], ['nereye', 'qayerga'], ['Nereye gidiyorsunuz?', 'Qayerga ketyapsiz?'], ['Eve gidiyoruz.', 'Uyga ketyapmiz.'], ['Arkadaşım geliyor.', 'Do‘stim kelyapti.']],
      sentences: [['Eve gidiyoruz.', ['Eve', 'gidiyoruz.'], 'Uyga ketyapmiz.'], ['Arkadaşım geliyor.', ['Arkadaşım', 'geliyor.'], 'Do‘stim kelyapti.']],
      dialog: [['A', 'Nereye gidiyorsunuz?', 'Qayerga ketyapsiz?'], ['B', 'Eve gidiyoruz. Siz?', 'Uyga ketyapmiz. Siz-chi?'], ['A', 'Ben markete gidiyorum.', 'Men marketga ketyapman.'], ['B', 'Tamam. Güle güle!', 'Mayli. Oq yo‘l!']],
      writing: [['Turkcha «Uyga ketyapmiz» deb yozing', 'Eve gidiyoruz'], ['Turkcha «Do‘stim kelyapti» deb yozing', 'Arkadaşım geliyor'], ['Turkcha «biz» deb yozing', 'biz']],
    }),
    mk({
      id: 'tr.u7l3', titleUz: 'Inkor va savol', canDoUz: '«…mayapman» deya olasiz va «…yapsizmi?» deb so‘ray olasiz: Türkçe konuşuyor musunuz?', minutes: 9,
      blocks: [{ title: '-mi- (inkor) va mu? (savol)', body: ['Inkor: negiz + m + (ı)yor: gitmiyorum (bormayapman), çalışmıyorum (ishlamayapman), bilmiyorum (bilmayman).', 'Savol yuklamasi alohida: konuşuyor musunuz? — gaplashasizmi? (mu + sunuz).', 'Türkçe — turk tili, Özbekçe — o‘zbek tili. biraz — biroz, bugün — bugun.'] }],
      cards: [['gitmiyorum', 'bormayapman'], ['çalışmıyorum', 'ishlamayapman'], ['anlamıyorum', 'tushunmayapman'], ['biliyorum', 'bilaman'], ['bilmiyorum', 'bilmayman'], ['Türkçe', 'turk tili'], ['Özbekçe', 'o‘zbek tili'], ['konuşmak', 'gapirmoq'], ['Türkçe konuşuyor musunuz?', 'Turkcha gaplashasizmi?'], ['biraz', 'biroz'], ['Biraz konuşuyorum.', 'Biroz gaplashaman.'], ['bugün', 'bugun'], ['Bugün çalışmıyorum.', 'Bugun ishlamayman.']],
      sentences: [['Biraz Türkçe konuşuyorum.', ['Biraz', 'Türkçe', 'konuşuyorum.'], 'Biroz turkcha gaplashaman.'], ['Bugün çalışmıyorum.', ['Bugün', 'çalışmıyorum.'], 'Bugun ishlamayman.']],
      dialog: [['A', 'Türkçe konuşuyor musunuz?', 'Turkcha gaplashasizmi?'], ['B', 'Biraz konuşuyorum.', 'Biroz gaplashaman.'], ['A', 'Bugün çalışıyor musunuz?', 'Bugun ishlaysizmi?'], ['B', 'Hayır, bugün çalışmıyorum.', 'Yo‘q, bugun ishlamayman.']],
      writing: [['Turkcha «Biroz turkcha gaplashaman» deb yozing', 'Biraz Türkçe konuşuyorum'], ['Turkcha «Bugun ishlamayman» deb yozing', 'Bugün çalışmıyorum'], ['Turkcha «bilmayman» deb yozing', 'bilmiyorum']],
    }),
  ],
};
