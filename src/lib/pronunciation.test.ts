import assert from 'node:assert/strict';
import { clarityLevel, clarityPct, weakList } from './pronunciation';

assert.equal(clarityPct([]), null, 'ma’lumot yo‘q');
assert.equal(clarityPct([{ score: null, seconds: 5 }, { score: undefined, seconds: 5 }]), null, 'score yo‘q — null');
assert.equal(clarityPct([{ score: 0, seconds: 4 }]), 100);
assert.equal(clarityPct([{ score: -0.1, seconds: 10 }]), 90, 'exp(-0.1) ≈ 90%');
// vaznli: uzoq javob ko'proq hisoblanadi
const mix = clarityPct([{ score: -0.05, seconds: 30 }, { score: -0.8, seconds: 3 }])!;
assert.ok(mix === 89 && mix > Math.round(Math.exp(-0.425) * 100), `vaznli o‘rtacha: ${mix}`);
assert.equal(clarityPct([{ score: 0.5, seconds: 2 }]), 100, 'musbat qiymat 0 deb olinadi');
assert.equal(weakList([{ weak: ['vegetable', 'comfortable'] }, { weak: ['vegetable'] }, {}]).join(), 'vegetable,comfortable', 'ko‘p uchragani oldin');
assert.equal(weakList([{ weak: Array.from({ length: 6 }, (_, i) => `w${i}x`) }, { weak: Array.from({ length: 6 }, (_, i) => `v${i}x`) }], 8).length, 8);
assert.equal(clarityLevel(95), 'high'); assert.equal(clarityLevel(85), 'mid'); assert.equal(clarityLevel(60), 'low'); assert.equal(clarityLevel(null), null);
console.log('pronunciation.test: OK');
