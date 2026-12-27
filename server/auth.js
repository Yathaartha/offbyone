import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);
const COOKIE = 'obo_session';
const SESSION_MS = 30 * 86_400_000;
const PARAMS = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await scryptAsync(password, salt, 32, PARAMS);
  return `${salt.toString('base64')}:${key.toString('base64')}`;
}

export async function checkPassword(password, stored) {
  const [salt, key] = stored.split(':').map((s) => Buffer.from(s, 'base64'));
  return timingSafeEqual(key, await scryptAsync(password, salt, 32, PARAMS));
}

// Only a hash of the token is stored, so a leaked database can't be used to sign in.
const hashToken = (token) => createHash('sha256').update(token).digest('hex');

function readToken(req) {
  const match = (req.headers.cookie ?? '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([\\w-]+)`));
  return match?.[1];
}

export function createSessions(db) {
  const insert = db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)');
  const find = db.prepare(`
    SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ?`);
  const remove = db.prepare('DELETE FROM sessions WHERE token_hash = ?');
  const removeForUser = db.prepare('DELETE FROM sessions WHERE user_id = ?');
  const removeExpired = db.prepare('DELETE FROM sessions WHERE expires_at <= ?');

  const cookieOptions = (req) => ({ httpOnly: true, sameSite: 'lax', secure: req.secure, path: '/' });

  return {
    start(req, res, userId) {
      removeExpired.run(Date.now());
      const token = randomBytes(32).toString('base64url');
      insert.run(hashToken(token), userId, Date.now() + SESSION_MS);
      res.cookie(COOKIE, token, { ...cookieOptions(req), maxAge: SESSION_MS });
    },
    user(req) {
      const token = readToken(req);
      return token ? find.get(hashToken(token), Date.now()) : undefined;
    },
    end(req, res) {
      const token = readToken(req);
      if (token) remove.run(hashToken(token));
      res.clearCookie(COOKIE, cookieOptions(req));
    },
    endAll: (userId) => removeForUser.run(userId),
  };
}
