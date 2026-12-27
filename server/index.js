import { createServer } from 'node:http';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import express from 'express';
import { createApp } from './app.js';
import { openDb } from './db.js';

const root = join(import.meta.dirname, '..');
const dev = process.argv.includes('--dev');
const port = Number(process.env.PORT ?? 5180);

let dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  // Render's free servers wipe their files on every restart, accounts included.
  if (process.env.RENDER) {
    console.error('Set DATABASE_URL and DATABASE_TOKEN. Files on this server do not survive a restart.');
    process.exit(1);
  }
  mkdirSync(join(root, 'data'), { recursive: true });
  dbUrl = pathToFileURL(join(root, 'data', 'app.db')).href;
}
const db = await openDb(dbUrl, process.env.DATABASE_TOKEN);
const app = createApp(db, {
  dev,
  trustProxy: process.env.TRUST_PROXY === '1',
  ipHeader: process.env.CLIENT_IP_HEADER,
});
const server = createServer(app);

if (dev) {
  // If this browser has the built app saved from this address, clear it, or it
  // would be shown instead of the code you're editing.
  app.get('/sw.js', (req, res) => {
    res.type('js').send(`
      self.addEventListener('install', () => self.skipWaiting());
      self.addEventListener('activate', (e) => e.waitUntil((async () => {
        for (const name of await caches.keys()) if (name.startsWith('offbyone-')) await caches.delete(name);
        await self.registration.unregister();
        for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
      })()));
    `);
  });
  const { createServer: createVite } = await import('vite');
  const vite = await createVite({
    root: join(root, 'client'),
    server: { middlewareMode: true, hmr: { server } },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const dist = join(root, 'dist');
  if (!existsSync(dist)) {
    console.error('No build found. Run "npm run build" first, or "npm run dev" for development.');
    process.exit(1);
  }
  app.use('/assets', express.static(join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
  // A missing file must be a 404, not the page below, or a browser could keep the page as a script.
  app.use('/assets', (req, res) => res.sendStatus(404));
  app.use(express.static(dist));
  app.get('/{*path}', (req, res) => res.sendFile('index.html', { root: dist }));
}

server.listen(port, () => console.log(`Off by One is running at http://localhost:${port}`));
