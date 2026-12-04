import assert from 'node:assert/strict';
import { createDb } from './db';
import { adminChats, ensureSupportTables, fileOf, handleAdminReply, listMessages, sendToAdmins, supportUsername, unreadCount, type SupportDeps } from './support';

const db = createDb(); ensureSupportTables(db);
const add = (nick: string, tg: number | null, role: string | null = null) =>
  Number(db.prepare('INSERT INTO players (token, nickname, created_at, updated_at, tg_id, role) VALUES (?, ?, ?, ?, ?, ?)').run(`t_${nick}`, nick, 1, 1, tg, role).lastInsertRowid);
const admin = add('boss', 111, 'admin'); const ali = add('ali', 222); const vali = add('vali', null);
assert.deepEqual(adminChats(db, {}), [111], 'faqat Telegram bog‘langan admin');
assert.deepEqual(adminChats(db, { SUPPORT_TG_CHAT_ID: '-100777' }), [-100777, 111]);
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
console.log('support: OK');
