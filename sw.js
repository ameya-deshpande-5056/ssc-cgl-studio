/* SSC CGL 2027 AIR-1 Studio — Lightweight Offline Cache Service Worker */
const CACHE_NAME = "ssc-cgl-studio-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./assets/styles.css",
  "./assets/monitor.js",
  "./assets/persistence.js",
  "./assets/revision.js",
  "./assets/visual_lab.js",
  "./assets/exam_engine.js",
  "./assets/analytics.js",
  "./assets/dashboard.js",
  "./assets/navigation.js",
  "./assets/app.js",
  "./data/syllabus.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached)
    )
  );
});
