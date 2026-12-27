import assert from 'node:assert/strict';
import test from 'node:test';
import { applyEvents, dayKey, emptyProgress, streak } from '../shared/progress.js';

const DAY = 86_400_000;
const ev = (outcome, at) => ({ cardId: 'a', outcome, at, day: '2026-01-01' });
const run = (...events) => applyEvents(emptyProgress(), events).cards.a;

test('right answers space a card out and a miss brings it back', () => {
  assert.deepEqual(run(ev('correct', 1)), { box: 1, due: 1 + DAY, seen: 1, correct: 1 });
  assert.equal(run(ev('correct', 1), ev('correct', 1 + DAY)).box, 2);
  assert.deepEqual(run(ev('correct', 1), ev('wrong', 5)), { box: 0, due: 5, seen: 2, correct: 1 });
});

test('repeating a card early does not promote it', () => {
  const c = run(ev('correct', 1), ev('correct', 2));
  assert.equal(c.box, 1);
  assert.equal(c.due, 1 + DAY);
});

test('a guess takes the credit back without counting as another answer', () => {
  assert.deepEqual(run(ev('correct', 1), ev('guessed', 2)), { box: 0, due: 2, seen: 1, correct: 0 });
});

test('streak counts back from today, or from yesterday if today is empty', () => {
  const now = new Date(2026, 2, 2, 9);
  const ago = (n) => dayKey(new Date(2026, 2, 2 - n));
  assert.equal(streak({}, now), 0);
  assert.equal(streak({ [ago(0)]: 1, [ago(1)]: 4, [ago(3)]: 1 }, now), 2);
  assert.equal(streak({ [ago(1)]: 1, [ago(2)]: 1 }, now), 2);
  assert.equal(streak({ [ago(2)]: 1 }, now), 0);
});
