// 逐站 Service Worker —— 壳缓存（网络优先，离线回退缓存）
// 仅 https / localhost 下生效（iOS PWA 离线需要）
const CACHE = 'travel-shell-v9.2.17';
const SHELL = [
  './pwa-notice.js',
  './', './index.html', './style.css', './v7.css', './app.js', './core.js', './bootstrap.js', './ai-client.js', './map.js', './store.js',
  './data.js', './kb-data.js', './build.js', './v7-icons.js', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './leaflet.js', './leaflet.css', './manifest.webmanifest', './fonts/noto-serif.css', './fonts/lxgw.css',
  './vendor/manifest.json',
  './vendor/tesseract.js/dist/tesseract.min.js', './vendor/tesseract.js/dist/worker.min.js',
  './vendor/tesseract.js-core/tesseract-core-lstm.wasm', './vendor/tesseract.js-core/tesseract-core-lstm.wasm.js',
  './vendor/chi_sim/4.0.0_best_int/chi_sim.traineddata.gz',
  './vendor/pdfjs-dist/legacy/build/pdf.mjs', './vendor/pdfjs-dist/legacy/build/pdf.worker.mjs',
  './vendor/mammoth/mammoth.browser.min.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => Promise.allSettled(SHELL.map((u) => cache.add(u)))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 外部瓦片走 IndexedDB 缓存，不进 SW
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
