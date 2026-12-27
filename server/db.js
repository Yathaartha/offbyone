import { createClient } from '@libsql/client';

/** `url` is file:... for a local SQLite file, or libsql://... for a hosted Turso database. */
export async function openDb(url, authToken) {
  const client = createClient({ url, authToken });
  await client.executeMultiple(`
    CREATE TABLE IF NOT EXISTS users (
      id         INTEGER PRIMARY KEY,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      password   TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id    INTEGER NOT NULL REFERENCES users(id),
      expires_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
    CREATE TABLE IF NOT EXISTS reviews (
      user_id INTEGER NOT NULL REFERENCES users(id),
      id      TEXT NOT NULL,
      card_id TEXT NOT NULL,
      choice  INTEGER,
      outcome TEXT NOT NULL CHECK (outcome IN ('correct', 'wrong', 'guessed')),
      at      INTEGER NOT NULL,
      day     TEXT NOT NULL,
      PRIMARY KEY (user_id, id)
    );
    CREATE INDEX IF NOT EXISTS reviews_user_at ON reviews(user_id, at);
  `);
  return {
    get: async (sql, ...args) => (await client.execute({ sql, args })).rows[0],
    all: async (sql, ...args) => (await client.execute({ sql, args })).rows,
    run: async (sql, ...args) => void (await client.execute({ sql, args })),
    /** Runs [sql, ...args] statements in one transaction: all of them or none. */
    batch: async (statements) => {
      if (statements.length) await client.batch(statements.map(([sql, ...args]) => ({ sql, args })), 'write');
    },
    close: () => client.close(),
  };
}
