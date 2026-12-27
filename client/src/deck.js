import { LEARNED_BOX } from '../../shared/progress.js';

export const SESSION_SIZE = 10;
export const DIFFICULTIES = ['easy', 'medium', 'hard'];
export const DIFFICULTY_NAMES = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
export const TYPES = {
  complexity: 'Name the complexity',
  blank: 'Fill the blank',
  approach: 'Pick the approach',
  bug: 'Find the bug',
};

export function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Filters live in the URL: ?difficulty=easy,hard&type=bug&topic=Trees
// /study?due=1 is review only, and /study?card=<id> shows a single card.
// An empty filter means "any".
export const noFilters = { difficulty: [], type: [], topic: [] };

export function readFilters(search) {
  const params = new URLSearchParams(search);
  return Object.fromEntries(Object.keys(noFilters).map((k) => [k, params.get(k)?.split(',').filter(Boolean) ?? []]));
}
export function studyUrl(filters) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(filters)) if (v.length) params.set(k, v.join(','));
  const query = params.toString();
  return query ? `/study?${query}` : '/study';
}
export const matches = (card, filters) =>
  Object.entries(filters).every(([k, v]) => v.length === 0 || v.includes(card[k]));

export const isDue = (progress, card, now = Date.now()) => {
  const c = progress.cards[card.id];
  return Boolean(c) && c.due <= now;
};
export const isLearned = (progress, card) => (progress.cards[card.id]?.box ?? 0) >= LEARNED_BOX;

/**
 * Due cards first, then new ones, then whatever comes due soonest. Two cards on
 * the same problem can give each other away, so they share a session only when
 * there is nothing else to fill it with.
 */
export function buildSession(cards, progress) {
  const due = [];
  const fresh = [];
  const later = [];
  for (const card of shuffle(cards)) {
    (!progress.cards[card.id] ? fresh : isDue(progress, card) ? due : later).push(card);
  }
  later.sort((a, b) => progress.cards[a.id].due - progress.cards[b.id].due);
  const problems = new Set();
  const first = [];
  const repeats = [];
  for (const card of [...due, ...fresh, ...later]) {
    (problems.has(card.lc) ? repeats : first).push(card);
    problems.add(card.lc);
  }
  return shuffle([...first, ...repeats].slice(0, SESSION_SIZE));
}
