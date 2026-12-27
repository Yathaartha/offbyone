import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, before } from 'node:test';
import { pathToFileURL } from 'node:url';
import { createApp } from '../server/app.js';
import { openDb } from '../server/db.js';

let base;
let server;
const dir = mkdtempSync(join(tmpdir(), 'offbyone-'));
const db = await openDb(pathToFileURL(join(dir, 'test.db')).href);

before(async () => {
  server = createApp(db, { authLimit: 100 }).listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://localhost:${server.address().port}/api`;
});
after(() => {
  server.close();
  db.close();
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    // Windows can hold on to the file for a moment. It is only a temp file.
  }
});

function client() {
  let cookie = '';
  return async (method, path, body, headers = {}) => {
    const res = await fetch(base + path, {
      method,
      headers: { cookie, ...(body && { 'content-type': 'application/json' }), ...headers },
      body: body && JSON.stringify(body),
    });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const raw = await res.text();
    return { status: res.status, body: raw ? JSON.parse(raw) : null, set };
  };
}
const ada = { name: 'Ada', email: 'Ada@example.com', password: 'correct horse' };
const event = (id, choice, extra) => ({ id: `event-${id}`, cardId: 'bl-two-sum', choice, at: Date.now(), day: '2026-01-01', ...extra });

test('sign up, log out and log in', async () => {
  const c = client();
  const made = await c('POST', '/signup', ada);
  assert.equal(made.status, 201);
  assert.match(made.set, /HttpOnly/);
  assert.match(made.set, /SameSite=Lax/);
  assert.equal((await c('GET', '/me')).body.user.email, 'ada@example.com');
  await c('POST', '/logout');
  assert.equal((await c('GET', '/me')).body.user, null);
  assert.equal((await c('POST', '/login', { ...ada, password: 'wrong' })).status, 401);
  assert.equal((await c('POST', '/login', ada)).status, 200);
  assert.equal((await client()('POST', '/signup', ada)).status, 409);
});

test('bad sign-ups name the field', async () => {
  const c = client();
  assert.equal((await c('POST', '/signup', { ...ada, name: ' ' })).body.field, 'name');
  assert.equal((await c('POST', '/signup', { ...ada, email: 'nope' })).body.field, 'email');
  assert.equal((await c('POST', '/signup', { ...ada, password: 'short' })).body.field, 'password');
});

test('two sign-ups at once make one account', async () => {
  const twin = { ...ada, email: 'twin@example.com' };
  const made = await Promise.all([1, 2, 3].map(() => client()('POST', '/signup', twin)));
  assert.deepEqual(made.map((r) => r.status).sort(), [201, 409, 409]);
});

test('passwords and session tokens are stored hashed', async () => {
  assert.ok(!JSON.stringify(await db.all('SELECT * FROM users')).includes('correct horse'));
  const sessions = await db.all('SELECT token_hash FROM sessions');
  assert.ok(sessions.length && sessions.every((s) => /^[0-9a-f]{64}$/.test(s.token_hash)));
});

test('the server grades answers, ignores repeats and drops junk', async () => {
  const c = client();
  assert.equal((await c('POST', '/reviews', { events: [] })).status, 401);
  await c('POST', '/signup', { ...ada, email: 'b@example.com' });
  const events = [
    event('0001', 0),
    event('0001', 0),
    event('0002', 2, { outcome: 'correct', at: Date.now() + 1 }),
    event('0003', 0, { cardId: 'no-such-card' }),
    null,
  ];
  const { cards } = (await c('POST', '/reviews', { events })).body.progress;
  assert.deepEqual(Object.keys(cards), ['bl-two-sum']);
  assert.equal(cards['bl-two-sum'].seen, 2);
  assert.equal(cards['bl-two-sum'].correct, 1);
  assert.equal((await c('POST', '/reviews', { events })).body.progress.cards['bl-two-sum'].seen, 2);
});

test('“I don’t know” counts as a miss', async () => {
  const c = client();
  await c('POST', '/signup', { ...ada, email: 'e@example.com' });
  const events = [event('0010', -1), event('0011', -1, { cardId: 'bg-binary-search' })];
  const { cards } = (await c('POST', '/reviews', { events })).body.progress;
  for (const id of ['bl-two-sum', 'bg-binary-search']) {
    assert.deepEqual([cards[id].seen, cards[id].correct, cards[id].box], [1, 0, 0]);
  }
});

test('changing the password signs out other devices', async () => {
  const [a, b] = [client(), client()];
  const user = { ...ada, email: 'c@example.com' };
  await a('POST', '/signup', user);
  await b('POST', '/login', user);
  assert.equal((await a('POST', '/password', { current: 'nope', next: 'new password' })).body.field, 'current');
  assert.equal((await a('POST', '/password', { current: user.password, next: 'new password' })).status, 204);
  assert.ok((await a('GET', '/me')).body.user);
  assert.equal((await b('GET', '/me')).body.user, null);
});

test('deleting an account removes everything', async () => {
  const c = client();
  const user = { ...ada, email: 'd@example.com' };
  await c('POST', '/signup', user);
  await c('POST', '/reviews', { events: [event('0009', 0)] });
  const { id } = await db.get("SELECT id FROM users WHERE email = 'd@example.com'");
  assert.equal((await c('DELETE', '/me', { password: 'nope' })).status, 400);
  assert.equal((await c('DELETE', '/me', { password: user.password })).status, 204);
  for (const table of ['reviews', 'sessions']) {
    assert.equal((await db.get(`SELECT count(*) n FROM ${table} WHERE user_id = ?`, id)).n, 0);
  }
});

test('cross-site writes are blocked', async () => {
  assert.equal((await client()('POST', '/login', ada, { 'sec-fetch-site': 'cross-site' })).status, 403);
});
