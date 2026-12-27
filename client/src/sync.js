import { emptyProgress } from '../../shared/progress.js';

// Keeps answers on this device and passes them to the server when it can.
//
// Every answer goes into the outbox first. Signed in, the outbox is sent right
// away and kept for later if that fails. As a guest it just stays there, and is
// sent when you create an account or log in.
//
// The account is a copy of what the server last said, so the app can open with
// your progress before the server answers, or without it.
const OUTBOX = 'offbyone.outbox';
const ACCOUNT = 'offbyone.account';
const BATCH = 500;
const RETRY_MS = 30_000;

const guest = () => ({ user: null, progress: emptyProgress() });

/** `storage` works like localStorage. It may throw, e.g. when it is blocked or full. */
export function createSync({ api, storage, retryMs = RETRY_MS }) {
  const read = (key) => {
    try {
      return JSON.parse(storage.getItem(key));
    } catch {
      return null;
    }
  };
  const write = (key, value) => {
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch {
      // Progress still works until the tab closes.
    }
  };
  const readOutbox = () => {
    const saved = read(OUTBOX);
    return Array.isArray(saved) ? saved : [];
  };
  const readAccount = () => {
    const saved = read(ACCOUNT);
    return saved?.progress?.cards && saved.progress.days ? saved : null;
  };

  const known = readAccount();
  // ready: we know who this is, or have found out that we can't.
  // stuck: the last try to save answers failed.
  let state = { ...(known ?? guest()), outbox: readOutbox(), ready: Boolean(known), stuck: false };
  const listeners = new Set();
  const set = (changes) => {
    state = { ...state, ...changes };
    for (const listener of listeners) listener();
  };

  let checked = false; // the server has confirmed the account
  let epoch = 0; // goes up at login and logout, so late replies can be ignored
  let started = 0; // the epoch of the request being waited for
  let running = null;
  let timer;

  const setAccount = ({ user, progress }) => {
    write(ACCOUNT, { user, progress });
    set({ user, progress, ready: true });
  };
  const setOutbox = (outbox) => {
    write(OUTBOX, outbox);
    set({ outbox });
  };

  async function run() {
    for (;;) {
      started = epoch;
      if (!checked) {
        const me = await api('GET', '/me');
        if (started !== epoch) continue;
        checked = true;
        setAccount(me);
      }
      if (!state.user || !state.outbox.length) return;
      const batch = state.outbox.slice(0, BATCH);
      const account = await api('POST', '/reviews', { events: batch });
      if (started !== epoch) continue;
      const sent = new Set(batch.map((e) => e.id));
      setAccount(account);
      setOutbox(state.outbox.filter((e) => !sent.has(e.id)));
    }
  }

  /** Never rejects. What couldn't be sent stays in the outbox. */
  function sync() {
    clearTimeout(timer);
    running ??= run()
      .then(
        () => set({ stuck: false }),
        (err) => {
          // The session has ended. The answers wait here for the next login.
          if (err.status === 401 && started === epoch) setAccount(guest());
          const stuck = Boolean(state.user && state.outbox.length);
          set({ ready: true, stuck });
          if (stuck) timer = setTimeout(sync, retryMs);
        },
      )
      .finally(() => {
        running = null;
      });
    return running;
  }

  const enter = (account) => {
    epoch += 1;
    checked = true;
    setAccount(account);
    sync();
  };
  const leave = () => {
    epoch += 1;
    checked = true;
    setAccount(guest());
    setOutbox([]);
  };

  return {
    get: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    sync,
    /** Asks the server again, e.g. after practising on another device. */
    refresh() {
      checked = false;
      return sync();
    },
    /** Another tab changed what is stored. */
    reread() {
      set({ ...(readAccount() ?? guest()), outbox: readOutbox() });
    },
    add(event) {
      setOutbox([...state.outbox, event]);
      sync();
    },
    signup: async (fields) => enter(await api('POST', '/signup', fields)),
    login: async (fields) => enter(await api('POST', '/login', fields)),
    async logout() {
      await sync();
      if (!state.user) return; // the session had already ended
      // Logging out clears this device, so don't drop answers that never got through.
      if (state.outbox.length) {
        throw new Error('Your latest answers aren’t saved yet. Check your connection and try again.');
      }
      await api('POST', '/logout');
      leave();
    },
    async deleteAccount(password) {
      await api('DELETE', '/me', { password });
      leave();
    },
  };
}
