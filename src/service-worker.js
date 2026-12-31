// Keeps a copy of the whole game on the device so it opens without internet.
// The build fills in the placeholders; see `offline` in vite.config.ts.
const VERSION = '__VERSION__';
const FILES = ['__FILES__'];
// Recordings are big, so each is kept the first time it's heard, and stays through
// updates. Without one the game plays the tune itself.
const MUSIC_FILES = ['__MUSIC__'];

const PREFIX = 'dress-up-dolls-';
const CACHE = PREFIX + VERSION;
const MUSIC = PREFIX + 'music';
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
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE && k !== MUSIC).map((k) => caches.delete(k))),
      )
      .then(tidyMusic)
      .then(() => self.clients.claim()),
  );
});

/** Let go of recordings the game no longer uses. */
async function tidyMusic() {
  const music = await caches.open(MUSIC);
  const used = MUSIC_FILES.map((url) => new URL(url, self.location).href);
  await Promise.all((await music.keys()).filter((r) => !used.includes(r.url)).map((r) => music.delete(r)));
}

/** The saved recording, or fetch it and save it. */
async function openMusic(request) {
  const music = await caches.open(MUSIC);
  const saved = await music.match(request.url);
  if (saved) return saved;
  const fresh = await fetch(request);
  if (fresh.ok) await music.put(request.url, fresh.clone()).catch(() => {});
  return fresh;
}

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
      : request.url.endsWith('.mp3')
        ? openMusic(request)
        : caches.match(request).then((saved) => saved ?? fetch(request)),
  );
});
