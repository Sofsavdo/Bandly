import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT50: LangModule = {
  id: 'de.u50', titleUz: '49-unit: Parvarish va kasalxona (B1)', descUz: 'Bemorni parvarish qilish, hujjatlash, smena topshirish.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u50l1', titleUz: 'Bemor bilan muloqot', canDoUz: 'bemorga muloyim savol bera va tushuntira olasiz',
      blocks: [{ title: 'Bemor bilan', body: ['Haben Sie Schmerzen? — Og‘riq bormi? Wo tut es weh? — Qayeringiz og‘riyapti? Auf einer Skala von eins bis zehn? — Birdan o‘ngacha shkalada?', 'Ich helfe Ihnen beim Aufstehen — Turishingizga yordam beraman. Brauchen Sie etwas? — Biror narsa kerakmi?'] }],
      cards: [['die Schmerzen', 'og‘riq'], ['Haben Sie Schmerzen?', 'Og‘riq bormi?'], ['Wo tut es weh?', 'Qayeringiz og‘riyapti?'], ['von eins bis zehn', 'birdan o‘ngacha'], ['beim Aufstehen', 'turishda'], ['Ich helfe Ihnen beim Aufstehen.', 'Turishingizga yordam beraman.'], ['Brauchen Sie etwas?', 'Biror narsa kerakmi?'], ['das Bett', 'karavot'], ['die Klingel', 'qo‘ng‘iroq tugmasi'], ['Drücken Sie die Klingel.', 'Qo‘ng‘iroq tugmasini bosing.'], ['der Rücken', 'bel, orqa'], ['Frau Weber', 'Veber xonim']],
      sentences: [['Haben Sie Schmerzen?', ['Haben', 'Sie', 'Schmerzen?'], 'Og‘riq bormi?'], ['Ich helfe Ihnen beim Aufstehen.', ['Ich', 'helfe', 'Ihnen', 'beim', 'Aufstehen.'], 'Turishingizga yordam beraman.']],
      dialog: [['A', 'Guten Morgen, Frau Weber. Haben Sie Schmerzen?', 'Xayrli tong, Veber xonim. Og‘riq bormi?'], ['B', 'Ja, der Rücken tut weh.', 'Ha, belim og‘riyapti.'], ['A', 'Ich helfe Ihnen beim Aufstehen. Brauchen Sie etwas?', 'Turishingizga yordam beraman. Biror narsa kerakmi?'], ['B', 'Nein, danke.', 'Yo‘q, rahmat.']],
      writing: [['Nemischa «Og‘riq bormi» deb yozing', 'Haben Sie Schmerzen'], ['Nemischa «Turishingizga yordam beraman» deb yozing', 'Ich helfe Ihnen beim Aufstehen']],
    }),
    mk({
      id: 'de.u50l2', titleUz: 'Hujjatlash', canDoUz: 'qisqa yozma qayd (Dokumentation) qila olasiz',
      blocks: [{ title: 'Dokumentation', body: ['Hamshira har bir holatni yozadi: Der Blutdruck wurde gemessen — Qon bosimi o‘lchandi. Die Patientin hat gut geschlafen — Bemor yaxshi uxladi.', 'der Blutdruck — qon bosimi, die Temperatur — harorat, messen — o‘lchamoq, die Tablette — tabletka.'] }],
      cards: [['die Dokumentation', 'hujjatlash'], ['der Blutdruck', 'qon bosimi'], ['gemessen', 'o‘lchangan'], ['Der Blutdruck wurde gemessen.', 'Qon bosimi o‘lchandi.'], ['die Temperatur', 'harorat'], ['die Patientin', 'bemor (ayol)'], ['Die Patientin hat gut geschlafen.', 'Bemor yaxshi uxladi.'], ['geschlafen', 'uxlagan'], ['die Tablette', 'tabletka'], ['Sie hat die Tabletten genommen.', 'U tabletkalarni ichdi.'], ['genommen', 'olgan, ichgan']],
      sentences: [['Der Blutdruck wurde gemessen.', ['Der', 'Blutdruck', 'wurde', 'gemessen.'], 'Qon bosimi o‘lchandi.'], ['Die Patientin hat gut geschlafen.', ['Die', 'Patientin', 'hat', 'gut', 'geschlafen.'], 'Bemor yaxshi uxladi.']],
      dialog: [['A', 'Hast du die Dokumentation gemacht?', 'Hujjatlashni qildingmi?'], ['B', 'Ja. Der Blutdruck wurde gemessen.', 'Ha. Qon bosimi o‘lchandi.'], ['A', 'Und die Temperatur?', 'Harorat-chi?'], ['B', 'Gut. Sie hat die Tabletten genommen.', 'Yaxshi. U tabletkalarni ichdi.']],
      writing: [['Nemischa «Qon bosimi o‘lchandi» deb yozing', 'Der Blutdruck wurde gemessen'], ['Nemischa «Bemor yaxshi uxladi» deb yozing', 'Die Patientin hat gut geschlafen']],
    }),
    mk({
      id: 'de.u50l3', titleUz: 'Smena topshirish (Übergabe)', canDoUz: 'keyingi smenaga bemor holatini qisqa topshira olasiz',
      blocks: [{ title: 'Übergabe', body: ['Smena topshirishda: kim, qanday holat, nima qilindi, nimaga e’tibor berish kerak. Herr Klein in Zimmer drei hatte in der Nacht Fieber.', 'Bitte achten Sie auf … — Iltimos, …ga e’tibor bering. Er muss viel trinken — U ko‘p suyuqlik ichishi kerak.'] }],
      cards: [['die Übergabe', 'smena topshirish'], ['in Zimmer drei', 'uchinchi xonada'], ['in der Nacht', 'kechasi'], ['hatte Fieber', 'isitmasi bor edi'], ['Er hatte in der Nacht Fieber.', 'Kechasi isitmasi bor edi.'], ['achten auf', '…ga e’tibor bermoq'], ['Bitte achten Sie auf den Blutdruck.', 'Iltimos, qon bosimiga e’tibor bering.'], ['viel trinken', 'ko‘p suyuqlik ichmoq'], ['Er muss viel trinken.', 'U ko‘p suyuqlik ichishi kerak.'], ['der Zustand', 'holat'], ['stabil', 'barqaror'], ['der Zustand von Herrn Klein', 'Klyayn janobning holati'], ['jetzt', 'hozir']],
      sentences: [['Er hatte in der Nacht Fieber.', ['Er', 'hatte', 'in', 'der', 'Nacht', 'Fieber.'], 'Kechasi isitmasi bor edi.'], ['Bitte achten Sie auf den Blutdruck.', ['Bitte', 'achten', 'Sie', 'auf', 'den', 'Blutdruck.'], 'Iltimos, qon bosimiga e’tibor bering.']],
      dialog: [['A', 'Wie ist der Zustand von Herrn Klein?', 'Klyayn janobning holati qanday?'], ['B', 'Er hatte in der Nacht Fieber. Jetzt ist er stabil.', 'Kechasi isitmasi bor edi. Hozir barqaror.'], ['A', 'Was muss ich beachten?', 'Nimaga e’tibor berishim kerak?'], ['B', 'Er muss viel trinken. Bitte achten Sie auf den Blutdruck.', 'U ko‘p suyuqlik ichishi kerak. Iltimos, qon bosimiga e’tibor bering.']],
      writing: [['Nemischa «Kechasi isitmasi bor edi» deb yozing', 'Er hatte in der Nacht Fieber'], ['Nemischa «U ko‘p suyuqlik ichishi kerak» deb yozing', 'Er muss viel trinken']],
    }),
  ],
};
