// Come `public/sw.js` di Cartellino: la pagina e i file del sito presi dalla rete quando c'è, dalla copia quando manca.
// Indirizzi relativi al posto del service worker, così vale sia alla radice del sito sia in una cartella (prove su Pages).
const CACHE = "cartellino-kotlin-shell-4";
const SHELL = ["./", "index.html", "feste.js", "misura.js", "cartellino.mjs", "cartellino.wasm", "cartellino.import-object.mjs", "cartellino.js-builtins.mjs", "skiko.mjs", "skiko.wasm", "js-joda.esm.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png",
  "composeResources/app.cartellino.ui.res/font/simboli.ttf", "composeResources/app.cartellino.ui.res/font/noto_emoji.ttf"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope).pathname;
  const path = url.pathname.startsWith(scope) ? url.pathname.slice(scope.length - 1) : url.pathname;
  if (path.endsWith("/dropbox.html") || path.endsWith("/google.html") || path.startsWith("/app/") || path.includes("/.netlify/functions/") || path.endsWith("/version.json") || path.endsWith(".apk")) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          const shell = await caches.match(new URL("index.html", self.registration.scope).href);
          if (shell) return shell;
        }
        return Response.error();
      }),
  );
});
