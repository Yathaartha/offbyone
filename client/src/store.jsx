import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { applyEvents, dayKey, emptyProgress, isCorrect } from '../../shared/progress.js';

// Every answer goes into an outbox in localStorage first. Signed in, the outbox
// is sent to the server right away and retried if that fails. As a guest it just
// stays there, and is sent when you create an account or log in.
const OUTBOX = 'offbyone.outbox';
const BATCH = 500;

function loadOutbox() {
  try {
    const saved = JSON.parse(localStorage.getItem(OUTBOX));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveOutbox(events) {
  try {
    localStorage.setItem(OUTBOX, JSON.stringify(events));
  } catch {
    // Storage is full or blocked. Progress still works until the tab closes.
  }
}

// crypto.randomUUID needs https, and this also runs over http on a home network.
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

export async function api(method, path, body) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Can't reach the server. Check your connection and try again.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw Object.assign(new Error(data?.error ?? 'Something went wrong. Try again.'), { status: res.status, field: data?.field });
  }
  return data;
}

const Store = createContext(null);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }) {
  const [cards, setCards] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [user, setUser] = useState(null);
  const [saved, setSaved] = useState(emptyProgress);
  const [outbox, setOutbox] = useState(loadOutbox);
  const queue = useRef(outbox);
  const sending = useRef(null); // the send in progress, if any
  const signedIn = useRef(false);

  const updateOutbox = useCallback((events) => {
    queue.current = events;
    saveOutbox(events);
    setOutbox(events);
  }, []);

  const send = useCallback(async () => {
    try {
      while (queue.current.length && signedIn.current) {
        const batch = queue.current.slice(0, BATCH);
        const data = await api('POST', '/reviews', { events: batch });
        if (!signedIn.current) break;
        const sent = new Set(batch.map((e) => e.id));
        setSaved(data.progress);
        updateOutbox(queue.current.filter((e) => !sent.has(e.id)));
      }
    } catch (err) {
      if (err.status === 401) {
        signedIn.current = false;
        setUser(null);
      }
      // Otherwise the events stay in the outbox for the next try.
    }
  }, [updateOutbox]);

  const flush = useCallback(() => {
    if (!signedIn.current) return Promise.resolve();
    sending.current ??= send().finally(() => {
      sending.current = null;
    });
    return sending.current;
  }, [send]);

  const signIn = useCallback((data) => {
    signedIn.current = Boolean(data.user);
    setUser(data.user);
    setSaved(data.progress);
    flush();
  }, [flush]);

  const load = useCallback(async () => {
    setLoadError('');
    try {
      const [cardList, me] = await Promise.all([api('GET', '/cards'), api('GET', '/me')]);
      signIn(me);
      setCards(cardList);
    } catch (err) {
      setLoadError(err.message);
    }
  }, [signIn]);

  useEffect(() => {
    load();
    window.addEventListener('online', flush);
    return () => window.removeEventListener('online', flush);
  }, [load, flush]);

  const actions = useMemo(() => {
    const push = (card, choice, outcome) => {
      const now = new Date();
      updateOutbox([...queue.current, { id: newId(), cardId: card.id, choice, outcome, at: now.getTime(), day: dayKey(now) }]);
      flush();
    };
    const leave = () => {
      signedIn.current = false;
      setUser(null);
      setSaved(emptyProgress());
      updateOutbox([]);
    };
    return {
      load,
      answer: (card, choice) => push(card, choice, isCorrect(card, choice) ? 'correct' : 'wrong'),
      guessed: (card) => push(card, null, 'guessed'),
      signup: async (fields) => signIn(await api('POST', '/signup', fields)),
      login: async (fields) => signIn(await api('POST', '/login', fields)),
      logout: async () => {
        await flush();
        // Logging out clears this browser, so don't drop answers that never got through.
        if (signedIn.current && queue.current.length) {
          throw new Error('Your latest answers aren’t saved yet. Check your connection and try again.');
        }
        await api('POST', '/logout');
        leave();
      },
      deleteAccount: async (password) => {
        await api('DELETE', '/me', { password });
        leave();
      },
    };
  }, [load, flush, signIn, updateOutbox]);

  const progress = useMemo(() => applyEvents(saved, outbox), [saved, outbox]);
  const value = useMemo(() => ({ cards, loadError, user, progress, ...actions }), [cards, loadError, user, progress, actions]);
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
