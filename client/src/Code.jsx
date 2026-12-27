import { Fragment } from 'react';

const TOKEN =
  /(#.*)|("[^"]*")|(\b(?:def|return|for|in|if|elif|else|while|not|and|or|is|class|nonlocal|continue|break|lambda|None|True|False)\b)|(\b\d+\b)|(@?\w+)/g;
const KINDS = ['comment', 'string', 'keyword', 'number'];

export function highlight(line) {
  const out = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const kind = KINDS[m.slice(1, 5).findIndex((g) => g !== undefined)];
    if (!kind) continue;
    out.push(line.slice(last, m.index), <span key={m.index} className={`tok-${kind}`}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

/** Python with line numbers. Pass onPick to make the lines selectable. */
export function Code({ code, fill, onPick, picked, marks = {} }) {
  const Line = onPick ? 'button' : 'div';
  return (
    <div className="code" tabIndex={onPick ? undefined : 0} role="group" aria-label="Code">
      <div className="code-lines">
        {code.split('\n').map((line, i) => {
          const n = i + 1;
          const text = line.trimStart();
          const [before, after] = text.split('____');
          return (
            <Line
              key={n}
              className={`line ${picked === n ? 'is-picked' : ''} ${marks[n] ?? ''}`}
              {...(onPick && { type: 'button', onClick: () => onPick(n), 'aria-pressed': picked === n })}
            >
              <span className="line-no">{n}</span>
              <span className="indent" style={{ '--n': line.length - text.length }} />
              <span className="line-text">
                {highlight(before)}
                {after !== undefined && (
                  <>
                    <span className={`slot ${fill ? 'is-filled' : ''}`}>{fill ?? <span className="sr-only">blank</span>}</span>
                    {highlight(after)}
                  </>
                )}
              </span>
            </Line>
          );
        })}
      </div>
    </div>
  );
}

/** Text where `backticks` mark code. */
export function Rich({ children }) {
  return children.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>));
}
