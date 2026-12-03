import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT42: LangModule = {
  id: 'tr.u42', titleUz: '42-unit: Ko‘chirma gap', descUz: 'Boshqa odamning gapi, savoli va iltimosini yetkazish: -diğini söyledi, -ip -mediğini sordu, -mesini istedi.',
  lessons: [
    mk({
      id: 'tr.u42l1', titleUz: 'Xabar: -diğini söyledi', canDoUz: 'boshqa odam aytgan gapni yetkaza olasiz', minutes: 9,
      blocks: [{ title: 'O‘zlashtirma gap', body: ['O‘tgan/hozirgi: -dığını/-diğini söyledi: hasta olduğunu söyledi (kasal ekanini aytdi). Kelasi: -eceğini söyledi: geleceğini söyledi (kelishini aytdi).', 'Inkor: -madığını/-mediğini: ciddi bir şey olmadığını söyledi (jiddiy hech narsa yo‘qligini aytdi).'] }, { title: 'Bilasizmi?', body: ['Turkchada boshqa odamning gapini ikki xil yetkazish mumkin: so‘zma-so‘z — «Geliyorum» dedi (Kelyapman dedi), yoki o‘zlashtirib — geldiğini söyledi (kelganini aytdi). Kundalik nutqda birinchisi, rasmiy matn va yangiliklarda ikkinchisi ko‘proq uchraydi.'] }],
      cards: [['söylemek', 'aytmoq'], ['geleceğini söyledi', 'kelishini aytdi'], ['Ali yarın geleceğini söyledi.', 'Ali ertaga kelishini aytdi.'], ['hasta olduğunu', 'kasal ekanini'], ['Ayşe hasta olduğunu söyledi.', 'Ayshe kasal ekanini aytdi.'], ['bildiğini', 'bilishini'], ['Türkçe bildiğini söyledi.', 'Turkcha bilishini aytdi.'], ['ciddi', 'jiddiy'], ['olmadığını', 'yo‘qligini'], ['Doktor ciddi bir şey olmadığını söyledi.', 'Shifokor jiddiy hech narsa yo‘qligini aytdi.'], ['anlatmak', 'gapirib bermoq']],
      sentences: [['Ali yarın geleceğini söyledi.', ['Ali', 'yarın', 'geleceğini', 'söyledi.'], 'Ali ertaga kelishini aytdi.'], ['Türkçe bildiğini söyledi.', ['Türkçe', 'bildiğini', 'söyledi.'], 'Turkcha bilishini aytdi.']],
      dialog: [['A', 'Ali bugün gelmiyor mu?', 'Ali bugun kelmaydimi?'], ['B', 'Hayır, hasta olduğunu söyledi.', 'Yo‘q, kasal ekanini aytdi.'], ['A', 'Ne zaman gelecek?', 'Qachon keladi?'], ['B', 'Yarın geleceğini söyledi.', 'Ertaga kelishini aytdi.']],
      writing: [['Turkcha «Ali ertaga kelishini aytdi» deb yozing', 'Ali yarın geleceğini söyledi'], ['Turkcha «Turkcha bilishini aytdi» deb yozing', 'Türkçe bildiğini söyledi']],
    }),
    mk({
      id: 'tr.u42l2', titleUz: 'Savol: -ip -mediğini sordu', canDoUz: 'boshqa odamning savolini yetkaza olasiz', minutes: 9,
      blocks: [{ title: 'O‘zlashtirma savol', body: ['Savol so‘zi bilan: nerede oturduğumu sordu (qayerda yashashimni so‘radi). Ha/yo‘q savoli: gelip gelmeyeceğimi sordu (kelish-kelmasligimni so‘radi).', 'So‘zma-so‘z: Doktor dedi ki: Dinlenmeniz lazım — Shifokor dedi: Dam olishingiz kerak.'] }],
      cards: [['sormak', 'so‘ramoq'], ['nerede oturduğumu sordu', 'qayerda yashashimni so‘radi'], ['Polis nerede oturduğumu sordu.', 'Politsiya qayerda yashashimni so‘radi.'], ['gelip gelmeyeceğimi', 'kelish-kelmasligimni'], ['Annem gelip gelmeyeceğimi sordu.', 'Onam kelish-kelmasligimni so‘radi.'], ['bitirmek', 'tugatmoq'], ['Patron ne zaman bitireceğimi sordu.', 'Xo‘jayin qachon tugatishimni so‘radi.'], ['dedi ki', 'dedi (ki)'], ['dinlenmek', 'dam olmoq'], ['Doktor dedi ki dinlenmeniz lazım.', 'Shifokor dam olishingiz kerak dedi.'], ['merak etmek', 'qiziqmoq, xavotir olmoq']],
      sentences: [['Polis nerede oturduğumu sordu.', ['Polis', 'nerede', 'oturduğumu', 'sordu.'], 'Politsiya qayerda yashashimni so‘radi.'], ['Annem gelip gelmeyeceğimi sordu.', ['Annem', 'gelip', 'gelmeyeceğimi', 'sordu.'], 'Onam kelish-kelmasligimni so‘radi.']],
      dialog: [['A', 'Telefonda kim vardı?', 'Telefonda kim edi?'], ['B', 'Annemdi. Bayramda gelip gelmeyeceğimi sordu.', 'Onam edi. Bayramda kelish-kelmasligimni so‘radi.'], ['A', 'Ne dedin?', 'Nima deding?'], ['B', 'Geleceğimi söyledim. Çok merak ediyor.', 'Kelishimni aytdim. Juda xavotir olyapti.']],
      writing: [['Turkcha «Politsiya qayerda yashashimni so‘radi» deb yozing', 'Polis nerede oturduğumu sordu'], ['Turkcha «Onam kelish-kelmasligimni so‘radi» deb yozing', 'Annem gelip gelmeyeceğimi sordu']],
    }),
    mk({
      id: 'tr.u42l3', titleUz: 'Iltimos va buyruq: -mesini istedi', canDoUz: 'birovning iltimos va ko‘rsatmasini yetkaza olasiz', minutes: 9,
      blocks: [{ title: '-mesini istedi / söyledi', body: ['Fe’l + -mek → -mesi + egalik + -ni: gelmemi istedi (kelishimni so‘radi), beklemesini söyledim (kutishini aytdim).', 'Inkor: sigara içmemesini söyledi (chekmasligini aytdi). Muloyim iltimos: rica etmek — iltimos qilmoq.'] }],
      cards: [['istemek', 'xohlamoq, so‘ramoq'], ['gelmemi istedi', 'kelishimni so‘radi'], ['Patron erken gelmemi istedi.', 'Xo‘jayin erta kelishimni so‘radi.'], ['beklemesini', 'kutishini'], ['Ona beklemesini söyledim.', 'Unga kutishini aytdim.'], ['Doktor tekrar aramamı söyledi.', 'Shifokor qayta qo‘ng‘iroq qilishimni aytdi.'], ['içmemesini', 'ichmasligini'], ['Doktor ona sigara içmemesini söyledi.', 'Shifokor unga chekmaslikni aytdi.'], ['rica etmek', 'iltimos qilmoq'], ['Sizden yardım rica ediyorum.', 'Sizdan yordam so‘rayman.'], ['rapor', 'hisobot']],
      sentences: [['Patron erken gelmemi istedi.', ['Patron', 'erken', 'gelmemi', 'istedi.'], 'Xo‘jayin erta kelishimni so‘radi.'], ['Ona beklemesini söyledim.', ['Ona', 'beklemesini', 'söyledim.'], 'Unga kutishini aytdim.']],
      dialog: [['A', 'Patron ne dedi?', 'Xo‘jayin nima dedi?'], ['B', 'Yarın erken gelmemi istedi.', 'Ertaga erta kelishimni so‘radi.'], ['A', 'Bana da bir şey söyledi mi?', 'Menga ham biror narsa dedimi?'], ['B', 'Evet, raporu bitirmeni istedi.', 'Ha, hisobotni tugatishingni so‘radi.']],
      writing: [['Turkcha «Xo‘jayin erta kelishimni so‘radi» deb yozing', 'Patron erken gelmemi istedi'], ['Turkcha «Unga kutishini aytdim» deb yozing', 'Ona beklemesini söyledim']],
    }),
  ],
};
