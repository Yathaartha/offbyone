import assert from 'node:assert/strict';
import test from 'node:test';
import { loadPyodide } from 'pyodide';
import { cards } from '../shared/cards/index.js';
import { checks, prelude } from './card-checks.js';

test('cards are well formed', () => {
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length, 'ids are unique');
  for (const c of cards) {
    assert.ok(['easy', 'medium', 'hard'].includes(c.difficulty), c.id);
    for (const key of ['topic', 'title', 'lc', 'slug', 'prompt', 'why', 'remember']) assert.ok(c[key], `${c.id}: ${key}`);
    if (c.type === 'bug') {
      const line = c.code.split('\n')[c.bugLine - 1];
      assert.ok(line?.trim() && line !== c.fix, `${c.id}: bugLine`);
    } else {
      assert.equal(new Set(c.options).size, 4, `${c.id}: four different options`);
    }
    if (c.type === 'blank') assert.equal(c.code.split('____').length, 2, `${c.id}: one blank`);
    if (c.type === 'complexity') assert.ok(['time', 'space'].includes(c.ask), c.id);
    for (const line of (c.code ?? '').split('\n')) assert.ok(line.length <= 54, `${c.id}: too wide: ${line}`);
  }
});

test('each LeetCode problem has one difficulty', () => {
  const seen = {};
  for (const c of cards) assert.equal((seen[c.lc] ??= c.difficulty), c.difficulty, c.id);
});

test('card code behaves as the answer says', async (t) => {
  const py = await loadPyodide();
  py.runPython(prelude);
  const passes = py.globals.get('passes');
  for (const c of cards.filter((c) => c.code)) {
    await t.test(c.id, () => {
      const run = (code) => passes(`${code}\n${checks[c.id]}`);
      assert.ok(checks[c.id], 'has a check');
      if (c.type === 'complexity') return assert.ok(run(c.code));
      if (c.type === 'blank') {
        c.options.forEach((o, i) => assert.equal(run(c.code.replace('____', o)), i === 0, o));
        return;
      }
      const lines = c.code.split('\n');
      assert.equal(run(c.code), false, 'the buggy version fails');
      lines[c.bugLine - 1] = c.fix;
      assert.ok(run(lines.join('\n')), 'the fixed version passes');
    });
  }
});
