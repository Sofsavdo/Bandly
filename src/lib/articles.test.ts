import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ART_DIR, LANGS } from '../../scripts/seo/articles';
import { ARTICLES_DIR, articlesHref } from './articles';

for (const l of LANGS) {
  assert.equal(ARTICLES_DIR[l], `${ART_DIR[l]}/`, `${l}: ilovadagi havola maqolalar papkasiga mos`);
  assert.ok(existsSync(`public${ART_DIR[l]}/index.html`), `${l}: maqolalar indeksi yaratilgan (npm run seo:gen)`);
}
assert.equal(articlesHref('ru'), '/ru/stati/');
console.log('articles.test: OK');
