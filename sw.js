
const BASE = "/lotto-lab";
const STATIC = "ll-static-v1", LIVE = "ll-live-v1", BUILD = "mx7j2wch";
const SHELL = [BASE + "/", BASE + "/manifest.json", BASE + "/apple-touch-icon.png"];
// Every screen's code and every font and image, saved on install so screens you haven't opened yet work offline too.
const FILES = ["/lotto-lab/_expo/static/js/web/[date]-c5816696600fe16f0bbf53b981d38641.js","/lotto-lab/_expo/static/js/web/[id]-4b0dc95f65def42c934b56aba51e4ac5.js","/lotto-lab/_expo/static/js/web/[id]-cc68c5979be654eaa155b52f61e3c877.js","/lotto-lab/_expo/static/js/web/__common-8b590da3f86612498e3129e4d3dd5348.js","/lotto-lab/_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","/lotto-lab/_expo/static/js/web/_layout-612ebcd356c42d660a4cdb56bc19aeb9.js","/lotto-lab/_expo/static/js/web/_layout-f74a75c221fc54317a5dfc415faed9d4.js","/lotto-lab/_expo/static/js/web/about-29ddae8287135446e683148ccfcf8ec3.js","/lotto-lab/_expo/static/js/web/budget-84380305384af66863b0620e44675f30.js","/lotto-lab/_expo/static/js/web/contact-af13fd736713da65dd24693daab08285.js","/lotto-lab/_expo/static/js/web/entry-151a3fb5d013ba8c9a1d1d10c3ade223.js","/lotto-lab/_expo/static/js/web/inbox-1fc8b4bc8593bb1b315b7fb8653c5026.js","/lotto-lab/_expo/static/js/web/index-cb5733732d8eee0405a713d062817880.js","/lotto-lab/_expo/static/js/web/leaders-39a307e209f47af9ec9487df6cdf420d.js","/lotto-lab/_expo/static/js/web/new-b7a636a0f3e07cde84b68d6fa6a0783f.js","/lotto-lab/_expo/static/js/web/pool-f021024fac8b7bca6a2bd1bcd87956c1.js","/lotto-lab/_expo/static/js/web/randomness-04abb60d1ea54fb51ec96b9545dc3530.js","/lotto-lab/_expo/static/js/web/results-0691664f265630dd2431c73415e862c2.js","/lotto-lab/_expo/static/js/web/systems-d4cc87af1f1bed637cfff5c54b42790d.js","/lotto-lab/_expo/static/js/web/tools-9c0b6375fa87015cb602435a701133f7.js","/lotto-lab/_expo/static/js/web/wheel-5e7f4078806cf583d2366e9d1ceb90f0.js","/lotto-lab/_expo/static/js/web/wrapped-c715077cc39845ca8692e4cb79d2c5f4.js","/lotto-lab/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/lotto-lab/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/lotto-lab/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/lotto-lab/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/lotto-lab/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/lotto-lab/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/lotto-lab/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
