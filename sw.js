
const BASE = "/lotto-lab";
const STATIC = "ll-static-v1", LIVE = "ll-live-v1", BUILD = "mx7zx0co";
const SHELL = [BASE + "/", BASE + "/manifest.json", BASE + "/apple-touch-icon.png"];
// Every screen's code and every font and image, saved on install so screens you haven't opened yet work offline too.
const FILES = ["/lotto-lab/_expo/static/js/web/[date]-e80c8bbf04ae62f520336afc2e32903d.js","/lotto-lab/_expo/static/js/web/[id]-940a4e163ed89e5f537ff11d67f3809c.js","/lotto-lab/_expo/static/js/web/[id]-ac31aa39462f13e738cba2353607a162.js","/lotto-lab/_expo/static/js/web/__common-ab4193c85f206de7d5bc7b6d51a2651a.js","/lotto-lab/_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","/lotto-lab/_expo/static/js/web/_layout-c21fef9a5d3144fdea93c519ab179b6e.js","/lotto-lab/_expo/static/js/web/_layout-c8f482b3d5e8e4e497598b69baaa38f0.js","/lotto-lab/_expo/static/js/web/about-b7655d1cc123f55e20a192540d87be45.js","/lotto-lab/_expo/static/js/web/budget-3cc9dd3fe0cb8797089883ec6a908c10.js","/lotto-lab/_expo/static/js/web/challenges-ae8ba0833bcac0d9f108c36ccbe229bf.js","/lotto-lab/_expo/static/js/web/contact-f980b3f86731a0a01e20033a3f51b609.js","/lotto-lab/_expo/static/js/web/entry-0ba3ec7ed5143541145c43441dd434fd.js","/lotto-lab/_expo/static/js/web/inbox-0fb9e103c768f1d0dda48ebbbefd5370.js","/lotto-lab/_expo/static/js/web/index-da51845a9ed9aea912b0f2cb8ca3ec06.js","/lotto-lab/_expo/static/js/web/join-a5195e43f4fbd3328a03356b0b61a9b2.js","/lotto-lab/_expo/static/js/web/leaders-9c4d92b2209a63b521a2ef2937fdf3a7.js","/lotto-lab/_expo/static/js/web/new-83df8553422c04554c516061763cada3.js","/lotto-lab/_expo/static/js/web/pool-29ac796516ca0663ffb8f41d7ff32379.js","/lotto-lab/_expo/static/js/web/randomness-3ca770f74118e1a8aa9b04796e98d396.js","/lotto-lab/_expo/static/js/web/results-f0ab4d7a027aab8604014e5c39606518.js","/lotto-lab/_expo/static/js/web/systems-c733e89103a4ef3fe258c9caf8952098.js","/lotto-lab/_expo/static/js/web/tools-bc6e3c1b3c8d1b0314297fbb65525f56.js","/lotto-lab/_expo/static/js/web/wheel-52393b8044ab3c0a7650a5224a86dd19.js","/lotto-lab/_expo/static/js/web/wrapped-e273e67d5d13bc213955789155584387.js","/lotto-lab/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/lotto-lab/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/lotto-lab/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/lotto-lab/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/lotto-lab/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/lotto-lab/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/lotto-lab/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
