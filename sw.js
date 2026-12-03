/* Offline support. Network first, so a new version shows on the first reload (not the second);
   the saved copy is used when offline or when the network takes longer than 4 seconds.
   Whenever you upload new files: change CACHE here AND the ?v= number on app.js and style.css in index.html
   (same number), so browsers that kept the old files in memory fetch the new ones. */
const CACHE = "planner-v22";
const SHELL = [
  "./", "./index.html", "./style.css", "./app.js", "./manifest.json",
  "./icon.svg", "./icon-192.png", "./icon-180.png",
  "./fonts/bricolage-grotesque.woff2", "./fonts/plus-jakarta-sans.woff2"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const saved = () => caches.match(req, { ignoreSearch: true });
  // Pages cannot be re-built with options; other files skip the browser's 10-minute HTTP cache.
  const net = fetch(req.mode === "navigate" ? req : new Request(req, { cache: "no-cache" })).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  });
  e.respondWith(new Promise((resolve) => {
    let done = false;
    const finish = (r) => { if (!done && r) { done = true; resolve(r); } };
    const timer = setTimeout(() => saved().then(finish), 4000);   // slow network: saved copy (download goes on)
    net.then((res) => { clearTimeout(timer); finish(res); }).catch(() => {
      clearTimeout(timer);
      saved().then((hit) => hit || caches.match("./index.html")).then((r) => finish(r || Response.error()));
    });
  }));
});
