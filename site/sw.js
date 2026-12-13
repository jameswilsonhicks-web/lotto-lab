
const BASE = "/lotto-lab";
const STATIC = "ll-static-v1", LIVE = "ll-live-v1", BUILD = "mxlf0fyg";
const SHELL = [BASE + "/", BASE + "/manifest.json", BASE + "/apple-touch-icon.png"];
// Every screen's code and every font and image, saved on install so screens you haven't opened yet work offline too.
const FILES = ["/lotto-lab/_expo/static/js/web/[date]-7e5c7d60330aa46bea62beaa05fee009.js","/lotto-lab/_expo/static/js/web/[id]-9c5aa80db755679be4dd1d8b1b98bb97.js","/lotto-lab/_expo/static/js/web/[id]-9e9847bf351da34052e2757b8801ff63.js","/lotto-lab/_expo/static/js/web/__common-13cf0afa4b8716e173f3e7a7f90446fe.js","/lotto-lab/_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","/lotto-lab/_expo/static/js/web/_layout-c21fef9a5d3144fdea93c519ab179b6e.js","/lotto-lab/_expo/static/js/web/_layout-c8f482b3d5e8e4e497598b69baaa38f0.js","/lotto-lab/_expo/static/js/web/about-b7655d1cc123f55e20a192540d87be45.js","/lotto-lab/_expo/static/js/web/budget-d123a97f8a55bed11172363c274377d1.js","/lotto-lab/_expo/static/js/web/challenges-d9a4f6b3cf40c6c3dcc7fb162aa1a6a3.js","/lotto-lab/_expo/static/js/web/contact-3943189acdc2b76f699a000c94f02931.js","/lotto-lab/_expo/static/js/web/entry-6f615ada096b5f8bef93f8b297484465.js","/lotto-lab/_expo/static/js/web/inbox-75f8f50b7a26a2fbe893c12d6085e15d.js","/lotto-lab/_expo/static/js/web/index-4bf057e93c0757c5dd695c9d08373417.js","/lotto-lab/_expo/static/js/web/join-bff843b967b86832f472814bce798ab0.js","/lotto-lab/_expo/static/js/web/leaders-97b569385df43703d2965d3251ac83c3.js","/lotto-lab/_expo/static/js/web/new-ef39e26047f782a7f8196d2e2e06d161.js","/lotto-lab/_expo/static/js/web/pool-dd7fbba0cb2fb48a89a6de3d201eb67b.js","/lotto-lab/_expo/static/js/web/randomness-ded7a72d5c86213dd4ed6869d2ebe084.js","/lotto-lab/_expo/static/js/web/results-44733ebe9869614c63f02dbad1cb82bf.js","/lotto-lab/_expo/static/js/web/systems-f91ce041a6a3cc343c417630dc87ab05.js","/lotto-lab/_expo/static/js/web/tools-03a367e694e843ef436aa15eb520654b.js","/lotto-lab/_expo/static/js/web/wheel-f13be6ad8025249f7bd7e267e3dbbd80.js","/lotto-lab/_expo/static/js/web/wrapped-af3e198e83cbd7d4e53d91a0c8bb3ccb.js","/lotto-lab/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/lotto-lab/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/lotto-lab/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/lotto-lab/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/lotto-lab/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/lotto-lab/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/lotto-lab/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
