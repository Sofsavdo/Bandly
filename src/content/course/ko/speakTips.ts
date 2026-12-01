// Talaffuz maslahatlari (o'zbekcha): tez-tez aralashtiriladigan jamo juftlari.
// Aniq maslahatlar: tez-tez aralashtiriladigan jamo juftlari (o'zbek tilida bunday farq yo'q yoki boshqacha)
export const TIPS: Record<string, string> = {
  'ㅓㅗ': 'ㅓ da lablar yumaloqlanmaydi (ochiq “o”), ㅗ da lablar yumaloq (“o‘”).',
  'ㅜㅡ': 'ㅜ da lablar yumaloq (“u”), ㅡ da lablar cho‘zilgan, til orqada (“ï”).',
  'ㅏㅓ': 'ㅏ — “a”, ㅓ — a va o orasidagi ochiq tovush.',
  'ㅗㅜ': 'ㅗ — “o‘”, ㅜ — “u”: lablar ㅜ da ko‘proq oldinga chiqadi.',
  'ㄱㅋ': 'ㅋ nafas bilan aytiladi (qo‘lingizni og‘izga tuting: havo sezilsin), ㄱ nafassiz.',
  'ㄷㅌ': 'ㅌ nafas bilan aytiladi, ㄷ nafassiz.',
  'ㅂㅍ': 'ㅍ nafas bilan aytiladi, ㅂ nafassiz.',
  'ㅈㅊ': 'ㅊ nafas bilan aytiladi, ㅈ nafassiz.',
  'ㄱㄲ': 'ㄲ — tarang undosh: bo‘g‘iz taranglashadi, nafas chiqmaydi.',
  'ㄷㄸ': 'ㄸ — tarang undosh: bo‘g‘iz taranglashadi, nafas chiqmaydi.',
  'ㅂㅃ': 'ㅃ — tarang undosh: bo‘g‘iz taranglashadi, nafas chiqmaydi.',
  'ㅅㅆ': 'ㅆ — tarang “s”: bo‘g‘iz taranglashadi.',
  'ㅈㅉ': 'ㅉ — tarang “j”: bo‘g‘iz taranglashadi.',
  'ㄴㄹ': 'ㄹ — tilning uchi tishlarga yengil tegadi (r/l), ㄴ — oddiy “n”.',
  'ㅁㅂ': 'ㅁ — “m” (burun orqali), ㅂ — “b” (lablar yopilib, portlaydi).',
  'ㅏㅑ': 'ㅑ — “ya”: oldidan y tovushi qo‘shiladi.',
  'ㅓㅕ': 'ㅕ — “yo”: oldidan y tovushi qo‘shiladi.',
  'ㅗㅛ': 'ㅛ — “yo‘”: oldidan y tovushi qo‘shiladi.',
  'ㅜㅠ': 'ㅠ — “yu”: oldidan y tovushi qo‘shiladi.',
};

export const patchimTip = (syllable: string, jong: string): string => `“${syllable}” oxirida ${jong} (patchim) eshitilishi kerak: bo‘g‘in yopiq tugaydi.`;
