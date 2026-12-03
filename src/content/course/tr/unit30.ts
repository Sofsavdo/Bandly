import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT30: LangModule = {
  id: 'tr.u30', titleUz: '30-unit: Shifoxona va sug‘urta', descUz: 'Shifoxonada ro‘yxatdan o‘tish, shoshilinch yordam, tahlillar va dorixona.',
  lessons: [
    mk({
      id: 'tr.u30l1', titleUz: 'Shifoxonada', canDoUz: 'shifoxonada ro‘yxatdan o‘ta olasiz va qaysi shifokorga kerakligini ayta olasiz', minutes: 9,
      blocks: [{ title: 'Hastanede', body: ['kayıt — ro‘yxat, danışma — ma’lumot bo‘limi, poliklinik — poliklinika, acil servis — shoshilinch yordam bo‘limi.', 'Muayene olmak istiyorum — Ko‘rikdan o‘tmoqchiman. Hangi bölüm? — Qaysi bo‘lim? (bölüm — bo‘lim).', 'Bo‘limlar: dahiliye — terapiya, diş — stomatologiya, göz — ko‘z, çocuk — pediatriya.'] }, { title: 'Bilasizmi?', body: ['Turkiyada davlat shifoxonasiga qabulga MHRS tizimi orqali — 182 raqamiga qo‘ng‘iroq qilib yoki ilova orqali yozilish mumkin.'] }],
      cards: [['kayıt', 'ro‘yxat'], ['danışma', 'ma’lumot bo‘limi'], ['acil servis', 'shoshilinch yordam bo‘limi'], ['bölüm', 'bo‘lim'], ['Hangi bölüm?', 'Qaysi bo‘lim?'], ['dahiliye', 'terapiya'], ['Muayene olmak istiyorum.', 'Ko‘rikdan o‘tmoqchiman.'], ['Kayıt nerede?', 'Ro‘yxatga olish qayerda?'], ['kimlik', 'shaxsiy guvohnoma'], ['Kimliğinizi gösterin.', 'Guvohnomangizni ko‘rsating.'], ['göstermek', 'ko‘rsatmoq'], ['sıranız', 'navbatingiz'], ['mide', 'oshqozon']],
      sentences: [['Muayene olmak istiyorum.', ['Muayene', 'olmak', 'istiyorum.'], 'Ko‘rikdan o‘tmoqchiman.'], ['Kayıt nerede?', ['Kayıt', 'nerede?'], 'Ro‘yxatga olish qayerda?']],
      dialog: [['A', 'Merhaba, muayene olmak istiyorum.', 'Salom, ko‘rikdan o‘tmoqchiman.'], ['B', 'Hangi bölüm?', 'Qaysi bo‘lim?'], ['A', 'Dahiliye. Midem ağrıyor.', 'Terapiya. Oshqozonim og‘riyapti.'], ['B', 'Kimliğinizi gösterin lütfen. Sıranız on beş.', 'Guvohnomangizni ko‘rsating, iltimos. Navbatingiz — o‘n beshinchi.']],
      writing: [['Turkcha «Ko‘rikdan o‘tmoqchiman» deb yozing', 'Muayene olmak istiyorum'], ['Turkcha «Ro‘yxatga olish qayerda» deb yozing', 'Kayıt nerede'], ['Turkcha «bo‘lim» deb yozing', 'bölüm']],
    }),
    mk({
      id: 'tr.u30l2', titleUz: 'Tahlil va tashxis', canDoUz: 'shifokor ko‘rsatmalari va tahlil natijasini tushuna olasiz', minutes: 9,
      blocks: [{ title: 'Tahlil ve teşhis', body: ['kan tahlili — qon tahlili, röntgen — rentgen, sonuç — natija, teşhis — tashxis.', 'Aç karnına gelin — Och qoringa keling. Sonuçlar yarın çıkar — Natijalar ertaga chiqadi.', 'mide — oshqozon, tansiyon — qon bosimi, şeker hastası — qandli diabet bilan og‘rigan.'] }],
      cards: [['kan tahlili', 'qon tahlili'], ['röntgen', 'rentgen'], ['sonuç', 'natija'], ['teşhis', 'tashxis'], ['Midem ağrıyor.', 'Oshqozonim og‘riyapti.'], ['tansiyon', 'qon bosimi'], ['Aç karnına gelin.', 'Och qoringa keling.'], ['Sonuçlar yarın çıkar.', 'Natijalar ertaga chiqadi.'], ['Tansiyonunuz yüksek.', 'Qon bosimingiz baland.'], ['ciddi', 'jiddiy'], ['Ciddi bir şey yok.', 'Jiddiy narsa yo‘q.'], ['tuz', 'tuz'], ['Az tuz yiyin.', 'Kam tuz yeng.'], ['yürümek', 'yurmoq (piyoda)']],
      sentences: [['Aç karnına gelin.', ['Aç', 'karnına', 'gelin.'], 'Och qoringa keling.'], ['Ciddi bir şey yok.', ['Ciddi', 'bir', 'şey', 'yok.'], 'Jiddiy narsa yo‘q.']],
      dialog: [['A', 'Sonuçlarım çıktı mı?', 'Natijalarim chiqdimi?'], ['B', 'Evet. Ciddi bir şey yok ama tansiyonunuz biraz yüksek.', 'Ha. Jiddiy narsa yo‘q, lekin qon bosimingiz biroz baland.'], ['A', 'Ne yapmalıyım?', 'Nima qilishim kerak?'], ['B', 'Az tuz yiyin ve her gün yürüyün.', 'Kam tuz yeng va har kuni yuring.']],
      writing: [['Turkcha «Och qoringa keling» deb yozing', 'Aç karnına gelin'], ['Turkcha «Jiddiy narsa yo‘q» deb yozing', 'Ciddi bir şey yok'], ['Turkcha «natija» deb yozing', 'sonuç']],
    }),
    mk({
      id: 'tr.u30l3', titleUz: 'Sug‘urta va dorixona', canDoUz: 'sug‘urta va retsept bo‘yicha dori olishni tushuntira olasiz', minutes: 9,
      blocks: [{ title: 'Sigorta ve eczane', body: ['sağlık sigortası — tibbiy sug‘urta, özel sigorta — xususiy sug‘urta, ücretli — pullik, katkı payı — qo‘shimcha to‘lov ulushi.', 'Reçeteyle — retsept bilan, reçetesiz — retseptsiz: Bu ilaç reçetesiz satılmaz — Bu dori retseptsiz sotilmaydi.', 'Nöbetçi eczane — navbatchi dorixona (kechasi ochiq).'] }],
      cards: [['sağlık sigortası', 'tibbiy sug‘urta'], ['özel', 'xususiy'], ['ücretli', 'pullik'], ['reçeteyle', 'retsept bilan'], ['reçetesiz', 'retseptsiz'], ['Bu ilaç reçetesiz satılmaz.', 'Bu dori retseptsiz sotilmaydi.'], ['nöbetçi eczane', 'navbatchi dorixona'], ['Nöbetçi eczane nerede?', 'Navbatchi dorixona qayerda?'], ['Sağlık sigortam var.', 'Tibbiy sug‘urtam bor.'], ['Muayene ücretli mi?', 'Ko‘rik pullikmi?']],
      sentences: [['Sağlık sigortam var.', ['Sağlık', 'sigortam', 'var.'], 'Tibbiy sug‘urtam bor.'], ['Nöbetçi eczane nerede?', ['Nöbetçi', 'eczane', 'nerede?'], 'Navbatchi dorixona qayerda?']],
      dialog: [['A', 'Muayene ücretli mi?', 'Ko‘rik pullikmi?'], ['B', 'Sağlık sigortanız var mı?', 'Tibbiy sug‘urtangiz bormi?'], ['A', 'Evet, var.', 'Ha, bor.'], ['B', 'O zaman ücretsiz.', 'Unday bo‘lsa, bepul.']],
      writing: [['Turkcha «Tibbiy sug‘urtam bor» deb yozing', 'Sağlık sigortam var'], ['Turkcha «Navbatchi dorixona qayerda» deb yozing', 'Nöbetçi eczane nerede'], ['Turkcha «xususiy» deb yozing', 'özel']],
    }),
  ],
};
