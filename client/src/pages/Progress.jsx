import { Link } from 'wouter';
import { streak } from '../../../shared/progress.js';
import { isLearned, noFilters, studyUrl } from '../deck.js';
import { useStore } from '../store.jsx';

export default function Progress() {
  const { cards, progress, user } = useStore();
  const answered = Object.values(progress.days).reduce((a, b) => a + b, 0);

  if (!answered) {
    return (
      <main className="center-note">
        <h1>Nothing here yet</h1>
        <p>Answer a few cards and this page will show which topics need work.</p>
        <Link className="btn primary" href="/study">Start 10 cards</Link>
      </main>
    );
  }

  const topics = Map.groupBy(cards, (c) => c.topic);
  const rows = [...topics].map(([topic, list]) => {
    const tried = list.map((c) => progress.cards[c.id]).filter(Boolean);
    const seen = tried.reduce((n, c) => n + c.seen, 0);
    const correct = tried.reduce((n, c) => n + c.correct, 0);
    return { topic, total: list.length, learned: list.filter((c) => isLearned(progress, c)).length, accuracy: seen ? correct / seen : null };
  });
  // Weakest first, untried topics last.
  rows.sort((a, b) => (a.accuracy ?? 2) - (b.accuracy ?? 2) || a.topic.localeCompare(b.topic));

  const days = streak(progress.days);
  const learned = cards.filter((c) => isLearned(progress, c)).length;
  const right = Object.values(progress.cards).reduce((n, c) => n + c.correct, 0);
  return (
    <main className="page narrow">
      <h1>Progress</h1>
      <dl className="stats">
        <div><dt>Streak</dt><dd>{days} {days === 1 ? 'day' : 'days'}</dd></div>
        <div><dt>Answered</dt><dd>{answered}</dd></div>
        <div><dt>Right</dt><dd>{Math.round((right / answered) * 100)}%</dd></div>
        <div><dt>Learned</dt><dd>{learned} of {cards.length}</dd></div>
      </dl>
      {!user && <p className="nudge">This is saved only in this browser. <Link href="/signup">Create an account</Link> to keep it.</p>}
      <h2>Topics, weakest first</h2>
      <p className="hint">A card counts as learned after three right answers, each on its scheduled day.</p>
      <ul className="list">
        {rows.map((r) => (
          <li key={r.topic}>
            <Link href={studyUrl({ ...noFilters, topic: [r.topic] })} className="list-row">
              <span className="grow"><strong>{r.topic}</strong><small>{r.learned} of {r.total} learned</small></span>
              <span className="accuracy">{r.accuracy === null ? 'Not tried' : `${Math.round(r.accuracy * 100)}% right`}</span>
              <span className="go">Practice</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
