const CACHE_NAME = "gharaxis-pwa-v67";
const APP_SHELL = [
  "./",
  "./index.html",
  "./super-admin.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];
const UI_CDN_ASSETS = [
  "https://cdn.tailwindcss.com/3.4.17",
  "https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(APP_SHELL);
      await Promise.allSettled(
        UI_CDN_ASSETS.map(async (url) => {
          try {
            const res = await fetch(url, { mode: "cors" });
            if (res && (res.ok || res.type === "opaque")) {
              await cache.put(url, res);
            }
          } catch (_) {
            try {
              const opaqueRes = await fetch(url, { mode: "no-cors" });
              if (opaqueRes) await cache.put(url, opaqueRes);
            } catch (__) {}
          }
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = event.request.url;
  if (
    event.request.method !== "GET" ||
    url.includes("firestore.googleapis.com") ||
    url.includes("identitytoolkit.googleapis.com") ||
    url.includes("securetoken.googleapis.com") ||
    url.includes("checkout.razorpay.com") ||
    url.includes("firebase-messaging-sw.js") ||
    url.includes("fcmregistrations.googleapis.com")
  ) {
    return;
  }

  // Cache-first for static UI CDNs (Tailwind, Lucide, Fonts, Firebase SDK) so UI stays 100% identical offline
  const isStaticCdn =
    url.includes("cdn.tailwindcss.com") ||
    url.includes("unpkg.com/lucide") ||
    url.includes("gstatic.com/firebasejs") ||
    url.includes("fonts.googleapis.com") ||
    url.includes("fonts.gstatic.com");

  if (isStaticCdn) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && (res.ok || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Network-first with offline cache fallback for app pages
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === "navigate") {
            return url.includes("super-admin")
              ? caches.match("./super-admin.html")
              : caches.match("./index.html");
          }
          return undefined;
        })
      )
  );
});

// ==================== LEVEL 2: WEB PUSH & NOTIFICATION CLICK ====================
self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = { notification: { title: "GharAxis Alert", body: event.data ? event.data.text() : "New society update" } };
  }
  const n = payload.notification || payload.data || {};
  const title = n.title || "GharAxis Alert";
  const isUrgent = (n.tag || "").includes("sos") || (n.type || "") === "sos";
  const targetUrl = n.url || (payload.data && payload.data.url) || "/index.html";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: n.body || "Open app to view details.",
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      tag: n.tag || (payload.data && payload.data.tag) || "gharaxis-alert",
      renotify: true,
      requireInteraction: isUrgent || (n.type || "") === "visitor",
      vibrate: isUrgent ? [500, 150, 500, 150, 500, 150, 500] : [300, 150, 300, 150, 300],
      data: { url: targetUrl }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "/index.html";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes(self.location.origin) && "focus" in client) {
          client.postMessage({ type: "NAVIGATE_FROM_PUSH", url: targetUrl });
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
