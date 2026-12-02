// Rasmlarni yaratadi: npx tsx scripts/lang/pics/gen.ts  →  public/pics/ko/<slug>.svg  (+ ko'rik varag'i /tmp/pics-sheet.html)
import { mkdirSync, writeFileSync } from 'node:fs';
import { wrap, type Icon } from './kit';
import { BODY, FOOD } from './body-food';
import { NATURE, THINGS } from './nature-things';
import { HOME, PLACES, TRANSPORT } from './places';
import { PEOPLE } from './people';

export const ALL: Icon[] = [...PEOPLE, ...BODY, ...FOOD, ...NATURE, ...THINGS, ...HOME, ...PLACES, ...TRANSPORT];
mkdirSync('public/pics/ko', { recursive: true });
const seen = new Set<string>();
for (const i of ALL) { if (seen.has(i.slug)) throw new Error(`takror slug ${i.slug}`); seen.add(i.slug); writeFileSync(`public/pics/ko/${i.slug}.svg`, wrap(i)); }
const sheet = `<!doctype html><meta charset=utf-8><body style="margin:0;background:#fff;font:12px sans-serif;display:grid;grid-template-columns:repeat(8,150px);gap:8px;padding:8px">${ALL.map((i) => `<figure style="margin:0;text-align:center"><div style="width:150px;height:150px">${wrap(i).replace('width="96" height="96"', 'width="150" height="150"')}</div>${i.slug}</figure>`).join('')}</body>`;
writeFileSync(process.env.SHEET ?? '/tmp/pics-sheet.html', sheet);
console.log(`${ALL.length} ta rasm`);
