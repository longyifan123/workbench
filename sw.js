// 极简离线缓存，使"添加到主屏幕"后可离线打开
// 策略：网络优先（更新立即生效），失败时回退缓存
const CACHE = "workbench-v6";
const FILES = ["/", "/index.html", "/style.css", "/app.js", "/manifest.json", "/icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
  // 新版本激活后，强制刷新已打开的页面，确保用户立即看到更新
  self.clients.matchAll().then(clients => clients.forEach(c => c.navigate(c.url)));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then(r => r || caches.match("/")))
  );
});
