import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT62: LangModule = {
  id: 'de.u62', titleUz: '61-unit: Taqdimot va bahs', descUz: 'Grafikni tasvirlash, dalil keltirish va ma’ruza tuzilishi.', level: 'B2',
  lessons: [
    mk({
      id: 'de.u62l1', titleUz: 'Grafikni tasvirlash', canDoUz: 'grafikdagi o‘sish va pasayishni aniq ayta olasiz',
      blocks: [{ title: 'Die Grafik', body: ['Die Grafik zeigt, … — Grafik … ni ko‘rsatadi. Der Anteil ist von zehn auf zwanzig Prozent gestiegen — o‘n foizdan yigirma foizga oshgan.', 'Pasayish: Die Zahl ist deutlich gesunken. Qiyoslash: Im Vergleich zum Vorjahr ist das mehr.'] }],
      cards: [['die Grafik', 'grafik'], ['zeigen', 'ko‘rsatmoq'], ['Die Grafik zeigt, wie viele Menschen Deutsch lernen.', 'Grafik qancha odam nemis tilini o‘rganayotganini ko‘rsatadi.'], ['der Anteil', 'ulush'], ['das Prozent', 'foiz'], ['Der Anteil ist von zehn auf zwanzig Prozent gestiegen.', 'Ulush o‘n foizdan yigirma foizga oshgan.'], ['gesunken', 'kamaygan'], ['deutlich', 'sezilarli'], ['die Zahl', 'son'], ['Die Zahl ist deutlich gesunken.', 'Son sezilarli kamaygan.'], ['das Vorjahr', 'o‘tgan yil'], ['Im Vergleich zum Vorjahr ist das mehr.', 'O‘tgan yilga nisbatan bu ko‘proq.'], ['Was zeigt die Grafik?', 'Grafik nimani ko‘rsatadi?'], ['Ist die Zahl gestiegen?', 'Son oshganmi?']],
      sentences: [['Die Zahl ist deutlich gesunken.', ['Die', 'Zahl', 'ist', 'deutlich', 'gesunken.'], 'Son sezilarli kamaygan.'], ['Im Vergleich zum Vorjahr ist das mehr.', ['Im', 'Vergleich', 'zum', 'Vorjahr', 'ist', 'das', 'mehr.'], 'O‘tgan yilga nisbatan bu ko‘proq.']],
      dialog: [['A', 'Was zeigt die Grafik?', 'Grafik nimani ko‘rsatadi?'], ['B', 'Die Grafik zeigt, wie viele Menschen Deutsch lernen.', 'Grafik qancha odam nemis tilini o‘rganayotganini ko‘rsatadi.'], ['A', 'Ist die Zahl gestiegen?', 'Son oshganmi?'], ['B', 'Ja, der Anteil ist von zehn auf zwanzig Prozent gestiegen.', 'Ha, ulush o‘n foizdan yigirma foizga oshgan.']],
      writing: [['Nemischa «Son sezilarli kamaygan» deb yozing', 'Die Zahl ist deutlich gesunken'], ['Nemischa «O‘tgan yilga nisbatan bu ko‘proq» deb yozing', 'Im Vergleich zum Vorjahr ist das mehr']],
    }),
    mk({
      id: 'de.u62l2', titleUz: 'Dalil keltirish', canDoUz: 'tarafdor va qarshi dalillarni keltira olasiz',
      blocks: [{ title: 'Argumentieren', body: ['Ein Argument dafür ist, dass … — Uning foydasiga bir dalil shuki, … Dagegen spricht, dass … — Unga qarshi shuni aytish mumkinki, …', 'Qisman rozilik: Das stimmt zwar, aber … — Bu to‘g‘ri, lekin … Rad: Das überzeugt mich nicht.'] }],
      cards: [['das Argument', 'dalil'], ['dafür', 'foydasiga'], ['dagegen', 'qarshi'], ['Ein Argument dafür ist, dass …', 'Uning foydasiga bir dalil shuki, …'], ['Dagegen spricht, dass …', 'Unga qarshi shuni aytish mumkinki, …'], ['überzeugen', 'ishontirmoq'], ['Das überzeugt mich nicht.', 'Bu meni ishontirmaydi.'], ['zwar', 'to‘g‘ri, albatta'], ['Das stimmt zwar, aber man ist oft allein.', 'Bu to‘g‘ri, lekin odam ko‘pincha yolg‘iz qoladi.'], ['das Homeoffice', 'uydan ishlash'], ['sparen', 'tejamoq'], ['Homeoffice spart Zeit.', 'Uydan ishlash vaqtni tejaydi.'], ['weiter', 'davom ettirib'], ['Gut, wir diskutieren das morgen weiter.', 'Yaxshi, buni ertaga davom ettiramiz.']],
      sentences: [['Das überzeugt mich nicht.', ['Das', 'überzeugt', 'mich', 'nicht.'], 'Bu meni ishontirmaydi.'], ['Homeoffice spart Zeit.', ['Homeoffice', 'spart', 'Zeit.'], 'Uydan ishlash vaqtni tejaydi.']],
      dialog: [['A', 'Homeoffice spart Zeit. Das ist ein Argument dafür.', 'Uydan ishlash vaqtni tejaydi. Bu uning foydasiga dalil.'], ['B', 'Das stimmt zwar, aber man ist oft allein.', 'Bu to‘g‘ri, lekin odam ko‘pincha yolg‘iz qoladi.'], ['A', 'Das überzeugt mich nicht.', 'Bu meni ishontirmaydi.'], ['B', 'Gut, wir diskutieren das morgen weiter.', 'Yaxshi, buni ertaga davom ettiramiz.']],
      writing: [['Nemischa «Bu meni ishontirmaydi» deb yozing', 'Das überzeugt mich nicht'], ['Nemischa «Uydan ishlash vaqtni tejaydi» deb yozing', 'Homeoffice spart Zeit']],
    }),
    mk({
      id: 'de.u62l3', titleUz: 'Ma’ruza tuzilishi', canDoUz: 'qisqa ma’ruzani boshlab, tuzib va yakunlay olasiz',
      blocks: [{ title: 'Der Vortrag', body: ['Boshlash: In meinem Vortrag geht es um … Zunächst möchte ich das Thema vorstellen.', 'Davomi: Anschließend nenne ich Vor- und Nachteile. Yakun: Abschließend möchte ich meine Meinung sagen. Vielen Dank für Ihre Aufmerksamkeit.'] }],
      cards: [['der Vortrag', 'ma’ruza'], ['In meinem Vortrag geht es um …', 'Ma’ruzam … haqida'], ['zunächst', 'avvalo'], ['Zunächst möchte ich das Thema vorstellen.', 'Avvalo mavzuni tanishtirmoqchiman.'], ['anschließend', 'so‘ngra'], ['nennen', 'aytib o‘tmoq'], ['Anschließend nenne ich Vor- und Nachteile.', 'So‘ngra afzallik va kamchiliklarni aytaman.'], ['abschließend', 'yakunida'], ['Abschließend möchte ich meine Meinung sagen.', 'Yakunida fikrimni aytmoqchiman.'], ['die Aufmerksamkeit', 'e’tibor'], ['Vielen Dank für Ihre Aufmerksamkeit.', 'E’tiboringiz uchun katta rahmat.'], ['Gibt es noch Fragen?', 'Yana savollar bormi?'], ['Das war ein guter Vortrag.', 'Bu yaxshi ma’ruza bo‘ldi.']],
      sentences: [['Zunächst möchte ich das Thema vorstellen.', ['Zunächst', 'möchte', 'ich', 'das', 'Thema', 'vorstellen.'], 'Avvalo mavzuni tanishtirmoqchiman.'], ['Vielen Dank für Ihre Aufmerksamkeit.', ['Vielen', 'Dank', 'für', 'Ihre', 'Aufmerksamkeit.'], 'E’tiboringiz uchun katta rahmat.']],
      dialog: [['A', 'Abschließend möchte ich meine Meinung sagen. Vielen Dank für Ihre Aufmerksamkeit.', 'Yakunida fikrimni aytmoqchiman. E’tiboringiz uchun katta rahmat.'], ['B', 'Danke! Ich habe eine Frage.', 'Rahmat! Bir savolim bor.'], ['A', 'Gern. Gibt es noch Fragen?', 'Marhamat. Yana savollar bormi?'], ['B', 'Nein. Das war ein guter Vortrag.', 'Yo‘q. Bu yaxshi ma’ruza bo‘ldi.']],
      writing: [['Nemischa «E’tiboringiz uchun katta rahmat» deb yozing', 'Vielen Dank für Ihre Aufmerksamkeit'], ['Nemischa «Avvalo mavzuni tanishtirmoqchiman» deb yozing', 'Zunächst möchte ich das Thema vorstellen']],
    }),
  ],
};
