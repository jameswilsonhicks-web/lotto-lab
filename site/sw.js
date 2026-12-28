
const BASE = "/lotto-lab";
const STATIC = "ll-static-v1", LIVE = "ll-live-v1", BUILD = "my7d685q";
const SHELL = [BASE + "/", BASE + "/manifest.json", BASE + "/apple-touch-icon.png"];
// Every screen's code and every font and image, saved on install so screens you haven't opened yet work offline too.
const FILES = ["/lotto-lab/_expo/static/js/web/[date]-284df4e31c74bb3d41f3f52d5afa63db.js","/lotto-lab/_expo/static/js/web/[id]-45348b24f1458fd57824472bccf37753.js","/lotto-lab/_expo/static/js/web/[id]-58e87a2501107a4008aa7519dfd0baf0.js","/lotto-lab/_expo/static/js/web/__common-407a431d935438b7c7c7f9b49c1cb910.js","/lotto-lab/_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","/lotto-lab/_expo/static/js/web/_layout-c21fef9a5d3144fdea93c519ab179b6e.js","/lotto-lab/_expo/static/js/web/_layout-c8f482b3d5e8e4e497598b69baaa38f0.js","/lotto-lab/_expo/static/js/web/about-b7655d1cc123f55e20a192540d87be45.js","/lotto-lab/_expo/static/js/web/budget-d123a97f8a55bed11172363c274377d1.js","/lotto-lab/_expo/static/js/web/challenges-d9a4f6b3cf40c6c3dcc7fb162aa1a6a3.js","/lotto-lab/_expo/static/js/web/contact-f6bc68afcaaaca9d38a1073ccfe186a2.js","/lotto-lab/_expo/static/js/web/entry-3713581c976f6011721dc75ed8b6e6be.js","/lotto-lab/_expo/static/js/web/inbox-6ce4c7b79c68f3339c20b0514bc88394.js","/lotto-lab/_expo/static/js/web/index-d233647a04e49ffd5df5125b6bb5aeaa.js","/lotto-lab/_expo/static/js/web/join-e6ed1753de04b821d86ffa0f5b990e78.js","/lotto-lab/_expo/static/js/web/leaders-e1bdcb849841fac84a95af1a9f5e1150.js","/lotto-lab/_expo/static/js/web/new-d5606a11b01398e98477061d8d2f1be3.js","/lotto-lab/_expo/static/js/web/pool-27a8f5220b5a2fb455c946a123f8c334.js","/lotto-lab/_expo/static/js/web/randomness-bd2844b80c5f0a07354003682f8559d7.js","/lotto-lab/_expo/static/js/web/results-44733ebe9869614c63f02dbad1cb82bf.js","/lotto-lab/_expo/static/js/web/systems-f91ce041a6a3cc343c417630dc87ab05.js","/lotto-lab/_expo/static/js/web/tools-06453cf7c78f5e39455c7716239137cb.js","/lotto-lab/_expo/static/js/web/wheel-a7ad6c3e4419154b63dfc0fd3043e4c2.js","/lotto-lab/_expo/static/js/web/wrapped-846a3b676c828554c81873233909e5d1.js","/lotto-lab/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/lotto-lab/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/lotto-lab/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/lotto-lab/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/lotto-lab/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/lotto-lab/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/lotto-lab/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
