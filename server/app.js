import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { applyEvents, emptyProgress, isCorrect } from '../shared/progress.js';
import { checkPassword, createSessions, hashPassword } from './auth.js';
import { cards } from './cards/index.js';

const cardsById = new Map(cards.map((c) => [c.id, c]));
const MAX_EVENTS = 500;

class HttpError extends Error {
  constructor(status, message, field) {
    super(message);
    this.status = status;
    this.field = field;
  }
}

const text = (v) => (typeof v === 'string' ? v : '');

function validPassword(value, field = 'password') {
  const password = text(value);
  if (password.length < 8) throw new HttpError(400, 'Use at least 8 characters.', field);
  if (password.length > 200) throw new HttpError(400, 'Use at most 200 characters.', field);
  return password;
}

/** Turns a client event into a row, or null if it can't be trusted. Grading happens here. */
function toRow(e) {
  const card = cardsById.get(e?.cardId);
  if (!card || !/^[\w-]{8,64}$/.test(text(e.id)) || !Number.isFinite(e.at)) return null;
  const at = Math.max(0, Math.min(Math.trunc(e.at), Date.now()));
  const day = /^\d{4}-\d\d-\d\d$/.test(text(e.day)) ? e.day : new Date(at).toISOString().slice(0, 10);
  if (e.outcome === 'guessed') return [e.id, card.id, null, 'guessed', at, day];
  if (!Number.isInteger(e.choice)) return null;
  return [e.id, card.id, e.choice, isCorrect(card, e.choice) ? 'correct' : 'wrong', at, day];
}

export function createApp(db, { dev = false, trustProxy = false, authLimit = 20 } = {}) {
  const app = express();
  const sessions = createSessions(db);
  if (trustProxy) app.set('trust proxy', 1);

  app.use(
    helmet({
      // Vite injects inline scripts in development. upgrade-insecure-requests is
      // off so the app also works over plain http, e.g. from a phone on your Wi-Fi.
      contentSecurityPolicy: dev ? false : { directives: { 'upgrade-insecure-requests': null } },
    }),
  );

  const api = express.Router();
  api.use(express.json({ limit: '200kb' }));
  api.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    const site = req.get('sec-fetch-site');
    if (req.method !== 'GET' && site && site !== 'same-origin') {
      throw new HttpError(403, 'Cross-site request blocked.');
    }
    next();
  });

  const limitAuth = rateLimit({
    windowMs: 15 * 60_000,
    limit: authLimit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many attempts. Try again in 15 minutes.' },
  });

  const q = {
    userByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
    addUser: db.prepare('INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, ?)'),
    setPassword: db.prepare('UPDATE users SET password = ? WHERE id = ?'),
    deleteUser: db.prepare('DELETE FROM users WHERE id = ?'),
    addReview: db.prepare(`
      INSERT OR IGNORE INTO reviews (user_id, id, card_id, choice, outcome, at, day)
      VALUES (?, ?, ?, ?, ?, ?, ?)`),
    reviews: db.prepare(`
      SELECT card_id AS cardId, outcome, at, day FROM reviews
      WHERE user_id = ? ORDER BY at, rowid`),
  };
  const dummyHash = hashPassword('not a real password');

  const account = (user) => ({
    user: { name: user.name, email: user.email },
    progress: applyEvents(emptyProgress(), q.reviews.all(user.id)),
  });
  const requireUser = (req, res, next) => {
    req.user = sessions.user(req);
    if (!req.user) throw new HttpError(401, 'Log in to continue.');
    next();
  };
  const confirmPassword = async (user, value, field) => {
    if (!(await checkPassword(text(value).slice(0, 200), user.password))) {
      throw new HttpError(400, "That password isn't right.", field);
    }
  };

  api.get('/cards', (req, res) => {
    res.set('Cache-Control', 'no-cache').json(cards);
  });

  api.get('/me', (req, res) => {
    const user = sessions.user(req);
    res.json(user ? account(user) : { user: null, progress: emptyProgress() });
  });

  api.post('/signup', limitAuth, async (req, res) => {
    const name = text(req.body?.name).trim();
    const email = text(req.body?.email).trim().toLowerCase();
    if (!name || name.length > 40) throw new HttpError(400, 'Enter a name of up to 40 characters.', 'name');
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new HttpError(400, 'Enter an email address like name@example.com.', 'email');
    }
    const password = await hashPassword(validPassword(req.body?.password));
    if (q.userByEmail.get(email)) {
      throw new HttpError(409, 'That email already has an account. Log in instead.', 'email');
    }
    const { lastInsertRowid } = q.addUser.run(name, email, password, Date.now());
    sessions.start(req, res, lastInsertRowid);
    res.status(201).json({ user: { name, email }, progress: emptyProgress() });
  });

  api.post('/login', limitAuth, async (req, res) => {
    const user = q.userByEmail.get(text(req.body?.email).trim().toLowerCase());
    // Check against a dummy hash when there's no such user, so timing doesn't tell.
    const ok = await checkPassword(
      text(req.body?.password).slice(0, 200),
      user?.password ?? (await dummyHash),
    );
    if (!user || !ok) throw new HttpError(401, "That email and password don't match.");
    sessions.start(req, res, user.id);
    res.json(account(user));
  });

  api.post('/logout', (req, res) => {
    sessions.end(req, res);
    res.status(204).end();
  });

  api.post('/password', limitAuth, requireUser, async (req, res) => {
    await confirmPassword(req.user, req.body?.current, 'current');
    const password = await hashPassword(validPassword(req.body?.next, 'next'));
    q.setPassword.run(password, req.user.id);
    sessions.endAll(req.user.id);
    sessions.start(req, res, req.user.id);
    res.status(204).end();
  });

  api.delete('/me', limitAuth, requireUser, async (req, res) => {
    await confirmPassword(req.user, req.body?.password, 'password');
    sessions.end(req, res);
    q.deleteUser.run(req.user.id);
    res.status(204).end();
  });

  api.post('/reviews', requireUser, (req, res) => {
    const events = req.body?.events;
    if (!Array.isArray(events) || events.length > MAX_EVENTS) {
      throw new HttpError(400, `Send a list of up to ${MAX_EVENTS} events.`);
    }
    db.exec('BEGIN');
    try {
      for (const row of events.map(toRow)) if (row) q.addReview.run(req.user.id, ...row);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
    res.json(account(req.user));
  });

  api.use(() => {
    throw new HttpError(404, 'Not found.');
  });
  api.use((err, req, res, next) => {
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    const message = err instanceof HttpError ? err.message : status < 500 ? 'Bad request.' : 'Something broke on our side. Try again.';
    res.status(status).json({ error: message, field: err.field });
  });

  app.use('/api', api);
  return app;
}
