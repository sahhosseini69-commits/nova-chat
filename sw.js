const CACHE_NAME = 'nova-chat-v23';
const APP_SHELL_ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) =>
                Promise.allSettled(
                    APP_SHELL_ASSETS.map((asset) =>
                        cache.add(new Request(asset, { cache: 'reload' }))
                    )
                )
            )
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) =>
                Promise.all(
                    cacheNames
                        .filter((name) => name !== CACHE_NAME)
                        .map((name) => caches.delete(name))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then((networkResponse) => {
                if (
                    networkResponse &&
                    networkResponse.status === 200 &&
                    networkResponse.type === 'basic'
                ) {
                    const responseCopy = networkResponse.clone();
                    caches.open(CACHE_NAME)
                        .then((cache) => cache.put(request, responseCopy))
                        .catch(() => {});
                }
                return networkResponse;
            })
            .catch(async () => {
                const cachedResponse = await caches.match(request);
                if (cachedResponse) {
                    return cachedResponse;
                }

                if (request.mode === 'navigate') {
                    const fallbackPage =
                        (await caches.match('./index.html')) ||
                        (await caches.match('./'));
                    if (fallbackPage) return fallbackPage;
                }

                return new Response('اتصال اینترنت برقرار نیست و نسخه ذخیره‌شده این بخش موجود نیست.', {
                    status: 503,
                    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                });
            })
    );
});

self.addEventListener('push', (event) => {
    let data = {};
    try {
        data = event.data ? event.data.json() : {};
    } catch (_) {
        data = { notification: { title: 'نوا چت', body: event.data ? event.data.text() : 'پیام جدید' } };
    }

    const notif = data.notification || {};
    const title = notif.title || 'نوا چت';
    const options = {
        body: notif.body || 'پیام جدید دریافت شد',
        icon: notif.icon || 'https://cdn-icons-png.flaticon.com/512/1041/1041916.png',
        badge: notif.badge || 'https://cdn-icons-png.flaticon.com/512/1041/1041916.png',
        tag: notif.tag || 'nova-chat',
        renotify: true,
        dir: 'rtl',
        lang: 'fa'
    };

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            const isAppFocused = clientList.some((c) => c.focused || c.visibilityState === 'visible');
            if (isAppFocused) return;
            return self.registration.showNotification(title, options);
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if ('focus' in client) return client.focus();
            }
            if (clients.openWindow) return clients.openWindow('./');
        })
    );
});