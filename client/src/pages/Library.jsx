import { useState } from 'react';
import { Link } from 'wouter';
import { DIFFICULTIES, DIFFICULTY_NAMES, isDue, isLearned, TYPES } from '../deck.js';
import { Difficulty } from '../FlashCard.jsx';
import { useStore } from '../store.jsx';

export default function Library() {
  const { cards, progress } = useStore();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const q = query.trim().toLowerCase();
  const shown = cards
    .filter((c) => (!level || c.difficulty === level) && (!q || `${c.lc} ${c.title} ${c.topic} ${TYPES[c.type]}`.toLowerCase().includes(q)))
    .sort((a, b) => a.lc - b.lc);
  const status = (c) =>
    !progress.cards[c.id] ? 'New' : isLearned(progress, c) ? 'Learned' : isDue(progress, c) ? 'Review' : 'Learning';

  return (
    <main className="page narrow">
      <h1>Cards</h1>
      <div className="library-tools">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title, topic or number" aria-label="Search cards" />
        <div className="chips">
          {DIFFICULTIES.map((d) => (
            <button key={d} type="button" className="chip" aria-pressed={level === d} onClick={() => setLevel(level === d ? '' : d)}>{DIFFICULTY_NAMES[d]}</button>
          ))}
        </div>
      </div>
      {shown.length === 0 && <p className="lede">No cards match “{query}”.</p>}
      <ul className="list">
        {shown.map((c) => (
          <li key={c.id}>
            <Link href={`/study?card=${c.id}`} className="list-row">
              <span className="lc-no">{c.lc}</span>
              <span className="grow"><strong>{c.title}</strong><small>{TYPES[c.type]} · {c.topic}</small></span>
              <span className={`status ${status(c).toLowerCase()}`}>{status(c)}</span>
              <Difficulty level={c.difficulty} />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
