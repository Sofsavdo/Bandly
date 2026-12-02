import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { Annotated } from './Annotated';

const html = (text: string, show = true) => renderToStaticMarkup(<p><Annotated text={text} show={show} /></p>);
const a = html('저 + 는 + 학생 + 입니다');
for (const r of ['(jo)', '(nïn)', '(haksseng)', '(imnida)']) assert.ok(a.includes(r), `o‘qilishi ${r} yonida: ${a}`);
assert.ok(a.includes('lang="ko"') && a.includes(' + '), 'koreyscha bo‘lak til belgisi bilan, boshqa matn saqlanadi');
assert.equal(html('Men talabaman', true), '<p>Men talabaman</p>', 'koreyscha yo‘q matn o‘zgarmaydi');
assert.equal(html('학생입니다', false), '<p>학생입니다</p>', 'o‘chirilganda faqat asl matn');
assert.ok(html('“한국어” — Koreya tili').includes('(hangugo)'), 'tirnoq ichida ham ishlaydi');
console.log('Annotated.test: OK');
