/* FX — animación ambiental para las ilustraciones. Sin dependencias, sin audio.
 *
 * FX.montar(contenedor, {efectos, luces, vineta, suelo, intensidad}) -> {parar()}
 *   contenedor : position:relative; dentro, la <img> a tamaño completo y las zonas táctiles.
 *   efectos    : lluvia polvo niebla lampara vela neon pendulo panoramica respirar
 *   luces      : [{x,y,r,tipo,color?}]  x,y en % de la imagen; r en % del ANCHO; color '255,180,90'.
 *                Cada luz se pinta según su `tipo` aunque el efecto homónimo no esté en `efectos`.
 *   vineta     : true/false. Por defecto sí, salvo si el único efecto es `respirar`.
 *   suelo      : % de altura donde empieza el suelo mojado de la lluvia (72). null = sin salpicaduras.
 *   intensidad : multiplicador global (1).
 *   Montar otra vez sobre el mismo contenedor sustituye lo anterior.
 *
 * Z-INDEX (dentro del contenedor, que pasa a ser `isolation:isolate`):
 *   1  capas ambientales, nunca capturan toques  -> poner las zonas táctiles y personas en z-index >= 2
 *   40 destello de revelar()      50 cortinilla de transicion() (ésta sí bloquea toques mientras dura)
 *
 * PANORAMICA mueve el propio `contenedor` (imagen + zonas + capas juntas, así nada se desalinea).
 *   Su PADRE debe recortar (overflow:hidden|clip); si no recorta, el efecto se omite:
 *     <div class="escena" style="overflow:hidden"><div class="camara">img + zonas</div></div>
 *     FX.montar(camara, …);  FX.transicion(escena, …)
 * RESPIRAR mueve la primera <img> del contenedor (o el propio elemento si es una <img>).
 *   Ambos usan las propiedades CSS scale/translate/rotate, compatibles con un `transform` previo.
 *
 * FX.transicion(contenedor, tipo, {alCubrir}) -> Promise
 *   Sin alCubrir: empieza en negro y DESCUBRE; llamarla justo DESPUÉS de cambiar la escena.
 *   Con alCubrir: cubre, ejecuta alCubrir() (cambiar ahí la escena; puede devolver una promesa,
 *   p. ej. img.decode()) y descubre. La animación suma < 600 ms.
 *
 * FX.escribir(elemento, texto, {velocidad, alTerminar}) -> {terminar(), activo}
 *   velocidad = caracteres por segundo (45). El texto completo está en el DOM desde el principio.
 * FX.revelar(elemento) -> Promise
 */
(function () {
  'use strict';

  var Z = { capa: 1, revelar: 40, transicion: 50 };
  var TAU = Math.PI * 2;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function reducido() { return !!mq.matches; }
  function azar(a, b) { return a + Math.random() * (b - a); }
  function limitar(v, a, b) { return v < a ? a : v > b ? b : v; }
  function crear(css, etiqueta) {
    var e = document.createElement(etiqueta || 'div');
    e.style.cssText = css;
    e.setAttribute('aria-hidden', 'true');
    return e;
  }

  /* ---------- Bucle único compartido ---------- */
  var activos = new Set();      // funciones (ahora, dt) que quieren fotogramas
  var idRaf = 0, ultimo = 0, relojMs = 0, coste = { n: 0, ms: 0, max: 0 };

  function fotograma(ahora) {
    idRaf = 0;
    var dt = Math.min(ahora - ultimo, 100);   // tras una pausa no hay saltos
    ultimo = ahora;
    relojMs += dt;
    var t0 = performance.now();
    activos.forEach(function (f) {
      try { f(relojMs, dt); } catch (e) { activos.delete(f); console.error('FX', e); }
    });
    var c = performance.now() - t0;
    coste.n++; coste.ms += c; if (c > coste.max) coste.max = c;
    arrancar();
  }
  function arrancar() {
    if (!idRaf && activos.size && !document.hidden) idRaf = requestAnimationFrame(fotograma);
  }
  function activar(f) {
    if (!idRaf) ultimo = performance.now();
    activos.add(f);
    arrancar();
  }
  function desactivar(f) {
    activos.delete(f);
    if (!activos.size && idRaf) { cancelAnimationFrame(idRaf); idRaf = 0; }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (idRaf) cancelAnimationFrame(idRaf); idRaf = 0; }
    else { ultimo = performance.now(); arrancar(); }
  });

  /* ---------- Observadores compartidos (referencias débiles: sin fugas) ---------- */
  var montajes = new WeakMap(), nMontajes = 0;
  // Avisa también cuando el contenedor sale del DOM o vuelve a él.
  var verVisible = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var m = montajes.get(e.target); if (m) m.visible(e.isIntersecting); });
  }) : null;
  var verTamano = window.ResizeObserver ? new ResizeObserver(function (es) {
    es.forEach(function (e) { var m = montajes.get(e.target); if (m) m.medir(); });
  }) : null;

  /* ---------- Texturas compartidas ---------- */
  var cacheMota = {};
  function mota(rgb) {
    if (cacheMota[rgb]) return cacheMota[rgb];
    var c = document.createElement('canvas'); c.width = c.height = 32;
    var g = c.getContext('2d'), d = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    d.addColorStop(0, 'rgba(' + rgb + ',1)');
    d.addColorStop(0.35, 'rgba(' + rgb + ',.55)');
    d.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = d; g.fillRect(0, 0, 32, 32);
    return (cacheMota[rgb] = c);
  }

  /* ---------- Luces ---------- */
  var COLOR = { lampara: '255,178,92', vela: '255,160,66', neon: '176,214,255', pendulo: '255,214,130' };

  // Ruido suave en [-1,1]: suma de senos de periodos que no casan entre sí.
  function ondula(t, f, s) {
    return Math.sin(t * f + s) * 0.5 + Math.sin(t * f * 2.17 + s * 1.7) * 0.3 + Math.sin(t * f * 4.31 + s * 2.9) * 0.2;
  }

  function Luz(def, raiz, k) {
    var tipo = COLOR[def.tipo] ? def.tipo : 'lampara';
    var tono = def.color || COLOR[tipo], r = +def.r || 12;
    var base = 'position:absolute;border-radius:50%;pointer-events:none;z-index:' + Z.capa +
      ';left:' + def.x + '%;top:' + def.y + '%;transform:translate(-50%,-50%);aspect-ratio:1;will-change:opacity,transform;';
    // En color-dodge un canal casi saturado quema las sombras en rojo: se usa el tono atenuado.
    var tenue = tono.split(',').map(function (c) { return Math.round(c * 0.42); }).join(',');
    function disco(radio, alfa, mezcla, corte) {
      var a = Math.min(1, alfa * k), rgb = mezcla === 'color-dodge' ? tenue : tono;
      var e = crear(base + 'width:' + radio * 2 + '%;mix-blend-mode:' + mezcla +
        ';background:radial-gradient(circle closest-side,rgba(' + rgb + ',' + a + ') 0%,rgba(' + rgb + ',' + a * 0.62 + ') ' +
        corte + '%,rgba(' + rgb + ',' + a * 0.2 + ') ' + (corte + 30) + '%,rgba(' + rgb + ',0) 100%);');
      raiz.appendChild(e);
      return e;
    }
    this.tipo = tipo; this.x = +def.x; this.y = +def.y; this.r = r;
    this.s = azar(0, 100);
    this.nivel = 1; this.prox = azar(3, 8); this.corte = null;
    if (tipo === 'pendulo') {
      this.nucleo = disco(r * 0.62, 1, 'color-dodge', 40);
      this.halo = null;
    } else {
      // color-dodge aclara lo ya pintado sin lavar las sombras: parece luz sobre el cuadro.
      this.halo = disco(r * 1.7, tipo === 'neon' ? 0.75 : 0.85, 'color-dodge', 28);
      this.nucleo = disco(r * (tipo === 'vela' ? 0.5 : 0.75), tipo === 'vela' ? 0.34 : 0.2, 'screen', 18);
    }
  }
  Luz.prototype.paso = function (t) {
    var s = this.s, n = this.nucleo, h = this.halo, v;
    if (this.tipo === 'pendulo') {
      var a = Math.sin(t * Math.PI);                       // periodo 2 s, como un reloj de pared
      n.style.transform = 'translate(' + (-50 + a * 62) + '%,' + (-50 - a * a * 9) + '%)';
      n.style.opacity = 0.35 + 0.65 * (1 - a * a);         // destella al pasar por el centro
      return;
    }
    if (this.tipo === 'vela') {
      var rafaga = 0.5 + 0.5 * Math.sin(t * 0.37 + s);     // ratos tranquilos y ratos inquietos
      v = 0.8 + ondula(t, 5.2, s) * (0.08 + 0.14 * rafaga);
      h.style.opacity = v;
      h.style.transform = 'translate(' + (-50 + ondula(t, 2.3, s + 9) * 1.2) + '%,-50%) scale(' + (0.95 + v * 0.06) + ')';
      n.style.opacity = limitar(v + ondula(t, 8.5, s + 4) * 0.12, 0, 1);
      n.style.transform = 'translate(' + (-50 + ondula(t, 3.1, s) * 4) + '%,' + (-50 - (v - 0.8) * 22) + '%) scale(' +
        (1 + ondula(t, 6, s) * 0.05) + ',' + (0.9 + v * 0.14) + ')';
    } else if (this.tipo === 'neon') {
      v = 0.9 + Math.sin(t * 47 + s) * 0.03 + ondula(t, 1.3, s) * 0.07;
      if (!this.corte && t > (this.ini || (this.ini = t)) + this.prox) {
        // Tartamudeo ocasional: 2 caídas en ~0,8 s (por debajo de 3 destellos/s).
        this.corte = [t, t + 0.42]; this.fuerza = azar(0.45, 0.7);
      }
      if (this.corte) {
        for (var i = 0; i < 2; i++) {
          var u = (t - this.corte[i]) / 0.2;
          if (u > 0 && u < 1) v *= 1 - this.fuerza * Math.sin(u * Math.PI);
        }
        if (t > this.corte[1] + 0.4) { this.corte = null; this.ini = t; this.prox = azar(5, 13); }
      }
      h.style.opacity = v; n.style.opacity = v;
    } else {
      // Bombilla vieja: respiración lenta y, muy de vez en cuando, una bajada de tensión.
      v = 0.86 + ondula(t, 0.9, s) * 0.09;
      v -= 0.16 * Math.pow(Math.max(0, Math.sin(t * 0.41 + s)), 60) * (0.6 + 0.4 * Math.sin(t * 13));
      h.style.opacity = v;
      n.style.opacity = limitar(v + 0.05, 0, 1);
    }
    this.nivel = v;
  };

  /* ---------- Polvo ---------- */
  function Polvo(m) {
    this.m = m; this.p = [];
    this.img = mota('255,226,178');
  }
  Polvo.prototype.medir = function () {
    var m = this.m, n = Math.round(limitar(m.w * m.h / 4400, 26, 80));
    while (this.p.length < n) this.p.push(this.nacer({}, true));
    this.p.length = n;
  };
  Polvo.prototype.nacer = function (q, yaVivo) {
    var ls = this.m.luces.filter(function (l) { return l.tipo !== 'pendulo'; });
    if (ls.length && Math.random() < 0.7) {               // la mayoría flota donde da la luz
      var l = ls[Math.random() * ls.length | 0], a = azar(0, TAU), d = Math.sqrt(Math.random()) * l.r * 1.5;
      q.x = l.x + Math.cos(a) * d; q.y = l.y + (Math.sin(a) * d + l.r * 0.35) * this.m.w / this.m.h;
    } else { q.x = azar(0, 100); q.y = azar(8, 95); }
    q.z = Math.random();                                  // cercanía
    q.t = azar(0.6, 1.3) + (q.z > 0.93 ? azar(1.6, 2.6) : q.z * 0.5);
    q.a = q.z > 0.93 ? 0.24 : azar(0.6, 1.15);
    q.vx = azar(-0.35, 0.35); q.vy = azar(-0.45, 0.12); q.s = azar(0, 100);
    q.vida = azar(9, 20); q.edad = yaVivo ? azar(0, q.vida) : 0;
    return q;
  };
  Polvo.prototype.pintar = function (g, t, dt) {
    var m = this.m, w = m.w, h = m.h, esc = Math.sqrt(w / 390);
    for (var i = 0; i < this.p.length; i++) {
      var q = this.p[i];
      q.edad += dt;
      if (q.edad > q.vida) this.nacer(q);
      q.x += (q.vx + Math.sin(t * 0.5 + q.s) * 0.5) * dt;
      q.y += (q.vy + Math.cos(t * 0.37 + q.s * 2) * 0.35) * dt;
      var luz = 0.16;                                     // en penumbra apenas se ven
      for (var j = 0; j < m.luces.length; j++) {
        var l = m.luces[j], dx = q.x - l.x, dy = (q.y - l.y) * h / w, d = Math.sqrt(dx * dx + dy * dy) / (l.r * 1.9);
        if (d < 1 && l.tipo !== 'pendulo') luz = Math.max(luz, (1 - d * d) * l.nivel);
      }
      if (!m.luces.length) luz = 0.5;
      var a = q.a * luz * Math.sin(Math.PI * q.edad / q.vida) * (0.72 + 0.28 * Math.sin(t * 1.3 + q.s)) * m.k;
      if (a < 0.012) continue;
      var r = q.t * esc * 2;
      g.globalAlpha = Math.min(a, 1);
      g.drawImage(this.img, q.x * w / 100 - r, q.y * h / 100 - r, r * 2, r * 2);
    }
    g.globalAlpha = 1;
  };

  /* ---------- Lluvia ---------- */
  var INCL = -0.17;                                       // desplazamiento horizontal por unidad de caída
  var PLANOS = [                                          // lejos -> cerca
    { v: 620, l: 13, g: 0.6, a: 0.2, p: 0.52 },
    { v: 860, l: 22, g: 0.8, a: 0.27, p: 0.34 },
    { v: 1180, l: 38, g: 1.15, a: 0.21, p: 0.14 }
  ];
  function Lluvia(m, suelo) {
    this.m = m; this.suelo = suelo; this.gotas = [[], [], []]; this.sal = []; this.brillos = [];
    this.pend = 0; this.img = mota('255,205,140');
  }
  Lluvia.prototype.medir = function () {
    var m = this.m, total = limitar(m.w * m.h / 1250, 80, 280), self = this;
    this.esc = Math.sqrt(m.w / 390);
    PLANOS.forEach(function (pl, i) {
      var g = self.gotas[i], n = Math.round(total * pl.p);
      while (g.length < n) g.push({ x: Math.random() * 1.25, y: azar(-0.1, 1), k: azar(0.75, 1.2) });
      g.length = n;
    });
    this.brillos = [];
    if (this.suelo == null) return;
    var ls = m.luces.filter(function (l) { return l.tipo !== 'pendulo'; });
    for (var i = 0; i < 9; i++) {                         // reflejos que titilan bajo las luces
      var l = ls.length ? ls[i % ls.length] : null;
      this.brillos.push({
        x: limitar((l ? l.x : azar(10, 90)) + azar(-17, 17), 2, 98) / 100,
        y: (this.suelo + 5 + Math.random() * (92 - this.suelo)) / 100,
        w: azar(9, 20), h: azar(1.4, 2.8), f: azar(0.7, 1.9), s: azar(0, 100)
      });
    }
  };
  Lluvia.prototype.pintar = function (g, t, dt) {
    var m = this.m, w = m.w, h = m.h, e = this.esc, i, j, k;
    var viento = 1 + Math.sin(t * 0.23) * 0.25;
    var inc = INCL * viento;
    // Reflejos en el suelo mojado
    for (i = 0; i < this.brillos.length; i++) {
      var b = this.brillos[i], al = Math.max(0, ondula(t, b.f, b.s));
      if (al < 0.03) continue;
      g.globalAlpha = al * 0.42 * m.k;
      g.drawImage(this.img, b.x * w - b.w * e, b.y * h - b.h * e, b.w * 2 * e, b.h * 2 * e);
    }
    g.globalAlpha = 1; g.lineCap = 'round';
    // Gotas: por plano, un solo trazo frío y otro cálido para las que cruzan una luz
    for (i = 0; i < 3; i++) {
      var pl = PLANOS[i], gs = this.gotas[i], calidas = [];
      g.lineWidth = pl.g * e;
      g.strokeStyle = 'rgba(188,208,224,' + pl.a * m.k + ')';
      g.beginPath();
      for (j = 0; j < gs.length; j++) {
        var q = gs[j], paso = pl.v * e * q.k * dt;
        q.y += paso / h; q.x += paso * inc / w;
        if (q.y > 1.05) { q.y = azar(-0.12, -0.04); q.x = Math.random() * 1.25; q.k = azar(0.75, 1.2); }
        var x = q.x * w, y = q.y * h, L = pl.l * e * q.k, cal = false;
        for (k = 0; k < m.luces.length && !cal; k++) {
          var l = m.luces[k], dx = x - l.x * w / 100, dy = y - l.y * h / 100, R = l.r * w / 100 * 1.15;
          cal = dx * dx + dy * dy < R * R;
        }
        if (cal) { calidas.push(x, y, L); continue; }
        g.moveTo(x, y); g.lineTo(x - L * inc, y - L);
      }
      g.stroke();
      if (calidas.length) {
        g.strokeStyle = 'rgba(255,214,156,' + pl.a * 1.9 * m.k + ')';
        g.beginPath();
        for (j = 0; j < calidas.length; j += 3) {
          g.moveTo(calidas[j], calidas[j + 1]);
          g.lineTo(calidas[j] - calidas[j + 2] * inc, calidas[j + 1] - calidas[j + 2]);
        }
        g.stroke();
      }
    }
    // Ondas de las gotas al caer
    if (this.suelo == null) return;
    this.pend += dt * 13;
    while (this.pend > 1) {
      this.pend--;
      if (this.sal.length < 14) {
        var py = Math.sqrt(Math.random());
        this.sal.push({ x: Math.random() * w, y: (this.suelo + py * (99 - this.suelo)) / 100 * h, r: (2 + py * 5) * e, u: 0 });
      }
    }
    g.lineWidth = 0.8 * e;
    for (i = this.sal.length - 1; i >= 0; i--) {
      var o = this.sal[i];
      o.u += dt / 0.5;
      if (o.u >= 1) { this.sal.splice(i, 1); continue; }
      var r = o.r * (0.25 + o.u * 0.75);
      g.strokeStyle = 'rgba(214,222,226,' + (1 - o.u) * 0.34 * m.k + ')';
      g.beginPath(); g.ellipse(o.x, o.y, r, r * 0.34, 0, 0, TAU); g.stroke();
    }
  };

  /* ---------- Niebla: dos bancos pintados una vez que sólo se trasladan ---------- */
  function Niebla(raiz, k) {
    this.b = [[44, 66, 95, 0.95, 26], [16, 60, 150, 0.6, 14]].map(function (d) {
      var T = 320, H = 130, c = crear('position:absolute;left:0;top:' + d[0] + '%;width:300%;height:' + d[1] +
        '%;pointer-events:none;will-change:transform,opacity;z-index:' + Z.capa, 'canvas');
      c.width = T * 2; c.height = H;
      var g = c.getContext('2d');
      for (var i = 0; i < d[4]; i++) {
        var r = azar(26, 58), x = azar(0, T), y = limitar(H / 2 + (Math.random() + Math.random() - 1) * H * 0.42, r * 0.5, H - r * 0.5), a = azar(0.05, 0.13) * k;
        for (var v = -1; v < 3; v++) {                    // repetido cada T: empalma sin costura
          g.save(); g.translate(x + v * T, y); g.scale(1.7, 0.5);
          var q = g.createRadialGradient(0, 0, 0, 0, 0, r);
          q.addColorStop(0, 'rgba(176,192,200,' + a + ')'); q.addColorStop(1, 'rgba(176,192,200,0)');
          g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore();
        }
      }
      raiz.appendChild(c);
      return { e: c, dur: d[2], op: d[3], f: Math.random() };
    });
  }
  Niebla.prototype.paso = function (t) {
    this.b.forEach(function (b, i) {
      var u = (t / b.dur + b.f) % 1;
      b.e.style.transform = 'translate3d(' + (i ? u - 1 : -u) * 50 + '%,' + Math.sin(t * 0.13 + i * 2) * 3 + '%,0)';
      b.e.style.opacity = b.op * (0.82 + 0.18 * Math.sin(t * 0.21 + i * 3));
    });
  };

  /* ---------- Montaje ---------- */
  function guardar(e, props) {
    var v = props.map(function (p) { return e.style[p]; });
    return function () { props.forEach(function (p, i) { e.style[p] = v[i] || ''; }); };
  }

  function montar(contenedor, op) {
    if (!contenedor) return { parar: function () {} };
    op = op || {};
    var previo = montajes.get(contenedor);
    if (previo) previo.parar();

    var efectos = op.efectos || [], fijo = reducido();
    function hay(n) { return efectos.indexOf(n) >= 0; }
    var restaurar = [], vivo = true;
    var esImg = contenedor.tagName === 'IMG';
    // Sin z-index propio: así cada halo se mezcla directamente con la ilustración.
    var raiz = crear('position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit;');
    raiz.className = 'fx-capas';

    var m = {
      w: 0, h: 0, k: op.intensidad == null ? 1 : op.intensidad, luces: [],
      medir: function () {
        if (!vivo) return;
        m.w = contenedor.clientWidth; m.h = contenedor.clientHeight;
        if (!lienzo || !m.w || !m.h) return;
        var d = Math.min(window.devicePixelRatio || 1, 2);
        d = Math.min(d, Math.sqrt(1.6e6 / (m.w * m.h)));  // en tabletas grandes, tope de píxeles
        var W = Math.round(m.w * d), H = Math.round(m.h * d);
        if (lienzo.width !== W || lienzo.height !== H) { lienzo.width = W; lienzo.height = H; }
        g.setTransform(W / m.w, 0, 0, H / m.h, 0, 0);
        pintores.forEach(function (p) { p.medir(); });
      },
      visible: function (si) { if (vivo && !fijo) (si ? activar : desactivar)(paso); },
      parar: function () {
        if (!vivo) return;
        vivo = false; nMontajes--;
        desactivar(paso);
        if (verVisible) verVisible.unobserve(contenedor);
        if (verTamano) verTamano.unobserve(contenedor);
        if (montajes.get(contenedor) === m) montajes.delete(contenedor);
        raiz.querySelectorAll('canvas').forEach(function (c) { c.width = c.height = 0; });  // iOS libera antes
        raiz.remove();
        restaurar.forEach(function (f) { f(); });
      }
    };

    var lienzo = null, g = null, pintores = [], niebla = null, retrato = null, camara = false;
    if (!esImg) {
      restaurar.push(guardar(contenedor, ['isolation']));
      contenedor.style.isolation = 'isolate';
      (op.luces || []).forEach(function (l) { m.luces.push(new Luz(l, raiz, m.k)); });
      if (!fijo) {
        if (hay('niebla')) niebla = new Niebla(raiz, m.k);
        if (hay('polvo')) pintores.push(new Polvo(m));
        if (hay('lluvia')) pintores.push(new Lluvia(m, op.suelo === undefined ? 72 : op.suelo));
        if (pintores.length) {
          lienzo = crear('position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:' + Z.capa, 'canvas');
          g = lienzo.getContext('2d');
          if (g) raiz.appendChild(lienzo); else { lienzo = null; pintores = []; }
        }
      }
      var soloRetrato = efectos.length === 1 && efectos[0] === 'respirar';
      if (op.vineta === undefined ? !soloRetrato : op.vineta) {
        raiz.appendChild(crear('position:absolute;inset:0;pointer-events:none;z-index:' + Z.capa +
          ';background:radial-gradient(ellipse 78% 74% at 50% 48%,rgba(6,5,8,0) 52%,rgba(6,5,8,.2) 78%,rgba(6,5,8,.52) 100%);'));
      }
      contenedor.appendChild(raiz);
    }
    if (!fijo && hay('respirar')) {
      retrato = esImg ? contenedor : contenedor.querySelector('img');
      if (retrato) {
        restaurar.push(guardar(retrato, ['scale', 'translate', 'rotate', 'transformOrigin', 'willChange']));
        retrato.style.transformOrigin = '50% 100%';
        retrato.style.willChange = 'scale, translate, rotate';
      }
    }
    if (!fijo && !esImg && hay('panoramica') && contenedor.parentElement) {
      camara = getComputedStyle(contenedor.parentElement).overflowX !== 'visible';
      if (camara) {
        restaurar.push(guardar(contenedor, ['scale', 'translate', 'willChange']));
        contenedor.style.willChange = 'scale, translate';
      }
    }

    // Lluvia y cámara a 60 fps; lo demás es tan lento que con 30 basta (batería).
    var minimo = hay('lluvia') || camara ? 13 : 30, acum = 0, fase = azar(0, 10);
    function paso(ms, dtms) {
      if (raiz.parentNode !== contenedor && !esImg) { m.parar(); return; }  // el motor vació el contenedor
      acum += dtms;
      if (acum < minimo) return;
      var dt = Math.min(acum, 100) / 1000, t = ms / 1000 + fase, i;
      acum = 0;
      for (i = 0; i < m.luces.length; i++) m.luces[i].paso(t);
      if (niebla) niebla.paso(t);
      if (lienzo && m.w) {
        g.clearRect(0, 0, m.w, m.h);
        for (i = 0; i < pintores.length; i++) pintores[i].pintar(g, t, dt);
      }
      if (retrato) {
        var u = t * TAU / 4.8, a = Math.sin(u + 0.35 * Math.sin(u));       // inspira algo más rápido que espira
        retrato.style.scale = (1.008 + a * 0.003).toFixed(5) + ' ' + (1.011 + a * 0.007).toFixed(5);
        retrato.style.rotate = (Math.sin(t * 0.43) * 0.22).toFixed(4) + 'deg';
        retrato.style.translate = (Math.sin(t * 0.31 + 1) * 0.18).toFixed(4) + '% 0';
      }
      if (camara) {
        var s = 0.04 + 0.014 * Math.sin(t * TAU / 47), mx = s * 46;        // nunca deja ver el borde
        contenedor.style.scale = (1 + s).toFixed(5);
        contenedor.style.translate = (Math.sin(t * TAU / 38) * mx).toFixed(4) + '% ' + (Math.cos(t * TAU / 53) * mx).toFixed(4) + '%';
      }
    }

    montajes.set(contenedor, m); nMontajes++;
    m.medir();
    if (verTamano) verTamano.observe(contenedor);
    if (!fijo) {
      if (verVisible) verVisible.observe(contenedor); else m.visible(true);
    }
    return { parar: m.parar };
  }

  /* ---------- Transiciones ---------- */
  function espera(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function animar(e, cuadros, ms, curva, extra) {
    if (!e.animate) return null;
    var o = { duration: ms, easing: curva, fill: 'both' };
    for (var k in extra) o[k] = extra[k];
    return e.animate(cuadros, o);
  }
  var ABRE = 'cubic-bezier(.5,0,.2,1)', SUAVE = 'cubic-bezier(.3,0,.3,1)';
  var enCurso = new WeakMap();

  function transicion(contenedor, tipo, op) {
    op = op || {};
    function cambiar() {
      try { return Promise.resolve(op.alCubrir && op.alCubrir()).catch(function (e) { console.error('FX', e); }); }
      catch (e) { console.error('FX', e); return Promise.resolve(); }
    }
    if (!contenedor || reducido()) return cambiar().then(function () {});

    var previo = enCurso.get(contenedor);
    if (previo) previo.remove();
    // pointer-events activo a propósito: evita toques sobre zonas que aún no se ven.
    var velo = crear('position:absolute;inset:0;overflow:hidden;border-radius:inherit;z-index:' + Z.transicion + ';');
    velo.className = 'fx-transicion';
    enCurso.set(contenedor, velo);
    var puerta = tipo === 'puerta', calle = tipo === 'calle', hojas = [], vivas = [];
    if (puerta) {
      hojas = [-1, 1].map(function (l) {
        var izq = l < 0, h = crear('position:absolute;top:0;bottom:0;width:50.5%;' + (izq ? 'left:0' : 'right:0') +
          ';will-change:transform;background:linear-gradient(' + (izq ? 90 : 270) + 'deg,#070607,#0d0b0b 60%,#1b1410 97%,#6d4a26 99.6%,#c08a4a);' +
          'box-shadow:0 0 34px 6px rgba(0,0,0,.75);');
        velo.appendChild(h);
        return h;
      });
    } else velo.style.background = '#070708';
    if (contenedor.appendChild) contenedor.appendChild(velo);

    function mover(abrir, ms) {
      vivas.forEach(function (a) { a.cancel(); });
      vivas = [];
      function poner(e, cerrado, abierto, curva, extra) {
        var a = animar(e, abrir ? [cerrado, abierto] : [abierto, cerrado], ms, curva, extra);
        if (a) vivas.push(a);
      }
      if (puerta) hojas.forEach(function (h, i) {
        poner(h, { transform: 'translateX(0)' }, { transform: 'translateX(' + (i ? 104 : -104) + '%)' }, ABRE);
      });
      else poner(velo, { opacity: 1 }, { opacity: 0 }, SUAVE);
      if (calle) Array.prototype.forEach.call(contenedor.children, function (e) {
        if (e === velo) return;
        poner(e, { transform: 'translateX(' + (abrir ? 7 : -7) / 100 * contenedor.clientWidth + 'px)' }, { transform: 'translateX(0)' },
          abrir ? 'cubic-bezier(.1,.6,.2,1)' : 'cubic-bezier(.5,0,.9,.5)', { composite: 'add' });
      });
      // setTimeout y no `finished`: se resuelve también con la pestaña oculta.
      return espera(ms);
    }
    function recolocar() { if (enCurso.get(contenedor) === velo && velo.parentNode !== contenedor) contenedor.appendChild(velo); }
    function limpiar() {
      vivas.forEach(function (a) { a.cancel(); });
      velo.remove();
      if (enCurso.get(contenedor) === velo) enCurso.delete(contenedor);
    }
    if (!op.alCubrir) return mover(true, puerta ? 540 : 460).then(limpiar);
    return mover(false, 220).then(function () {
      var p = cambiar();
      recolocar();                                        // por si alCubrir vació el contenedor
      return Promise.race([p, espera(4000)]);
    }).then(function () { recolocar(); return mover(true, puerta ? 350 : 320); }).then(limpiar);
  }

  /* ---------- Máquina de escribir ---------- */
  var escribiendo = new WeakMap();
  function escribir(elemento, texto, op) {
    op = op || {};
    texto = texto == null ? '' : String(texto);
    var previo = escribiendo.get(elemento);
    if (previo) previo.abandonar();
    var cps = op.velocidad > 0 ? op.velocidad : 45;
    var letras = Array.from(texto), i = 0, saldo = 0;
    var ctl = { activo: true, terminar: function () { fin(true); }, abandonar: function () { fin(false); } };
    function fin(completo) {
      if (!ctl.activo) return;
      ctl.activo = false;
      desactivar(paso);
      if (escribiendo.get(elemento) === ctl) escribiendo.delete(elemento);
      if (completo) { elemento.textContent = texto; if (op.alTerminar) op.alTerminar(); }
    }
    if (reducido() || !letras.length) {
      elemento.textContent = texto;
      ctl.activo = false;
      if (op.alTerminar) setTimeout(op.alTerminar, 0);
      return ctl;
    }
    // Lo pendiente ya ocupa su sitio, transparente: las líneas no saltan mientras se escribe.
    var visto = document.createElement('span'), resto = document.createElement('span');
    resto.style.opacity = '0';
    resto.textContent = texto;
    elemento.textContent = '';
    elemento.appendChild(visto); elemento.appendChild(resto);
    function paso(ms, dt) {
      if (visto.parentNode !== elemento) { ctl.abandonar(); return; }   // alguien reescribió el elemento
      if (!elemento.isConnected) { ctl.terminar(); return; }
      saldo += dt * cps / 1000;
      var antes = i;
      while (saldo >= 1 && i < letras.length) {
        var c = letras[i++], sig = letras[i];
        saldo--;
        if (sig === ' ' || sig === '\n') saldo -= /[.!?…]/.test(c) ? cps * 0.2 : /[,;:]/.test(c) ? cps * 0.08 : 0;
      }
      if (i >= letras.length) { ctl.terminar(); return; }
      if (i !== antes) {
        visto.textContent = letras.slice(0, i).join('');
        resto.textContent = letras.slice(i).join('');
      }
    }
    escribiendo.set(elemento, ctl);
    activar(paso);
    return ctl;
  }

  /* ---------- Destello de pista ---------- */
  function revelar(elemento) {
    if (!elemento || !elemento.isConnected) return Promise.resolve();
    // Se cuelga del padre posicionado: sobrevive si el motor retira la zona y queda bajo los paneles.
    var padre = elemento.offsetParent || document.body;
    var a = elemento.getBoundingClientRect(), b = padre.getBoundingClientRect(), esc = b.width / padre.offsetWidth || 1;
    var x = (a.left + a.width / 2 - b.left) / esc - padre.clientLeft + padre.scrollLeft;
    var y = (a.top + a.height / 2 - b.top) / esc - padre.clientTop + padre.scrollTop;
    var R = limitar(Math.max(a.width, a.height) / esc * 0.62, 38, 170);
    var caja = crear('position:absolute;width:0;height:0;pointer-events:none;mix-blend-mode:screen;z-index:' + Z.revelar + ';left:' + x + 'px;top:' + y + 'px;');
    caja.className = 'fx-revelar';
    function disco(r, css) {
      var e = crear('position:absolute;border-radius:50%;left:' + -r + 'px;top:' + -r + 'px;width:' + r * 2 + 'px;height:' + r * 2 + 'px;box-sizing:border-box;' + css);
      caja.appendChild(e);
      return e;
    }
    var halo = disco(R * 1.35, 'background:radial-gradient(circle closest-side,rgba(255,236,180,.8),rgba(255,196,92,.42) 34%,rgba(255,170,60,.12) 68%,rgba(255,170,60,0));');
    var aro = disco(R, 'border:3px solid rgb(255,222,145);box-shadow:0 0 20px 3px rgba(255,186,80,.9),inset 0 0 20px 2px rgba(255,186,80,.65);');
    padre.appendChild(caja);
    var dur = 1050;
    if (reducido()) { aro.style.opacity = 0.85; halo.style.opacity = 0.5; }
    else {
      animar(halo, [{ opacity: 0, transform: 'scale(.35)' }, { opacity: 1, transform: 'scale(.95)', offset: 0.24 }, { opacity: 0, transform: 'scale(1.12)' }], dur, 'ease-out');
      animar(aro, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(.86)', offset: 0.45 }, { opacity: 0, transform: 'scale(1.12)' }], dur * 0.85, 'cubic-bezier(.15,.7,.3,1)');
      for (var i = 0; i < 9; i++) {
        var ang = i / 9 * TAU + azar(-0.25, 0.25), d = R * azar(0.75, 1.3), r = azar(5, 8);
        var ch = disco(r, 'opacity:0;background:radial-gradient(circle closest-side,#fff6d8,rgba(255,205,110,.85) 45%,rgba(255,190,90,0));');
        animar(ch, [
          { opacity: 0, transform: 'translate(' + Math.cos(ang) * d * 0.3 + 'px,' + Math.sin(ang) * d * 0.3 + 'px) scale(.4)' },
          { opacity: 1, transform: 'translate(' + Math.cos(ang) * d * 0.8 + 'px,' + Math.sin(ang) * d * 0.8 + 'px) scale(1.25)', offset: 0.4 },
          { opacity: 0, transform: 'translate(' + Math.cos(ang) * d + 'px,' + (Math.sin(ang) * d + 9) + 'px) scale(.3)' }
        ], azar(720, 1000), 'cubic-bezier(.15,.6,.4,1)');
      }
    }
    return espera(dur).then(function () { caja.remove(); });
  }

  window.FX = {
    montar: montar, transicion: transicion, escribir: escribir, revelar: revelar, Z: Z,
    /* Diagnóstico para pruebas. */
    _estado: function () { return { montajes: nMontajes, activos: activos.size, bucle: !!idRaf, coste: coste }; }
  };
})();
