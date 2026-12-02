
const BASE = "/lotto-lab";
const STATIC = "ll-static-v1", LIVE = "ll-live-v1", BUILD = "mx5z2rfr";
const SHELL = [BASE + "/", BASE + "/manifest.json", BASE + "/apple-touch-icon.png"];
// Every screen's code and every font and image, saved on install so screens you haven't opened yet work offline too.
const FILES = ["/lotto-lab/_expo/static/js/web/[date]-067f94b45b8fd968e9206692b6ab099f.js","/lotto-lab/_expo/static/js/web/[id]-2db61ecf4b72a68fc2a9d67f6fc2aa1f.js","/lotto-lab/_expo/static/js/web/__common-859e7db013d56c3cc336e8bf16d8e826.js","/lotto-lab/_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","/lotto-lab/_expo/static/js/web/_layout-789349e4ed487508a62e589260adebd2.js","/lotto-lab/_expo/static/js/web/_layout-b46b7b40b188f0be14ed5076d4b3666a.js","/lotto-lab/_expo/static/js/web/about-c238194f1d907f0c75165314da8bc825.js","/lotto-lab/_expo/static/js/web/budget-e01fef45e380c6ed4c43e5d0bf8a8655.js","/lotto-lab/_expo/static/js/web/contact-804045c51f572db563daf3f7a378d2c5.js","/lotto-lab/_expo/static/js/web/entry-2b57272337a28f9e523d09e4a790743c.js","/lotto-lab/_expo/static/js/web/inbox-52584325c9d2cbee3afb3a85eee23dcf.js","/lotto-lab/_expo/static/js/web/index-4a0af20d5d43e8f7d6d13686e225743a.js","/lotto-lab/_expo/static/js/web/leaders-0c91dd21cfcce54046f069139b506b3e.js","/lotto-lab/_expo/static/js/web/pool-49ff191168ad991806311e917e015bd1.js","/lotto-lab/_expo/static/js/web/randomness-b15bd0b07718494a000d396168ce5246.js","/lotto-lab/_expo/static/js/web/systems-45110d29fb5ca9ae5f481e2e32c439ed.js","/lotto-lab/_expo/static/js/web/tools-55d0d7f0a8728a40f959a100fa1fe5e1.js","/lotto-lab/_expo/static/js/web/wheel-c5c6892eb7c67a2cb1fc65e42fc93a16.js","/lotto-lab/_expo/static/js/web/wrapped-c866fa927b2434677a4aceacab937259.js","/lotto-lab/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/lotto-lab/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/lotto-lab/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/lotto-lab/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/lotto-lab/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/lotto-lab/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/lotto-lab/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    await caches.open(LIVE).then(c => c.addAll(SHELL)).catch(() => {});
    const c = await caches.open(STATIC);
    await Promise.all(FILES.map(async f => { if (!(await c.match(f))) { try { const r = await fetch(f); if (r.ok) await c.put(f, r); } catch {} } }));
  })());
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
const timeout = (ms) => new Promise((_, no) => setTimeout(() => no(new Error("slow")), ms));
async function networkFirst(req, key, wait) {
  const cache = await caches.open(LIVE);
  try {
    const res = await Promise.race([fetch(req), timeout(wait)]);
    if (res && (res.ok || res.status === 404)) cache.put(key || req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key || req, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}
async function cacheFirst(req) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === "navigate") { e.respondWith(networkFirst(req, BASE + "/", 4000)); return; }
  if (url.pathname.includes("/_expo/") || url.pathname.includes("/assets/")) { e.respondWith(cacheFirst(req)); return; }
  if (url.pathname.includes("/data/")) { e.respondWith(networkFirst(req, new Request(url.origin + url.pathname), 6000)); return; }
  e.respondWith(networkFirst(req, null, 6000));
});
