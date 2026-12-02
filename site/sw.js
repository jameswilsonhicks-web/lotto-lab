
const BASE = "/lotto-lab";
const STATIC = "ll-static-v1", LIVE = "ll-live-v1", BUILD = "mx63ymxq";
const SHELL = [BASE + "/", BASE + "/manifest.json", BASE + "/apple-touch-icon.png"];
// Every screen's code and every font and image, saved on install so screens you haven't opened yet work offline too.
const FILES = ["/lotto-lab/_expo/static/js/web/[date]-27d6464676bd174442eb9f8350947ff9.js","/lotto-lab/_expo/static/js/web/[id]-e21d8e33c14fe88e5ef747bb6548cedf.js","/lotto-lab/_expo/static/js/web/[id]-fdeea9f0d170f0b1e57aaea1ce1801c2.js","/lotto-lab/_expo/static/js/web/__common-f2944a7773343d666aa75f50e9c6445b.js","/lotto-lab/_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","/lotto-lab/_expo/static/js/web/_layout-8f421117c25c01383afb3ce29753783a.js","/lotto-lab/_expo/static/js/web/_layout-9f718bf0cbba69be66a2baa11a884430.js","/lotto-lab/_expo/static/js/web/about-91d8d086cb67888eca584780ac3c25f2.js","/lotto-lab/_expo/static/js/web/budget-b099a1527e28e11431b4b01d99b0dd3f.js","/lotto-lab/_expo/static/js/web/contact-48ae1e86fb4e45b3fd0895b3c7c9ea93.js","/lotto-lab/_expo/static/js/web/entry-ae1c76a1a196ef643dbc0d281b5587d4.js","/lotto-lab/_expo/static/js/web/inbox-1c431a0aabc464446cbfea88d674bffc.js","/lotto-lab/_expo/static/js/web/index-1db8a8dc8e4e183f2af0ce4427c425f8.js","/lotto-lab/_expo/static/js/web/leaders-5517bbd21b7f959adf9972b56ef5c14b.js","/lotto-lab/_expo/static/js/web/new-bb9cb204ccca4385ee07505ea65d329d.js","/lotto-lab/_expo/static/js/web/pool-57417ee4d265b7c79f6d056909a28238.js","/lotto-lab/_expo/static/js/web/randomness-7ad59c82bc0c58dfae206d1c5894f5b0.js","/lotto-lab/_expo/static/js/web/systems-3c875e61359ffaa3dc77161d826d6c1e.js","/lotto-lab/_expo/static/js/web/tools-46fb417cf66b87ef81ca4cc79a9c644f.js","/lotto-lab/_expo/static/js/web/wheel-0f45db8b90d918b8ad3870c8c7064e04.js","/lotto-lab/_expo/static/js/web/wrapped-d452e5a8ed8475ef0581506bf4e425af.js","/lotto-lab/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/lotto-lab/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/lotto-lab/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/lotto-lab/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/lotto-lab/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/lotto-lab/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/lotto-lab/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/lotto-lab/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png"];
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
