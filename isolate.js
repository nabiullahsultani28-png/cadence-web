
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (!url.href.startsWith(self.registration.scope) || event.request.method !== 'GET') return;
  if (!['document','worker','sharedworker'].includes(event.request.destination)) return;
  if (/\/account(?:\.html)?\/?$/.test(url.pathname)) return;
  event.respondWith((async () => {
    const r = await fetch(event.request);
    if (r.status === 0 || r.redirected) return r;
    const headers = new Headers(r.headers);
    headers.set('Cross-Origin-Opener-Policy','same-origin');
    headers.set('Cross-Origin-Embedder-Policy','require-corp');
    return new Response(r.body,{headers,status:r.status,statusText:r.statusText});
  })());
});
