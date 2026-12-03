import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT35: LangModule = {
  id: 'tr.u35', titleUz: '35-unit: Hissiyotlar', descUz: 'Kayfiyatni aytish, sababini tushuntirish, hamdardlik bildirish.',
  lessons: [
    mk({
      id: 'tr.u35l1', titleUz: 'Kayfiyatim', canDoUz: 'o‘z kayfiyatingizni ayta olasiz va boshqalarnikini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Hissiyot so‘zlari', body: ['mutluyum — baxtliman, üzgünüm — xafaman, sinirliyim — jahlim chiqqan, heyecanlıyım — hayajondaman, sıkıldım — zerikdim.', 'Neyin var? — Senga nima bo‘ldi? Moralim bozuk — Kayfiyatim yomon.'] }, { title: 'Bilasizmi?', body: ['Turklar kayfiyatni so‘rashda ko‘pincha «Keyfin nasıl?» deyishadi. «Keyf» so‘zi o‘zbekchadagi «kayf» bilan bir xil ildizdan — arabchadan kirgan va ikki tilda ham «kayfiyat» ma’nosida ishlatiladi.'] }],
      cards: [['mutlu', 'baxtli'], ['üzgün', 'xafa'], ['kızgın', 'jahli chiqqan'], ['heyecanlı', 'hayajonli'], ['sıkılmak', 'zerikmoq'], ['Sıkıldım.', 'Zerikdim.'], ['korkmak', 'qo‘rqmoq'], ['endişeli', 'xavotirli'], ['moral', 'kayfiyat'], ['Moralim bozuk.', 'Kayfiyatim yomon.'], ['Neyin var?', 'Senga nima bo‘ldi?'], ['keyif', 'kayf, kayfiyat'], ['Keyfin nasıl?', 'Kayfiyating qalay?'], ['görünmek', 'ko‘rinmoq']],
      sentences: [['Bugün çok mutluyum.', ['Bugün', 'çok', 'mutluyum.'], 'Bugun juda baxtliman.'], ['Moralim biraz bozuk.', ['Moralim', 'biraz', 'bozuk.'], 'Kayfiyatim biroz yomon.']],
      dialog: [['A', 'Neyin var? Üzgün görünüyorsun.', 'Senga nima bo‘ldi? Xafa ko‘rinyapsan.'], ['B', 'Moralim bozuk. İşte çok yorgunum.', 'Kayfiyatim yomon. Ishda juda charchadim.'], ['A', 'Endişelenme, her şey iyi olacak.', 'Xavotir olma, hammasi yaxshi bo‘ladi.'], ['B', 'Sağ ol.', 'Rahmat.']],
      writing: [['Turkcha «Bugun juda baxtliman» deb yozing', 'Bugün çok mutluyum'], ['Turkcha «Kayfiyatim biroz yomon» deb yozing', 'Moralim biraz bozuk'], ['Turkcha «Zerikdim» deb yozing', 'Sıkıldım']],
    }),
    mk({
      id: 'tr.u35l2', titleUz: 'Nega? Sababini aytish', canDoUz: 'his-tuyg‘u sababini «için» va «çünkü» bilan tushuntira olasiz', minutes: 9,
      blocks: [{ title: '-dığı için — …gani uchun', body: ['Sınavı geçtiğim için mutluyum — Imtihondan o‘tganim uchun xursandman.', 'Oddiy yo‘l: Mutluyum çünkü sınavı geçtim. sorun — muammo, geçmek — o‘tmoq.'] }],
      cards: [['sorun', 'muammo'], ['geçmek', 'o‘tmoq'], ['Sınavı geçtim.', 'Imtihondan o‘tdim.'], ['kazanmak', 'yutmoq'], ['kaybetmek', 'yutqazmoq, yo‘qotmoq'], ['özlemek', 'sog‘inmoq'], ['Ailemi özledim.', 'Oilamni sog‘indim.'], ['yalnız hissetmek', 'yolg‘iz his qilmoq'], ['sevinmek', 'quvonmoq'], ['şaşırmak', 'hayron qolmoq'], ['geçtiğim için', 'o‘tganim uchun'], ['haber', 'xabar, yangilik']],
      sentences: [['Sınavı geçtiğim için çok mutluyum.', ['Sınavı', 'geçtiğim', 'için', 'çok', 'mutluyum.'], 'Imtihondan o‘tganim uchun juda baxtliman.'], ['Ailemi çok özledim.', ['Ailemi', 'çok', 'özledim.'], 'Oilamni juda sog‘indim.']],
      dialog: [['A', 'Neden bu kadar mutlusun?', 'Nega buncha xursandsan?'], ['B', 'Sınavı geçtim! Çok sevindim.', 'Imtihondan o‘tdim! Juda quvondim.'], ['A', 'Harika haber! Ama neden üzgün görünüyorsun?', 'Ajoyib yangilik! Lekin nega xafa ko‘rinyapsan?'], ['B', 'Ailemi özledim. Onlar Özbekistan\'da.', 'Oilamni sog‘indim. Ular O‘zbekistonda.']],
      writing: [['Turkcha «Imtihondan o‘tganim uchun juda baxtliman» deb yozing', 'Sınavı geçtiğim için çok mutluyum'], ['Turkcha «Oilamni juda sog‘indim» deb yozing', 'Ailemi çok özledim'], ['Turkcha «muammo» deb yozing', 'sorun']],
    }),
    mk({
      id: 'tr.u35l3', titleUz: 'Hamdardlik va qo‘llab-quvvatlash', canDoUz: 'xafa odamga hamdardlik bildira olasiz va dalda bera olasiz', minutes: 9,
      blocks: [{ title: 'Dalda berish', body: ['Üzülme — Xafa bo‘lma. Merak etme / Endişelenme — Xavotir olma. Her şey yoluna girecek — Hammasi joyiga tushadi.', 'Yanındayım — Yoningdaman. Yardım edebilir miyim? — Yordam bera olamanmi?'] }],
      cards: [['Üzülme.', 'Xafa bo‘lma.'], ['Merak etme.', 'Xavotir olma.'], ['Endişelenme.', 'Xavotir olma.'], ['yoluna girmek', 'joyiga tushmoq'], ['Her şey yoluna girecek.', 'Hammasi joyiga tushadi.'], ['Yanındayım.', 'Yoningdaman.'], ['anlamak', 'tushunmoq'], ['Seni anlıyorum.', 'Seni tushunaman.'], ['dert', 'dard, tashvish'], ['paylaşmak', 'baham ko‘rmoq'], ['sakin ol', 'tinchlan'], ['Çok yazık!', 'Juda achinarli!']],
      sentences: [['Üzülme, her şey yoluna girecek.', ['Üzülme,', 'her', 'şey', 'yoluna', 'girecek.'], 'Xafa bo‘lma, hammasi joyiga tushadi.'], ['Seni çok iyi anlıyorum.', ['Seni', 'çok', 'iyi', 'anlıyorum.'], 'Seni juda yaxshi tushunaman.']],
      dialog: [['A', 'İşimi kaybettim.', 'Ishimni yo‘qotdim.'], ['B', 'Çok yazık! Üzülme, yeni bir iş bulacaksın.', 'Juda achinarli! Xafa bo‘lma, yangi ish topasan.'], ['A', 'Çok endişeliyim.', 'Juda xavotirdaman.'], ['B', 'Seni anlıyorum. Yanındayım, sakin ol.', 'Seni tushunaman. Yoningdaman, tinchlan.']],
      writing: [['Turkcha «Xafa bo‘lma, hammasi joyiga tushadi» deb yozing', 'Üzülme, her şey yoluna girecek'], ['Turkcha «Seni juda yaxshi tushunaman» deb yozing', 'Seni çok iyi anlıyorum'], ['Turkcha «Yoningdaman» deb yozing', 'Yanındayım']],
    }),
  ],
};
