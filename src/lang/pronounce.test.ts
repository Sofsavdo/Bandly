import assert from 'node:assert/strict';
import { pronounce, pronounceWord } from './pronounce';

const cases: [string, string][] = [
  ['안녕하세요', 'annyonghaseyo‘'], ['감사합니다', 'gamsahamnida'], ['입니다', 'imnida'], ['입니까', 'imnikka'], ['한국어', 'hangugo'], ['한국', 'hanguk'],
  ['학교', 'hakkyo‘'], ['학생', 'haksseng'], ['선생님', 'sonsengnim'], ['좋아요', 'jo‘ayo‘'], ['많이', 'mani'], ['읽어요', 'ilgoyo‘'], ['있어요', 'issoyo‘'], ['없어요', 'opssoyo‘'],
  ['먹어요', 'mogoyo‘'], ['집에', 'jibe'], ['책이', 'chegi'], ['반갑습니다', 'bangapssïmnida'], ['만나서', 'mannaso'], ['이름은', 'irïmïn'], ['몇', 'myot'], ['꽃이', 'kko‘chi'],
  ['앉아요', 'anjayo‘'], ['좋다', 'jo‘ta'], ['입학', 'ipak'], ['괜찮아요', 'gwenchanayo‘'], ['국물', 'gungmul'], ['신라', 'shilla'], ['종로', 'jo‘ngno‘'], ['밥도', 'baptto‘'],
  ['십', 'ship'], ['시', 'shi'], ['물', 'mul'], ['저는', 'jonïn'], ['죄송합니다', 'jweso‘nghamnida'], ['고맙습니다', 'go‘mapssïmnida'], ['어서', 'oso'],
];
const bad = cases.filter(([k, r]) => pronounceWord(k) !== r).map(([k, r]) => `${k}: ${pronounceWord(k)} (kutilgan ${r})`);
assert.deepEqual(bad, [], 'talaffuz farqlari');
assert.equal(pronounce('저는 학생입니다.'), 'jonïn hakssengimnida');
assert.equal(pronounce('안녕히 가세요'), 'annyonghi gaseyo‘');
assert.equal(pronounce('제 이름은 알리입니다'), 'je irïmïn alliimnida');
assert.equal(pronounce('hello 학생'), 'hello haksseng', 'Hangul bo‘lmagan belgi o‘zgarmaydi');
assert.equal(pronounce('여덟'), 'yodol', 'ㄼ so‘z oxirida ㄹ');
assert.equal(pronounce('못해요'), 'mo‘teyo‘', 'ㅅ + ㅎ → ㅌ');
assert.equal(pronounce('같이'), 'gachi', 'palatalizatsiya ㅌ+이'); assert.equal(pronounce('굳이'), 'guji'); assert.equal(pronounce('밭이'), 'bachi');
console.log('pronounce.test: OK');
