/// <reference lib="webworker" />

import { clientsClaim } from 'workbox-core';
import { ExpirationPlugin } from 'workbox-expiration';
import { cleanupOutdatedCaches, matchPrecache, precacheAndRoute } from 'workbox-precaching';
import type { PrecacheEntry } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkFirst, NetworkOnly } from 'workbox-strategies';

declare let self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<string | PrecacheEntry>;
};

self.skipWaiting();
clientsClaim();

const navigationHandler = new NetworkFirst({
  cacheName: 'chatpro-navigation-v1',
  networkTimeoutSeconds: 3,
  plugins: [
    new ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 24 * 60 * 60,
    }),
    {
      handlerDidError: async () => (
        (await matchPrecache('/offline.html')) ??
        new Response("You're offline - retrying...", {
          status: 503,
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        })
      ),
    },
  ],
});

registerRoute(
  ({ request }) => request.mode === 'navigate',
  navigationHandler,
);

// Chat data is private and must never be served from a stale browser cache.
registerRoute(
  ({ url }) => url.origin === 'https://firestore.googleapis.com',
  new NetworkOnly(),
  'GET',
);

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

registerRoute(
  ({ request }) => ['script', 'style', 'image', 'font'].includes(request.destination),
  new CacheFirst({
    cacheName: 'chatpro-static-v1',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 30 * 24 * 60 * 60,
      }),
    ],
  }),
);
