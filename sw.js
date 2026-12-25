// Shri Krishna NX Orderbook — minimal service worker.
// Sirf Android Chrome install (one-click) ke liye hai.
// Koi caching NAHI: har request seedha network se jati hai,
// taaki app update aur order data hamesha fresh rahe, purana kabhi na atke.
self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    (async function () {
      // Purani koi cache ho to saaf kar do (hum cache banate hi nahi).
      try {
        var keys = await caches.keys();
        await Promise.all(keys.map(function (k) { return caches.delete(k); }));
      } catch (e) {}
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', function (event) {
  // Network-only passthrough: index.html, API, photo — sab fresh network se.
  event.respondWith(fetch(event.request));
});
