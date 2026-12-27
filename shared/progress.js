// Used by both the server and the browser, so a guest's progress and a
// signed-in user's progress always follow the same rules.
//
// Progress is never stored directly. It is worked out from a list of events:
//   { id, cardId, choice, outcome: 'correct' | 'wrong' | 'guessed', at, day }

const DAY = 86_400_000;

// Days until a card comes back, by box. A miss sends it to box 0 (due now).
export const INTERVALS = [0, 1, 3, 7, 16, 35].map((d) => d * DAY);
export const LEARNED_BOX = 3;

export const emptyProgress = () => ({ cards: {}, days: {} });

/** The choice sent when someone says they don't know. It never matches an answer. */
export const NO_IDEA = -1;

/** For 'bug' cards the choice is a line number; otherwise options[0] is right. */
export function isCorrect(card, choice) {
  return card.type === 'bug' ? choice === card.bugLine : choice === 0;
}

export function applyEvents(base, events) {
  const progress = structuredClone(base);
  for (const e of events) {
    const c = (progress.cards[e.cardId] ??= { box: 0, due: 0, seen: 0, correct: 0 });
    if (e.outcome === 'guessed') {
      // Follows a 'correct' event: take the credit back and show it again soon.
      c.correct = Math.max(0, c.correct - 1);
      c.box = 0;
      c.due = e.at;
      continue;
    }
    c.seen += 1;
    progress.days[e.day] = (progress.days[e.day] ?? 0) + 1;
    if (e.outcome === 'wrong') {
      c.box = 0;
      c.due = e.at;
    } else {
      c.correct += 1;
      // Repeating a card before it is due is fine, but doesn't move it up.
      if (e.at >= c.due) {
        c.box = Math.min(c.box + 1, INTERVALS.length - 1);
        c.due = e.at + INTERVALS[c.box];
      }
    }
  }
  return progress;
}

export function dayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Consecutive days practised, ending today (or yesterday, if today is still open). */
export function streak(days, today = new Date()) {
  const d = new Date(today);
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days[dayKey(d)]) {
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
