// Ko'rik varag'ini PNG qiladi (dizayn tekshiruvi): npx tsx scripts/lang/pics/shot.ts [chiqish.png]
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright') as typeof import('playwright');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1250, height: 900 }, deviceScaleFactor: 1 });
await p.goto('file://' + (process.env.SHEET ?? '/tmp/pics-sheet.html')); await p.screenshot({ path: process.argv[2] ?? '/tmp/pics-sheet.png', fullPage: true }); await b.close();
