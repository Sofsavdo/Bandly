// Ilovani o'rnatish havolalari: bot (/start tugmasi, /ilova buyrug'i, admin /kanalpost), ommaviy xabar (route=ilova), qisqa havola.
import assert from 'node:assert/strict';
import { createDb, loginTelegram } from './db';
import { handleBot, installUrl, type BotDeps } from './botFlow';
import { parseInput, runBroadcast } from './broadcast';
import { BOT_COMMANDS } from './telegram';
import { ApiError } from './db';

assert.equal(installUrl('https://sellzen.uz', 'bot'), 'https://sellzen.uz/ilova?src=bot');
assert.ok(BOT_COMMANDS.some((c) => c.command === 'ilova'), 'bot menyusida /ilova bor');

// --- Bot ---
function harness(admin = false) {
  const calls: { m: string; b: Record<string, any> }[] = []; // eslint-disable-line @typescript-eslint/no-explicit-any
  const d: BotDeps = {
    api: async (m, b) => { calls.push({ m, b }); return true; },
    publicUrl: 'https://sellzen.uz', tr: () => (t) => t, isMember: async () => true, hasPhone: () => true, savePhone: () => undefined,
    setRef: () => undefined, getRef: () => undefined, setRemind: () => true, channel: '@Sellzen_AI', isAdmin: (id) => admin && id === 5,
  };
  return { d, calls };
}
const msg = (text: string) => ({ message: { message_id: 1, chat: { id: 5, type: 'private' }, from: { id: 5, first_name: 'Ali' }, text } });
{
  const h = harness();
  await handleBot(msg('/ilova'), h.d);
  assert.equal(h.calls.length, 1);
  const b = h.calls[0]!.b; const btn = (b.reply_markup as { inline_keyboard: { url?: string; web_app?: unknown }[][] }).inline_keyboard[0]![0]!;
  assert.equal(btn.url, 'https://sellzen.uz/ilova?src=cmd', 'oddiy URL tugmasi (Mini App emas) — tashqi brauzerda ochiladi');
  assert.equal(btn.web_app, undefined);
  assert.match(String(b.text), /Brauzerda ochish/, 'Telegram ichida ochilsa nima qilish kerakligi aytilgan');
  // /help ro'yxatida /ilova bor
  h.calls.length = 0; await handleBot(msg('/help'), h.d);
  assert.match(String(h.calls[0]!.b.text), /\/ilova/);
}
{
  // /kanalpost — faqat admin; kanalga post ketadi va admin'ga natija aytiladi
  const h = harness(true);
  await handleBot(msg('/kanalpost'), h.d);
  assert.equal(h.calls[0]!.b.chat_id, '@Sellzen_AI', 'post kanalga');
  const kb = (h.calls[0]!.b.reply_markup as { inline_keyboard: { url: string }[][] }).inline_keyboard[0]![0]!;
  assert.equal(kb.url, 'https://sellzen.uz/ilova?src=kanal');
  assert.match(String(h.calls[1]!.b.text), /post yuborildi/);
  assert.equal(h.calls[1]!.b.chat_id, 5);
  // bot kanalda admin emas: xato aniq aytiladi
  const bad = harness(true); const orig = bad.d.api; bad.d.api = async (m, b) => { if (b.chat_id === '@Sellzen_AI') throw new Error('Forbidden: bot is not a member of the channel chat'); return orig(m, b); };
  await handleBot(msg('/kanalpost'), bad.d);
  assert.match(String(bad.calls.at(-1)!.b.text), /admin va «Xabar yozish»/);
  // oddiy foydalanuvchi: kanalga hech narsa ketmaydi
  const user = harness(false); await handleBot(msg('/kanalpost'), user.d);
  assert.ok(!user.calls.some((c) => c.b.chat_id === '@Sellzen_AI'), 'admin bo‘lmasa kanalga post yuborilmaydi');
}

// --- Ommaviy xabar: route=ilova → tashqi brauzer tugmasi ---
{
  const T = Date.UTC(2026, 10, 17, 9, 0), DAY = 86_400_000;
  const db = createDb(':memory:'); loginTelegram(db, 1, 'Ali', undefined, T - 9 * DAY);
  const sent: Record<string, unknown>[] = [];
  const input = parseInput({ text: 'Sellzen endi ilova sifatida o‘rnatiladi', route: 'ilova', audience: 'all' });
  assert.equal(input.route, 'ilova');
  const r = await runBroadcast(db, input, 1, async (m) => { sent.push(m); }, (route) => `https://x/app${route}`, (_l, s) => s, T, 0);
  assert.equal(r.sent, 1);
  const btn = (sent[0]!.reply_markup as { inline_keyboard: { url?: string; web_app?: unknown }[][] }).inline_keyboard[0]![0]!;
  assert.equal(btn.url, 'https://x/ilova?src=xabar'); assert.equal(btn.web_app, undefined, 'Mini App emas');
  assert.throws(() => parseInput({ text: 'Yaxshi matn', route: 'evil', audience: 'all' }), (e: ApiError) => e.status === 400);
}
console.log('installLink.test: OK');
