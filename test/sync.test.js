import assert from 'node:assert/strict';
import test from 'node:test';
import { createSync } from '../client/src/sync.js';
import { applyEvents, emptyProgress } from '../shared/progress.js';

const ANN = { name: 'Ann', email: 'ann@example.com' };
const event = (id) => ({ id, cardId: 'c1', choice: 0, outcome: 'correct', at: 1000, day: '2026-01-01' });

function memory(data = {}) {
  return { data, getItem: (k) => data[k] ?? null, setItem: (k, v) => void (data[k] = v) };
}

/** A stand-in for the server, with one account that may be logged in. */
function fakeServer(user = null) {
  const server = { user, online: true, stored: new Map(), calls: [], hold: null };
  const account = () => ({
    user: server.user,
    progress: server.user ? applyEvents(emptyProgress(), [...server.stored.values()]) : emptyProgress(),
  });
  server.api = async (method, path, body) => {
    server.calls.push(`${method} ${path}`);
    if (!server.online) throw new Error('offline');
    if (path === '/login') server.user = ANN;
    if (path === '/logout') return void (server.user = null);
    if (path === '/reviews') {
      if (!server.user) throw Object.assign(new Error('Log in'), { status: 401 });
      for (const e of body.events) server.stored.set(e.id, e);
    }
    const reply = account();
    await server.hold;
    return reply;
  };
  return server;
}
const open = (server, storage = memory()) => createSync({ api: server.api, storage, retryMs: 5 });
const ids = (sync) => sync.get().outbox.map((e) => e.id);

test('opens with the last known account while the server is away', async () => {
  const server = fakeServer(ANN);
  const storage = memory();
  const first = open(server, storage);
  assert.equal(first.get().ready, false);
  first.add(event('a'));
  await first.sync();

  server.online = false;
  const second = open(server, storage);
  assert.equal(second.get().ready, true);
  assert.equal(second.get().user.name, 'Ann');
  assert.equal(second.get().progress.cards.c1.seen, 1);
});

test('a first visit without the server still opens, as a guest', async () => {
  const server = fakeServer();
  server.online = false;
  const sync = open(server);
  await sync.refresh();
  assert.deepEqual([sync.get().ready, sync.get().user, sync.get().stuck], [true, null, false]);
});

test('answers given offline survive a restart and are sent by the retry', async () => {
  const server = fakeServer(ANN);
  const storage = memory();
  await open(server, storage).refresh();
  server.online = false;
  const offline = open(server, storage);
  offline.add(event('a'));
  offline.add(event('b'));
  await offline.sync();
  assert.equal(offline.get().stuck, true);

  const later = open(server, storage);
  assert.deepEqual(ids(later), ['a', 'b']);
  await later.refresh();
  server.online = true;
  await new Promise((r) => setTimeout(r, 60));
  assert.deepEqual([...server.stored.keys()], ['a', 'b']);
  assert.deepEqual(ids(later), []);
  assert.equal(later.get().stuck, false);
});

test('a guest’s answers wait for login', async () => {
  const server = fakeServer();
  const sync = open(server);
  sync.add(event('a'));
  await sync.sync();
  assert.deepEqual(server.calls, ['GET /me']);
  await sync.login({});
  await sync.sync();
  assert.deepEqual([...server.stored.keys()], ['a']);
});

test('an ended session keeps unsent answers, even when logging out', async () => {
  const server = fakeServer(ANN);
  const sync = open(server);
  await sync.refresh();
  server.user = null;
  sync.add(event('a'));
  await sync.logout();
  assert.equal(sync.get().user, null);
  assert.deepEqual(ids(sync), ['a']);
});

test('logout is refused while answers are unsaved, then clears the device', async () => {
  const server = fakeServer(ANN);
  const storage = memory();
  const sync = open(server, storage);
  await sync.refresh();
  server.online = false;
  sync.add(event('a'));
  await assert.rejects(sync.logout(), /aren’t saved yet/);
  server.online = true;
  await sync.logout();
  assert.equal(server.stored.size, 1);
  assert.doesNotMatch(JSON.stringify(storage.data), /ann@|"a"/i);
});

test('a late reply does not undo a login', async () => {
  const server = fakeServer();
  let release;
  server.hold = new Promise((r) => (release = r));
  const sync = open(server);
  const slow = sync.refresh(); // will answer "nobody"
  await Promise.resolve();
  server.hold = null;
  await sync.login({});
  release();
  await slow;
  assert.equal(sync.get().user.name, 'Ann');
});

test('works when storage is blocked', async () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  const server = fakeServer(ANN);
  const sync = open(server, { getItem: blocked, setItem: blocked });
  sync.add(event('a'));
  await sync.sync();
  assert.equal(server.stored.size, 1);
});
