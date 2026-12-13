/**
 * ============================================================================
 * GESTOR JARVIS PWA — SERVICE WORKER OFFLINE-FIRST (sw.js)
 * Pre-caché de interfaz, librerías Excel/UI y soporte total sin conexión
 * ============================================================================
 */

const CACHE_VERSION = 'jarvis-hud-pwa-v3.1.0';
const STATIC_CACHE = `static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `runtime-${CACHE_VERSION}`;

// Archivos locales en la raíz del repositorio GitHub
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

// Librerías externas necesarias para que Excel y el diseño funcionen offline
const EXTERNAL_ASSETS = [
  'https://cdn.tailwindcss.com',
  'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700;800&family=Rajdhani:wght@600;700&display=swap'
];

// 1. INSTALACIÓN: Guarda en caché los archivos principales inmediatamente
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(async (cache) => {
        await cache.addAll(CORE_ASSETS);
        await Promise.allSettled(
          EXTERNAL_ASSETS.map((url) =>
            fetch(url, { mode: 'no-cors' })
              .then((response) => cache.put(url, response))
              .catch(() => null)
          )
        );
      })
      .then(() => self.skipWaiting())
  );
});

// 2. ACTIVACIÓN: Elimina versiones antiguas de caché al actualizar en GitHub
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== STATIC_CACHE && key !== RUNTIME_CACHE)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

// 3. INTERCEPTOR DE RED: Network-First para navegación y Stale-While-Revalidate para recursos
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Ignorar peticiones POST (sincronización Google Sheets) y esquemas no HTTP
  if (request.method !== 'GET' || !request.url.startsWith('http')) {
    return;
  }

  // Navegación HTML principal: intenta red para obtener actualizaciones, cae a caché si no hay señal
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          const copy = networkResponse.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          return networkResponse;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Recursos estáticos, fuentes y CDNs: responde rápido desde caché y actualiza en segundo plano
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
            const copy = networkResponse.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});