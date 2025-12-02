const CACHE_NAME = 'babybliss-cache-v1';
const STATIC_FILES = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  // ...other icons and essential assets
];

self.addEventListener('install', (event: any) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_FILES))
  );
});

self.addEventListener('activate', (event: any) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    )
  );
});

self.addEventListener('fetch', (event: any) => {
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).catch(() => caches.match('/'))
    )
  );
});

self.addEventListener('push', (event: any) => {
  let data = {};
  if (event.data) {
    data = event.data.json();
  }
  self.registration.showNotification(data.title || 'BabyBliss', {
    body: data.body || 'New message',
    icon: '/icons/icon-192.png',
    data: {
      url: data.url || '/',
    },
  });
});

self.addEventListener('notificationclick', (event: any) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  );
});
