import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT49: LangModule = {
  id: 'de.u49', titleUz: '48-unit: Ish arizasi va suhbat', descUz: 'Lebenslauf, Bewerbung, ish suhbatida o‘zingiz haqingizda gapirish.', level: 'B1',
  lessons: [
    mk({
      id: 'de.u49l1', titleUz: 'Lebenslauf — rezyume', canDoUz: 'rezyumedagi asosiy bo‘limlarni tushuna va to‘ldira olasiz',
      blocks: [{ title: 'Rezyume bo‘limlari', body: ['der Lebenslauf — rezyume: persönliche Daten (shaxsiy ma’lumot), Ausbildung (ta’lim), Berufserfahrung (ish tajribasi), Sprachkenntnisse (til bilimi).', 'Misol: Von 2019 bis 2023 habe ich als Krankenpfleger gearbeitet — 2019 dan 2023 gacha hamshira bo‘lib ishlaganman.'] }],
      cards: [['der Lebenslauf', 'rezyume'], ['die Ausbildung', 'kasb ta’limi'], ['die Berufserfahrung', 'ish tajribasi'], ['die Sprachkenntnisse', 'til bilimi'], ['von … bis', '…dan …gacha'], ['als Krankenpfleger', 'hamshira bo‘lib'], ['Ich habe als Krankenpfleger gearbeitet.', 'Hamshira bo‘lib ishlaganman.'], ['gearbeitet', 'ishlagan'], ['das Zeugnis', 'attestat, tavsifnoma'], ['die Bewerbung', 'ish arizasi'], ['Ich schicke meine Bewerbung.', 'Arizamni yuboryapman.'], ['schicken', 'yubormoq']],
      sentences: [['Ich habe als Krankenpfleger gearbeitet.', ['Ich', 'habe', 'als', 'Krankenpfleger', 'gearbeitet.'], 'Hamshira bo‘lib ishlaganman.'], ['Ich schicke meine Bewerbung.', ['Ich', 'schicke', 'meine', 'Bewerbung.'], 'Arizamni yuboryapman.']],
      dialog: [['A', 'Haben Sie einen Lebenslauf?', 'Rezyumengiz bormi?'], ['B', 'Ja. Ich habe als Krankenpfleger gearbeitet.', 'Ha. Hamshira bo‘lib ishlaganman.'], ['A', 'Haben Sie auch ein Zeugnis?', 'Tavsifnomangiz ham bormi?'], ['B', 'Ja. Ich schicke meine Bewerbung.', 'Ha. Arizamni yuboryapman.']],
      writing: [['Nemischa «Hamshira bo‘lib ishlaganman» deb yozing', 'Ich habe als Krankenpfleger gearbeitet'], ['Nemischa «Arizamni yuboryapman» deb yozing', 'Ich schicke meine Bewerbung']],
    }),
    mk({
      id: 'de.u49l2', titleUz: 'Vorstellungsgespräch — suhbat', canDoUz: 'ish suhbatida tajribangiz va kuchli tomonlaringiz haqida gapira olasiz',
      blocks: [{ title: 'Suhbat savollari', body: ['Erzählen Sie etwas über sich — O‘zingiz haqingizda gapirib bering. Was sind Ihre Stärken? — Kuchli tomonlaringiz nima?', 'Javob: Ich bin zuverlässig und arbeite gern im Team — Ishonchliman va jamoada ishlashni yaxshi ko‘raman.'] }],
      cards: [['das Vorstellungsgespräch', 'ish suhbati'], ['Erzählen Sie etwas über sich.', 'O‘zingiz haqingizda gapirib bering.'], ['die Stärken', 'kuchli tomonlar'], ['Was sind Ihre Stärken?', 'Kuchli tomonlaringiz nima?'], ['zuverlässig', 'ishonchli'], ['im Team', 'jamoada'], ['Ich arbeite gern im Team.', 'Jamoada ishlashni yaxshi ko‘raman.'], ['die Erfahrung', 'tajriba'], ['Ich habe drei Jahre Erfahrung.', 'Uch yillik tajribam bor.'], ['flexibel', 'moslashuvchan'], ['Ich bin zuverlässig und flexibel.', 'Ishonchli va moslashuvchanman.']],
      sentences: [['Ich bin zuverlässig und flexibel.', ['Ich', 'bin', 'zuverlässig', 'und', 'flexibel.'], 'Ishonchli va moslashuvchanman.'], ['Ich habe drei Jahre Erfahrung.', ['Ich', 'habe', 'drei', 'Jahre', 'Erfahrung.'], 'Uch yillik tajribam bor.']],
      dialog: [['A', 'Erzählen Sie etwas über sich.', 'O‘zingiz haqingizda gapirib bering.'], ['B', 'Ich habe drei Jahre Erfahrung. Ich arbeite gern im Team.', 'Uch yillik tajribam bor. Jamoada ishlashni yaxshi ko‘raman.'], ['A', 'Was sind Ihre Stärken?', 'Kuchli tomonlaringiz nima?'], ['B', 'Ich bin zuverlässig und flexibel.', 'Ishonchli va moslashuvchanman.']],
      writing: [['Nemischa «Ishonchli va moslashuvchanman» deb yozing', 'Ich bin zuverlässig und flexibel'], ['Nemischa «Uch yillik tajribam bor» deb yozing', 'Ich habe drei Jahre Erfahrung']],
    }),
    mk({
      id: 'de.u49l3', titleUz: 'Savol berish va shartlar', canDoUz: 'suhbat oxirida ish sharoiti haqida so‘ray olasiz',
      blocks: [{ title: 'Sizning savollaringiz', body: ['Wie sind die Arbeitszeiten? — Ish vaqti qanday? Gibt es eine Probezeit? — Sinov muddati bormi?', 'Wann kann ich anfangen? — Qachon boshlashim mumkin? das Gehalt — maosh, der Arbeitsvertrag — mehnat shartnomasi.'] }],
      cards: [['die Arbeitszeiten', 'ish vaqti'], ['Wie sind die Arbeitszeiten?', 'Ish vaqti qanday?'], ['die Probezeit', 'sinov muddati'], ['Gibt es eine Probezeit?', 'Sinov muddati bormi?'], ['anfangen', 'boshlamoq'], ['Wann kann ich anfangen?', 'Qachon boshlashim mumkin?'], ['das Gehalt', 'maosh'], ['der Arbeitsvertrag', 'mehnat shartnomasi'], ['sechs Monate', 'olti oy'], ['ab nächstem Monat', 'keyingi oydan'], ['im Schichtdienst', 'smenali ishda']],
      sentences: [['Wann kann ich anfangen?', ['Wann', 'kann', 'ich', 'anfangen?'], 'Qachon boshlashim mumkin?'], ['Gibt es eine Probezeit?', ['Gibt', 'es', 'eine', 'Probezeit?'], 'Sinov muddati bormi?']],
      dialog: [['A', 'Haben Sie noch Fragen?', 'Yana savollaringiz bormi?'], ['B', 'Ja. Wie sind die Arbeitszeiten?', 'Ha. Ish vaqti qanday?'], ['A', 'Sie arbeiten im Schichtdienst. Die Probezeit ist sechs Monate.', 'Siz smenali ishlaysiz. Sinov muddati olti oy.'], ['B', 'Wann kann ich anfangen?', 'Qachon boshlashim mumkin?']],
      writing: [['Nemischa «Qachon boshlashim mumkin» deb yozing', 'Wann kann ich anfangen'], ['Nemischa «Sinov muddati bormi» deb yozing', 'Gibt es eine Probezeit']],
    }),
  ],
};
