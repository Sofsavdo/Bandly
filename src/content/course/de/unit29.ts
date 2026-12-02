import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT29: LangModule = {
  id: 'de.u29', titleUz: '29-unit: Ariza va ish suhbati', descUz: 'Ish va Ausbildung uchun ariza, rezyume va ish suhbatida o‘zingizni tanishtirish.', level: 'A2',
  lessons: [
    mk({
      id: 'de.u29l1', titleUz: 'Ariza (Bewerbung) va hujjatlar', canDoUz: 'ish yoki Ausbildung uchun ariza berayotganingizni va hujjatlaringizni ayta olasiz',
      blocks: [
        { title: 'Ariza hujjatlari', body: ['die Bewerbung = ariza (ish yoki ta’limga). Odatda: der Lebenslauf (rezyume), das Anschreiben (hamrohlik xati), das Zeugnis (guvohnoma/diplom). die Stelle = ish o‘rni; die Ausbildung = kasbiy ta’lim (2–3 yil, nazariya + amaliyot).', 'Ariza berish: «Ich bewerbe mich als Pflegekraft» (men hamshira yordamchisi lavozimiga ariza beraman) — reflexiv fe’l. «Ich suche eine Stelle» (ish qidiryapman). «Ich habe Erfahrung in der Pflege» (parvarishda tajribam bor).'],
          table: [{ a: 'die Bewerbung', b: 'ariza' }, { a: 'das Zeugnis', b: 'diplom / guvohnoma' }, { a: 'die Stelle', b: 'ish o‘rni' }, { a: 'Ich bewerbe mich als …', b: 'Men … lavozimiga ariza beraman.' }] },
      ],
      cards: [['die Bewerbung', 'ariza'], ['die Stelle', 'ish o‘rni'], ['das Zeugnis', 'diplom; guvohnoma'], ['das Anschreiben', 'hamrohlik xati'], ['bewerben', 'ariza bermoq'], ['Ich bewerbe mich als Pflegekraft.', 'Men hamshira yordamchisi lavozimiga ariza beraman.'], ['Ich suche eine Stelle.', 'Men ish qidiryapman.'], ['Ich suche eine Ausbildungsstelle.', 'Men kasbiy ta’lim o‘rnini qidiryapman.'], ['Ich habe Erfahrung in der Pflege.', 'Parvarishda tajribam bor.'], ['Hier ist mein Lebenslauf.', 'Mana mening rezyumem.']],
      sentences: [['Ich bewerbe mich als Pflegekraft.', ['Ich', 'bewerbe', 'mich', 'als', 'Pflegekraft.'], 'Men hamshira yordamchisi lavozimiga ariza beraman.'], ['Ich suche eine Stelle.', ['Ich', 'suche', 'eine', 'Stelle.'], 'Men ish qidiryapman.'], ['Hier ist mein Lebenslauf.', ['Hier', 'ist', 'mein', 'Lebenslauf.'], 'Mana mening rezyumem.']],
      dialog: [['A', 'Guten Tag! Ich bewerbe mich als Pflegekraft.', 'Xayrli kun! Men hamshira yordamchisi lavozimiga ariza beraman.'], ['B', 'Guten Tag! Haben Sie Erfahrung in der Pflege?', 'Xayrli kun! Parvarishda tajribangiz bormi?'], ['A', 'Ja, ich habe Erfahrung. Hier ist mein Lebenslauf.', 'Ha, tajribam bor. Mana rezyumem.'], ['B', 'Danke. Haben Sie auch das Zeugnis?', 'Rahmat. Diplomingiz ham bormi?']],
      writing: [['Nemischa «Men ish qidiryapman» deb yozing', 'Ich suche eine Stelle'], ['Nemischa «Mana mening rezyumem» deb yozing', 'Hier ist mein Lebenslauf']],
    }),
    mk({
      id: 'de.u29l2', titleUz: 'Ish suhbati: o‘zingiz haqingizda', canDoUz: 'ish suhbatida o‘zingiz, ta’limingiz va tajribangiz haqida qisqa va aniq gapira olasiz',
      blocks: [
        { title: 'Odatiy savollar', body: ['«Erzählen Sie etwas über sich» (O‘zingiz haqingizda gapirib bering). «Warum möchten Sie hier arbeiten?» (Nima uchun bu yerda ishlamoqchisiz?). «Wie lange haben Sie gearbeitet?» (Qancha ishlagansiz?). Javob struktura: ism, mamlakat, tajriba, til, maqsad.', 'Namuna javob: «Ich heiße Anna. Ich komme aus Usbekistan. Ich habe zwei Jahre im Krankenhaus gearbeitet. Ich lerne seit einem Jahr Deutsch. Ich möchte hier arbeiten, weil ich Menschen helfen möchte.» (der Mensch = inson, die Menschen = odamlar.)'],
          table: [{ a: 'Erzählen Sie etwas über sich.', b: 'O‘zingiz haqingizda gapiring.' }, { a: 'Warum möchten Sie hier arbeiten?', b: 'Nima uchun bu yerda ishlamoqchisiz?' }, { a: 'Weil ich Menschen helfen möchte.', b: 'Chunki odamlarga yordam bermoqchiman.' }] },
      ],
      cards: [['der Mensch', 'inson'], ['die Menschen', 'odamlar'], ['erzählen', 'hikoya qilmoq'], ['Erzählen Sie etwas über sich.', 'O‘zingiz haqingizda gapirib bering.'], ['Warum möchten Sie hier arbeiten?', 'Nima uchun bu yerda ishlamoqchisiz?'], ['Ich habe zwei Jahre im Krankenhaus gearbeitet.', 'Men ikki yil kasalxonada ishlaganman.'], ['Ich lerne seit einem Jahr Deutsch.', 'Men bir yildan beri nemis tilini o‘rganyapman.'], ['Weil ich Menschen helfen möchte.', 'Chunki odamlarga yordam bermoqchiman.'], ['Wie lange haben Sie gearbeitet?', 'Qancha ishlagansiz?']],
      sentences: [['Ich habe zwei Jahre im Krankenhaus gearbeitet.', ['Ich', 'habe', 'zwei', 'Jahre', 'im', 'Krankenhaus', 'gearbeitet.'], 'Men ikki yil kasalxonada ishlaganman.'], ['Ich lerne seit einem Jahr Deutsch.', ['Ich', 'lerne', 'seit', 'einem', 'Jahr', 'Deutsch.'], 'Men bir yildan beri nemis tilini o‘rganyapman.'], ['Weil ich Menschen helfen möchte.', ['Weil', 'ich', 'Menschen', 'helfen', 'möchte.'], 'Chunki odamlarga yordam bermoqchiman.']],
      dialog: [['A', 'Erzählen Sie etwas über sich.', 'O‘zingiz haqingizda gapirib bering.'], ['B', 'Ich heiße Anna. Ich komme aus Usbekistan. Ich habe zwei Jahre im Krankenhaus gearbeitet.', 'Mening ismim Anna. Men O‘zbekistondanman. Ikki yil kasalxonada ishlaganman.'], ['A', 'Warum möchten Sie hier arbeiten?', 'Nima uchun bu yerda ishlamoqchisiz?'], ['B', 'Weil ich Menschen helfen möchte. Ich lerne seit einem Jahr Deutsch.', 'Chunki odamlarga yordam bermoqchiman. Bir yildan beri nemis tilini o‘rganyapman.']],
      writing: [['Nemischa «Men ikki yil ishlaganman» deb yozing', 'Ich habe zwei Jahre gearbeitet'], ['Nemischa «Chunki odamlarga yordam bermoqchiman» deb yozing', 'Weil ich Menschen helfen möchte']],
    }),
    mk({
      id: 'de.u29l3', titleUz: 'Ish haqi, shartnoma, ta’til', canDoUz: 'ish haqi, ish vaqti va ta’til haqida savol bera olasiz',
      blocks: [
        { title: 'Shartnoma masalalari', body: ['das Gehalt = oylik maosh. der Vertrag = shartnoma. Vollzeit = to‘liq stavka; Teilzeit = yarim stavka. die Probezeit = sinov muddati. der Urlaub = ta’til (oldin bilasiz).', 'Savollar: «Wie viel verdiene ich?» (Qancha ish haqi olaman?), «Wie viele Stunden arbeite ich pro Woche?» (Haftasiga necha soat ishlayman?), «Wie viele Tage Urlaub habe ich?» (Necha kun ta’tilim bor?). «Ich möchte Vollzeit arbeiten.»'],
          table: [{ a: 'Vollzeit / Teilzeit', b: 'to‘liq / yarim stavka' }, { a: 'Wie viel verdiene ich?', b: 'Qancha ish haqi olaman?' }, { a: 'der Vertrag', b: 'shartnoma' }] },
      ],
      cards: [['das Gehalt', 'oylik maosh'], ['der Vertrag', 'shartnoma'], ['die Probezeit', 'sinov muddati'], ['Vollzeit', 'to‘liq stavka'], ['Teilzeit', 'yarim stavka'], ['Wie viel verdiene ich?', 'Qancha ish haqi olaman?'], ['Ich möchte Vollzeit arbeiten.', 'Men to‘liq stavkada ishlamoqchiman.'], ['Wie viele Tage Urlaub habe ich?', 'Necha kun ta’tilim bor?'], ['Ich unterschreibe den Vertrag.', 'Men shartnomani imzolayman.'], ['Das steht im Vertrag.', 'Bu shartnomada ko‘rsatilgan.'], ['unterschreiben', 'imzolamoq']],
      sentences: [['Ich möchte Vollzeit arbeiten.', ['Ich', 'möchte', 'Vollzeit', 'arbeiten.'], 'Men to‘liq stavkada ishlamoqchiman.'], ['Wie viel verdiene ich?', ['Wie', 'viel', 'verdiene', 'ich?'], 'Qancha ish haqi olaman?'], ['Ich unterschreibe den Vertrag.', ['Ich', 'unterschreibe', 'den', 'Vertrag.'], 'Men shartnomani imzolayman.']],
      dialog: [['A', 'Ich möchte Vollzeit arbeiten. Wie viel verdiene ich?', 'Men to‘liq stavkada ishlamoqchiman. Qancha ish haqi olaman?'], ['B', 'Das Gehalt steht im Vertrag.', 'Oylik maosh shartnomada ko‘rsatilgan.'], ['A', 'Wie viele Tage Urlaub habe ich?', 'Necha kun ta’tilim bor?'], ['B', 'Das steht auch im Vertrag. Unterschreiben Sie bitte.', 'Bu ham shartnomada ko‘rsatilgan. Iltimos, imzolang.']],
      writing: [['Nemischa «Men shartnomani imzolayman» deb yozing', 'Ich unterschreibe den Vertrag'], ['Nemischa «Qancha ish haqi olaman?» deb yozing', 'Wie viel verdiene ich']],
    }),
  ],
};
