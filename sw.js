// Service worker: permite instalar la app y que la caja abra al instante.
// Pantalla de canje y librerías: sale la copia guardada en el móvil y se actualiza por detrás para la próxima vez.
// Todo lo demás: siempre la versión más nueva de internet; si no hay conexión, la guardada.
var CACHE = 'cupones-v13';
var BASICOS = ['canje.html', 'app.js', 'resenas.js', 'comercios.js', 'qrcode.min.js', 'jsqr.min.js', 'estilos.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
var RAPIDOS = /\/(canje\.html|app\.js|jsqr\.min\.js|qrcode\.min\.js|estilos\.css|icon-192\.png|apple-icon\.png|manifest\.webmanifest)$/;
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(BASICOS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (l) {
    return Promise.all(l.filter(function (k) { return k.indexOf('cupones-v') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var rapido = RAPIDOS.test(u.pathname) && u.pathname.indexOf('/demo/') < 0, clave = rapido ? u.origin + u.pathname : e.request;
  var red = fetch(e.request).then(function (r) {
    if (r.ok) { var copia = r.clone(); caches.open(CACHE).then(function (c) { c.put(clave, copia); }); }
    return r;
  });
  e.respondWith(caches.open(CACHE).then(function (c) {
    function guardada() { return c.match(e.request, { ignoreSearch: true }); }
    if (!rapido) return red.catch(function () { return guardada(); });
    return guardada().then(function (r) { if (r) { red.catch(function () {}); return r; } return red; });
  }));
});
