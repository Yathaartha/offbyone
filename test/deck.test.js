import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSession, SESSION_SIZE } from '../client/src/deck.js';
import { emptyProgress } from '../shared/progress.js';

const card = (id, lc) => ({ id, lc });
const problems = (list) => new Set(list.map((c) => c.lc)).size;

test('a session has one card per problem when it can', () => {
  const cards = Array.from({ length: 30 }, (_, i) => card(`c${i}`, i % 12));
  for (let i = 0; i < 50; i++) {
    const session = buildSession(cards, emptyProgress());
    assert.equal(session.length, SESSION_SIZE);
    assert.equal(problems(session), SESSION_SIZE);
  }
});

test('it still fills up from a few problems', () => {
  const cards = Array.from({ length: 12 }, (_, i) => card(`c${i}`, i % 3));
  const session = buildSession(cards, emptyProgress());
  assert.equal(new Set(session).size, SESSION_SIZE);
  assert.equal(problems(session), 3);
});

test('due cards come before new ones', () => {
  const cards = Array.from({ length: 40 }, (_, i) => card(`c${i}`, i));
  const progress = emptyProgress();
  for (const id of ['c1', 'c2', 'c3']) progress.cards[id] = { box: 0, due: 1, seen: 1, correct: 0 };
  progress.cards.c4 = { box: 2, due: Date.now() + 1e9, seen: 2, correct: 2 };
  const ids = buildSession(cards, progress).map((c) => c.id);
  for (const id of ['c1', 'c2', 'c3']) assert.ok(ids.includes(id));
  assert.ok(!ids.includes('c4'));
});
