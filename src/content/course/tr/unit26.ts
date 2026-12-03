import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT26: LangModule = {
  id: 'tr.u26', titleUz: '26-unit: Sifatdoshlar: gelen, çalıştığım', descUz: 'Ot oldidagi fe’l shakllari: «gelen adam», «çalıştığım şirket».',
  lessons: [
    mk({
      id: 'tr.u26l1', titleUz: '…yotgan, …gan: -en / -an', canDoUz: 'odamni ish-harakati bilan tasvirlay olasiz: kapıda bekleyen adam', minutes: 9,
      blocks: [{ title: '-(y)en / -(y)an', body: ['Negiz + en/an: gel → gelen (kelgan, kelayotgan), bekle → bekleyen (kutayotgan), çalış → çalışan (ishlaydigan).', 'Ot oldidan: kapıda bekleyen adam — eshik oldida kutayotgan odam, Türkçe bilen biri — turkcha biladigan odam.', 'Ot o‘rnida: Gelenler — kelganlar, çalışanlar — ishchilar, xodimlar.'] }, { title: 'Bilasizmi?', body: ['Sifatdosh -en o‘zbekchadagi -gan ga o‘xshaydi: gelen adam — kelgan odam, bilen biri — biladigan odam.'] }],
      cards: [['gelen', 'kelgan, kelayotgan'], ['bekleyen', 'kutayotgan'], ['çalışan', 'ishlaydigan; xodim'], ['bilen', 'biladigan'], ['adam', 'odam, erkak'], ['kapıda bekleyen adam', 'eshik oldida kutayotgan odam'], ['Türkçe bilen biri', 'turkcha biladigan odam'], ['çalışanlar', 'xodimlar'], ['Kapıda bekleyen adam kim?', 'Eshik oldida kutayotgan odam kim?'], ['Burada çalışan herkes', 'Bu yerda ishlaydigan hamma'], ['herkes', 'hamma']],
      sentences: [['Kapıda bekleyen adam kim?', ['Kapıda', 'bekleyen', 'adam', 'kim?'], 'Eshik oldida kutayotgan odam kim?'], ['Türkçe bilen biri lazım.', ['Türkçe', 'bilen', 'biri', 'lazım.'], 'Turkcha biladigan odam kerak.']],
      dialog: [['A', 'Kapıda bekleyen adam kim?', 'Eshik oldida kutayotgan odam kim?'], ['B', 'Yeni çalışan. Adı Ali.', 'Yangi xodim. Ismi Ali.'], ['A', 'Türkçe biliyor mu?', 'Turkcha biladimi?'], ['B', 'Evet, burada Türkçe bilen herkes ona yardım ediyor.', 'Ha, bu yerda turkcha biladigan hamma unga yordam beryapti.']],
      writing: [['Turkcha «Eshik oldida kutayotgan odam kim» deb yozing', 'Kapıda bekleyen adam kim'], ['Turkcha «Turkcha biladigan odam kerak» deb yozing', 'Türkçe bilen biri lazım'], ['Turkcha «hamma» deb yozing', 'herkes']],
    }),
    mk({
      id: 'tr.u26l2', titleUz: 'Men …gan: -dığım', canDoUz: '«men ishlaydigan joy», «men yashaydigan uy» deya olasiz', minutes: 9,
      blocks: [{ title: '-dık + egalik', body: ['Negiz + dık/dik/duk/dük (tık/tik…) + egalik: çalıştığım şirket — men ishlaydigan kompaniya, oturduğum ev — men yashaydigan uy, aldığım ayakkabı — men olgan poyabzal.', 'oturmak — o‘tirmoq; yashamoq (biror uyda): Nerede oturuyorsun? — Qayerda yashaysan?', 'Shaxslar: çalıştığım (mening), çalıştığın (sening), çalıştığı (uning).'] }],
      cards: [['çalıştığım şirket', 'men ishlaydigan kompaniya'], ['oturduğum ev', 'men yashaydigan uy'], ['aldığım ayakkabı', 'men olgan poyabzal'], ['Nerede oturuyorsun?', 'Qayerda yashaysan?'], ['sevdiğim yemek', 'men yaxshi ko‘radigan ovqat'], ['En sevdiğim yemek pilav.', 'Eng yaxshi ko‘radigan ovqatim — palov.'], ['Çalıştığım şirket büyük.', 'Men ishlaydigan kompaniya katta.'], ['Oturduğum ev işe yakın.', 'Men yashaydigan uy ishga yaqin.'], ['tanıdığım', 'men taniydigan'], ['söylediğin', 'sen aytgan'], ['söylemek', 'aytmoq']],
      sentences: [['Çalıştığım şirket büyük.', ['Çalıştığım', 'şirket', 'büyük.'], 'Men ishlaydigan kompaniya katta.'], ['En sevdiğim yemek pilav.', ['En', 'sevdiğim', 'yemek', 'pilav.'], 'Eng yaxshi ko‘radigan ovqatim — palov.']],
      dialog: [['A', 'Nerede oturuyorsun?', 'Qayerda yashaysan?'], ['B', 'Oturduğum ev işe çok yakın.', 'Men yashaydigan uy ishga juda yaqin.'], ['A', 'Çalıştığın şirket nerede?', 'Sen ishlaydigan kompaniya qayerda?'], ['B', 'Bankanın karşısında.', 'Bankning qarshisida.']],
      writing: [['Turkcha «Men ishlaydigan kompaniya katta» deb yozing', 'Çalıştığım şirket büyük'], ['Turkcha «Eng yaxshi ko‘radigan ovqatim — palov» deb yozing', 'En sevdiğim yemek pilav'], ['Turkcha «aytmoq» deb yozing', 'söylemek']],
    }),
    mk({
      id: 'tr.u26l3', titleUz: 'Tushunmadim, nima deganingizni …', canDoUz: '«nima deganingizni tushunmadim» kabi murakkab gaplarni tushuna olasiz', minutes: 9,
      blocks: [{ title: '-dığını bilmek / anlamak', body: ['Ne dediğinizi anlamadım — Nima deganingizni tushunmadim. Nerede olduğunu bilmiyorum — Qayerda ekanini bilmayman.', 'Saatin kaç olduğunu biliyor musunuz? — Soat necha bo‘lganini bilasizmi? (rasmiy, muloyim savol).', 'olduğu — …ekani, …bo‘lgani: Kimin geldiğini gördün mü? — Kim kelganini ko‘rdingmi?'] }],
      cards: [['dediğiniz', 'aytganingiz'], ['Ne dediğinizi anlamadım.', 'Nima deganingizni tushunmadim.'], ['olduğunu', 'ekanini, bo‘lganini'], ['Nerede olduğunu bilmiyorum.', 'Qayerda ekanini bilmayman.'], ['Ne zaman geleceğini biliyor musun?', 'Qachon kelishini bilasanmi?'], ['geleceğini', 'kelishini'], ['kimin', 'kimning'], ['Kimin geldiğini gördün mü?', 'Kim kelganini ko‘rdingmi?'], ['Ne olduğunu anlamadım.', 'Nima bo‘lganini tushunmadim.'], ['emin', 'ishonchi komil'], ['Emin değilim.', 'Ishonchim komil emas.']],
      sentences: [['Ne dediğinizi anlamadım.', ['Ne', 'dediğinizi', 'anlamadım.'], 'Nima deganingizni tushunmadim.'], ['Nerede olduğunu bilmiyorum.', ['Nerede', 'olduğunu', 'bilmiyorum.'], 'Qayerda ekanini bilmayman.']],
      dialog: [['A', 'Ahmet Bey\'in ne zaman geleceğini biliyor musun?', 'Ahmet janob qachon kelishini bilasanmi?'], ['B', 'Emin değilim. Belki saat üçte.', 'Ishonchim komil emas. Balki soat uchda.'], ['A', 'Nerede olduğunu biliyor musun?', 'Qayerda ekanini bilasanmi?'], ['B', 'Hayır, bilmiyorum. Ona telefon et.', 'Yo‘q, bilmayman. Unga qo‘ng‘iroq qil.']],
      writing: [['Turkcha «Nima deganingizni tushunmadim» deb yozing', 'Ne dediğinizi anlamadım'], ['Turkcha «Qayerda ekanini bilmayman» deb yozing', 'Nerede olduğunu bilmiyorum'], ['Turkcha «Ishonchim komil emas» deb yozing', 'Emin değilim']],
    }),
  ],
};
