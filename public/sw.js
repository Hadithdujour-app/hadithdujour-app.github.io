/* Service worker Hadith du jour — mode hors ligne + notifications.
 * - pages : réseau d'abord (contenu à jour), cache en secours
 * - fichiers versionnés (/_next/static, polices) : cache d'abord
 * - Supabase et autres domaines : jamais interceptés (l'application gère elle-même la file de sauvegarde) */
const CACHE = "nour-v2";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("nour-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  ),
);

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const immutable = url.pathname.includes("/_next/static/");

  if (immutable) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      try {
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      } catch (err) {
        const hit = (await cache.match(req, { ignoreSearch: true })) || (req.mode === "navigate" ? await cache.match(self.registration.scope) : undefined);
        if (hit) return hit;
        throw err;
      }
    }),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "WARM" && Array.isArray(event.data.urls)) {
    event.waitUntil(
      caches.open(CACHE).then((cache) =>
        Promise.all(event.data.urls.map((u) => fetch(u).then((r) => (r.ok ? cache.put(u, r) : null)).catch(() => null))),
      ),
    );
  }
});

self.addEventListener("push", (event) => {
  let payload = { title: "Hadith du jour", body: "Ton hadith du jour t'attend.", url: self.registration.scope };
  try { if (event.data) payload = { ...payload, ...event.data.json() }; } catch (_) {}
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: self.registration.scope + "icon.svg",
      badge: self.registration.scope + "icon.svg",
      data: { url: payload.url },
      lang: "fr",
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) if ("focus" in c) return c.focus();
      return self.clients.openWindow(url);
    }),
  );
});
