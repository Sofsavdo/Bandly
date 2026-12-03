import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT39: LangModule = {
  id: 'de.u39', titleUz: '38-unit: Telefon, kompyuter va internet', descUz: 'Zamonaviy aloqa: Handy, Computer, Internet, Passwort, Nachricht, Anruf.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u39l1', titleUz: 'Handy und Computer', canDoUz: 'telefon va kompyuter qismlarini nomlay olasiz',
      blocks: [{ title: 'Qurilmalar', body: ['der Computer, der Laptop, das Tablet, die Kamera, das Foto, der Bildschirm (ekran), die Tastatur (klaviatura), das Ladegerät (zaryadka), die Kopfhörer (quloqchin).', 'Kerak bo‘lsa: Ich brauche ein Ladegerät. Mein Handy ist leer (zaryad tugagan).'] }],
      cards: [['der Computer', 'kompyuter'], ['der Laptop', 'noutbuk'], ['das Tablet', 'planshet'], ['die Kamera', 'kamera'], ['das Foto', 'foto'], ['der Bildschirm', 'ekran'], ['die Tastatur', 'klaviatura'], ['das Ladegerät', 'zaryadka'], ['die Kopfhörer', 'quloqchin'], ['leer', 'bo‘sh, zaryadi tugagan'], ['Ich brauche ein Ladegerät.', 'Menga zaryadka kerak.'], ['Mein Handy ist leer.', 'Telefonimning zaryadi tugadi.']],
      sentences: [['Ich brauche ein Ladegerät.', ['Ich', 'brauche', 'ein', 'Ladegerät.'], 'Menga zaryadka kerak.'], ['Mein Handy ist leer.', ['Mein', 'Handy', 'ist', 'leer.'], 'Telefonimning zaryadi tugadi.']],
      dialog: [['A', 'Mein Handy ist leer.', 'Telefonimning zaryadi tugadi.'], ['B', 'Hier ist ein Ladegerät.', 'Mana zaryadka.'], ['A', 'Danke! Wo ist der Computer?', 'Rahmat! Kompyuter qayerda?'], ['B', 'Dort auf dem Tisch.', 'U yerda, stol ustida.']],
      writing: [['Nemischa «Menga zaryadka kerak» deb yozing', 'Ich brauche ein Ladegerät'], ['Nemischa «Telefonimning zaryadi tugadi» deb yozing', 'Mein Handy ist leer']],
    }),
    mk({
      id: 'de.u39l2', titleUz: 'Internet und Apps', canDoUz: 'internet va ilovalar haqida gapira olasiz: das Passwort, das WLAN, die App',
      blocks: [{ title: 'Internet so‘zlari', body: ['das Internet, das WLAN (Wi-Fi), die App (ilova), das Passwort (parol), die Webseite (sayt), der Link (havola), die Datei (fayl), das Netz (tarmoq).', 'Savol: Wie ist das Passwort? Gibt es hier WLAN? Das Netz ist schlecht. (Tarmoq yomon.)'] }],
      cards: [['das Internet', 'internet'], ['das WLAN', 'Wi-Fi'], ['die App', 'ilova'], ['das Passwort', 'parol'], ['die Webseite', 'sayt'], ['der Link', 'havola'], ['die Datei', 'fayl'], ['das Netz', 'tarmoq'], ['Gibt es hier WLAN?', 'Bu yerda Wi-Fi bormi?'], ['Wie ist das Passwort?', 'Parol qanday?'], ['Das Netz ist schlecht.', 'Tarmoq yomon.'], ['Ich suche im Internet.', 'Men internetda qidiryapman.']],
      sentences: [['Wie ist das Passwort?', ['Wie', 'ist', 'das', 'Passwort?'], 'Parol qanday?'], ['Das Netz ist schlecht.', ['Das', 'Netz', 'ist', 'schlecht.'], 'Tarmoq yomon.']],
      dialog: [['A', 'Gibt es hier WLAN?', 'Bu yerda Wi-Fi bormi?'], ['B', 'Ja, natürlich.', 'Ha, albatta.'], ['A', 'Wie ist das Passwort?', 'Parol qanday?'], ['B', 'Hier ist das Passwort.', 'Mana parol.']],
      writing: [['Nemischa «Parol qanday» deb yozing', 'Wie ist das Passwort'], ['Nemischa «Tarmoq yomon» deb yozing', 'Das Netz ist schlecht']],
    }),
    mk({
      id: 'de.u39l3', titleUz: 'Nachricht und Anruf', canDoUz: 'xabar va qo‘ng‘iroq haqida gapira olasiz: Ich schreibe eine Nachricht, Ich rufe an',
      blocks: [{ title: 'Aloqa fe’llari', body: ['anrufen (qo‘ng‘iroq qilmoq): ich rufe an; eine Nachricht schreiben; ein Foto schicken; antworten (javob bermoq); empfangen. Der Anruf (qo‘ng‘iroq).', 'Qolip: Ich rufe meine Mutter an. Ich schicke ein Foto. Ich habe keine Nachricht bekommen.'] }],
      cards: [['antworten', 'javob bermoq'], ['der Anruf', 'qo‘ng‘iroq'], ['Ich rufe meine Mutter an.', 'Onamga qo‘ng‘iroq qilyapman.'], ['Ich schreibe eine Nachricht.', 'Xabar yozyapman.'], ['Ich schicke ein Foto.', 'Foto yuboryapman.'], ['Ich habe keine Nachricht bekommen.', 'Xabar olmadim.'], ['Ich kann Sie nicht hören.', 'Sizni eshitmayapman.'], ['Rufen Sie mich bitte an.', 'Iltimos, menga qo‘ng‘iroq qiling.']],
      sentences: [['Ich rufe meine Mutter an.', ['Ich', 'rufe', 'meine', 'Mutter', 'an.'], 'Onamga qo‘ng‘iroq qilyapman.'], ['Ich habe keine Nachricht bekommen.', ['Ich', 'habe', 'keine', 'Nachricht', 'bekommen.'], 'Xabar olmadim.']],
      dialog: [['A', 'Hallo! Wer ist da?', 'Allo! Bu kim?'], ['B', 'Hier ist die Mutter. Ich schicke ein Foto.', 'Bu onam. Foto yuboryapman.'], ['A', 'Gut. Rufen Sie mich bitte an.', 'Yaxshi. Iltimos, menga qo‘ng‘iroq qiling.'], ['B', 'Ja, gern.', 'Ha, mamnuniyat bilan.']],
      writing: [['Nemischa «Onamga qo‘ng‘iroq qilyapman» deb yozing', 'Ich rufe meine Mutter an'], ['Nemischa «Xabar olmadim» deb yozing', 'Ich habe keine Nachricht bekommen']],
    }),
  ],
};
