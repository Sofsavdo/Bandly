import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT51: LangModule = {
  id: 'de.u51', titleUz: '50-unit: Idoralar va rasmiy xat', descUz: 'Rasmiy e-mail tuzilishi, ariza, hujjat so‘rash, uchrashuvni bekor qilish.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u51l1', titleUz: 'Rasmiy e-mail', canDoUz: 'rasmiy e-mailni to‘g‘ri boshlab va tugata olasiz',
      blocks: [{ title: 'Xat tuzilishi', body: ['Boshlanishi: Sehr geehrte Frau Müller, / Sehr geehrter Herr Klein, / Sehr geehrte Damen und Herren,', 'Oxiri: Mit freundlichen Grüßen + ism. Mavzu: der Betreff. Ilova: im Anhang (ilovada).'] }],
      cards: [['Sehr geehrte Damen und Herren,', 'Hurmatli xonimlar va janoblar,'], ['Sehr geehrte Frau Müller,', 'Hurmatli Myuller xonim,'], ['Sehr geehrter Herr Klein,', 'Hurmatli Klyayn janob,'], ['Mit freundlichen Grüßen', 'Hurmat bilan'], ['der Betreff', 'mavzu (xatda)'], ['im Anhang', 'ilovada'], ['Im Anhang finden Sie meinen Lebenslauf.', 'Rezyumemni ilovada topasiz.'], ['ich möchte', 'men …moqchiman'], ['mitteilen', 'xabar qilmoq'], ['Ich möchte Ihnen mitteilen, dass …', 'Sizga … ekanini ma’lum qilmoqchiman'], ['die E-Mail', 'e-mail']],
      sentences: [['Sehr geehrte Damen und Herren,', ['Sehr', 'geehrte', 'Damen', 'und', 'Herren,'], 'Hurmatli xonimlar va janoblar,'], ['Im Anhang finden Sie meinen Lebenslauf.', ['Im', 'Anhang', 'finden', 'Sie', 'meinen', 'Lebenslauf.'], 'Rezyumemni ilovada topasiz.']],
      dialog: [['A', 'Wie schreibe ich die E-Mail?', 'E-mailni qanday yozaman?'], ['B', 'Sehr geehrte Damen und Herren.', 'Hurmatli xonimlar va janoblar.'], ['A', 'Und am Ende?', 'Oxirida-chi?'], ['B', 'Mit freundlichen Grüßen. Im Anhang finden Sie meinen Lebenslauf.', 'Hurmat bilan. Rezyumemni ilovada topasiz.']],
      writing: [['Nemischa «Hurmat bilan» deb yozing', 'Mit freundlichen Grüßen'], ['Nemischa «Rezyumemni ilovada topasiz» deb yozing', 'Im Anhang finden Sie meinen Lebenslauf']],
    }),
    mk({
      id: 'de.u51l2', titleUz: 'Ariza va hujjatlar', canDoUz: 'idorada ariza berib, hujjat so‘ray olasiz',
      blocks: [{ title: 'Behörde — idora', body: ['der Antrag — ariza, einen Antrag stellen — ariza bermoq, die Aufenthaltserlaubnis — yashash ruxsatnomasi, die Unterlagen — hujjatlar.', 'Welche Unterlagen brauche ich? — Qanday hujjatlar kerak? die Frist — muddat, verlängern — uzaytirmoq.'] }],
      cards: [['die Behörde', 'idora (davlat)'], ['der Antrag', 'ariza'], ['einen Antrag stellen', 'ariza bermoq'], ['die Aufenthaltserlaubnis', 'yashash ruxsatnomasi'], ['verlängern', 'uzaytirmoq'], ['Ich möchte meine Aufenthaltserlaubnis verlängern.', 'Yashash ruxsatnomamni uzaytirmoqchiman.'], ['die Unterlagen', 'hujjatlar'], ['Welche Unterlagen brauche ich?', 'Qanday hujjatlar kerak?'], ['der Pass', 'pasport'], ['das Foto', 'surat'], ['die Frist', 'muddat']],
      sentences: [['Ich möchte meine Aufenthaltserlaubnis verlängern.', ['Ich', 'möchte', 'meine', 'Aufenthaltserlaubnis', 'verlängern.'], 'Yashash ruxsatnomamni uzaytirmoqchiman.'], ['Welche Unterlagen brauche ich?', ['Welche', 'Unterlagen', 'brauche', 'ich?'], 'Qanday hujjatlar kerak?']],
      dialog: [['A', 'Guten Tag. Ich möchte meine Aufenthaltserlaubnis verlängern.', 'Assalomu alaykum. Yashash ruxsatnomamni uzaytirmoqchiman.'], ['B', 'Sie müssen einen Antrag stellen.', 'Ariza berishingiz kerak.'], ['A', 'Welche Unterlagen brauche ich?', 'Qanday hujjatlar kerak?'], ['B', 'Den Pass, ein Foto und den Arbeitsvertrag.', 'Pasport, surat va mehnat shartnomasi.']],
      writing: [['Nemischa «Qanday hujjatlar kerak» deb yozing', 'Welche Unterlagen brauche ich'], ['Nemischa «Yashash ruxsatnomamni uzaytirmoqchiman» deb yozing', 'Ich möchte meine Aufenthaltserlaubnis verlängern']],
    }),
    mk({
      id: 'de.u51l3', titleUz: 'Uchrashuvni bekor qilish', canDoUz: 'xatda uchrashuvni bekor qilib, yangi vaqt so‘ray olasiz',
      blocks: [{ title: 'Termin absagen', body: ['Leider kann ich den Termin am Montag nicht wahrnehmen — Afsuski, dushanbadagi uchrashuvga kela olmayman.', 'Könnten Sie mir einen neuen Termin geben? — Yangi vaqt bera olarmidingiz? Ich bitte um Verständnis — Tushunishingizni so‘rayman.'] }],
      cards: [['absagen', 'bekor qilmoq'], ['leider', 'afsuski'], ['am Montag', 'dushanba kuni'], ['wahrnehmen', '(uchrashuvga) kelmoq'], ['Leider kann ich den Termin nicht wahrnehmen.', 'Afsuski, uchrashuvga kela olmayman.'], ['einen neuen Termin', 'yangi vaqt'], ['Könnten Sie mir einen neuen Termin geben?', 'Yangi vaqt bera olarmidingiz?'], ['Ich bitte um Verständnis.', 'Tushunishingizni so‘rayman.'], ['der Grund', 'sabab'], ['krank geworden', 'kasal bo‘lib qolgan'], ['Ich bin krank geworden.', 'Kasal bo‘lib qoldim.']],
      sentences: [['Leider kann ich den Termin nicht wahrnehmen.', ['Leider', 'kann', 'ich', 'den', 'Termin', 'nicht', 'wahrnehmen.'], 'Afsuski, uchrashuvga kela olmayman.'], ['Könnten Sie mir einen neuen Termin geben?', ['Könnten', 'Sie', 'mir', 'einen', 'neuen', 'Termin', 'geben?'], 'Yangi vaqt bera olarmidingiz?']],
      dialog: [['A', 'Ich muss den Termin am Montag absagen.', 'Dushanbadagi uchrashuvni bekor qilishim kerak.'], ['B', 'Was ist der Grund?', 'Sababi nima?'], ['A', 'Ich bin krank geworden. Könnten Sie mir einen neuen Termin geben?', 'Kasal bo‘lib qoldim. Yangi vaqt bera olarmidingiz?'], ['B', 'Natürlich. Kommen Sie am Freitag.', 'Albatta. Juma kuni keling.']],
      writing: [['Nemischa «Afsuski, uchrashuvga kela olmayman» deb yozing', 'Leider kann ich den Termin nicht wahrnehmen'], ['Nemischa «Tushunishingizni so‘rayman» deb yozing', 'Ich bitte um Verständnis']],
    }),
  ],
};
