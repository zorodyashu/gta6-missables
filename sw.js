// Service worker: lets the installed app open with no connection.
// Strategy is network-first: online, every file comes fresh from the server (so ?v= updates
// still arrive right away) and a copy is saved; offline, the saved copy is served instead.
// Copies are stored without their ?v= query, so each file keeps one copy rather than one per version.

const CACHE = "gta6-tracker-v1";
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/css/style.css",
  "assets/js/app.js",
  "data/guide.js",
  "assets/img/icon.svg",
  "assets/img/icon-192.png",
];

const keyFor = (url) => { const u = new URL(url); u.search = ""; u.hash = ""; return u.href; };

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((p) =>
        fetch(p, { cache: "no-cache" }).then((r) => r.ok && c.put(keyFor(new URL(p, self.registration.scope)), r)).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") cache.put(keyFor(req.url), res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(keyFor(req.url));
      if (hit) return hit;
      if (req.mode === "navigate") {
        const shell = await cache.match(keyFor(new URL("index.html", self.registration.scope))) || await cache.match(keyFor(self.registration.scope));
        if (shell) return shell;
      }
      throw err;
    }
  })());
});
