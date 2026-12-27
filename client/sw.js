// Keeps a copy of the app on the device, so it opens at once and without a
// connection. The build fills in the three constants (see vite.config.js).
// Accounts and answers are not handled here: see src/sync.js.
const VERSION = '__VERSION__';
const FILES = __FILES__;
const ENTRY = '__ENTRY__';

const PREFIX = 'offbyone-';
const CACHE = PREFIX + VERSION;

async function install() {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' })));
  // During a deploy the old server can still answer. Don't pair its page with
  // the new files; failing here makes the browser try again later.
  const page = await (await cache.match('/')).text();
  if (!page.includes(ENTRY)) throw new Error('The page and its files are from different versions.');
  await self.skipWaiting();
}

async function activate() {
  const names = await caches.keys();
  await Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n)));
  await self.clients.claim();
}

async function respond(request) {
  const cache = await caches.open(CACHE);
  // Every page of the app is the same file.
  const saved = await cache.match(request.mode === 'navigate' ? '/' : request);
  return saved ?? fetch(request);
}

self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('activate', (e) => e.waitUntil(activate()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  e.respondWith(respond(e.request));
});
