import { useEffect, useMemo, useRef, useState } from 'react';
import { isCorrect, NO_IDEA } from '../../shared/progress.js';
import { Code, highlight, Rich } from './Code.jsx';
import { DIFFICULTY_NAMES, shuffle, TYPES } from './deck.js';
import { ArrowIcon, CheckIcon, CrossIcon, FlipIcon } from './icons.jsx';

const FLIP_DELAY = 650;
const SWIPE = 90;

export function Difficulty({ level }) {
  return <span className={`difficulty ${level}`}>{DIFFICULTY_NAMES[level]}</span>;
}

/** Mount with key={...} so each card starts fresh. */
export function FlashCard({ card, behind = 0, nextLabel = 'Next card', onAnswer, onGuess, onNext, hotkeys = false }) {
  const [choice, setChoice] = useState(null);
  const [picked, setPicked] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const order = useMemo(() => shuffle((card.options ?? []).map((_, i) => i)), [card]);
  const nextButton = useRef(null);
  const slab = useRef(null);
  const top = useRef(null);
  const drag = useRef(null);

  const answered = choice !== null;
  const correct = answered && isCorrect(card, choice);

  function answer(value) {
    if (answered) return;
    setChoice(value);
    onAnswer(card, value);
  }
  function next() {
    if (leaving) return;
    setLeaving(true);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(onNext, still ? 0 : 200);
  }

  // Leave a moment to see right or wrong in place, then turn the card over.
  useEffect(() => {
    if (!answered) return;
    const timer = setTimeout(() => setFlipped(true), FLIP_DELAY);
    return () => clearTimeout(timer);
  }, [answered]);

  useEffect(() => {
    if (!flipped) return;
    if (top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: 'start' });
    nextButton.current?.focus({ preventScroll: true });
  }, [flipped]);

  useEffect(() => {
    if (!hotkeys || answered || !card.options) return;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const i = order[Number(e.key) - 1];
      if (i !== undefined) answer(i);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Swipe the answered card away. Moves the element directly to stay smooth.
  const swipe = {
    onTouchStart(e) {
      if (!flipped || leaving || e.touches.length > 1 || e.target.closest('.code')) return;
      drag.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, active: false };
    },
    onTouchMove(e) {
      const d = drag.current;
      if (!d) return;
      d.dx = e.touches[0].clientX - d.x;
      const dy = e.touches[0].clientY - d.y;
      if (!d.active && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(d.dx)) return void (drag.current = null);
      if (!d.active && Math.abs(d.dx) < 10) return;
      d.active = true;
      slab.current.style.transition = 'none';
      slab.current.style.transform = `translateX(${d.dx}px) rotate(${d.dx / 40}deg)`;
    },
    onTouchEnd() {
      const d = drag.current;
      drag.current = null;
      if (!d?.active) return;
      slab.current.style.transition = '';
      if (Math.abs(d.dx) > SWIPE) {
        slab.current.style.transform = `translateX(${Math.sign(d.dx) * 120}vw) rotate(${Math.sign(d.dx) * 12}deg)`;
        next();
      } else {
        slab.current.style.transform = '';
      }
    },
  };
  swipe.onTouchCancel = swipe.onTouchEnd;

  const marks = answered && card.type === 'bug' ? { [choice]: 'is-wrong', [card.bugLine]: 'is-right' } : {};

  return (
    <article className="flashcard" ref={top} aria-label={card.title}>
      <div className={`stack behind-${Math.min(behind, 2)}`}>
        <div className={`slab ${leaving ? 'is-leaving' : ''}`} ref={slab} {...swipe}>
          <div className={`flipper ${flipped ? 'is-flipped' : ''}`}>
            <section className="face front" inert={flipped}>
              <header className="face-head">
                <Difficulty level={card.difficulty} />
                <span>{TYPES[card.type]}</span>
              </header>
              <h2>{card.title}</h2>
              <p className="prompt"><Rich>{card.prompt}</Rich></p>
              {card.code && (
                <Code
                  code={card.code}
                  fill={card.type === 'blank' && answered ? card.options[choice] : undefined}
                  onPick={card.type === 'bug' && !answered ? setPicked : undefined}
                  picked={picked}
                  marks={marks}
                />
              )}
              {card.options && (
                <div className={`options ${card.type}`}>
                  {order.map((i, n) => {
                    const state = !answered ? '' : i === 0 ? 'is-right' : i === choice ? 'is-wrong' : 'is-dim';
                    return (
                      <button key={i} type="button" className={`option ${state}`} disabled={answered} onClick={() => answer(i)}>
                        <span className="option-key" aria-hidden="true">
                          {state === 'is-right' ? <CheckIcon /> : state === 'is-wrong' ? <CrossIcon /> : n + 1}
                        </span>
                        <span>{card.options[i]}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="face back" inert={!flipped}>
              {answered && <Back card={card} choice={choice} correct={correct} />}
            </section>
          </div>
        </div>
      </div>

      <p className="sr-only" role="status">{answered && verdict(choice, correct)}</p>

      <div className="card-actions">
        {!answered && (
          <button type="button" className={`btn ${card.type === 'bug' ? '' : 'wide'}`} onClick={() => answer(NO_IDEA)}>I don’t know</button>
        )}
        {!answered && card.type === 'bug' && (
          <button type="button" className="btn primary" disabled={!picked} onClick={() => answer(picked)}>
            {picked ? `Fix line ${picked}` : 'Pick a line'}
          </button>
        )}
        {answered && (
          <>
            <button type="button" className="btn icon-btn" onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Show the question' : 'Show the answer'} title={flipped ? 'Show the question' : 'Show the answer'}>
              <FlipIcon />
            </button>
            {correct && onGuess && (
              <button type="button" className="btn" disabled={leaving} onClick={() => { onGuess(card); next(); }}>I guessed</button>
            )}
            <button type="button" className="btn primary" ref={nextButton} onClick={next}>
              {nextLabel} <ArrowIcon />
            </button>
          </>
        )}
      </div>
    </article>
  );
}

const verdict = (choice, correct) => (correct ? 'Correct' : choice === NO_IDEA ? 'Here’s the answer' : 'Not quite');

function Back({ card, choice, correct }) {
  return (
    <>
      <p className={`verdict ${correct ? 'right' : choice === NO_IDEA ? '' : 'wrong'}`}>
        {correct ? <CheckIcon /> : choice === NO_IDEA ? <FlipIcon /> : <CrossIcon />}
        {verdict(choice, correct)}
      </p>
      <Answer card={card} />
      {!correct && choice !== NO_IDEA && (
        <p className="your-pick">
          You picked {card.type === 'bug' ? `line ${choice}` : card.type === 'approach' ? `“${card.options[choice]}”` : <code>{card.options[choice]}</code>}
        </p>
      )}
      <p className="why"><Rich>{card.why}</Rich></p>
      <p className="remember"><Rich>{card.remember}</Rich></p>
      <a className="lc-link" href={`https://leetcode.com/problems/${card.slug}/`} target="_blank" rel="noreferrer">
        Solve {card.lc}. {card.title} on LeetCode
      </a>
    </>
  );
}

function Answer({ card }) {
  if (card.type === 'complexity') {
    return <p className="answer big">{card.options[0]} <small>{card.ask}</small></p>;
  }
  if (card.type === 'approach') return <p className="answer">{card.options[0]}</p>;
  const lines = card.code.split('\n');
  if (card.type === 'blank') {
    const line = lines.find((l) => l.includes('____')).trim();
    const [before, after] = line.split('____');
    return (
      <div className="code diff" tabIndex={0} role="group" aria-label="Completed line">
        <div className="code-lines"><div className="line is-right"><span className="line-text">{highlight(before)}<mark>{card.options[0]}</mark>{highlight(after)}</span></div></div>
      </div>
    );
  }
  return (
    <div className="code diff" tabIndex={0} role="group" aria-label={`Line ${card.bugLine}, before and after`}>
      <div className="code-lines">
        <div className="line is-wrong"><span className="line-no">−</span><span className="line-text">{highlight(lines[card.bugLine - 1].trim())}</span></div>
        <div className="line is-right"><span className="line-no">+</span><span className="line-text">{highlight(card.fix.trim())}</span></div>
      </div>
    </div>
  );
}
