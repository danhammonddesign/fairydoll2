// Keeps a copy of the whole game on the device so it opens without internet.
// The build fills in the two placeholders; see `offline` in vite.config.ts.
const VERSION = '__VERSION__';
const FILES = ['__FILES__'];

const PREFIX = 'dress-up-dolls-';
const CACHE = PREFIX + VERSION;
/** On a bad connection, stop waiting and open the saved copy. */
const PATIENCE_MS = 3000;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/** The newest page when there's a connection, otherwise the saved one. */
async function openPage(request) {
  const saved = await caches.match('./');
  if (!saved) return fetch(request);
  const giveUp = new Promise((resolve) => setTimeout(resolve, PATIENCE_MS, saved));
  // `no-cache` asks the site itself; the browser would reuse a page for 10 minutes.
  const fresh = fetch(request, { cache: 'no-cache' })
    .then((res) => (res.ok ? res : saved))
    .catch(() => saved);
  return Promise.race([fresh, giveUp]);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    request.mode === 'navigate'
      ? openPage(request)
      : caches.match(request).then((saved) => saved ?? fetch(request)),
  );
});
