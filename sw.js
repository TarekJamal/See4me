const CACHE = "see4me-v29";
const ASSETS = ["/index.html", "/manifest.json", "/icon.svg", "/face-api.js"];
// Face models are precached in the background so face recognition also works offline.
const MODEL_FILES = [
  "/models/tiny_face_detector_model-weights_manifest.json",
  "/models/tiny_face_detector_model-shard1",
  "/models/face_landmark_68_model-weights_manifest.json",
  "/models/face_landmark_68_model-shard1",
  "/models/age_gender_model-weights_manifest.json",
  "/models/age_gender_model-shard1",
  "/models/face_recognition_model-weights_manifest.json",
  "/models/face_recognition_model-shard1",
  "/models/face_recognition_model-shard2",
  "/models/ssd_mobilenetv1_model-weights_manifest.json",
  "/models/ssd_mobilenetv1_model.bin",
  "/tessdata/ara.traineddata.gz",
  "/tessdata/eng.traineddata.gz",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      // Fire and forget: do not block activation on the model download.
      caches.open(CACHE).then((c) => c.addAll(MODEL_FILES)).catch(() => {});
    })()
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const net = fetch(e.request).then((res) => {
        // Cache same-origin and cross-origin (incl. TF.js model weights) responses
        if (res && (res.status === 200 || res.type === "opaque")) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
