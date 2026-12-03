import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT46: LangModule = {
  id: 'de.u46', titleUz: '45-unit: Predlogli fe’llar', descUz: 'warten auf, sich freuen auf/über, sich kümmern um; worauf? — darauf.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u46l1', titleUz: 'warten auf, denken an', canDoUz: 'predlogi qat’iy fe’llarni to‘g‘ri ishlata olasiz',
      blocks: [{ title: 'Fe’l + predlog', body: ['Ba’zi fe’llar doim bitta predlog bilan keladi: warten auf + Akk (…ni kutmoq), denken an + Akk (…ni o‘ylamoq), sprechen mit + Dat (…bilan gaplashmoq), fragen nach (…ni so‘ramoq).', 'Ich warte auf den Bus — Avtobusni kutyapman. Ich denke an meine Familie — Oilamni o‘ylayapman.'] }],
      cards: [['warten auf', '…ni kutmoq'], ['Ich warte auf den Bus.', 'Avtobusni kutyapman.'], ['denken an', '…ni o‘ylamoq'], ['Ich denke an meine Familie.', 'Oilamni o‘ylayapman.'], ['sprechen mit', '… bilan gaplashmoq'], ['Ich spreche mit dem Chef.', 'Xo‘jayin bilan gaplashyapman.'], ['fragen nach', '…ni so‘ramoq'], ['Er fragt nach dem Weg.', 'U yo‘lni so‘rayapti.'], ['der Weg', 'yo‘l'], ['schon lange', 'ancha vaqtdan beri'], ['Ich warte schon lange.', 'Ancha vaqtdan beri kutyapman.'], ['Worauf wartest du?', 'Nimani kutyapsan?'], ['Woran denkst du?', 'Nimani o‘ylayapsan?']],
      sentences: [['Ich warte auf den Bus.', ['Ich', 'warte', 'auf', 'den', 'Bus.'], 'Avtobusni kutyapman.'], ['Ich denke an meine Familie.', ['Ich', 'denke', 'an', 'meine', 'Familie.'], 'Oilamni o‘ylayapman.']],
      dialog: [['A', 'Worauf wartest du?', 'Nimani kutyapsan?'], ['B', 'Ich warte auf den Bus. Ich warte schon lange.', 'Avtobusni kutyapman. Ancha vaqtdan beri kutyapman.'], ['A', 'Woran denkst du?', 'Nimani o‘ylayapsan?'], ['B', 'Ich denke an meine Familie.', 'Oilamni o‘ylayapman.']],
      writing: [['Nemischa «Avtobusni kutyapman» deb yozing', 'Ich warte auf den Bus'], ['Nemischa «Oilamni o‘ylayapman» deb yozing', 'Ich denke an meine Familie']],
    }),
    mk({
      id: 'de.u46l2', titleUz: 'sich freuen auf / über', canDoUz: 'quvonch va qiziqishni to‘g‘ri predlog bilan ayta olasiz',
      blocks: [{ title: 'auf yoki über?', body: ['sich freuen auf — kelajakdagi narsani intiqlik bilan kutmoq: Ich freue mich auf den Urlaub.', 'sich freuen über — bo‘lgan narsadan xursand bo‘lmoq: Ich freue mich über das Geschenk. sich interessieren für — …ga qiziqmoq.'] }],
      cards: [['sich freuen auf', '…ni intizorlik bilan kutmoq'], ['Ich freue mich auf den Urlaub.', 'Ta’tilni intizorlik bilan kutyapman.'], ['sich freuen über', '…dan xursand bo‘lmoq'], ['das Geschenk', 'sovg‘a'], ['Ich freue mich über das Geschenk.', 'Sovg‘adan xursandman.'], ['sich interessieren für', '…ga qiziqmoq'], ['Ich interessiere mich für Musik.', 'Musiqaga qiziqaman.'], ['der Urlaub', 'ta’til'], ['bald', 'yaqinda'], ['Danke für das Geschenk!', 'Sovg‘a uchun rahmat!'], ['wofür', 'nimaga'], ['Wofür interessierst du dich?', 'Nimaga qiziqasan?']],
      sentences: [['Ich freue mich auf den Urlaub.', ['Ich', 'freue', 'mich', 'auf', 'den', 'Urlaub.'], 'Ta’tilni intizorlik bilan kutyapman.'], ['Ich freue mich über das Geschenk.', ['Ich', 'freue', 'mich', 'über', 'das', 'Geschenk.'], 'Sovg‘adan xursandman.']],
      dialog: [['A', 'Danke für das Geschenk! Ich freue mich über das Geschenk.', 'Sovg‘a uchun rahmat! Sovg‘adan xursandman.'], ['B', 'Gern. Bald ist Urlaub!', 'Arzimaydi. Yaqinda ta’til!'], ['A', 'Ja, ich freue mich auf den Urlaub.', 'Ha, ta’tilni intizorlik bilan kutyapman.'], ['B', 'Ich auch.', 'Men ham.']],
      writing: [['Nemischa «Ta’tilni intizorlik bilan kutyapman» deb yozing', 'Ich freue mich auf den Urlaub'], ['Nemischa «Musiqaga qiziqaman» deb yozing', 'Ich interessiere mich für Musik']],
    }),
    mk({
      id: 'de.u46l3', titleUz: 'sich kümmern um — g‘amxo‘rlik', canDoUz: 'kimga qarashingizni va kimga yordam berishingizni ayta olasiz',
      blocks: [{ title: 'sich kümmern um', body: ['sich kümmern um + Akk — …ga qaramoq, g‘amxo‘rlik qilmoq: Ich kümmere mich um meine Mutter.', 'Savol: Worum kümmerst du dich? — Nimaga qaraysan? Javob: darum — shunga. sich bewerben um — …ga ariza bermoq.'] }],
      cards: [['sich kümmern um', '…ga qaramoq'], ['Ich kümmere mich um meine Mutter.', 'Onamga qarayman.'], ['die Mutter', 'ona'], ['die Kinder', 'bolalar'], ['Wer kümmert sich um die Kinder?', 'Bolalarga kim qaraydi?'], ['sich bewerben um', '…ga ariza bermoq'], ['die Stelle', 'ish o‘rni'], ['Ich bewerbe mich um die Stelle.', 'Bu ish o‘rniga ariza beryapman.'], ['darum', 'shunga, shuning uchun'], ['Ich kümmere mich darum.', 'Bu bilan men shug‘ullanaman.'], ['meine Frau', 'xotinim']],
      sentences: [['Ich kümmere mich um meine Mutter.', ['Ich', 'kümmere', 'mich', 'um', 'meine', 'Mutter.'], 'Onamga qarayman.'], ['Ich bewerbe mich um die Stelle.', ['Ich', 'bewerbe', 'mich', 'um', 'die', 'Stelle.'], 'Bu ish o‘rniga ariza beryapman.']],
      dialog: [['A', 'Wer kümmert sich um die Kinder?', 'Bolalarga kim qaraydi?'], ['B', 'Meine Frau. Ich arbeite viel.', 'Xotinim. Men ko‘p ishlayman.'], ['A', 'Und die Stelle in Berlin?', 'Berlindagi ish o‘rni-chi?'], ['B', 'Ich bewerbe mich um die Stelle.', 'Bu ish o‘rniga ariza beryapman.']],
      writing: [['Nemischa «Onamga qarayman» deb yozing', 'Ich kümmere mich um meine Mutter'], ['Nemischa «Bu bilan men shug‘ullanaman» deb yozing', 'Ich kümmere mich darum']],
    }),
  ],
};
