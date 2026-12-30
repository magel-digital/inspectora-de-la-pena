/* MENÚ — pantalla de inicio y selector de casos. Requiere css/menu.css; usa window.FX si existe.
 *
 * MENU.iniciar(raiz, {catalogo, progreso, alElegir(id), alReiniciar(id), pantalla?})
 *   alElegir puede devolver una promesa: mientras tarda, el tampón pone «Abriendo…»; si da false, se avisa y se puede reintentar.
 *   pantalla: 'inicio' (por defecto) o 'casos', para volver directamente a la lista al salir de un caso.
 *   No guarda nada. Al elegir un caso solo avisa: quien llama debe usar MENU.cerrar().
 * MENU.cerrar()  quita sus nodos, para sus FX y suelta sus escuchas.
 * Todo cuelga de un único <div class="menu-raiz"> fijo a pantalla completa, z-index 60.
 */
(function () {
  'use strict';
  var op = null, caja = null, fx = [], foco = null, ultimoToque = 0, reloj = 0;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function svg(d, t, extra) {
    return '<svg class="menu-i" width="' + t + '" height="' + t + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>';
  }
  var I = { lupa: '<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/>' };
  var NIVEL = ['', 'Fácil', 'Intermedio', 'Difícil', 'Muy difícil'];

  function prog(id) { return (op.progreso && op.progreso[id]) || { estado: 'nuevo' }; }
  function caso(id) { return op.catalogo.filter(function (c) { return c.id === id; })[0]; }
  /* el último que se abrió, si está a medias; si no, el primero a medias */
  function enCurso() {
    var l = op.catalogo.filter(function (c) { return c.disponible && prog(c.id).estado === 'en_curso'; });
    return l.filter(function (c) { return prog(c.id).ultimo; })[0] || l[0];
  }
  function esReal(c) { return !!(c.real || (window.CASOS && window.CASOS[c.id] && window.CASOS[c.id].real)); }
  function pararFx() { fx.forEach(function (f) { try { f.parar(); } catch (e) { /* ya parado */ } }); fx = []; }
  function montar(e, o) { if (e && window.FX && window.FX.montar) fx.push(window.FX.montar(e, o)); }

  function sello(c, t) { return '<span class="menu-sello ' + c + '">' + t + '</span>'; }
  function notaCurso(p) { return p.total ? 'En curso · <span class="menu-sub">' + p.pistas + ' de ' + p.total + ' pistas</span>' : 'En curso'; }
  // Bordes irregulares y motas, como tinta de tampón. Es estático: no gasta batería.
  var DEFS = '<svg class="menu-defs" aria-hidden="true"><filter id="menu-tinta" x="-4%" y="-8%" width="108%" height="116%">' +
    '<feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="3.2" result="b"/>' +
    '<feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.3" result="c"/><feComposite in="b" in2="c" operator="in"/></filter></svg>';

  /* ---------- Pantalla de título ---------- */
  function logotipo() {
    var nombre = '<text x="200" y="0" text-anchor="middle" font-size="86" textLength="372" lengthAdjust="spacingAndGlyphs"', capas = '', i;
    for (i = 8; i > 0; i--) capas += nombre + ' transform="translate(' + (i * .55) + ' ' + i + ')" fill="' + (i > 6 ? '#2b0705' : '#8d1c12') + '" stroke="' + (i > 6 ? '#2b0705' : '#8d1c12') + '" stroke-width="3">De la Peña</text>';
    return '<svg viewBox="0 0 400 214" aria-hidden="true" font-family="Oleo Script,Georgia,serif" font-weight="700"><defs>' +
      '<linearGradient id="menu-oro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d6"/><stop offset=".45" stop-color="#ffd374"/><stop offset=".56" stop-color="#f0a02e"/><stop offset="1" stop-color="#ffcf6b"/></linearGradient>' +
      '<linearGradient id="menu-luz"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<clipPath id="menu-corte">' + nombre + '>De la Peña</text></clipPath></defs>' +
      '<text x="200" y="28" text-anchor="middle" font-size="29" fill="#fdf0d2">Los casos de la</text>' +
      '<path d="M22 19h66M312 19h66" stroke="#e0a340" stroke-width="2.5" stroke-linecap="round"/>' +
      '<text x="200" y="79" text-anchor="middle" font-family="Menu Limelight,Georgia,serif" font-weight="400" font-size="50" textLength="352" fill="#ffe2a0">INSPECTORA</text>' +
      '<g transform="translate(0 172) rotate(-5 200 0)"><path d="M20 30C120 12 270 8 384 17 272 17 150 25 34 41z" fill="#8d1c12" stroke="#2b0705" stroke-width="1.5"/>' + capas +
      nombre + ' fill="url(#menu-oro)">De la Peña</text><g clip-path="url(#menu-corte)"><rect class="menu-brillo" x="0" y="-90" width="90" height="130" fill="url(#menu-luz)"/></g></g></svg>';
  }
  function inicio() {
    var c = enCurso(), p = c && prog(c.id);
    return '<section class="menu-inicio">' +
      '<div class="menu-fondo"><div class="menu-camara"><img src="img/m_titulo.webp" alt=""><div class="menu-ventana"></div>' +
        '<div class="menu-figura"><img src="img/m_figura.webp" alt="La Inspectora De la Peña, de pie tras su mesa de despacho"></div></div></div><div class="menu-velo"></div>' +
      '<h1 class="menu-titulo" tabindex="-1" aria-label="Los casos de la Inspectora De la Peña">' + logotipo() + '</h1>' +
      '<div class="menu-mesa"><button type="button" class="menu-dosier" ' + (c ? 'data-menu="elegir" data-id="' + esc(c.id) + '"' : 'data-menu="casos"') + '><span class="menu-flota"><img src="img/m_dosier.webp" alt=""><span class="menu-destello"></span><span class="menu-rotulo">' +
          (c ? '<b>Continuar la investigación</b><span class="menu-chico">' + esc(c.titulo) + '</span>' + (p.total ? '<span class="menu-mano">' + p.pistas + ' de ' + p.total + ' pistas</span>' : '')
             : '<b>Abrir los expedientes</b><span class="menu-mano menu-toca">Toca para empezar</span>') + '</span></span></button>' +
        (c ? '<button type="button" class="menu-placa" data-menu="casos">Ver todos los casos</button>' : '') +
      '</div></section>';
  }

  /* ---------- Mesa con los expedientes ---------- */
  function lupas(n) {
    var s = ''; for (var i = 1; i <= Math.max(3, n); i++) s += svg(I.lupa, 16, i > n ? ' style="opacity:.25"' : '');
    return '<span class="menu-lupas">' + s + '</span>' + esc(NIVEL[n] || '');
  }
  function dato(t, v) { return v ? '<div><dt>' + t + ':</dt><dd>' + v + '</dd></div>' : ''; }
  function foto(c) { return '<img src="' + esc(c.portada) + '" alt="" data-generica="' + esc(c.generica || '') + '"><img class="menu-clip" src="img/m_clip.webp" alt="">'; }
  function expediente(c) {
    var p = prog(c.id), libre = !!c.disponible, est = libre ? p.estado : 'cerrado', id = ' data-id="' + esc(c.id) + '"', num = 'N.º ' + esc(c.numero);
    var pie = est === 'en_curso' ? '<span class="menu-mano">' + notaCurso(p) + '</span>' : est === 'nuevo' ? '<span class="menu-mano"><span class="menu-toca">Toca para abrir</span></span>' : '';
    if (esReal(c)) pie += sello('menu-real', 'Basado en un<br>caso real');
    if (est === 'resuelto') pie += sello('menu-hecho', 'Caso<br>resuelto');
    var tapa = '<span class="menu-num">' + num + '</span><span class="menu-foto">' + foto(c) + '</span><span class="menu-nombre">' + esc(c.titulo) + '</span><span class="menu-pie">' + pie + '</span>';
    if (!libre) return '<article class="menu-exp menu-cerrado"' + id + '><div class="menu-tapa">' + tapa + '</div><div class="menu-cinta">Próximamente</div>' + (esReal(c) ? '' : '<div class="menu-cinta menu-cinta2"></div>') + '</article>';
    return '<article class="menu-exp menu-' + est + '"' + id + '><div class="menu-tras"></div>' +
      '<div class="menu-dentro"><div class="menu-ficha"><div class="menu-num"><span>Ficha del caso</span><span>' + num + '</span></div>' +
        '<div class="menu-foto">' + foto(c) + '</div><h2>' + esc(c.titulo) + '</h2>' + (esReal(c) ? sello('menu-real', 'Basado en un caso real') : '') + (c.sinopsis ? '<p>' + esc(c.sinopsis) + '</p>' : '') +
        '<dl>' + dato('Lugar', esc(c.lugar)) + dato('Duración', esc(c.duracion)) + dato('Dificultad', lupas(c.nivel || c.dificultad)) +
          (est === 'en_curso' ? dato('Pistas', p.total ? p.pistas + ' de ' + p.total : '') : est === 'resuelto' ? dato('Estado', 'Resuelto') : '') + '</dl>' +
        '<button type="button" class="menu-accion" data-menu="' + (est === 'resuelto' ? 'repetir' : 'elegir') + '"' + id + '><span class="menu-latido"><span class="menu-tampon">' + (est === 'resuelto' ? 'Reabrir el caso' : est === 'en_curso' ? 'Continuar' : 'Investigar') + '</span></span></button>' +
        '<button type="button" class="menu-cerrar" data-menu="cerrar"' + id + '>Cerrar la carpeta</button></div></div>' +
      '<button type="button" class="menu-tapa" data-menu="abrir"' + id + '>' + tapa + '</button></article>';
  }
  function casos() {
    return '<section class="menu-casos"><div class="menu-aire"></div><div class="menu-cab"><button type="button" class="menu-placa menu-volver" data-menu="inicio">Volver</button>' +
      '<h1 class="menu-h1" tabindex="-1">Elige un caso</h1></div><div class="menu-lista">' + op.catalogo.map(expediente).join('') + '</div></section>';
  }
  function carpeta(id) { return [].filter.call(caja.querySelectorAll('.menu-exp'), function (e) { return e.getAttribute('data-id') === id; })[0]; }
  /* Abre una carpeta y cierra la que hubiera. `tocada`: la abrió la jugadora. Se coloca a la vista salvo que sea la primera y se abra sola. */
  function abrir(id, tocada) {
    [].forEach.call(caja.querySelectorAll('.menu-exp:not(.menu-cerrado)'), function (e) {
      var si = e.getAttribute('data-id') === id;
      e.classList.toggle('menu-abierto', si);
    });
    var e = id && carpeta(id);
    if (!e || (!tocada && !e.previousElementSibling)) return;
    // Salto inmediato: al cerrarse otra carpeta de más arriba, la página cambia de alto.
    caja.scrollTop += e.getBoundingClientRect().top - 14;
    if (tocada) e.querySelector('.menu-accion').focus({ preventScroll: true });
  }
  function primera() {
    var l = op.catalogo.filter(function (c) { return c.disponible; });
    return enCurso() || l.filter(function (c) { return prog(c.id).estado === 'nuevo'; })[0];
  }

  /* ---------- Confirmación propia ---------- */
  function preguntar(id) {
    foco = document.activeElement;
    var d = document.createElement('div');
    d.className = 'menu-dialogo';
    d.innerHTML = '<div class="menu-nota" role="alertdialog" aria-modal="true" aria-labelledby="menu-dt" aria-describedby="menu-dp">' +
      '<h2 id="menu-dt">¿Reabrir este caso?</h2><p id="menu-dp">«' + esc(caso(id).titulo) + '» empezará desde el principio, con todas las pistas por descubrir.</p>' +
      '<button type="button" class="menu-accion" data-menu="si" data-id="' + esc(id) + '"><span class="menu-latido"><span class="menu-tampon">Sí, empezar de nuevo</span></span></button><br>' +
      '<button type="button" class="menu-cerrar" data-menu="no">No, dejarlo como está</button></div>';
    caja.querySelector('section').inert = true;
    caja.appendChild(d);
    d.querySelector('[data-menu=no]').focus({ preventScroll: true });
  }
  function avisar(titulo, texto) {
    foco = document.activeElement;
    var d = document.createElement('div');
    d.className = 'menu-dialogo';
    d.innerHTML = '<div class="menu-nota" role="alertdialog" aria-modal="true" aria-label="' + esc(titulo) + '"><h2>' + esc(titulo) + '</h2><p>' + esc(texto) + '</p>' +
      '<button type="button" class="menu-accion" data-menu="no"><span class="menu-latido"><span class="menu-tampon">De acuerdo</span></span></button></div>';
    caja.querySelector('section').inert = true; caja.appendChild(d);
    d.querySelector('[data-menu=no]').focus({ preventScroll: true });
  }
  function quitarPregunta() {
    var d = caja && caja.querySelector('.menu-dialogo');
    if (!d) return;
    d.remove(); caja.querySelector('section').inert = false;
    if (foco && foco.focus) foco.focus({ preventScroll: true });
    foco = null;
  }

  /* ---------- Pintar y tocar ---------- */
  function pintar(cual, enfocar) {
    pararFx(); clearTimeout(reloj);
    caja.classList.remove('menu-ya');
    caja.innerHTML = DEFS + (cual === 'casos' ? casos() : inicio());
    caja.scrollTop = 0;
    if (cual === 'casos') {
      montar(caja.querySelector('.menu-aire'), { efectos: ['polvo'], vineta: true, luces: [{ x: 50, y: 24, r: 70, tipo: 'lampara' }] });
      // La primera carpeta jugable se abre sola: inicio -> carpeta abierta -> jugar son dos toques.
      var c = primera();
      if (c) reloj = setTimeout(function () { abrir(c.id, false); }, 420);
    } else {
      montar(caja.querySelector('.menu-ventana'), { efectos: ['lluvia'], suelo: null, vineta: false });   // la figura va por encima de la lluvia
      montar(caja.querySelector('.menu-camara'), { efectos: ['panoramica', 'polvo'], vineta: false,
        luces: [{ x: 95.5, y: 54.5, r: 17, tipo: 'lampara' }, { x: 86, y: 46.4, r: 5, tipo: 'lampara' }, { x: 78.5, y: 49.3, r: 4, tipo: 'lampara' }, { x: 17.4, y: 49.3, r: 4, tipo: 'lampara' }] });
    }
    if (enfocar) { var h = caja.querySelector('h1'); if (h) h.focus({ preventScroll: true }); }
  }
  /* Los archivos del caso se cargan ahora: se dice en el propio botón */
  function elegir(id) {
    if (!op.alElegir || caja.classList.contains('menu-abriendo')) return;
    var yo = caja, b = yo.querySelector('.menu-exp[data-id="' + id + '"] .menu-tampon') || yo.querySelector('.menu-dosier b'), antes = b && b.textContent;
    yo.classList.add('menu-abriendo');
    var t = setTimeout(function () { if (b) b.textContent = 'Abriendo…'; }, 150);
    Promise.resolve(op.alElegir(id)).catch(function () { return false; }).then(function (ok) {
      clearTimeout(t); yo.classList.remove('menu-abriendo');
      if (caja !== yo || ok !== false) return;
      if (b) b.textContent = antes;
      avisar('No encuentro la carpeta', 'No se ha podido abrir el caso. Mira si hay conexión a internet y vuelve a intentarlo.');
    });
  }
  function tocar(ev) {
    var b = ev.target.closest('[data-menu]');
    caja.classList.add('menu-ya');                    // cualquier toque salta la animación de entrada
    if (!b) return;
    var ahora = Date.now();
    if (ahora - ultimoToque < 350) return;            // doble toque: solo cuenta el primero
    ultimoToque = ahora;
    clearTimeout(reloj);
    var que = b.getAttribute('data-menu'), id = b.getAttribute('data-id');
    if (que === 'casos' || que === 'inicio') pintar(que, true);
    else if (que === 'abrir') abrir(id, true);
    else if (que === 'cerrar') { abrir(null); carpeta(id).querySelector('.menu-tapa').focus({ preventScroll: true }); }
    else if (que === 'elegir') elegir(id);
    else if (que === 'repetir') preguntar(id);
    else if (que === 'no') quitarPregunta();
    else if (que === 'si') { var o = op; quitarPregunta(); if (o.alReiniciar) o.alReiniciar(id); elegir(id); }
  }
  /* falta la portada de un caso: carpeta genérica */
  function sinFoto(ev) {
    var i = ev.target, g = i && i.getAttribute && i.getAttribute('data-generica');
    if (!g) return;
    i.removeAttribute('data-generica'); if (i.getAttribute('src') !== g) i.src = g;
  }
  function tecla(ev) { if (ev.key === 'Escape') quitarPregunta(); }

  window.MENU = {
    iniciar: function (raiz, opciones) {
      window.MENU.cerrar();
      op = opciones || {};
      op = { catalogo: op.catalogo || window.CATALOGO || [], progreso: op.progreso || {}, alElegir: op.alElegir, alReiniciar: op.alReiniciar, pantalla: op.pantalla };
      caja = document.createElement('div');
      caja.className = 'menu-raiz';
      caja.addEventListener('click', tocar);
      caja.addEventListener('keydown', tecla);
      caja.addEventListener('error', sinFoto, true);
      raiz.appendChild(caja);
      pintar(op.pantalla === 'casos' ? 'casos' : 'inicio', false);
    },
    cerrar: function () {
      pararFx(); clearTimeout(reloj);
      if (caja) caja.remove();
      caja = op = foco = null; ultimoToque = 0;
    }
  };
})();
