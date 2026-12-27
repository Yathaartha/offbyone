// Card format, shared by all four types:
//   id, difficulty, topic, title, lc (LeetCode number), slug (LeetCode URL slug),
//   prompt, why (explanation), remember (the one line worth keeping)
//
//   complexity  code, ask ('time' | 'space'), options
//   blank       code containing ____, options
//   approach    options
//   bug         code, bugLine (1-based), fix (the corrected line)
//
// options[0] is always the right answer; the browser shuffles them.
// Text between `backticks` is shown as code.
import approach from './approach.js';
import blank from './blank.js';
import bug from './bug.js';
import complexity from './complexity.js';

const tag = (type, list) => list.map((card) => ({ type, ...card }));

export const cards = [
  ...tag('complexity', complexity),
  ...tag('blank', blank),
  ...tag('approach', approach),
  ...tag('bug', bug),
];
