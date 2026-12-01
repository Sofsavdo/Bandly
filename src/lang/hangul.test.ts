import assert from 'node:assert/strict';
import { compose, composeJamo, decompose, normalizeKo, readSyllable, readText } from './hangul';

// bo'g'in yig'ish va ajratish
assert.equal(compose('ㅎ', 'ㅏ', 'ㄴ'), '한'); assert.equal(compose('ㄱ', 'ㅏ'), '가');
assert.deepEqual(decompose('읽'), { cho: 'ㅇ', jung: 'ㅣ', jong: 'ㄺ' }); assert.equal(decompose('a'), null);
for (const s of ['한', '국', '어', '꽃', '읽', '뷁', '힣', '가']) { const d = decompose(s)!; assert.equal(compose(d.cho, d.jung, d.jong), s); }

// IME avtomati
const cases: [string, string][] = [
  ['ㅇㅏㄴㄴㅕㅇㅎㅏㅅㅔㅇㅛ', '안녕하세요'], ['ㅎㅏㄴㄱㅜㄱㅇㅓ', '한국어'], ['ㄱㅏㅁㅅㅏㅎㅏㅂㄴㅣㄷㅏ', '감사합니다'],
  ['ㅇㅣㄹㄱㄷㅏ', '읽다'], ['ㅇㅣㄹㄱㅇㅓ', '읽어'], ['ㄱㅗㅏㅇㅣㄹ', '과일'], ['ㅇㅢㅅㅏ', '의사'],
  ['ㅂㅏㅂ', '밥'], ['ㅂㅏㅂㅇㅣ', '밥이'], ['ㅁㅜㄹ', '물'], ['ㅊㅐㄱ', '책'], ['ㅇㅜㅇㅠ', '우유'], ['ㅇㅏ', '아'],
];
for (const [i, o] of cases) assert.equal(composeJamo(i), o, `${i} → ${o}`);
assert.equal(composeJamo('ㅏ'), 'ㅏ'); assert.equal(composeJamo('ㄱ'), 'ㄱ'); assert.equal(composeJamo('ㄱㄴ'), 'ㄱㄴ');

// o'zbekcha o'qilishi
const reads: [string, string][] = [['아', 'a'], ['어', 'o'], ['오', 'o‘'], ['우', 'u'], ['으', 'ï'], ['이', 'i'], ['가', 'ga'], ['나', 'na'], ['시', 'shi'], ['샤', 'sha'], ['사', 'sa'], ['치', 'chi'], ['한', 'han'], ['국', 'guk'], ['물', 'mul'], ['집', 'jip'], ['책', 'chek'], ['강', 'gang'], ['꽃', 'kko‘t'], ['여', 'yo'], ['요', 'yo‘'], ['위', 'wi']];
for (const [s, r] of reads) assert.equal(readSyllable(s), r, s);
assert.equal(readText('한국 사람'), 'hanguk saram');
assert.equal(normalizeKo(' 저는 학생입니다. '), '저는학생입니다');
console.log('hangul.test: OK');
