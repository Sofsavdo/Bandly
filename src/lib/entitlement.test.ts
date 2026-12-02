import assert from 'node:assert/strict';
import { hasAnyTrack, hasLangAccess, hasTrack } from './entitlement';

const now = Date.UTC(2026, 10, 18);
const p = (plan: Partial<Record<'exam' | 'grammar' | 'mocks', boolean>>, until: Partial<Record<'exam' | 'grammar' | 'mocks', number | null>> = {}) =>
  ({ plan: { exam: false, grammar: false, mocks: false, voice: false, ...plan }, planUntil: until });
assert.equal(hasTrack(p({ exam: true }, { exam: now + 1000 }), 'exam', now), true, 'faol obuna');
assert.equal(hasTrack(p({ exam: true }, { exam: now - 1000 }), 'exam', now), false, 'muddati tugagan obuna darhol yopiladi (belgi eskirgan bo‘lsa ham)');
assert.equal(hasTrack(p({ grammar: true }), 'grammar', now), true, 'demo belgisi (server muddati yo‘q)');
assert.equal(hasTrack(p({}), 'mocks', now), false);
assert.equal(hasAnyTrack(p({ exam: true }, { exam: now - 1 }), now), false);
assert.equal(hasAnyTrack(p({}, { grammar: now + 1 }), now), true, 'server muddati bo‘lsa belgidan qat’i nazar');
// «Tillar»: o'z obunasi yoki All Access/Premium (exam + grammar) beradi; faqat exam yoki faqat grammar bermaydi
const L2 = (plan: Record<string, boolean>, until: Record<string, number | null> = {}) => ({ plan: { exam: false, grammar: false, mocks: false, voice: false, lang: false, ...plan }, planUntil: until });
assert.equal(hasLangAccess(L2({}), now), false, 'bepul');
assert.equal(hasLangAccess(L2({ lang: true }, { lang: now + 1000 }), now), true, 'Tillar obunasi');
assert.equal(hasLangAccess(L2({ lang: true }, { lang: now - 1000 }), now), false, 'muddati tugagan');
assert.equal(hasLangAccess(L2({ exam: true, grammar: true }, { exam: now + 1, grammar: now + 1 }), now), true, 'All Access ichida');
assert.equal(hasLangAccess(L2({ grammar: true }, { grammar: now + 1000 }), now), true, 'Starter (grammar) — barcha tillar ochiq');
assert.equal(hasLangAccess(L2({ exam: true }, { exam: now + 1000 }), now), false, 'faqat Exam — yetmaydi');
console.log('entitlement.test: OK');
