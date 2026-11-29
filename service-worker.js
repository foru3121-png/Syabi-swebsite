// Minimal PWA service worker. It does not cache pages or Firebase/private data.
self.addEventListener('install', event => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
