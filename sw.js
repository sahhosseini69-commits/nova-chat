const APP_VERSION = 110;
const CACHE_NAME = 'mirori-v110';
const APP_SHELL_ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json',
    './icon.png',
    './icon-192.png',
    './icon-maskable.png'
];

// لیست یکپارچه تغییرات نسخه‌ها (همه آپدیت‌های جدید یکجا در یک پیام به کاربر نمایش داده می‌شوند)
const MIRORI_RELEASES = [
    {
        v: 108,
        fa: 'همسان‌سازی سرعت و نرمی باز و بسته شدن «ساخت استوری» و «پروفایل من» با تنظیمات',
        en: 'Matched Story Creator and My Profile sheet animations with Settings'
    },
    {
        v: 109,
        fa: 'مرتب‌سازی آیکون اصلی برنامه و ظاهر مینیمال صفحه ورود',
        en: 'Streamlined app icon placement and minimal sign-in header'
    },
    {
        v: 110,
        fa: 'رفع کامل گیر کردن دکمه «آپدیت الان» و نمایش یکجای تمام آپدیت‌ها در یک پیام',
        en: 'Fixed Update Now button stall and bundled all updates into a single prompt'
    }
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => Promise.all(
                APP_SHELL_ASSETS.map((url) =>
                    fetch(new Request(url, { cache: 'reload' }))
                        .then((res) => {
                            if (res && res.ok) return cache.put(url, res);
                        })
                        .catch(() => {})
                )
            ))
            .catch(() => {})
    );
    // عمداً skipWaiting() خودکار صدا زده نمی‌شود تا پنجره «آپدیت جدید آماده است» داخل اپ نمایش داده شود
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('message', (event) => {
    const data = event.data;
    if (!data) return;

    if (data.type === 'SKIP_WAITING') {
        self.skipWaiting();
        return;
    }

    if (data.type === 'GET_UPDATE_INFO') {
        const payload = {
            type: 'UPDATE_INFO',
            version: APP_VERSION,
            cacheName: CACHE_NAME,
            releases: MIRORI_RELEASES
        };
        if (event.ports && event.ports[0]) {
            event.ports[0].postMessage(payload);
        } else if (event.source && typeof event.source.postMessage === 'function') {
            event.source.postMessage(payload);
        }
    }
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    // Network-first با دور زدن کش HTTP مرورگر برای فایل‌های اصلی
    if (req.mode === 'navigate' || /\.(html|js|css|json)$/i.test(url.pathname)) {
        const netReq = req.mode === 'navigate'
            ? new Request(url.origin + url.pathname, { cache: 'no-store' })
            : new Request(req, { cache: 'no-store' });

        event.respondWith(
            fetch(netReq)
                .catch(() => fetch(req))
                .then((res) => {
                    if (res && res.ok) {
                        const copy = res.clone();
                        const cacheKey = req.mode === 'navigate' ? './index.html' : req;
                        caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
                    }
                    return res;
                })
                .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
        );
        return;
    }

    // Cache-first برای آیکون‌ها و دارایی‌های ثابت
    event.respondWith(
        caches.match(req).then((cached) => {
            if (cached) return cached;
            return fetch(req).then((res) => {
                if (res && res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
                }
                return res;
            });
        })
    );
});

// پشتیبانی از نوتیفیکیشن پوش (FCM) در پس‌زمینه
self.addEventListener('push', (event) => {
    let data = {};
    try {
        data = event.data ? event.data.json() : {};
    } catch (_) {
        data = { notification: { title: 'Mirori', body: event.data ? event.data.text() : '' } };
    }

    const notif = data.notification || data.data || data;
    const title = notif.title || 'Mirori';
    const body = notif.body || 'پیام جدید دریافت شد';
    const tag = notif.tag || 'mirori-msg';

    event.waitUntil(
        self.registration.showNotification(title, {
            body,
            icon: './icon-192.png',
            badge: './icon-192.png',
            tag,
            renotify: true,
            data: { url: './' }
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url) || './';
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if ('focus' in client) {
                    return client.focus();
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(targetUrl);
            }
        })
    );
});
