import assert from 'node:assert/strict';
import { createDb } from './db';
import { parseAnswer, adminChats, handleGroupSetup, savedGroup, adminReply, adminThread, askAssistant, handleTopicMessage, listThreads, setDone, supportGroup, waitingCount, ensureSupportTables, fileOf, handleAdminReply, listMessages, sendToAdmins, resendUndelivered, supportUsername, unreadCount, type SupportDeps } from './support';

const db = createDb(); ensureSupportTables(db);
const add = (nick: string, tg: number | null, role: string | null = null) =>
  Number(db.prepare('INSERT INTO players (token, nickname, created_at, updated_at, tg_id, role) VALUES (?, ?, ?, ?, ?, ?)').run(`t_${nick}`, nick, 1, 1, tg, role).lastInsertRowid);
const admin = add('boss', 111, 'admin'); const ali = add('ali', 222); const vali = add('vali', null);
assert.deepEqual(adminChats(db, {}), [111], 'faqat Telegram bog‘langan admin');
assert.deepEqual(adminChats(db, { SUPPORT_TG_CHAT_ID: '-100777' }), [-100777], 'guruh (mavzular) bo‘lsa — faqat guruh');
assert.deepEqual(adminChats(db, { SUPPORT_TG_CHAT_ID: '-100777', SUPPORT_TG_TOPICS: '0' }), [-100777, 111]);
assert.equal(supportUsername({ SUPPORT_TG_USERNAME: '@Sellzen_admin' }), 'Sellzen_admin'); assert.equal(supportUsername({ SUPPORT_TG_USERNAME: 'x y' }), null);

const calls: { m: string; b: Record<string, unknown> }[] = []; let mid = 500;
const deps: SupportDeps = {
  api: async (m, b) => { calls.push({ m, b }); return { message_id: ++mid }; },
  upload: async (m, f) => { calls.push({ m, b: f }); return { message_id: ++mid, photo: [{ file_id: 'small' }, { file_id: 'BIG' }] }; },
  chats: () => adminChats(db, {}), publicUrl: 'https://sellzen.uz',
};

// o'quvchi → admin
const m1 = await sendToAdmins(db, deps, ali, { text: 'To‘lov o‘tmadi' }, 1000);
assert.equal(calls[0]!.m, 'sendMessage'); assert.match(String(calls[0]!.b.text), /ali · #u\d+ · TG\nTo‘lov o‘tmadi/);
assert.equal(m1.dir, 'in');
const m2 = await sendToAdmins(db, deps, ali, { text: 'chek', file: { name: 'chek.png', type: 'image/png', bytes: new Uint8Array([1, 2, 3]) } }, 1001);
assert.equal(m2.kind, 'photo'); assert.equal(m2.hasFile, true); assert.equal(calls[1]!.m, 'sendPhoto');
assert.equal(fileOf(db, ali, m2.id)?.fileId, 'BIG'); assert.equal(fileOf(db, vali, m2.id), null, 'boshqaning faylini olib bo‘lmaydi');

// tekshiruvlar
await assert.rejects(sendToAdmins(db, deps, ali, { text: '  ' }), /bo‘sh/);
await assert.rejects(sendToAdmins(db, deps, ali, { text: 'x', file: { name: 'a.exe', type: 'application/x-msdownload', bytes: new Uint8Array(3) } }), /qabul qilinmaydi/);
await assert.rejects(sendToAdmins(db, deps, ali, { text: 'x', file: { name: 'a.png', type: 'image/png', bytes: new Uint8Array(3 * 1024 * 1024 + 1) } }), /katta/);
for (let i = 0; i < 40; i++) { try { await sendToAdmins(db, deps, vali, { text: `m${i}` }, 5000); } catch (e) { assert.match((e as Error).message, /ko‘p xabar/); assert.ok(i >= 30); break; } }

// admin reply → o'quvchi chati
const adminMsgId = Number((db.prepare("SELECT admin_msg FROM support_msgs WHERE id = ?").get(m1.id) as { admin_msg: number }).admin_msg);
assert.equal(await handleAdminReply(db, deps, { message_id: 900, chat: { id: 111 }, text: 'Hozir tekshiraman' }, 2000), false, 'reply bo‘lmasa — o‘quvchiga bog‘lanmaydi');
assert.equal(await handleAdminReply(db, deps, { message_id: 900, chat: { id: 111 }, text: 'Boshqa xabar', reply_to_message: { message_id: 1 } }, 2000), false, 'noma’lum xabarga reply');
assert.equal(await handleAdminReply(db, deps, { message_id: 901, chat: { id: 111 }, text: 'Hozir tekshiraman', reply_to_message: { message_id: adminMsgId } }, 2000), true);
assert.equal(unreadCount(db, ali), 1); assert.equal(unreadCount(db, vali), 0);
assert.ok(calls.some((c) => c.m === 'sendMessage' && c.b.chat_id === 222 && /Hozir tekshiraman/.test(String(c.b.text))), 'Telegram bog‘langan o‘quvchiga bot xabar beradi');
assert.equal(await handleAdminReply(db, deps, { message_id: 902, chat: { id: 111 }, caption: 'Mana', photo: [{ file_id: 'a' }, { file_id: 'ADMINPIC' }], reply_to_message: { message_id: adminMsgId } }, 2001), true);
const list = listMessages(db, ali);
assert.deepEqual(list.map((x) => [x.dir, x.kind]), [['in', 'text'], ['in', 'photo'], ['out', 'text'], ['out', 'photo']]);
assert.equal(unreadCount(db, ali), 0, 'o‘qilgach 0');
assert.deepEqual(listMessages(db, ali, list[2]!.id).map((x) => x.id), [list[3]!.id]);
assert.equal(listMessages(db, vali).every((x) => x.dir === 'in'), true, 'xarita satrlari ko‘rinmaydi');
void admin;

const db2 = createDb(); ensureSupportTables(db2);
const add2 = (nick: string, tg: number | null) => Number(db2.prepare('INSERT INTO players (token, nickname, created_at, updated_at, tg_id, role) VALUES (?, ?, ?, ?, ?, ?)').run(`t_${nick}`, nick, 1, 1, tg, null).lastInsertRowid);
// ---- Suhbatlar (thread): forum guruhi — har o'quvchi alohida mavzu ----
const gcalls: { m: string; b: Record<string, unknown> }[] = []; let topicNo = 70;
const gdeps: SupportDeps = {
  api: async (m, b) => { gcalls.push({ m, b }); return m === 'createForumTopic' ? { message_thread_id: ++topicNo } : { message_id: ++mid }; },
  upload: async (m, f) => { gcalls.push({ m, b: f }); return { message_id: ++mid, document: { file_id: 'DOC' } }; },
  chats: () => [-100777], group: () => -100777, publicUrl: 'https://sellzen.uz',
};
assert.equal(supportGroup({ SUPPORT_TG_CHAT_ID: '-100777' }), -100777); assert.equal(supportGroup({ SUPPORT_TG_CHAT_ID: '-100777', SUPPORT_TG_TOPICS: '0' }), null); assert.equal(supportGroup({ SUPPORT_TG_CHAT_ID: '123' }), null);
const g = add2('guli', 333); const h = add2('hasan', 444);
await sendToAdmins(db2, gdeps, g, { text: 'Salom, to‘lov' }, 10_000);
await sendToAdmins(db2, gdeps, h, { text: 'Savolim bor' }, 10_100);
await sendToAdmins(db2, gdeps, g, { text: 'Chek yubordim' }, 10_200);
assert.equal(gcalls.filter((c) => c.m === 'createForumTopic').length, 2, 'har o‘quvchiga bitta mavzu (qayta ochilmaydi)');
const gt = gcalls.filter((c) => c.m === 'sendMessage');
assert.equal(gt[0]!.b.message_thread_id, gt[2]!.b.message_thread_id, 'bir o‘quvchi — bir mavzu'); assert.notEqual(gt[0]!.b.message_thread_id, gt[1]!.b.message_thread_id, 'turli o‘quvchi — turli mavzu');
assert.equal(waitingCount(db2), 2);
assert.deepEqual(listThreads(db2).map((t) => t.nickname), ['hasan', 'guli'], 'eng eski kutayotgan birinchi');
// admin mavzuga yozadi (reply shart emas)
const gTopic = Number(gt[0]!.b.message_thread_id);
assert.equal(await handleTopicMessage(db2, gdeps, { message_id: 1, chat: { id: -100777 }, message_thread_id: gTopic, text: 'Tekshirdim, rahmat', from: { id: 111 } }, 11_000), true);
assert.equal(await handleTopicMessage(db2, gdeps, { message_id: 2, chat: { id: -100777 }, message_thread_id: gTopic, text: 'bot', from: { id: 9, is_bot: true } }, 11_001), false, 'bot xabari e’tiborsiz');
assert.equal(await handleTopicMessage(db2, gdeps, { message_id: 3, chat: { id: -999 }, message_thread_id: gTopic, text: 'boshqa guruh', from: { id: 111 } }, 11_002), false);
assert.equal(await handleTopicMessage(db2, gdeps, { message_id: 4, chat: { id: -100777 }, message_thread_id: 12345, text: 'noma’lum mavzu', from: { id: 111 } }, 11_003), false);
assert.equal(unreadCount(db2, g), 1); assert.equal(unreadCount(db2, h), 0, 'boshqa o‘quvchiga tushmaydi');
assert.deepEqual(listThreads(db2).map((t) => t.nickname), ['hasan'], 'javob berilgan suhbat «kutmoqda»dan chiqadi');
assert.equal(listThreads(db2, 'all').length, 2);
// /done — yopish, yangi xabar qayta ochadi
assert.equal(await handleTopicMessage(db2, gdeps, { message_id: 5, chat: { id: -100777 }, message_thread_id: gTopic, text: '/done', from: { id: 111 } }, 11_100), true);
assert.deepEqual(listThreads(db2, 'done').map((t) => t.nickname), ['guli']);
await sendToAdmins(db2, gdeps, g, { text: 'Yana savol' }, 12_000);
assert.deepEqual(listThreads(db2, 'done').map((t) => t.nickname), [], 'yangi xabar suhbatni qayta ochadi');
// veb orqali javob
const wr = await adminReply(db2, gdeps, h, 'Hozir ko‘raman', 13_000);
assert.equal(wr.dir, 'out'); assert.equal(adminThread(db2, h).messages.length, 2); assert.equal(adminThread(db2, h).player?.nickname, 'hasan');
await assert.rejects(adminReply(db2, gdeps, h, ' ', 1), /bo‘sh/); await assert.rejects(adminReply(db2, gdeps, 99999, 'x', 1), /Topilmadi/);
setDone(db2, h, true); assert.equal(adminThread(db2, h).done, true);
// mavzu ochilmasa — oddiy guruh xabariga qaytadi (xabar yo'qolmaydi)
const bad: SupportDeps = { ...gdeps, api: async (m, b) => { if (m === 'createForumTopic') throw new Error('no topics'); return gdeps.api(m, b); } };
const k = add2('kamol', 555); const km = await sendToAdmins(db2, bad, k, { text: 'mavzusiz' }, 14_000);
assert.equal(km.dir, 'in'); assert.match(String(gcalls[gcalls.length - 1]!.b.text), /kamol · #u\d+/, 'mavzu bo‘lmasa sarlavha qo‘shiladi');

// ---- Guruhni botda /support bilan ulash ----
const sdb = createDb(); ensureSupportTables(sdb);
const said: string[] = [];
const sdeps = (forum: boolean): SupportDeps => ({ api: async (m, b) => { if (m === 'getChat') return { is_forum: forum }; if (m === 'sendMessage') said.push(String(b.text)); return {}; }, upload: async () => ({}), chats: () => [] });
assert.equal(await handleGroupSetup(sdb, sdeps(true), { message_id: 1, chat: { id: -500, type: 'supergroup' }, text: '/support' }, false), true, 'admin bo‘lmasa ham buyruq yeyiladi'); assert.equal(savedGroup(sdb), null, 'admin bo‘lmasa ulanmaydi');
assert.equal(await handleGroupSetup(sdb, sdeps(false), { message_id: 1, chat: { id: -500, type: 'supergroup' }, text: '/support' }, true), true); assert.equal(savedGroup(sdb), null, 'Topics yoqilmagan — ulanmaydi'); assert.match(said.at(-1)!, /Topics/);
assert.equal(await handleGroupSetup(sdb, sdeps(true), { message_id: 1, chat: { id: 5, type: 'private' }, text: '/support' }, true), false, 'shaxsiy chatda e’tiborsiz');
assert.equal(await handleGroupSetup(sdb, sdeps(true), { message_id: 2, chat: { id: -500, type: 'supergroup' }, text: '/support@Sellzenbot' }, true), true);
assert.equal(savedGroup(sdb), -500); assert.deepEqual(adminChats(sdb, {}), [-500]); assert.equal(supportGroup({}, sdb), -500);

// ---- AI yordamchi ----
await assert.rejects(askAssistant({ provider: 'none', key: '', model: '', baseUrl: '' }, '  ', [], 'uz'), /bo‘sh/);
assert.deepEqual(parseAnswer('Salom! Tariflar sahifasida.'), { reply: 'Salom! Tariflar sahifasida.', needAdmin: false });
assert.deepEqual(parseAnswer('To‘lovni tekshirish kerak. [[ADMIN]]'), { reply: 'To‘lovni tekshirish kerak.', needAdmin: true });
assert.deepEqual(parseAnswer('```json\n{"reply": "Yo\'q, \"Tariflar\" sahifasi.", "needAdmin": false}\n```'), { reply: 'Yo\'q, "Tariflar" sahifasi.', needAdmin: false }, 'noto‘g‘ri JSON ham tozalanadi');
assert.equal(parseAnswer('{"reply":"ok","needAdmin":true}').needAdmin, true);

// Telegramga yetmagan xabar: saytda saqlanadi, "tgFail" bilan belgilanadi, keyin qayta yuboriladi
{
  const dbx = createDb(); ensureSupportTables(dbx);
  const pid = Number(dbx.prepare('INSERT INTO players (token, nickname, created_at, updated_at) VALUES (?, ?, ?, ?)').run('t_x', 'zed', 1, 1).lastInsertRowid);
  let broken = true; const sent: string[] = [];
  const dx: SupportDeps = { api: async (_m, b) => { if (broken) throw new Error('Bad Request: chat not found'); sent.push(String(b.text)); return { message_id: sent.length + 10 }; }, upload: async () => ({}), chats: () => [777], publicUrl: 'https://x' };
  await sendToAdmins(dbx, dx, pid, { text: 'Yordam kerak' }, 1000);
  assert.equal(listThreads(dbx, 'waiting')[0]!.tgFail, 1, 'yetmagan xabar belgilanadi');
  assert.equal(waitingCount(dbx), 1, 'admin qutisida baribir ko‘rinadi');
  assert.deepEqual(await resendUndelivered(dbx, dx, pid), { sent: 0, failed: 1 });
  broken = false;
  assert.deepEqual(await resendUndelivered(dbx, dx, pid), { sent: 1, failed: 0 });
  assert.match(sent[0]!, /Yordam kerak/); assert.equal(listThreads(dbx, 'waiting')[0]!.tgFail, 0);
}

console.log('support: OK');
