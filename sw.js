const CACHE_NAME = 'gradientgen-v2';
const ASSETS = [
    '/',
    '/index.html',
    '/manifest.json',
    '/og-image.svg',
    '/favicon.svg',
    '/favicon.png',
    '/llms.txt',
    '/llms-full.txt',
    '/pages/vs-cssgradient.html',
    '/pages/vs-uigradients.html',
    '/pages/gradient-generator-for-web-design.html',
    '/pages/how-to-create-css-gradients.html',
    '/pages/best-free-gradient-generator-2026.html'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then(cached => cached || fetch(e.request))
    );
});
