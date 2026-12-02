// Self-unregistering kill-switch service worker to clear stale SW registrations
// and cached chunks left behind by previous apps on the same origin.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      if ('caches' in self) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
      }

      const windowClients = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });

      await self.registration.unregister();

      await Promise.all(
        windowClients.map((client) => {
          if ('navigate' in client) {
            return client.navigate(client.url).catch(() => undefined);
          }
          return undefined;
        })
      );
    })()
  );
});
