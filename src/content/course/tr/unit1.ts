import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT1: LangModule = {
  id: 'tr.u1', titleUz: '1-unit: Tanishuv', descUz: 'Ism, qayerlik ekanlik va odamlarni tanishtirish: «Benim adım …», «Nerelisiniz?», «Bu kim?».',
  lessons: [
    mk({
      id: 'tr.u1l1', titleUz: 'Ismingiz nima?', canDoUz: 'ismingizni ayta olasiz va suhbatdoshning ismini so‘ray olasiz', minutes: 9,
      blocks: [{ title: 'Benim adım …', body: ['ad — ism. Adım — ismim (ad + ım). Benim adım Ali — Mening ismim Ali. «Benim» ni tushirib qoldirish mumkin: Adım Ali.', 'Adınız ne? — Ismingiz nima? (ne — nima). Javobdan keyin: Memnun oldum — Tanishganimdan xursandman. Ben de — men ham.', 'de/da — «ham»: alohida yoziladi (Ben de). Hoş geldiniz — xush kelibsiz; javobi: Hoş bulduk.'] }, { title: 'Bilasizmi?', body: ['Turkiyada kattalarga faqat ism bilan murojaat qilinmaydi: erkakka «Ali Bey», ayolga «Ayşe Hanım» deyiladi. Yaqinlar ko‘rishganda ikki yuzdan o‘pishadi.'] }],
      cards: [['ben', 'men'], ['benim', 'mening'], ['ad', 'ism'], ['Adım …', 'Ismim …'], ['ne', 'nima'], ['Adınız ne?', 'Ismingiz nima?'], ['Benim adım Ali.', 'Mening ismim Ali.'], ['Memnun oldum.', 'Tanishganimdan xursandman.'], ['Ben de', 'Men ham'], ['Hoş geldiniz!', 'Xush kelibsiz!'], ['Hoş bulduk!', 'Xush ko‘rdik!']],
      sentences: [['Benim adım Ali.', ['Benim', 'adım', 'Ali.'], 'Mening ismim Ali.'], ['Memnun oldum.', ['Memnun', 'oldum.'], 'Tanishganimdan xursandman.']],
      dialog: [['A', 'Merhaba! Adınız ne?', 'Salom! Ismingiz nima?'], ['B', 'Benim adım Ayşe. Adınız ne?', 'Mening ismim Ayshe. Ismingiz nima?'], ['A', 'Adım Ali. Memnun oldum.', 'Ismim Ali. Tanishganimdan xursandman.'], ['B', 'Ben de memnun oldum.', 'Men ham xursandman.']],
      writing: [['Turkcha «Mening ismim Ali» deb yozing', 'Benim adım Ali'], ['Turkcha «Tanishganimdan xursandman» deb yozing', 'Memnun oldum'], ['Turkcha «Ismingiz nima?» deb yozing', 'Adınız ne']],
    }),
    mk({
      id: 'tr.u1l2', titleUz: 'Qayerdansiz?', canDoUz: 'qaysi mamlakatdan ekaningizni va qayerda yashashingizni ayta olasiz', minutes: 9,
      blocks: [{ title: 'Nerelisiniz? — Özbekistanlıyım', body: ['Nerelisiniz? — Qayerliksiz? Javob: mamlakat + lı/li + yım: Özbekistanlıyım (O‘zbekistonlikman), Türkiyeliyim (Turkiyalikman).', 'Joy nomiga qo‘shimcha apostrof bilan qo‘shiladi: İstanbul\'da (Istanbulda), Taşkent\'te (Toshkentda). -da/-de — «-da» (joy).', 'Nerede yaşıyorsunuz? — Qayerda yashaysiz? İstanbul\'da yaşıyorum — Istanbulda yashayman.'] }],
      cards: [['Nerelisiniz?', 'Qayerliksiz?'], ['Özbekistanlıyım.', 'O‘zbekistonlikman.'], ['Türkiyeliyim.', 'Turkiyalikman.'], ['Özbek', 'o‘zbek'], ['Türk', 'turk'], ['Özbekistan', 'O‘zbekiston'], ['Türkiye', 'Turkiya'], ['Taşkent', 'Toshkent'], ['İstanbul', 'Istanbul'], ['Nerede yaşıyorsunuz?', 'Qayerda yashaysiz?'], ['İstanbul\'da yaşıyorum.', 'Istanbulda yashayman.']],
      sentences: [['Ben Özbekistanlıyım.', ['Ben', 'Özbekistanlıyım.'], 'Men o‘zbekistonlikman.'], ['İstanbul\'da yaşıyorum.', ['İstanbul\'da', 'yaşıyorum.'], 'Istanbulda yashayman.']],
      dialog: [['A', 'Nerelisiniz?', 'Qayerliksiz?'], ['B', 'Özbekistanlıyım. Siz?', 'O‘zbekistonlikman. Siz-chi?'], ['A', 'Ben Türkiyeliyim. Nerede yaşıyorsunuz?', 'Men turkiyalikman. Qayerda yashaysiz?'], ['B', 'İstanbul\'da yaşıyorum.', 'Istanbulda yashayman.']],
      writing: [['Turkcha «Men o‘zbekistonlikman» deb yozing', 'Ben Özbekistanlıyım'], ['Turkcha «Istanbulda yashayman» deb yozing', 'İstanbul\'da yaşıyorum'], ['Turkcha «Qayerliksiz?» deb yozing', 'Nerelisiniz']],
    }),
    mk({
      id: 'tr.u1l3', titleUz: 'Bu kim?', canDoUz: 'odamlarni tanishtira olasiz: Bu benim arkadaşım, O öğretmen', minutes: 9,
      blocks: [{ title: 'Bu, şu, o', body: ['Bu — bu (yaqin), şu — shu, o — u (uzoqdagi narsa yoki odam). O — «u» (u kishi) ham.', 'Bu kim? — Bu kim? Bu benim arkadaşım — Bu mening do‘stim (arkadaş + ım).', 'Kasb: Ben öğrenciyim — Men talabaman (öğrenci + yim). O öğretmen — U o‘qituvchi («dir» shart emas).'] }],
      cards: [['bu', 'bu'], ['şu', 'shu'], ['o', 'u'], ['kim', 'kim'], ['Bu kim?', 'Bu kim?'], ['arkadaş', 'do‘st'], ['arkadaşım', 'do‘stim'], ['öğretmen', 'o‘qituvchi'], ['öğrenci', 'o‘quvchi, talaba'], ['Bu benim arkadaşım.', 'Bu mening do‘stim.'], ['O öğretmen.', 'U o‘qituvchi.'], ['Ben öğrenciyim.', 'Men talabaman.']],
      sentences: [['Bu benim arkadaşım.', ['Bu', 'benim', 'arkadaşım.'], 'Bu mening do‘stim.'], ['Ben öğrenciyim.', ['Ben', 'öğrenciyim.'], 'Men talabaman.']],
      dialog: [['A', 'Bu kim?', 'Bu kim?'], ['B', 'O benim arkadaşım. O öğretmen.', 'U mening do‘stim. U o‘qituvchi.'], ['A', 'Siz?', 'Siz-chi?'], ['B', 'Ben öğrenciyim.', 'Men talabaman.']],
      writing: [['Turkcha «Bu mening do‘stim» deb yozing', 'Bu benim arkadaşım'], ['Turkcha «Men talabaman» deb yozing', 'Ben öğrenciyim'], ['Turkcha «Bu kim?» deb yozing', 'Bu kim']],
    }),
  ],
};
