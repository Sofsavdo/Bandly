import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ART_DIR, LANGS } from './articles';
import { ARTICLES_DIR, articlesHref, LEGAL_HREF } from '../../src/lib/articles';
import { LEGAL_PATHS } from './gen';

for (const l of LANGS) {
  assert.equal(ARTICLES_DIR[l], `${ART_DIR[l]}/`, `${l}: ilovadagi havola maqolalar papkasiga mos`);
  assert.ok(existsSync(`public${ART_DIR[l]}/index.html`), `${l}: maqolalar indeksi yaratilgan (npm run seo:gen)`);
}
assert.equal(articlesHref('ru'), '/ru/stati/');
for (const k of ['privacy', 'terms'] as const) for (const l of LANGS) {
  assert.equal(LEGAL_HREF[k][l], LEGAL_PATHS[k][l], `${k}/${l}: ilovadagi huquqiy havola generator bilan bir xil`);
  assert.ok(existsSync(`public${LEGAL_PATHS[k][l]}.html`), `${k}/${l}: sahifa yaratilgan`);
}
console.log('articles.test: OK');
