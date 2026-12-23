const CACHE_NAME = 'gestao-cump-shell-v2';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './sw.js',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
  './robots.txt',
  './404.html'
];
const CDN = [
  'https://cdn.tailwindcss.com',
  'https://cdn.tailwindcss.com/3.4.17',
  'https://unpkg.com/lucide@latest',
  'https://unpkg.com/@phosphor-icons/web',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/thin/style.css',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/light/style.css',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/bold/style.css',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/fill/style.css',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/duotone/style.css',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/Phosphor.woff2',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/thin/Phosphor-Thin.woff2',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/light/Phosphor-Light.woff2',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/bold/Phosphor-Bold.woff2',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/fill/Phosphor-Fill.woff2',
  'https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/duotone/Phosphor-Duotone.woff2'
];
const CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'unpkg.com',
  'cdnjs.cloudflare.com',
  'cdn.jsdelivr.net'
];

async function cacheUrl(cache, url) {
  try {
    const corsRes = await fetch(url, { mode: 'cors', credentials: 'omit', redirect: 'follow' });
    if (corsRes && corsRes.ok) {
      await cache.put(url, corsRes.clone());
      return;
    }
  } catch (err) {}
  try {
    const opaqueRes = await fetch(url, { mode: 'no-cors', credentials: 'omit', redirect: 'follow' });
    if (opaqueRes) await cache.put(url, opaqueRes);
  } catch (err) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL);
    await Promise.all(CDN.map((url) => cacheUrl(cache, url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isCacheableUrl(url) {
  return url.origin === self.location.origin || CDN_HOSTS.includes(url.hostname);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        const cache = await caches.open(CACHE_NAME);
        cache.put('./index.html', fresh.clone());
        return fresh;
      } catch (err) {
        const cached = await caches.match('./index.html') || await caches.match('./');
        return cached || Response.error();
      }
    })());
    return;
  }

  if (!isCacheableUrl(url)) return;

  event.respondWith((async () => {
    const cached = await caches.match(request) || await caches.match(url.href);
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh && (fresh.ok || fresh.type === 'opaque')) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, fresh.clone());
      }
      return fresh;
    } catch (err) {
      return cached || Response.error();
    }
  })());
});
