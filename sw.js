/*
 * 離線用的 service worker（只在正式版、https 或 localhost 底下註冊）。
 * - 網頁本體：每次先問伺服器，問不到才用存下來的 → 有新版就會拿到，不用手動改版本號
 * - 車殼模型（/models/）：也先問伺服器。檔名沒有版本號，先用舊的會配上新的程式
 * - 其他檔案（/assets/ 檔名帶版本號、圖示）：先給存下來的，同時在背景更新
 * - 第一次打開就要能離線：安裝時先把網頁本體與它用到的打包檔存起來；
 *   網頁開好後也會把它實際載入過的檔案（例如車殼模型）告訴這裡，一起存
 * 只處理同一個網站的 GET；字型等外部資源不管（離線時退回系統字型）。
 */
const CACHE = 'jdmg-v1';

/** 從網頁本體找出它引用的打包檔 */
function assetsIn(html) {
  return [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
}

/** 只存「真的是這種檔案」的成功回應：錯誤頁、或伺服器拿首頁頂替不存在的檔案，都不能存 */
function storable(req, res) {
  if (!res.ok) return false;
  const type = res.headers.get('content-type') || '';
  return req.mode === 'navigate' || !type.includes('text/html');
}

async function precache() {
  const cache = await caches.open(CACHE);
  const res = await fetch('/', { cache: 'no-cache' });
  if (!res.ok) return;
  const html = await res.clone().text();
  await cache.put('/', res);
  await cache.addAll(['/manifest.webmanifest', '/icons/icon-192.png', ...assetsIn(html)]);
}

/** 換版後，舊版的打包檔留著只是佔空間：網頁本體沒引用的 /assets/ 都刪掉 */
async function prune(html) {
  const keep = new Set(assetsIn(html));
  const cache = await caches.open(CACHE);
  for (const req of await cache.keys()) {
    const path = new URL(req.url).pathname;
    if (path.startsWith('/assets/') && !keep.has(path)) await cache.delete(req);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// 網頁告訴我們它載入過哪些檔案（第一次打開時，那些檔案是在這裡接手之前下載的）
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'cache-these' || !Array.isArray(event.data.urls)) return;
  const urls = event.data.urls.filter((u) => {
    try {
      return new URL(u, self.location.href).origin === self.location.origin;
    } catch {
      return false;
    }
  });
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        urls.map((u) =>
          cache.match(u).then((hit) =>
            hit
              ? null
              : fetch(u)
                  .then((res) => (storable(new Request(u), res) ? cache.put(u, res) : null))
                  .catch(() => null),
          ),
        ),
      ),
    ),
  );
});

function networkFirst(req, key) {
  return fetch(req)
    .then((res) => {
      if (storable(req, res)) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(key, copy));
      }
      return res;
    })
    .catch(() => caches.match(key).then((r) => r || Response.error()));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || req.headers.has('range')) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      networkFirst(req, '/').then((res) => {
        if (res.ok) res.clone().text().then(prune).catch(() => {});
        return res;
      }),
    );
    return;
  }

  if (url.pathname.startsWith('/models/')) {
    event.respondWith(networkFirst(req, req));
    return;
  }

  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(req).then((cached) => {
        const fresh = fetch(req)
          .then((res) => {
            if (storable(req, res)) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached || Response.error());
        return cached || fresh;
      }),
    ),
  );
});
