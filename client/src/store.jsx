import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from 'react';
import { cards } from '../../shared/cards/index.js';
import { applyEvents, dayKey, isCorrect } from '../../shared/progress.js';
import { createSync } from './sync.js';

// crypto.randomUUID needs https, and this also runs over http on a home network.
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

const UNREACHABLE = "Can't reach the server. Check your connection and try again.";

export async function api(method, path, body) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
      // A free server can take a minute to wake up.
      signal: AbortSignal.timeout(90_000),
    });
  } catch {
    throw new Error(UNREACHABLE);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw Object.assign(new Error(data?.error ?? 'Something went wrong. Try again.'), { status: res.status, field: data?.field });
  }
  // A Wi-Fi login page can answer in the server's place.
  if (!data && res.status !== 204) throw new Error(UNREACHABLE);
  return data;
}

const sync = createSync({
  api,
  // Looked up on each use, because just touching localStorage throws when it is blocked.
  storage: {
    getItem: (key) => localStorage.getItem(key),
    setItem: (key, value) => localStorage.setItem(key, value),
  },
});

const push = (card, choice, outcome) => {
  const now = new Date();
  sync.add({ id: newId(), cardId: card.id, choice, outcome, at: now.getTime(), day: dayKey(now) });
};
const actions = {
  cards,
  answer: (card, choice) => push(card, choice, isCorrect(card, choice) ? 'correct' : 'wrong'),
  guessed: (card) => push(card, null, 'guessed'),
  signup: sync.signup,
  login: sync.login,
  logout: sync.logout,
  deleteAccount: sync.deleteAccount,
};

const Store = createContext(null);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }) {
  const { user, progress: saved, outbox, ready, stuck } = useSyncExternalStore(sync.subscribe, sync.get);

  useEffect(() => {
    const onVisible = () => document.visibilityState === 'visible' && sync.refresh();
    sync.refresh();
    window.addEventListener('online', sync.refresh);
    window.addEventListener('storage', sync.reread);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('online', sync.refresh);
      window.removeEventListener('storage', sync.reread);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  const progress = useMemo(() => applyEvents(saved, outbox), [saved, outbox]);
  const unsaved = stuck ? outbox.length : 0;
  const value = useMemo(() => ({ ...actions, user, progress, ready, unsaved }), [user, progress, ready, unsaved]);
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
