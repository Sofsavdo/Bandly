// So'z → rasm (public/pics/ko/<nom>.svg): faqat aniq va noaniqlikka yo'l qo'ymaydigan konkret otlar (ko'p ma'noli so'zlar — 눈, 차, 다리, 배 — ataylab kiritilmagan).
// Rasmlar scripts/lang/pics/*.ts dan yaratiladi (npx tsx scripts/lang/pics/gen.ts): bir xil uslub, litsenziya muammosi yo'q. Har bir so'zning rasmi noyob.
export const PICS: Record<string, string> = {
  아이: 'child', 오이: 'cucumber', 나무: 'tree', 어머니: 'mother', 아버지: 'father', 코: 'nose', 바지: 'pants', 사자: 'lion',
  도시: 'city', 가수: 'singer', 바다: 'sea', 고기: 'meat', 커피: 'coffee', 토마토: 'tomato', 아파트: 'apartment', 토끼: 'rabbit',
  야구: 'baseball', 우유: 'milk', 개: 'dog', 사과: 'apple', 과자: 'cookie', 가위: 'scissors', 샤워: 'shower', 기차: 'train',
  한국: 'korea', 밥: 'rice', 물: 'water', 집: 'house', 책: 'book', 산: 'mountain', 문: 'door', 빵: 'bread',
  과일: 'fruit', 김치: 'kimchi', 학생: 'student', 의사: 'doctor', 선생님: 'teacher', 가방: 'bag', 휴대폰: 'phone', 의자: 'chair',
  택시: 'taxi', 버스: 'bus', 지하철: 'subway', 비행기: 'plane', 공항: 'airport', 병원: 'hospital', 은행: 'bank', 학교: 'school',
  회사: 'company', 공장: 'factory', 안전모: 'helmet', 장갑: 'glove', 신발: 'shoe', 셔츠: 'shirt', 우산: 'umbrella', 약: 'pill',
  열: 'fever', 입: 'mouth', 귀: 'ear', 손: 'hand', 발: 'foot', 영화: 'movie', 카드: 'card', 현금: 'cash',
  돈: 'money', 여권: 'passport', 전화: 'telephone', 겨울: 'winter', 여름: 'summer', 불: 'fire', 소화기: 'extinguisher', 기계: 'machine',
  방: 'room', 주방: 'kitchen', 가족: 'family', 친구: 'friends', 남자: 'man', 여자: 'woman', 약국: 'pharmacy', 식당: 'restaurant',
  계약서: 'contract', 건물: 'building',
};
/** Rasm manzili */
export const picUrl = (slug: string): string => `/pics/ko/${slug}.svg`;
