import assert from 'node:assert/strict';
import { createDb, loginTelegram } from './db';
import { botProfile, isReturning } from './botProfile';

const db = createDb(':memory:');
assert.equal(botProfile(db, 999), null, 'ulanmagan o‘quvchi');
const { token } = loginTelegram(db, 111, 'Ali');
const pid = (db.prepare('SELECT id FROM players WHERE tg_id = 111').get() as { id: number }).id;
let p = botProfile(db, 111)!;
assert.deepEqual(p, { level: null, streak: 0, doneToday: false }); assert.equal(isReturning(p), false, 'yangi o‘quvchi');
db.prepare('INSERT INTO progress (player_id, data, rev, updated_at) VALUES (?, ?, 1, ?)').run(pid, JSON.stringify({ 'bandly.profile.v1': JSON.stringify({ level: 'B1', xp: 5 }) }), Date.now());
db.prepare('UPDATE players SET streak = 3 WHERE id = ?').run(pid);
p = botProfile(db, 111)!; assert.equal(p.level, 'B1'); assert.equal(p.streak, 3); assert.equal(isReturning(p), true);
// yaroqsiz daraja qiymati e'tiborsiz
db.prepare('UPDATE progress SET data = ? WHERE player_id = ?').run(JSON.stringify({ 'bandly.profile.v1': JSON.stringify({ level: 'Z9' }) }), pid);
assert.equal(botProfile(db, 111)!.level, null);
// bugun mashq qilgan
assert.equal(botProfile(db, 111)!.doneToday, false, 'xp jadvali yo‘q — mashq qilmagan');
db.exec('CREATE TABLE IF NOT EXISTS xp_events (player_id INTEGER NOT NULL, event_id TEXT NOT NULL, source TEXT NOT NULL, claimed INTEGER NOT NULL, accepted INTEGER NOT NULL, ts INTEGER NOT NULL, PRIMARY KEY (player_id, event_id))');
db.prepare("INSERT INTO xp_events VALUES (?, 'e1', 'lesson', 5, 5, ?)").run(pid, Date.now());
assert.equal(botProfile(db, 111)!.doneToday, true);
void token;
console.log('botProfile: OK');
