const CACHE_NAME = "sensores-app-v1";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/css/index.css",
  "/js/app.js",
  "/register.html",
  "/login.html",

  "/ventanas/tema1.html",
  "/ventanas/tema1.css",
  "/ventanas/tema2.html",
  "/ventanas/tema2.css",
  "/ventanas/tema3.html",
  "/ventanas/tema3.css",
  "/ventanas/tema4.html",
  "/ventanas/tema4.css",
  "/ventanas/tema5.html",
  "/ventanas/tema5.css",
  "/ventanas/tema6.html",
  "/ventanas/tema6.css",

  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

// Instalar Service Worker
self.addEventListener("install", (event) => {
  console.log("Service Worker instalado");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activar y limpiar caches viejos
self.addEventListener("activate", (event) => {
  console.log("Service Worker activo");
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("Cache eliminada:", key);
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

// Interceptar peticiones
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedFile) => {
      return (
        cachedFile ||
        fetch(event.request).catch(() =>
          caches.match("/index.html")
        )
      );
    })
  );
});
