// Minimal PWA service worker for Syabi's.com.
// It enables installability without caching live Firebase pages/data.
self.addEventListener('install', function (event) {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
