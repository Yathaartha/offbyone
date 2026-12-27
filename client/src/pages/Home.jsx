import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { DIFFICULTIES, DIFFICULTY_NAMES, isDue, isLearned, matches, noFilters, SESSION_SIZE, studyUrl, TYPES } from '../deck.js';
import { FlashCard } from '../FlashCard.jsx';
import { useStore } from '../store.jsx';

const SAMPLE = 'cx-two-sum-slice';
const FILTERS = 'offbyone.filters';

/** The filters from last time, minus anything that no longer exists. */
function savedFilters(cards) {
  try {
    const saved = JSON.parse(localStorage.getItem(FILTERS));
    return Object.fromEntries(
      Object.keys(noFilters).map((k) => [k, saved[k].filter((v) => cards.some((c) => c[k] === v))]),
    );
  } catch {
    return noFilters;
  }
}

export default function Home() {
  const { cards, user, progress, answer } = useStore();
  const [, go] = useLocation();
  const [filters, setFilters] = useState(() => savedFilters(cards));
  useEffect(() => {
    try {
      localStorage.setItem(FILTERS, JSON.stringify(filters));
    } catch {
      // Storage is blocked. The filters just won't be remembered.
    }
  }, [filters]);
  // Decided once, so answering the sample card doesn't swap the page under you.
  const [isNew] = useState(() => Object.keys(progress.cards).length === 0);

  const topics = useMemo(() => [...new Set(cards.map((c) => c.topic))].sort(), [cards]);
  const matching = cards.filter((c) => matches(c, filters));
  const due = cards.filter((c) => isDue(progress, c)).length;
  const count = Math.min(matching.length, SESSION_SIZE);

  const toggle = (key, value) =>
    setFilters((f) => ({ ...f, [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value] }));
  const chips = (key, entries) => (
    <div className="chips">
      {entries.map(([value, label]) => (
        <button key={value} type="button" className="chip" aria-pressed={filters[key].includes(value)} onClick={() => toggle(key, value)}>{label}</button>
      ))}
    </div>
  );

  return (
    <main className="page">
      {isNew ? (
        <section className="hero">
          <div>
            <h1>LeetCode, one card at a time.</h1>
            <p className="lede">Name the complexity, fill the blank, pick the approach, find the bug. Cards you miss come back until they stick.</p>
            <div className="row">
              <Link className="btn primary large" href="/study">Start {SESSION_SIZE} cards</Link>
              {!user && <Link className="btn large" href="/signup">Create an account</Link>}
            </div>
          </div>
          <FlashCard card={cards.find((c) => c.id === SAMPLE) ?? cards[0]} behind={2} nextLabel="Keep going" onAnswer={answer} onNext={() => go('/study')} />
        </section>
      ) : (
        <section className="welcome">
          <h1>{user ? `Hi, ${user.name}.` : 'Welcome back.'}</h1>
          <p className="lede">
            {due > 0 ? `${due} ${due === 1 ? 'card is' : 'cards are'} ready to review.` : 'Nothing to review right now. Try some new cards.'}
            {!user && <> <Link href="/signup">Create an account</Link> to keep your progress on every device.</>}
          </p>
          {due > 0 && (
            <div className="row">
              <Link className="btn primary large" href="/study?due=1">Review {Math.min(due, SESSION_SIZE)} {due === 1 ? 'card' : 'cards'}</Link>
            </div>
          )}
        </section>
      )}

      <section className="builder" aria-label="Choose your cards">
        <h2>Choose your cards</h2>
        <div className="tiles">
          {DIFFICULTIES.map((level) => {
            const all = cards.filter((c) => c.difficulty === level);
            const learned = all.filter((c) => isLearned(progress, c)).length;
            return (
              <button key={level} type="button" className={`tile ${level}`} aria-pressed={filters.difficulty.includes(level)} onClick={() => toggle('difficulty', level)}>
                <strong>{DIFFICULTY_NAMES[level]}</strong>
                <span>{learned ? `${learned} of ${all.length} learned` : `${all.length} cards`}</span>
              </button>
            );
          })}
        </div>
        <h3>Card type</h3>
        {chips('type', Object.entries(TYPES))}
        <h3>Topic</h3>
        {chips('topic', topics.map((t) => [t, t]))}
        <div className="start-bar">
          <button type="button" className="btn primary large" disabled={!count} onClick={() => go(studyUrl(filters))}>
            {count ? `Start ${count} ${count === 1 ? 'card' : 'cards'}` : 'No cards match'}
          </button>
          {Object.values(filters).some((v) => v.length) && (
            <button type="button" className="btn large" onClick={() => setFilters(noFilters)}>Clear</button>
          )}
        </div>
      </section>
    </main>
  );
}
