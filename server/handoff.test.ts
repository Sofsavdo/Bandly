import assert from 'node:assert/strict';
import test from 'node:test';
import { createDb, loginTelegram } from './db';
import { createHandoff, redeemHandoff } from './handoff';

test('handoff: bir martalik, muddatli, kirmagan o‘quvchiga berilmaydi', () => {
  const db = createDb(':memory:');
  const { token } = loginTelegram(db, 111, 'Ali');
  assert.throws(() => createHandoff(db, undefined), /hisobga kiring/);
  const t0 = Date.now();
  const code = createHandoff(db, token, t0);
  const r = redeemHandoff(db, code, t0 + 1000);
  assert.equal(r.nickname, 'Ali'); assert.equal(r.tg, true); assert.notEqual(r.token, token);
  assert.throws(() => redeemHandoff(db, code, t0 + 2000), /eskirgan/); // ikkinchi marta
  const c2 = createHandoff(db, token, t0);
  assert.throws(() => redeemHandoff(db, c2, t0 + 11 * 60_000), /eskirgan/); // muddati o‘tgan
  assert.throws(() => redeemHandoff(db, 'qisqa'), /yaroqsiz/);
  assert.throws(() => redeemHandoff(db, 123), /yaroqsiz/);
});
