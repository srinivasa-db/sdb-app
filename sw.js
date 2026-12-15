// Minimal service worker: shows alerts and opens the app on tap. No offline caching here.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const hash = (e.notification.data && e.notification.data.hash) || "#/";
  const url = new URL(hash, self.registration.scope).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const c = all[0];
    if (c) {
      try { if (c.navigate) await c.navigate(url); } catch (_) { /* uncontrolled window: just focus it */ }
      return c.focus();
    }
    return self.clients.openWindow(url);
  })());
});
