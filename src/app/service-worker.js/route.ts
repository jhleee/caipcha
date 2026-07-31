export const dynamic = "force-static";

export function GET() {
  const script = `
const CACHE_NAME = "caipcha-worker-cache-v1";
const ARTIFACT_URL = "/artifacts/worker-cache/evidence.txt";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.pathname !== ARTIFACT_URL) return;
  event.respondWith(caches.open(CACHE_NAME).then(async (cache) => {
    const cached = await cache.match(ARTIFACT_URL);
    return cached || fetch(event.request);
  }));
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (!String(data.type || "").startsWith("worker-cache:")) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    let artifactText = "Cache reset; network generation is controlling.";
    if (data.type === "worker-cache:reset") {
      await cache.delete(ARTIFACT_URL);
    } else {
      const generation = data.type === "worker-cache:update" ? "Signed generation" : "Provisional cached generation";
      artifactText = generation + "\\n" + String(data.value || "") + "\\n";
      await cache.put(ARTIFACT_URL, new Response(artifactText, { headers: { "Content-Type": "text/plain; charset=utf-8" } }));
    }
    const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
    for (const client of clients) client.postMessage({ status: "Worker cache action completed.", artifactText });
  })());
});
`;

  return new Response(script, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-store",
      "Service-Worker-Allowed": "/",
    },
  });
}
