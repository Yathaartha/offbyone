import { useEffect, useState } from 'react';
import { Link, useSearch } from 'wouter';
import { isCorrect } from '../../../shared/progress.js';
import { buildSession, isDue, matches, readFilters } from '../deck.js';
import { Difficulty, FlashCard } from '../FlashCard.jsx';
import { CheckIcon, CrossIcon } from '../icons.jsx';
import { useStore } from '../store.jsx';

export default function Study() {
  const search = useSearch();
  const [round, setRound] = useState(0);
  return <Session key={`${search}#${round}`} search={search} onAgain={() => setRound(round + 1)} />;
}

function Session({ search, onAgain }) {
  const { cards, progress, user, answer, guessed } = useStore();
  const params = new URLSearchParams(search);
  const id = params.get('card');
  const reviewing = params.has('due');
  const exit = id ? '/cards' : '/';
  const [deck, setDeck] = useState(() => {
    if (id) return cards.filter((c) => c.id === id);
    const filters = readFilters(search);
    return buildSession(cards.filter((c) => matches(c, filters) && (!reviewing || isDue(progress, c))), progress);
  });
  const [size] = useState(deck.length);
  const [at, setAt] = useState(0);
  const [results, setResults] = useState({}); // first result for each card
  const card = deck[at];

  // Color the whole screen, and the phone's browser bar, by difficulty.
  useEffect(() => {
    const root = document.documentElement;
    if (card) root.dataset.difficulty = card.difficulty;
    else delete root.dataset.difficulty;
    const meta = document.querySelector('meta[name="theme-color"]');
    meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    return () => {
      delete root.dataset.difficulty;
      meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    };
  }, [card]);

  // A missed card comes back once more at the end of the session.
  const repeat = (c) => setDeck((d) => (d.filter((x) => x === c).length > 1 ? d : [...d, c]));
  const record = (c, result) => setResults((r) => (r[c.id] && result !== 'guessed' ? r : { ...r, [c.id]: result }));

  function onAnswer(c, choice) {
    answer(c, choice);
    const ok = isCorrect(c, choice);
    record(c, ok ? 'right' : 'wrong');
    if (!ok) repeat(c);
  }
  function onGuess(c) {
    guessed(c);
    if (results[c.id] !== 'wrong') record(c, 'guessed');
    repeat(c);
  }

  if (!size) {
    return (
      <main className="center-note">
        <h1>{reviewing ? 'All caught up' : 'No cards match'}</h1>
        <p>{reviewing ? 'Nothing is due for review right now.' : 'Try fewer filters.'}</p>
        <Link className="btn primary" href="/">Choose cards</Link>
      </main>
    );
  }

  if (!card) {
    const seen = deck.slice(0, size);
    const right = seen.filter((c) => results[c.id] === 'right').length;
    return (
      <main className="page narrow summary">
        <h1>{right} of {size} right the first time</h1>
        <p className="lede">
          {right === size ? 'A clean run. These cards will come back in a day or more.' : 'The ones you missed or guessed will come up first next time.'}
        </p>
        <ul className="list">
          {seen.map((c) => (
            <li key={c.id} className="list-row">
              <span className={`mark ${results[c.id] === 'right' ? 'right' : 'wrong'}`}>
                {results[c.id] === 'right' ? <CheckIcon /> : <CrossIcon />}
                <span className="sr-only">{results[c.id]}</span>
              </span>
              <span className="grow"><strong>{c.title}</strong><small><Remember text={c.remember} /></small></span>
              <Difficulty level={c.difficulty} />
            </li>
          ))}
        </ul>
        {!user && (
          <p className="nudge">Your progress is saved only in this browser. <Link href="/signup">Create an account</Link> to keep it.</p>
        )}
        <div className="start-bar">
          <button type="button" className="btn primary large" onClick={onAgain}>Go again</button>
          <Link className="btn large" href={exit}>Done</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="study">
      <div className="study-bar">
        <Link href={exit} className="btn icon-btn quiet" aria-label="End session"><CrossIcon /></Link>
        <div className="segments" role="img" aria-label={`Card ${at + 1} of ${deck.length}`}>
          {deck.map((c, i) => <span key={i} className={i < at ? 'done' : i === at ? 'now' : ''} />)}
        </div>
        <span className="count" aria-hidden="true">{at + 1}/{deck.length}</span>
      </div>
      <FlashCard
        key={at}
        card={card}
        behind={deck.length - at - 1}
        nextLabel={at === deck.length - 1 ? 'Finish' : 'Next card'}
        onAnswer={onAnswer}
        onGuess={onGuess}
        onNext={() => {
          setAt(at + 1);
          window.scrollTo(0, 0);
        }}
        hotkeys
      />
    </main>
  );
}

const Remember = ({ text }) => text.replaceAll('`', '');
