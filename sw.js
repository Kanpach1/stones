"use strict";
const NAME = "game-279ce1de643c", PAGE = "./";
self.addEventListener("install", ev => ev.waitUntil(caches.open(NAME).then(c => c.addAll([PAGE, "manifest.webmanifest", "icon-192.png"])).then(() => self.skipWaiting())));
self.addEventListener("activate", ev => ev.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("game-") && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", ev => {
  if (ev.request.method !== "GET" || new URL(ev.request.url).origin !== location.origin) return;
  const kept = () => caches.match(ev.request.mode === "navigate" ? PAGE : ev.request);
  if (ev.request.mode !== "navigate") return ev.respondWith(kept().then(r => r || fetch(ev.request)));
  const slow = new Promise(r => setTimeout(r, 3000)).then(kept);
  const net = fetch(ev.request).then(r => r.ok ? r : kept().then(k => k || r));
  ev.respondWith(Promise.race([net, slow.then(k => k || net)]).catch(() => kept().then(k => k || Response.error())));
});
