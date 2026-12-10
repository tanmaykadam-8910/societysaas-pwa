const CACHE_NAME = "societysaas-pwa-v11";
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
    url.includes("checkout.razorpay.com")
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
