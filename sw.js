const CACHE = "see4me-v42";
// Only the tiny shell is precached. Everything else (face/Tesseract models,
// TF.js libraries, COCO weights) is cached at runtime on first use and then
// served cache-first, so first load no longer downloads ~13MB of models the
// user may never open, and repeat loads do not re-fetch big files.
const ASSETS = ["/index.html", "/manifest.json", "/icon.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    })()
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // The page itself is network-first: a redeploy is picked up on the next load,
  // and the cached copy still keeps the app working offline.
  const isDocument = e.request.mode === "navigate" || url.pathname === "/" || url.pathname.endsWith("/index.html");
  if (isDocument) {
    e.respondWith(
      fetch(e.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put("/index.html", clone)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(e.request).then((r) => r || caches.match("/index.html")))
    );
    return;
  }
  // Everything else: cache-first. On a hit we return immediately without any
  // network request (the previous version always re-fetched, which made repeat
  // loads slow). On a miss we fetch once and store the response for next time.
  e.respondWith(
    (async () => {
      const cached = await caches.match(e.request);
      if (cached) return cached;
      const res = await fetch(e.request);
      if (res && (res.status === 200 || res.type === "opaque")) {
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
      }
      return res;
    })()
  );
});
