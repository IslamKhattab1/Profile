const CACHE_NAME = "islam-khattab-profile-v45";
const CORE_ASSETS = [
    "./",
    "./index.html",
    "./projects.html",
    "./about.html",
    "./contact.html",
    "./work.html",
    "./services.html",
    "./offline.html",
    "./style.css",
    "./assets/css/pages.css",
    "./script.js",
    "./assets/js/projects.js",
    "./assets/data/projects-data.js",
    "./assets/data/portfolio-data.js",
    "./assets/js/portfolio.js",
    "./assets/css/portfolio.css",
    "./images/islam-khattab-dark.jpg",
    "./images/islam-khattab-light.jpg",
    "./assets/vendor/aos.css",
    "./assets/vendor/fontawesome/css/all.min.css",
    "./assets/vendor/fontawesome/webfonts/fa-solid-900.woff2",
    "./assets/vendor/fontawesome/webfonts/fa-brands-400.woff2",
    "./assets/vendor/fontawesome/webfonts/fa-regular-400.woff2",
    "./assets/vendor/aos.js",
    "./assets/vendor/particles.min.js",
    "./manifest.webmanifest",
    "./assets/fonts/inter-latin-var.woff2",
    "./assets/fonts/inter-latin-ext-var.woff2",
    "./assets/fonts/plex-arabic-400.woff2",
    "./assets/fonts/plex-arabic-500.woff2",
    "./assets/fonts/plex-arabic-600.woff2",
    "./assets/fonts/plex-arabic-700.woff2"
];

// A new worker installs, skips the waiting phase and claims open pages, so a
// visitor holding an older copy is moved onto the new one without a hard reload.
self.addEventListener("install", (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
    );
});

// Activation drops every cache from an earlier version.
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    const path = url.pathname;
    const isFresh = event.request.mode === "navigate" ||
        path.endsWith(".html") || path.endsWith(".css") || path.endsWith(".js") ||
        path.endsWith(".webmanifest") || path.endsWith("/");

    // Pages, styles and scripts: network first, cache only as an offline fallback
    if (isFresh) {
        event.respondWith(
            fetch(event.request)
                .then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
                    return res;
                })
                .catch(() => caches.match(event.request).then((m) => m ||
                    (event.request.mode === "navigate" ? caches.match("./offline.html") : undefined)))
        );
        return;
    }

    // Fonts and images: cache first
    event.respondWith(
        caches.match(event.request).then((cached) =>
            cached || fetch(event.request).then((res) => {
                const copy = res.clone();
                caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
                return res;
            })
        )
    );
});
