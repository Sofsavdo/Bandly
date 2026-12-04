import type { LangModule } from '../../../lang/types';
import { mk } from './make';

export const UNIT51: LangModule = {
  id: 'ru.u51', titleUz: '50-unit: Shifokorda (B1)', descUz: 'Belgilarni batafsil aytish, tahlil va natija, dori va ko‘rsatmalar.',
  lessons: [
    mk({
      id: 'ru.u51l1', titleUz: 'Belgilarni batafsil aytish', canDoUz: 'og‘riq qachon boshlangani va qanday ekanini ayta olasiz',
      blocks: [{ title: 'Жа́лобы', body: ['Qachondan: У меня́ уже́ три дня боли́т голова́ — Uch kundan beri boshim og‘riyapti.', 'Qanday: Но́чью стано́вится ху́же — Kechasi yomonlashadi. По́сле еды́ боли́т живо́т — Ovqatdan keyin qornim og‘riydi.'] }],
      cards: [["На что жа'луетесь?", 'Nimadan shikoyat qilyapsiz?'], ["уже' три дня", 'uch kundan beri'], ["голова'", 'bosh'], ["У меня' уже' три дня боли'т голова'.", 'Uch kundan beri boshim og‘riyapti.'], ["температу'ра", 'harorat, isitma'], ["ка'шель", 'yo‘tal'], ["У меня' температу'ра и ка'шель.", 'Isitmam va yo‘talim bor.'], ["но'чью", 'kechasi'], ["стано'вится", 'bo‘lib qoladi'], ["ху'же", 'yomonroq'], ["Но'чью стано'вится ху'же.", 'Kechasi yomonlashadi.'], ["по'сле еды'", 'ovqatdan keyin'], ["живо'т", 'qorin'], ["По'сле еды' боли'т живо'т.", 'Ovqatdan keyin qornim og‘riydi.'], ["Температу'ра есть?", 'Isitma bormi?']],
      sentences: [["У меня' температу'ра и ка'шель.", ["У", "меня'", "температу'ра", "и", "ка'шель."], 'Isitmam va yo‘talim bor.'], ["Но'чью стано'вится ху'же.", ["Но'чью", "стано'вится", "ху'же."], 'Kechasi yomonlashadi.']],
      dialog: [['A', "На что жа'луетесь?", 'Nimadan shikoyat qilyapsiz?'], ['B', "У меня' уже' три дня боли'т голова'.", 'Uch kundan beri boshim og‘riyapti.'], ['A', "Температу'ра есть?", 'Isitma bormi?'], ['B', "Да, и но'чью стано'вится ху'же.", 'Ha, kechasi esa yomonlashadi.']],
      writing: [['Ruscha «Isitmam va yo‘talim bor» deb yozing', "У меня' температу'ра и ка'шель"], ['Ruscha «Kechasi yomonlashadi» deb yozing', "Но'чью стано'вится ху'же"]],
    }),
    mk({
      id: 'ru.u51l2', titleUz: 'Tahlil va natija', canDoUz: 'tahlil topshirish va natijani so‘ray olasiz',
      blocks: [{ title: 'Ана́лиз', body: ['ана́лиз кро́ви — qon tahlili, сдать ана́лиз — tahlil topshirmoq, результа́т — natija, лечь в больни́цу — kasalxonaga yotmoq.', 'Когда́ бу́дет результа́т? — Natija qachon bo‘ladi? Ничего́ серьёзного — Hech qanday jiddiy narsa yo‘q.'] }],
      cards: [["ана'лиз", 'tahlil'], ["ана'лиз кро'ви", 'qon tahlili'], ["сдать", 'topshirmoq'], ["Вам ну'жно сдать ана'лиз кро'ви.", 'Qon tahlili topshirishingiz kerak.'], ["результа'т", 'natija'], ["Когда' бу'дет результа'т?", 'Natija qachon bo‘ladi?'], ["за'втра", 'ertaga'], ["Ничего' серьёзного.", 'Hech qanday jiddiy narsa yo‘q.'], ["лечь", 'yotmoq'], ["в больни'цу", 'kasalxonaga'], ["Мне ну'жно лечь в больни'цу?", 'Kasalxonaga yotishim kerakmi?'], ["рентге'н", 'rentgen']],
      sentences: [["Когда' бу'дет результа'т?", ["Когда'", "бу'дет", "результа'т?"], 'Natija qachon bo‘ladi?'], ["Вам ну'жно сдать ана'лиз кро'ви.", ["Вам", "ну'жно", "сдать", "ана'лиз", "кро'ви."], 'Qon tahlili topshirishingiz kerak.']],
      dialog: [['A', "Вам ну'жно сдать ана'лиз кро'ви.", 'Qon tahlili topshirishingiz kerak.'], ['B', "Когда' бу'дет результа'т?", 'Natija qachon bo‘ladi?'], ['A', "За'втра. Ничего' серьёзного.", 'Ertaga. Hech qanday jiddiy narsa yo‘q.'], ['B', "Мне ну'жно лечь в больни'цу?", 'Kasalxonaga yotishim kerakmi?']],
      writing: [['Ruscha «Natija qachon bo‘ladi» deb yozing', "Когда' бу'дет результа'т"], ['Ruscha «Hech qanday jiddiy narsa yo‘q» deb yozing', "Ничего' серьёзного"]],
    }),
    mk({
      id: 'ru.u51l3', titleUz: 'Dori va ko‘rsatmalar', canDoUz: 'shifokor va dorixona ko‘rsatmasini tushuna olasiz',
      blocks: [{ title: 'Лека́рство', body: ['реце́пт — retsept, три ра́за в день — kuniga uch marta, принима́йте — qabul qiling (iching).', 'Не пе́йте алкого́ль — Spirtli ichimlik ichmang. Побо́чные эффе́кты — nojo‘ya ta’sirlar.'] }],
      cards: [["реце'пт", 'retsept'], ["принима'йте", 'qabul qiling'], ["лека'рство", 'dori'], ["три ра'за в день", 'kuniga uch marta'], ["Принима'йте э'то лека'рство три ра'за в день.", 'Bu dorini kuniga uch marta iching.'], ["пе'йте", 'iching'], ["алкого'ль", 'spirtli ichimlik'], ["Не пе'йте алкого'ль.", 'Spirtli ichimlik ichmang.'], ["побо'чные эффе'кты", 'nojo‘ya ta’sirlar'], ["Есть побо'чные эффе'кты?", 'Nojo‘ya ta’sirlari bormi?'], ["хоте'ться", 'istamoq (o‘zi kelmoq)'], ["спать", 'uxlamoq'], ["Мо'жет хоте'ться спать.", 'Uyqu kelishi mumkin.'], ["Поня'тно.", 'Tushunarli.'], ["Вот реце'пт.", 'Mana retsept.']],
      sentences: [["Не пе'йте алкого'ль.", ["Не", "пе'йте", "алкого'ль."], 'Spirtli ichimlik ichmang.'], ["Есть побо'чные эффе'кты?", ["Есть", "побо'чные", "эффе'кты?"], 'Nojo‘ya ta’sirlari bormi?']],
      dialog: [['A', "Вот реце'пт. Принима'йте э'то лека'рство три ра'за в день.", 'Mana retsept. Bu dorini kuniga uch marta iching.'], ['B', "Есть побо'чные эффе'кты?", 'Nojo‘ya ta’sirlari bormi?'], ['A', "Мо'жет хоте'ться спать. Не пе'йте алкого'ль.", 'Uyqu kelishi mumkin. Spirtli ichimlik ichmang.'], ['B', "Поня'тно, спаси'бо.", 'Tushunarli, rahmat.']],
      writing: [['Ruscha «Spirtli ichimlik ichmang» deb yozing', "Не пе'йте алкого'ль"], ['Ruscha «Bu dorini kuniga uch marta iching» deb yozing', "Принима'йте э'то лека'рство три ра'за в день"]],
    }),
  ],
};
