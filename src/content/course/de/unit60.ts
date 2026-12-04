import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT60: LangModule = {
  id: 'de.u60', titleUz: '59-unit: Idoralar (B2)', descUz: 'Qarorga e’tiroz, yashash ruxsatnomasi va fuqarolik shartlari, rasmiy shikoyat.', level: 'B2',
  lessons: [
    mk({
      id: 'de.u60l1', titleUz: 'Qarorga e’tiroz: Widerspruch', canDoUz: 'rad javobiga qanday e’tiroz bildirishni bilasiz',
      blocks: [{ title: 'Widerspruch einlegen', body: ['der Bescheid — idoraning rasmiy qarori. Rad etilsa: Gegen den Bescheid lege ich Widerspruch ein — Qarorga e’tiroz bildiraman.', 'die Frist — muddat (odatda bir oy): Die Frist beträgt einen Monat. E’tirozni asoslang: Ich begründe meinen Widerspruch wie folgt.'] }],
      cards: [['der Bescheid', 'rasmiy qaror'], ['abgelehnt', 'rad etilgan'], ['Mein Antrag wurde abgelehnt.', 'Arizam rad etildi.'], ['der Widerspruch', 'e’tiroz (rasmiy)'], ['Widerspruch einlegen', 'e’tiroz bildirmoq'], ['Gegen den Bescheid lege ich Widerspruch ein.', 'Qarorga e’tiroz bildiraman.'], ['die Frist', 'muddat'], ['betragen', 'tashkil qilmoq'], ['Die Frist beträgt einen Monat.', 'Muddat bir oy.'], ['begründen', 'asoslamoq'], ['wie folgt', 'quyidagicha'], ['Ich begründe meinen Widerspruch wie folgt.', 'E’tirozimni quyidagicha asoslayman.'], ['Sie können Widerspruch einlegen.', 'Siz e’tiroz bildirishingiz mumkin.']],
      sentences: [['Mein Antrag wurde abgelehnt.', ['Mein', 'Antrag', 'wurde', 'abgelehnt.'], 'Arizam rad etildi.'], ['Die Frist beträgt einen Monat.', ['Die', 'Frist', 'beträgt', 'einen', 'Monat.'], 'Muddat bir oy.']],
      dialog: [['A', 'Mein Antrag wurde abgelehnt.', 'Arizam rad etildi.'], ['B', 'Sie können Widerspruch einlegen.', 'Siz e’tiroz bildirishingiz mumkin.'], ['A', 'Bis wann?', 'Qachongacha?'], ['B', 'Die Frist beträgt einen Monat.', 'Muddat bir oy.']],
      writing: [['Nemischa «Arizam rad etildi» deb yozing', 'Mein Antrag wurde abgelehnt'], ['Nemischa «Muddat bir oy» deb yozing', 'Die Frist beträgt einen Monat']],
    }),
    mk({
      id: 'de.u60l2', titleUz: 'Yashash ruxsatnomasi va fuqarolik', canDoUz: 'ruxsatnoma uzaytirish va fuqarolik shartlari haqida so‘ray olasiz',
      blocks: [{ title: 'Aufenthalt', body: ['die Aufenthaltserlaubnis — vaqtinchalik yashash ruxsatnomasi, die Niederlassungserlaubnis — doimiy, die Einbürgerung — fuqarolikka qabul qilish.', 'Welche Voraussetzungen muss ich erfüllen? — Qanday shartlarni bajarishim kerak? Sie müssen gute Deutschkenntnisse nachweisen.'] }],
      cards: [['die Aufenthaltserlaubnis', 'yashash ruxsatnomasi'], ['verlängern', 'uzaytirmoq'], ['Ich möchte meine Aufenthaltserlaubnis verlängern.', 'Yashash ruxsatnomamni uzaytirmoqchiman.'], ['die Niederlassungserlaubnis', 'doimiy yashash ruxsatnomasi'], ['die Einbürgerung', 'fuqarolikka qabul qilish'], ['die Voraussetzung', 'shart, talab'], ['erfüllen', 'bajarmoq'], ['Welche Voraussetzungen muss ich erfüllen?', 'Qanday shartlarni bajarishim kerak?'], ['nachweisen', 'isbotlamoq'], ['die Deutschkenntnisse', 'nemis tili bilimi'], ['Sie müssen gute Deutschkenntnisse nachweisen.', 'Yaxshi nemis tili bilimingizni isbotlashingiz kerak.'], ['der Nachweis', 'isbotlovchi hujjat'], ['Und sonst?', 'Yana-chi?']],
      sentences: [['Ich möchte meine Aufenthaltserlaubnis verlängern.', ['Ich', 'möchte', 'meine', 'Aufenthaltserlaubnis', 'verlängern.'], 'Yashash ruxsatnomamni uzaytirmoqchiman.'], ['Welche Voraussetzungen muss ich erfüllen?', ['Welche', 'Voraussetzungen', 'muss', 'ich', 'erfüllen?'], 'Qanday shartlarni bajarishim kerak?']],
      dialog: [['A', 'Ich möchte meine Aufenthaltserlaubnis verlängern.', 'Yashash ruxsatnomamni uzaytirmoqchiman.'], ['B', 'Gut. Haben Sie den Nachweis dabei?', 'Yaxshi. Hujjat o‘zingizdami?'], ['A', 'Ja. Welche Voraussetzungen muss ich für die Einbürgerung erfüllen?', 'Ha. Fuqarolik uchun qanday shartlarni bajarishim kerak?'], ['B', 'Sie müssen gute Deutschkenntnisse nachweisen.', 'Yaxshi nemis tili bilimingizni isbotlashingiz kerak.']],
      writing: [['Nemischa «Yashash ruxsatnomamni uzaytirmoqchiman» deb yozing', 'Ich möchte meine Aufenthaltserlaubnis verlängern'], ['Nemischa «Qanday shartlarni bajarishim kerak» deb yozing', 'Welche Voraussetzungen muss ich erfüllen']],
    }),
    mk({
      id: 'de.u60l3', titleUz: 'Rasmiy shikoyat', canDoUz: 'xizmatdan norozilikni rasmiy shaklda bildira olasiz',
      blocks: [{ title: 'Die Beschwerde', body: ['Ich möchte mich über die lange Wartezeit beschweren — Uzoq kutish vaqtidan shikoyat qilmoqchiman. Das ist unzumutbar — Bu chidab bo‘lmas holat.', 'Talab: Ich bitte um eine schnelle Antwort. Ich erwarte eine Erstattung — Pulni qaytarishingizni kutaman.'] }],
      cards: [['die Beschwerde', 'shikoyat'], ['die Wartezeit', 'kutish vaqti'], ['Ich möchte mich über die lange Wartezeit beschweren.', 'Uzoq kutish vaqtidan shikoyat qilmoqchiman.'], ['unzumutbar', 'chidab bo‘lmas'], ['Das ist unzumutbar.', 'Bu chidab bo‘lmas holat.'], ['bitten um', '… ni so‘ramoq'], ['Ich bitte um eine schnelle Antwort.', 'Tezkor javob berishingizni so‘rayman.'], ['erwarten', 'kutmoq'], ['die Erstattung', 'pulni qaytarish'], ['Ich erwarte eine Erstattung.', 'Pulni qaytarishingizni kutaman.'], ['Das tut mir leid.', 'Uzr so‘rayman.'], ['Ich verstehe. Wir prüfen das.', 'Tushunaman. Buni tekshiramiz.']],
      sentences: [['Das ist unzumutbar.', ['Das', 'ist', 'unzumutbar.'], 'Bu chidab bo‘lmas holat.'], ['Ich bitte um eine schnelle Antwort.', ['Ich', 'bitte', 'um', 'eine', 'schnelle', 'Antwort.'], 'Tezkor javob berishingizni so‘rayman.']],
      dialog: [['A', 'Ich möchte mich über die lange Wartezeit beschweren.', 'Uzoq kutish vaqtidan shikoyat qilmoqchiman.'], ['B', 'Das tut mir leid.', 'Uzr so‘rayman.'], ['A', 'Das ist unzumutbar. Ich erwarte eine Erstattung.', 'Bu chidab bo‘lmas holat. Pulni qaytarishingizni kutaman.'], ['B', 'Ich verstehe. Wir prüfen das.', 'Tushunaman. Buni tekshiramiz.']],
      writing: [['Nemischa «Bu chidab bo‘lmas holat» deb yozing', 'Das ist unzumutbar'], ['Nemischa «Tezkor javob berishingizni so‘rayman» deb yozing', 'Ich bitte um eine schnelle Antwort']],
    }),
  ],
};
