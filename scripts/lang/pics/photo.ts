// Haqiqiy rasmlar (ElevenLabs /v1/flows/image): npx tsx scripts/lang/pics/photo.ts [so'z ...]  →  public/pics/ko/<nom>.webp
// Kalit proksi orqali qo'shiladi (xi-api-key: proxy-injected). Mavjud fayl qayta yaratilmaydi (kredit tejash).
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { PROMPTS } from './prompts';

const MODEL = process.env.PIC_MODEL ?? 'gemini-3.1-flash-lite-image';
const STYLE = 'Professional studio photograph, soft natural light, one single subject centered with generous margin, clean light neutral background, sharp focus, realistic, no text, no watermark, no borders';
const H = { 'xi-api-key': process.env.ELEVENLABS_API_KEY ?? 'proxy-injected', 'content-type': 'application/json' };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function make(slug: string, subject: string): Promise<boolean> {
  const out = `public/pics/ko/${slug}.jpg`;
  if (existsSync(out) && !process.env.FORCE) return true;
  const r = await fetch('https://api.elevenlabs.io/v1/flows/image', { method: 'POST', headers: H, body: JSON.stringify({ model_id: MODEL, prompt: `${subject}. ${STYLE}`, aspect_ratio: '1:1' }) });
  if (!r.ok) { console.error(slug, 'start', r.status, (await r.text()).slice(0, 200)); return false; }
  const { id } = await r.json() as { id: string };
  for (let k = 0; k < 60; k++) {
    await sleep(2500);
    const g = await (await fetch(`https://api.elevenlabs.io/v1/flows/image/${id}`, { headers: H })).json() as { status: string; content_url?: string };
    if (g.status === 'failed') { console.error(slug, 'failed'); return false; }
    if (g.status === 'completed' && g.content_url) { const b = Buffer.from(await (await fetch(g.content_url)).arrayBuffer()); writeFileSync(`/tmp/gen/${slug}.src`, b); writeFileSync(out, b); return true; }
  }
  console.error(slug, 'timeout'); return false;
}

mkdirSync('public/pics/ko', { recursive: true });
const only = process.argv.slice(2);
const todo = Object.entries(PROMPTS).filter(([slug]) => !only.length || only.includes(slug));
let ok = 0; const bad: string[] = [];
const queue = [...todo];
await Promise.all(Array.from({ length: Number(process.env.PAR ?? 4) }, async () => { for (let it = queue.shift(); it; it = queue.shift()) { if (await make(it[0], it[1])) ok++; else bad.push(it[0]); } }));
console.log(`tayyor: ${ok}/${todo.length}`, bad.length ? `xato: ${bad.join(', ')}` : '');
