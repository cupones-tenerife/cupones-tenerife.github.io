/* DEMO: sustituye a app.js. No se conecta a la hoja real; todo son datos inventados en memoria. */
var DEMO_URL = 'https://cupones-tenerife.github.io/demo/';
// ?comercio=ID: la misma demo con el nombre, el logo y los comercios reales. Solo lee: no crea cupones ni cuenta como escaneo.
var DEMO_COMERCIO = (new URLSearchParams(location.search).get('comercio') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '');
// ?para=Nombre: demo para una persona (comercial, conocido…) a la que se le propone colaborar. El nombre solo va en el enlace.
var DEMO_PARA = (new URLSearchParams(location.search).get('para') || '').replace(/[^A-Za-zÀ-ÖØ-öø-ÿ .'-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
if (DEMO_PARA) DEMO_COMERCIO = 'para';
var DEMO_QS = DEMO_PARA ? 'para=' + encodeURIComponent(DEMO_PARA) : DEMO_COMERCIO ? 'comercio=' + DEMO_COMERCIO : '';
function demoReal(fn, args, ok, ko) {
  fetch('https://script.google.com/macros/s/AKfycbzgNa6bMNhzGr9789e8mH4UMdEwYkJ26itLybetPKZPJpABa1_5bpZjrw1MDQYMZwy4Rw/exec', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }), redirect: 'follow', credentials: 'omit' })
    .then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error); ok(j.r); }).catch(function (e) { if (ko) ko(e); });
}
var DEMO_LS = (function () { var m = { pin_admin: 'demo', pin_op: 'demo', estacion: 'BP Puerto de la Cruz' };
  if (/vuelta=2/.test(location.search)) m.extra_ejemplo = '1';
  return { getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } }; })();
var DEMO = (function () {
  var DIA = 86400000, ahora = Date.now(), n = 7;
  function azar() { n = (n * 16807) % 2147483647; return n / 2147483647; }
  var OFERTA = '7 cts/L en carburantes Active (Gasolina 95 y Diésel) · 9 cts/L en Ultimate 98 y Diésel Ultimate';
  var EST = ['BP Taco Norte', 'BP Taco', 'BP El Ramal', 'BP Puerto de la Cruz'];
  var COMB = ['Gasolina 95', 'Diésel', 'Ultimate 98', 'Diésel Ultimate'], PRECIO = [1.2, 1.15, 1.4, 1.35];
  var colabs = [['ejemplo', 'Comercio de ejemplo', 3, .5, 26], ['gimnasio', 'Gimnasio (ejemplo)', 3, .42, 34], ['rentacar', 'Rent a car (ejemplo)', 0, .3, 22], ['restaurante', 'Restaurante (ejemplo)', 2, .15, 18], ['taller', 'Taller (ejemplo)', 1, .55, 15], ['club', 'Club deportivo (ejemplo)', 2, .45, 20], ['hotel', 'Hotel (ejemplo)', 3, .35, 12], ['tienda', 'Tienda (ejemplo)', 0, .6, 9]]
    .map(function (c) { return { id: c[0], nombre: c[1], est: EST[c[2]], conv: c[3], n: c[4], oferta: OFERTA, activa: true, url: DEMO_URL + '#cliente', ctsN: 7, ctsU: 9, color: { ejemplo: '#1f4e9c', gimnasio: '#29378a', rentacar: '#ef5a24', restaurante: '#8f3320', taller: '#2b2d4a', club: '#1f8a32', hotel: '#7b1fa2', tienda: '#346e4f' }[c[0]] }; });
  var cupones = [], escaneos = [], num = 20000;
  colabs.forEach(function (c) {
    for (var i = 0; i < c.n; i++) {
      var esc = ahora - (0.3 + azar() * 40) * DIA, canjea = azar() < c.conv, d = Math.floor(azar() * 9), canje = esc + d * DIA + 3600000;
      num += 1 + Math.floor(azar() * 900); escaneos.push([esc, c.id]); if (azar() < .3) escaneos.push([esc + 60000, c.id]);
      var cod = '0' + num;
      if (canjea && canje < ahora) { var k = Math.floor(azar() * 4), lit = Math.round((15 + azar() * 30) * 10) / 10;
        cupones.push([cod, c.id, esc, esc + 15 * DIA, 'CANJEADO', canje, c.est, Math.round(lit * PRECIO[k] * 100) / 100, d, azar() < .8 ? 'QR' : 'MANUAL', '', lit, COMB[k], azar() < .15 ? '' : azar() < .4 ? 'SI' : 'NO']); }
      else cupones.push([cod, c.id, esc, esc + 15 * DIA, 'PENDIENTE', null, '', 0, null, '', '', 0, '']);
    }
  });
  var MIO = '012345';
  cupones.push([MIO, 'ejemplo', ahora, ahora + 15 * DIA, 'PENDIENTE', null, '', 0, null, '', '', 0, '']); escaneos.push([ahora, 'ejemplo']);
  function f(ms) { return new Date(ms).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  function busca(cod) { return cupones.filter(function (c) { return c[0] === cod; })[0]; }
  function estado(c) { return c[4] === 'PENDIENTE' && c[3] < Date.now() ? 'CADUCADO' : c[4]; }
  function col(id) { return colabs.filter(function (c) { return c.id === id; })[0]; }
  function comercio() { return { nombre: 'Comercio de ejemplo', ini: 'CE', color: '#1f4e9c', sobre: '#ffffff', logo: '', oferta: OFERTA, ocultable: false, aviso: '', web: '',
    mensaje: 'Aquí sale el mensaje del comercio a sus clientes', estaciones: [{ n: EST[3], d: 'Puerto de la Cruz, Tenerife', maps: 'https://www.google.com/maps/search/?api=1&query=BP+Puerto+de+la+Cruz' }] }; }
  function cupon() { var c = busca(MIO); return { codigo: MIO, qr: 'DEMO-' + MIO, caduca: f(c[3]), estado: estado(c), canje: c[5] ? f(c[5]) : '', estacion: c[6], ver: DEMO_URL + '#cliente', opinion: '' }; }
  function marca(m) { var c = busca(m.cod); if (!c || c[4] === 'CANJEADO') return; c[4] = 'CANJEADO'; c[5] = m.t; c[6] = m.est; c[7] = m.imp; c[8] = Math.max(0, Math.floor((m.t - c[2]) / DIA)); c[9] = m.met; c[11] = m.lit; c[12] = m.comb; c[13] = m.nuevo; }
  function dec(t) { return Number(String(t || '0').replace(',', '.')) || 0; }
  function canjear(cod, est, v, met) { var c = busca(cod); if (!c) throw new Error('No existe ese cupón.'); if (estado(c) === 'CANJEADO') throw new Error('Ese cupón ya se usó.');
    var m = { cod: cod, est: est, comb: v.combustible, nuevo: v.nuevo, lit: dec(v.litros), imp: dec(v.importe), met: met, t: Date.now() }; marca(m); parent.postMessage({ demoCanje: m }, '*'); return c; }
  var api = {
    cuponCompleto: function () { return { p: comercio(), cupon: cupon() }; },
    otrosComercios: function (id) { return colabs.filter(function (c) { return c.id !== id; }).map(function (c) { return { n: c.nombre, ini: c.nombre.slice(0, 2).toUpperCase(), color: c.color, dir: 'Calle de ejemplo, 1 · Tenerife', maps: 'https://www.google.com/maps/search/?api=1&query=Tenerife', est: [c.est] }; }); },
    datosVer: function () { return { p: comercio(), cupon: cupon() }; },
    configCanje: function () { return { estaciones: EST, combustibles: COMB }; },
    entrar: function () { return true; },
    comprobar: function (pin, cod, est) { var c = busca(cod); if (!c) return { estado: 'NO_EXISTE' }; var k = col(c[1]), e = estado(c);
      if (e === 'PENDIENTE' && k.est !== est) return { estado: 'OTRA_ESTACION', colab: k.nombre, validoEn: k.est };
      return { estado: e, colab: k.nombre, oferta: k.oferta, escaneo: f(c[2]), caduca: f(c[3]), canje: c[5] ? f(c[5]) : '', estacion: c[6] }; },
    canjear: function (pin, cod, est, v, met) { canjear(cod, est, v, met); return { oferta: OFERTA }; },
    canjearFoto: function (pin, cod, est, v, fecha) { var c = canjear(cod, est, v, 'FOTO'); return { colab: col(c[1]).nombre, fecha: f(fecha) }; },
    apuntarNuevo: function (cod, v) { var c = busca(cod); if (c) c[13] = v; return true; }, apuntarResena: function () { return true; }, accesoLectura: function (p, a) { return { pin: a === 'quitar' ? '' : '000000' }; },
    datosPanel: function () { return { ahora: Date.now(), colabs: colabs, cupones: cupones, escaneos: escaneos, estaciones: EST, combustibles: COMB, canjeUrl: '' }; }
  };
  function Run(ok, ko) { this.ok = ok; this.ko = ko; }
  Run.prototype.withSuccessHandler = function (g) { return new Run(g, this.ko); };
  Run.prototype.withFailureHandler = function (g) { return new Run(this.ok, g); };
  Object.keys(api).forEach(function (k) { Run.prototype[k] = function () { var a = arguments, s = this; setTimeout(function () { var r; try { r = api[k].apply(null, a); } catch (e) { if (s.ko) s.ko(e); return; } if (s.ok) s.ok(r); }, 250); }; });
  // Propuestas: comercios a los que se les enseña la demo antes de cerrar la colaboración. No están en la hoja, ni en el panel, ni en la lista.
  var PROPUESTAS = {
    fisiomov: { nombre: 'Fisiomov', ini: 'FI', color: '#0b6e78', est: [['BP El Ramal', 'C/ Carmenaty, 14 (Travesía Ramal) · 38300 La Orotava']] }
  };
  if (DEMO_COMERCIO) {
    DEMO_URL += 'cliente.html?' + DEMO_QS;
    var ficha = null, pro = Object.prototype.hasOwnProperty.call(PROPUESTAS, DEMO_COMERCIO) ? PROPUESTAS[DEMO_COMERCIO] : null;
    if (DEMO_PARA) pro = { nombre: DEMO_PARA, ini: DEMO_PARA.slice(0, 2).toUpperCase(), color: '#0a7d12', est: EST.map(function (e) { return [e, 'Tenerife']; }) };
    if (pro) {
      ficha = { nombre: pro.nombre, ini: pro.ini, color: pro.color, sobre: '#ffffff', logo: pro.logo || '', oferta: OFERTA, ocultable: false, aviso: '', web: '', mensaje: '',
        estaciones: pro.est.map(function (e) { return { n: e[0], d: e[1], maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e[0] + ', ' + e[1]) }; }) };
      window.DEMO_PROPUESTA = pro.nombre;
    }
    var conFicha = function () { var s = this; function sale() { if (s.ok) s.ok({ p: ficha, cupon: Object.assign(cupon(), { ver: DEMO_URL }) }); }
      if (ficha) return setTimeout(sale, 250);
      demoReal('vistaComercio', [DEMO_COMERCIO], function (r) { if (!r || !r.p) { if (s.ok) s.ok({ error: (r && r.error) || 'No se encuentra ese comercio.' }); return; } ficha = r.p; sale(); }, s.ko); };
    Run.prototype.cuponCompleto = conFicha; Run.prototype.datosVer = conFicha;
    Run.prototype.otrosComercios = function () { demoReal('otrosComercios', [DEMO_COMERCIO], this.ok, this.ko); };
  }
  window.google = { script: { run: new Run() } };
  addEventListener('message', function (e) { if (e.source !== parent || !e.data || !e.data.demoCanjes) return; e.data.demoCanjes.forEach(marca); if (window.demoCambio) window.demoCambio(); });
  parent.postMessage({ demoListo: 1 }, '*');
  function ejemplo(quiero) { return (cupones.filter(function (c) { return estado(c) === quiero; })[0] || [''])[0]; }
  return { usado: ejemplo('CANJEADO'), caducado: ejemplo('CADUCADO'), mio: MIO };
})();
// Ventana propia para lo que la app real abre fuera (WhatsApp, PDF, imagen)
function demoVer(nodo, titulo) {
  var c = document.createElement('div'); c.style.cssText = 'position:fixed;inset:0;background:rgba(10,20,10,.8);z-index:99;overflow:auto;padding:16px';
  var i = document.createElement('div'); i.style.cssText = 'background:#fff;color:#1c2a1c;max-width:760px;margin:0 auto;border-radius:16px;padding:18px'; c.appendChild(i);
  var h = document.createElement('p'); h.textContent = titulo; h.className = 'muted'; h.style.margin = '0 0 12px'; i.appendChild(h); i.appendChild(nodo);
  var b = document.createElement('button'); b.textContent = 'Cerrar'; b.style.marginTop = '14px'; b.onclick = function () { c.remove(); }; i.appendChild(b); document.body.appendChild(c); c.scrollTop = 0;
}
function demoTexto(t, titulo) { var p = document.createElement('div'); p.textContent = t; p.style.cssText = 'white-space:pre-wrap;font-size:16px;line-height:1.45'; demoVer(p, titulo); }
