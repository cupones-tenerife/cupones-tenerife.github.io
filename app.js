/* Conexión de la web pública con la hoja de Google (Apps Script).
   Imita google.script.run para que las páginas funcionen igual que dentro de Google,
   pero sin abrir ninguna página de Google en el navegador del cliente. */
var API_URL = 'https://script.google.com/macros/s/AKfycbzgNa6bMNhzGr9789e8mH4UMdEwYkJ26itLybetPKZPJpABa1_5bpZjrw1MDQYMZwy4Rw/exec';

(function () {
  var FUNCIONES = ['cuponCompleto', 'datosVer', 'configCanje', 'entrar', 'comprobar', 'canjear', 'canjearFoto', 'datosPanel', 'accesoLectura', 'apuntarResena', 'apuntarNuevo', 'otrosComercios', 'logoComercio', 'ticketsPendientes', 'subirTicket', 'gestionPin', 'generarPin'];

  function llamar(fn, args, ok, ko, intento) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, fn === 'subirTicket' ? 60000 : 30000);
    fetch(API_URL, {
      method: 'POST',
      // text/plain evita la comprobación previa del navegador (CORS) y no se envían cookies de Google
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: fn, args: args }),
      redirect: 'follow',
      credentials: 'omit',
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(t);
        // Fuera de esta cadena: un fallo al pintar la pantalla no debe parecer falta de conexión ni repetir el envío
        if (j && j.ok) { if (ok) setTimeout(function () { ok(j.r); }, 0); }
        else if (ko) ko(new Error((j && j.error) || 'Error inesperado.'));
      })
      .catch(function () {
        clearTimeout(t);
        // Un reintento automático si falla la conexión (cobertura floja)
        if (!intento) { setTimeout(function () { llamar(fn, args, ok, ko, 1); }, 1200); return; }
        if (ko) { var e = new Error('Sin conexión. Revisa internet e inténtalo de nuevo.'); e.red = true; ko(e); }
      });
  }

  function Run(ok, ko) { this._ok = ok; this._ko = ko; }
  Run.prototype.withSuccessHandler = function (f) { return new Run(f, this._ko); };
  Run.prototype.withFailureHandler = function (f) { return new Run(this._ok, f); };
  FUNCIONES.forEach(function (n) {
    Run.prototype[n] = function () { llamar(n, Array.prototype.slice.call(arguments), this._ok, this._ko, 0); };
  });
  window.google = { script: { run: new Run(null, null) } };
})();
