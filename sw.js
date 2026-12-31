const CACHE_NAME = "islam-khattab-profile-v29";
const CORE_ASSETS = [
    "./",
    "./index.html",
    "./projects.html",
    "./about.html",
    "./contact.html",
    "./offline.html",
    "./style.css",
    "./assets/css/pages.css",
    "./script.js",
    "./assets/js/projects.js",
    "./assets/data/projects-data.js",
    "./manifest.webmanifest",
    "./assets/fonts/inter-latin-var.woff2",
    "./assets/fonts/inter-latin-ext-var.woff2",
    "./assets/fonts/plex-arabic-400.woff2",
    "./assets/fonts/plex-arabic-500.woff2",
    "./assets/fonts/plex-arabic-600.woff2",
    "./assets/fonts/plex-arabic-700.woff2"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request)
                .then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
                    return res;
                })
                .catch(() => caches.match(event.request).then((m) => m || caches.match("./offline.html")))
        );
        return;
    }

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
