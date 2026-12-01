import assert from 'node:assert/strict';
import { compareKo, SPEAK_PASS } from './speakCheck';

// aynan to'g'ri: tinish belgilari, bo'sh joy va katta-kichik harf e'tiborsiz
let r = compareKo('안녕하세요', '안녕하세요.');
assert.equal(r.pct, 100); assert.equal(r.ok, true); assert.ok(r.diff.every((d) => d.state === 'ok')); assert.deepEqual(r.tips, []);
r = compareKo('저는 학생입니다', '저는학생입니다!'); assert.equal(r.pct, 100);
// bitta bo'g'in boshqa: 가 → 카 (nafasli)
r = compareKo('가방', '카방'); assert.ok(r.pct >= 80 && r.pct < 100, `${r.pct}`); assert.equal(r.diff[0]!.state, 'near'); assert.ok(r.tips.some((t) => t.includes('nafas')), 'nafas maslahati');
// ㅓ ↔ ㅗ
r = compareKo('어머니', '오머니'); assert.ok(r.tips.some((t) => t.includes('lablar')), 'lab maslahati');
// bo'g'in tushib qolgan
r = compareKo('감사합니다', '감사합니'); assert.equal(r.diff[4]!.state, 'miss'); assert.ok(r.pct >= SPEAK_PASS && r.pct < 100);
r = compareKo('안녕하세요', '안녕'); assert.equal(r.ok, false);
// patchim tushib qolgan: 한 → 하
r = compareKo('한국', '하국'); assert.ok(r.tips.some((t) => t.includes('patchim')), r.tips.join('|'));
// butunlay boshqa va bo'sh
r = compareKo('안녕하세요', '감사합니다'); assert.equal(r.ok, false);
r = compareKo('안녕하세요', ''); assert.equal(r.pct, 0); assert.equal(r.diff.length, 5);
r = compareKo('안녕하세요', 'hello'); assert.equal(r.pct, 0);
// ortiqcha so'z: ball biroz tushadi, lekin o'tadi
r = compareKo('물', '네 물'); assert.ok(r.pct < 100);
console.log('speakCheck.test: OK');
