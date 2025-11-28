const cacheName = 'typing-master-v1';
const filesToCache = [
  '/Typing-Master/',
  '/Typing-Master/index.html',
  '/Typing-Master/style.css',
  '/Typing-Master/script.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(filesToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});