/* ============================================================================
   MOTOR de aventura gráfica (v2: escena tocable a pantalla completa).
   Lee CASO, ZONAS, SPRITES, EXTRAS, MAPAS y UI; usa FX. Formatos en CONTRATO.md.
   Orden: utilidades · estado y condiciones · minijuegos · PERSONAJES · ESCENA · subtítulos ·
          conversación · capas (cuaderno, plano, teléfono, placa) · ayuda · arranque.
   ========================================================================== */
(() => {
'use strict';
/* Qué casos se pueden jugar lo dice CASOS_LISTOS, en catalogo.js. El caso 1 va en index.html (sus sprites y objetos sirven a todos);
   de los demás no se pide nada hasta que se abre su carpeta: ver cargarCaso(). */
/* Datos del caso abierto. Los rellena usar(id); caso1 = window.CASO/ZONAS, el resto = window.CASOS/ZONAS_CASOS */
let C, Z, LUG, PIS, PER, HEC, LABO, TEC, NCLAVES, NP, LARGO, SPR, EXT, MAPA, FIGS;
const FX = window.FX || {};
const INSP = 'Inspectora De la Peña';

/* ---------- Utilidades ---------- */
const $ = (q, d = document) => d.querySelector(q);
const $$ = (q, d = document) => [...d.querySelectorAll(q)];
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
const lim = (v, a, b) => Math.max(a, Math.min(b, v));
const parr = (t) => arr(t).flatMap((x) => String(x).split(/\n+/)).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join('');
const indice = (l) => Object.fromEntries(arr(l).map((x) => [x.id, x]));
const azar = (l) => l[Math.floor(Math.random() * l.length)];
const ladeo = (t, g = 2) => { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) % 997; return ((h / 997 - .5) * 2 * g).toFixed(2); };   // giro fijo por id: nada baila al repintar
const datosDe = (id) => (id === 'caso1' ? window.CASO : (window.CASOS || {})[id]) || null;
const zonasDe = (id) => (id === 'caso1' ? window.ZONAS : (window.ZONAS_CASOS || {})[id]) || {};
const ficha = (id) => arr(window.CATALOGO).find((c) => c.id === id) || null;
/* todos los casos conocidos, cargados o no */
const ids = () => [...new Set([...(window.CASO ? ['caso1'] : []), ...arr(window.CATALOGO).map((c) => c.id), ...Object.keys(window.CASOS || {})])];
function usar(id) {
  caso = id; C = Object.assign({ id, titulo: 'Falta el caso', lugares: [] }, datosDe(id)); C.solucion = C.solucion || {};
  Z = Object.assign({ lugares: {}, pistas: {}, retratos: {}, vinetas: {} }, zonasDe(id));
  Z.retratos = Object.assign({ protagonista: 'img/r_protagonista.jpg', tecnica: 'img/r_tecnica.jpg' }, Z.retratos);
  LUG = indice(C.lugares); PIS = indice(C.pistas); PER = indice(C.personas); HEC = indice(C.hechos);
  LABO = C.laboratorio || {}; TEC = LABO.persona;
  NCLAVES = C.solucion.clavesMinimas || 3; NP = arr(C.pistas).length; LARGO = NP > 16;   // casos largos: fotos más apretadas y gente separada en dos grupos
  const s = (window.SPRITES || {})[id] || {}, c1 = ((window.SPRITES || {}).caso1 || {}).personas || {};
  SPR = { lugares: s.lugares || {}, personas: { protagonista: c1.protagonista, tecnica: c1.tecnica, ...s.personas } };
  FIGS = indice(arr(C.lugares).flatMap((l) => arr(l.figurantes)));
  EXT = (window.EXTRAS || {})[id] || {}; MAPA = (window.MAPAS || {})[id] || null;
}
let caso = null;
/* figurantes del lugar: los coloca SPRITES; nombre y textos pueden venir del caso. Sin dibujo no salen */
const figurantes = (id) => arr((SPR.lugares[id] || {}).figurantes).map((f) => {
  const b = FIGS[f.id] || {}, sp = SPR.personas[f.id] || {};
  return { nombre: b.nombre, textos: b.textos, img: sp.img, ancho: sp.ancho, alto_px: sp.alto, mira: sp.mira, poses: sp.poses, cuerpo: sp.cuerpo, talla: sp.talla, ...f };
}).filter((f) => f.img);
/* sospechosoSi: hasta que se cumple, nadie sabe que hay que sospechar de esa persona */
const esSos = (p) => !!p.sospechoso && cumple(p.sospechosoSi);
const sospechosos = () => arr(C.personas).filter(esSos);
const corto = (id) => (PER[id] ? PER[id].corto || PER[id].nombre.replace(/^(Agente|Doña|Don|Señora?|Inspectora?)\s+/, '').split(' ')[0] : '');
const nombreDe = (q) => (q === 'protagonista' || q === 'inspectora' ? INSP : (PER[q] || {}).nombre || '');

/* ---------- Estado ---------- */
const clave = (id) => 'crimenes-' + id;   // una partida guardada por caso
const nueva = () => ({
  v: 2, caso, intro: 0, sec: 'explorar', sub: null, pest: 'pistas',
  lugar: C.inicio || (arr(C.lugares)[0] || {}).id, atras: [], visitados: {}, conocidos: {},
  pistas: [], lab: {}, hechos: [], preg: {}, desm: {}, mostradas: {}, hablado: {}, tuto: {}, avisado: {},
  acu: { paso: 1, quien: null, ev: [] }, fallos: 0, fin: -1, resuelto: false, grande: false,
});
let S = null, EST = {}, enMenu = false, marca = {}, fxVivos = [], capa = null, listo = false, ocupado = false;
let tGuardar = 0;
const guardarYa = () => { clearTimeout(tGuardar); tGuardar = 0; if (!S) return; EST[caso] = S; try { localStorage.setItem(clave(caso), JSON.stringify(S)); } catch (e) { /* sin guardado: se juega igual */ } };
const guardar = () => { EST[caso] = S; if (!tGuardar) tGuardar = setTimeout(guardarYa, 60); };   // fuera del toque, para no frenarlo
addEventListener('pagehide', () => { if (tGuardar) guardarYa(); });

/* ---------- Condiciones ----------
   pista · hecho · lab:pista · lugar:id · persona:id (ya se ha hablado) · preg:persona.pregunta · !x niega */
const partes = (t) => { const x = t.replace(/^!/, ''), i = x.indexOf(':'); return i < 0 ? ['', x] : [x.slice(0, i), x.slice(i + 1)]; };
function cumple(c) {
  if (c == null || c === '') return true;
  return String(c).trim().split(/\s+/).every((t) => {
    const [a, b] = partes(t);
    const r = a === 'lab' ? S.lab[b] === 'ok' : a === 'lugar' ? !!S.visitados[b] : a === 'persona' ? !!S.hablado[b] : a === 'preg' ? !!S.preg[b] : S.pistas.includes(b) || S.hechos.includes(b);
    return t[0] === '!' ? !r : r;
  });
}
const lista = (id) => S.pistas.includes(id) && (!PIS[id].analisis || S.lab[id] === 'ok');
const pendientes = () => S.pistas.filter((id) => !lista(id));
/* con `si` incumplido solo se ve si lleva `bloqueado` */
const elems = (l) => arr(l && l.elementos).filter((e) => (cumple(e.si) || e.bloqueado) && !(e.tipo === 'pista' && !PIS[e.pista]) && !(e.tipo === 'persona' && !PER[e.persona]));
const lugarAbierto = (id) => !!LUG[id] && cumple(LUG[id].visibleSi);
/* en el mapa: lo visitado y lo que una pista o un hecho ha destapado */
const enMapa = (id) => !!LUG[id] && (!!S.visitados[id] || (!!LUG[id].visibleSi && cumple(LUG[id].visibleSi)));
const pregDe = (p) => arr(PER[p].preguntas).filter((q) => cumple(q.si));
/* reacción a una prueba: la primera variante que cumpla; si no, la base */
const formas = (p, ev) => { const b = (PER[p].alMostrar || {})[ev]; return b ? [...arr(b).flatMap((x) => arr(x.variantes)), ...arr(b)] : []; };
const reaccion = (p, ev) => formas(p, ev).find((r) => cumple(r.si) && arr(r.respuesta).length);
const clavePreg = (k, d) => (d.includes('.') ? d : k + '.' + d);
/* una línea es texto, [quien, texto] o {quien, texto}. «INSP: …» la dice la inspectora */
function linea(x) {
  const o = typeof x === 'string' ? { texto: x } : Array.isArray(x) ? { quien: x[0], texto: x[1] } : { ...x };
  const m = /^\s*INSP:\s*/.exec(o.texto || ''); if (m) { o.quien = 'inspectora'; o.texto = o.texto.slice(m[0].length); }
  return o;
}

/* Añade hechos o pistas. Devuelve lo nuevo que merece contarse. */
function dar(ids) {
  const nuevos = [];
  arr(ids).forEach((id) => {
    if (PIS[id]) { if (!S.pistas.includes(id)) { S.pistas.push(id); nuevos.push({ pista: id, texto: PIS[id].nombre }, ...dar(PIS[id].da)); } }
    else if (!S.hechos.includes(id)) { S.hechos.push(id); if (HEC[id] && HEC[id].texto && !HEC[id].oculto) nuevos.push({ hecho: id, texto: HEC[id].texto }); }
  });
  return nuevos;
}
/* Lo que cambia tras un hallazgo: sitios nuevos en el plano y muestras camino del laboratorio */
function novedades() {
  if (S.intro <= arr(C.intro).length || S.fin >= 0) return;
  const n = arr(C.lugares).filter((l) => l.visibleSi && enMapa(l.id) && !S.visitados[l.id] && !S.conocidos[l.id]);
  if (n.length) { n.forEach((l) => { S.conocidos[l.id] = 1; }); papelito(`Un sitio nuevo adonde ir: <b>${n.map((l) => esc(l.nombre)).join(', ')}</b>`, 'plano'); }
  llamadaPendiente(); mesa(); guardar();
}

/* ---------- Imágenes ---------- */
const ini = (t) => String(t).split(' ').filter((x) => x.length > 2).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
const imagen = (src, alt) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" data-r="${esc(ini(alt))}" draggable="false" decoding="async">` : `<div class="resv" role="img" aria-label="${esc(alt)}">${esc(ini(alt))}</div>`;
document.addEventListener('error', (e) => {
  const i = e.target; if (!i || i.tagName !== 'IMG' || i.closest('.menu-raiz')) return;
  if (i.dataset.obj) { i.outerHTML = OBJ_SVG[i.dataset.obj] || ''; return; }
  if (i.closest('.lienzo,.actor,.tras')) { i.remove(); return; }
  const f = i.closest('.fig'); if (f) { f.remove(); return; }
  const d = document.createElement('div'); d.className = 'resv'; d.textContent = i.dataset.r || ''; i.replaceWith(d);
}, true);
const imPista = (id) => imagen(Z.pistas[id], PIS[id].nombre);
const srcRet = (id) => Z.retratos[(PER[id] && PER[id].retrato) || id];
const imPer = (id) => imagen(srcRet(id), nombreDe(id));
const vin = (x) => Z.vinetas[x] || Z.pistas[x] || Z.retratos[x] || (Z.lugares[x] || {}).fondo;
/* caché de imágenes ya descargadas y decodificadas: al cambiar de sitio se pintan de golpe */
const CACHE = new Map();
function precarga(src) {
  if (!src) return Promise.resolve();
  if (!CACHE.has(src)) { const i = new Image(); i.decoding = 'async'; i.src = src; CACHE.set(src, { i, p: i.decode().then(() => { CACHE.get(src).ok = true; }).catch(() => 0) }); }
  return CACHE.get(src).p;
}
const sprite = (k) => SPR.personas[(PER[k] && PER[k].sprite) || k];
function imagenesDe(id) {
  const l = LUG[id]; if (!l) return [];
  return [(Z.lugares[id] || {}).fondo, ...elems(l).filter((e) => e.tipo === 'persona').map((e) => (sprite(e.persona) || {}).img || srcRet(e.persona)), ...figurantes(id).map((f) => f.img), ...capasDe(id).map((c) => c.img), (sprite('protagonista') || {}).img].filter(Boolean);
}
/* objetos superpuestos al fondo que solo están cuando se cumple su `si` (ZONAS o SPRITES, lugares[id].capas) */
const capasDe = (id) => [...arr((Z.lugares[id] || {}).capas), ...arr((SPR.lugares[id] || {}).capas)].filter((c) => c && c.img && cumple(c.si));
/* detrás, sin prisa: los sitios a los que se puede salir y las fichas de lo que hay aquí */
let tPre = 0;
function precargaVecinos() {
  clearTimeout(tPre); const l = LUG[S.lugar];
  const cola = [...elems(l).filter((e) => e.tipo === 'salida' && lugarAbierto(e.destino)).flatMap((e) => imagenesDe(e.destino)), ...elems(l).filter((e) => e.pista).map((e) => Z.pistas[e.pista]), ...['pagina', 'papel', 'tira'].map((k) => (window.UI || {})[k]), (MAPA || {}).fondo].filter((s) => s && !CACHE.has(s));
  const sig = () => { const s = cola.shift(); if (s) precarga(s).then(() => { tPre = setTimeout(sig, 30); }); };
  tPre = setTimeout(() => { sig(); sig(); }, 250);
}

/* ---------- FX con red de seguridad ---------- */
const probar = (f, d) => { try { return f(); } catch (e) { return d; } };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const hasta = (p, ms) => Promise.race([Promise.resolve(p).catch(() => 0), espera(ms)]);
const calma = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function fxParar() { fxVivos.forEach((f) => probar(() => f && f.parar && f.parar())); fxVivos = []; }
function fxMontar(el, op) { if (el && FX.montar) { const f = probar(() => FX.montar(el, op)); if (f) fxVivos.push(f); } }
const anima = (el, cuadros, op) => { if (!el || calma() || !el.animate) return Promise.resolve(); return el.animate(cuadros, { easing: 'ease-out', ...op }).finished.catch(() => 0); };

/* ---------- Huellas y fibras en SVG ---------- */
const svg = (w, h, c, t) => `<svg viewBox="0 0 ${w} ${h}" ${t ? `role="img" aria-label="${esc(t)}"` : 'aria-hidden="true"'}>${c}</svg>`;
let nsvg = 0;
function huella(tipo, cicatriz, parcial) {
  const cx = 60, cy = 74, tin = parcial ? '#5c4127' : '#26313a'; let d = '';
  const onda = (a) => 1 + .035 * Math.sin(a * 3 + 1) + .02 * Math.sin(a * 5);
  if (tipo === 'remolino') for (let r = 3; r < 92; r += 6.4) for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, k = r * onda(a); d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * k * .82).toFixed(1)} ${(cy + Math.sin(a) * k).toFixed(1)}`; }
  if (tipo === 'lazo') for (let w = 2.5; w < 90; w += 6.4) d += `M${cx - w + 12} 170C${cx - w - 4} 120 ${cx - w - 4} ${cy - w * .75} ${cx} ${cy - 14 - w * .85}C${cx + w + 4} ${cy - w * .75} ${cx + w + 4} 120 ${cx + w + 12} 170`;
  if (tipo === 'arco') for (let y = -10; y < 210; y += 6.6) { const h = 34 * Math.exp(-Math.pow((y - 92) / 55, 2)) + 5; d += `M-5 ${y}C30 ${y} 44 ${y - h} 60 ${y - h}C76 ${y - h} 90 ${y} 125 ${y}`; }
  const papel = parcial ? '#f1e6d2' : '#fdfcf6', id = 'h' + (++nsvg);
  const cic = cicatriz ? `<path d="M34 118L98 46" stroke="${papel}" stroke-width="7.5"/><path d="M31 115L95 43M37 121L101 49" stroke="${tin}" stroke-width="1"/>` : '';
  const forma = parcial ? '<path d="M22 44C40 22 74 26 92 34C112 44 110 74 104 94C100 114 82 118 66 126C48 134 30 120 24 100C16 82 12 60 22 44Z"/>' : '<ellipse cx="60" cy="75" rx="49" ry="66"/>';
  return svg(120, 150, `<rect width="120" height="150" fill="${papel}"/><clipPath id="${id}">${forma}</clipPath><g clip-path="url(#${id})" fill="none"><path d="${d}" stroke="${tin}" stroke-width="3.1" stroke-linejoin="round"/>${cic}</g>`, parcial ? 'Huella parcial hallada en la prueba' : 'Huella');
}
const COL = { verde: ['#2f9058', '#0d4a28'], gris: ['#8c9298', '#454b50'], granate: ['#a13a44', '#54141c'], azul: ['#4a74a8', '#1d3557'], marron: ['#99703f', '#4f3617'], negro: ['#4a4f52', '#15181a'] };
function fibras(tipo, color, t) {
  const [col, osc] = COL[color] || COL.gris, f = (n) => n.toFixed(1); let s = '';
  [[-8, 20, 128, 78], [-8, 92, 128, 36], [30, -8, 62, 128]].forEach(([x1, y1, x2, y2], n) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, N = 36, pt = [];
    for (let i = 0; i <= N; i++) { const q = i / N * L, o = (tipo === 'seda' ? 0 : 4) * Math.sin(q / 17 + n * 2); pt.push([x1 + ux * q - uy * o, y1 + uy * q + ux * o]); }
    const ln = pt.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1])).join(''), w = { lana: 17, algodon: 11, seda: 5 }[tipo] || 9, a = w / 2;
    s += `<path d="${ln}" stroke="${osc}" stroke-width="${w + 3}" fill="none"/><path d="${ln}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
    if (tipo === 'lana') for (let i = 1; i < N; i += 2) { const [x, y] = pt[i]; s += `<path d="M${f(x - uy * a)} ${f(y + ux * a)}Q${f(x + ux * 8)} ${f(y + uy * 8)} ${f(x + uy * a)} ${f(y - ux * a)}" stroke="${osc}" stroke-width="2" fill="none"/>`; }
    if (tipo === 'algodon') for (let i = 3; i < N; i += 7) { const [x, y] = pt[i]; s += `<path d="M${f(x - uy * a - ux * 6)} ${f(y + ux * a - uy * 6)}L${f(x + uy * a + ux * 6)} ${f(y - ux * a + uy * 6)}" stroke="${osc}" stroke-width="3"/>`; }
    if (tipo === 'seda') s += `<path d="${ln}" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
  });
  const id = 'f' + (++nsvg);
  return svg(120, 120, `<clipPath id="${id}"><circle cx="60" cy="60" r="56"/></clipPath><circle cx="60" cy="60" r="59" fill="#0b1113"/><g clip-path="url(#${id})"><rect width="120" height="120" fill="#e8efe4"/>${s}</g><circle cx="60" cy="60" r="56" fill="none" stroke="#3b4a4d" stroke-width="3"/>`, t || 'Fibra al microscopio');
}
/* Comparaciones. La muestra buena es la del culpable, salvo analisis.correcto.
   Fibra: analisis.fibra = ['lana','verde'] ; analisis.prendas = { marta: ['lana','granate','Abrigo'] } */
const TELA = { lana: 'lana', algodon: 'algodón', seda: 'seda' };
const PRENDAS1 = { carmen: ['algodon', 'gris', 'Delantal'], marta: ['lana', 'granate', 'Abrigo'], tomas: ['lana', 'azul', 'Blazer'], julian: ['lana', 'verde', 'Bufanda'] };
function juego(id) {
  const an = PIS[id].analisis, bien = an.correcto || C.solucion.culpable, m = {};
  const otros = sospechosos().map((p) => p.id).filter((x) => x !== bien).slice(0, 3), orden = [...otros];
  orden.splice(an.tipo === 'huella' ? 3 : 1, 0, bien);
  if (an.tipo === 'huella') {
    const mal = [['lazo', true, 'tiene cicatriz, pero su centro no es un remolino: las líneas suben y bajan, como una horquilla.'], ['remolino', false, 'tiene el remolino, pero le falta la cicatriz.'], ['arco', false, 'hace ondas, como olas. No tiene remolino ni cicatriz.']];
    otros.forEach((k, i) => { const x = mal[i]; m[k] = { dib: huella(x[0], x[1]), pie: PER[k].nombre, mal: `La huella de ${corto(k)} ${x[2]}` }; });
    m[bien] = { dib: huella('remolino', true), pie: PER[bien].nombre };
    return { bien, orden, m, titulo: '¿De quién es la huella?', muestra: huella('remolino', true, true),
      rasgos: ['El centro es un remolino: círculos, como una diana.', 'Una cicatriz clara la cruza en diagonal.'],
      ayuda: 'Descarta por pasos. Primero, quita las que no tengan círculos en el centro. De las que queden, busca la que tiene una raya clara que la cruza.',
      si: `El remolino y la cicatriz son iguales. La huella es de ${PER[bien].nombre}.`, previo: 'He encontrado media huella. Falta saber de quién es: hay que compararla con las de los sospechosos.', boton: 'Comparar la huella' };
  }
  const f = an.fibra || ['lana', 'verde'], P = { ...(caso === 'caso1' ? PRENDAS1 : {}), ...(an.prendas || {}) }, T = Object.keys(TELA).filter((t) => t !== f[0]);
  const res = [[T[0], f[1], 'Camisa'], [f[0], f[1] === 'gris' ? 'azul' : 'gris', 'Jersey'], [T[1], f[1], 'Pañuelo']];
  const ES = { lana: 'es de lana, un hilo grueso y con escamas', algodon: 'es de algodón, un hilo liso y retorcido, sin escamas', seda: 'es de seda, con hilos muy finos y lisos' };
  const dice = (k, x) => `${x[2]} de ${corto(k)}: ` + (x[0] !== f[0] ? ES[x[0]] + '.' : `es de ${TELA[x[0]]}, como el hilo, pero de otro color.`);
  otros.forEach((k, i) => { const x = P[k] || res[i]; m[k] = { dib: fibras(x[0], x[1]), pie: `${x[2]} de ${corto(k)}`, mal: dice(k, x) }; });
  const b = P[bien] || [f[0], f[1], 'Prenda']; m[bien] = { dib: fibras(b[0], b[1]), pie: `${b[2]} de ${corto(bien)}` };
  return { bien, orden, m, titulo: '¿De qué prenda es el hilo?', muestra: fibras(f[0], f[1], 'Hilo hallado en la escena'),
    rasgos: [`Es de color ${f[1]}.`, { lana: 'Es grueso y tiene escamas, como una piña: es lana.', algodon: 'Es liso y retorcido, como una cuerda: es algodón.', seda: 'Es muy fino, liso y brillante: es seda.' }[f[0]]],
    ayuda: `Busca la prenda que sea de color ${f[1]} y que además tenga ${{ lana: 'escamas, como una piña', algodon: 'el hilo retorcido, como una cuerda', seda: 'hilos muy finos y brillantes' }[f[0]]}.`,
    si: `Mismo color, mismo grosor y mismo dibujo del hilo. ${m[bien].pie}.`, previo: `Al microscopio se ve un hilo de ${TELA[f[0]]} de color ${f[1]}. Falta saber de qué prenda es.`, boton: 'Comparar con la ropa' };
}
const conJuego = (id) => ['huella', 'fibra'].includes((PIS[id].analisis || {}).tipo) && !!PER[(PIS[id].analisis.correcto || C.solucion.culpable)];

/* ============================ PERSONAJES ANIMADOS ============================
   PJ: figuras vivas, en la escena (clave = id del objeto, 'insp') y en la conversación ('@der', '@izq').
   Un solo bucle mueve a todas: respiran, cambian el peso, hacen algún gesto, hablan, reaccionan y andan.
   Cada figura es .cuerpo (lo mueve el bucle) > .giro (volteo) > una <img> por pose; sin poses, solo el movimiento.
   GENIO: carácter de cada una. a = amplitud, r = segundos por respiración, p = [mín,máx] s entre cambios de peso,
          g = [mín,máx] s entre gestos, tics = gestos que hace ([pose, segundos] = se queda un rato en esa pose),
          ve = pose con la que mira a quien entra, gira = se vuelve hacia la inspectora (solo si su ropa y su postura lo aguantan en espejo) */
const GENIO = {
  julian: { a: .8, r: 4.6, g: [5, 9], tics: ['ladea', 'suspira', 'encoge'] },
  marta: { a: .85, r: 4.4, tics: ['ladea', 'suspira', 'mira'] },
  tomas: { r: 3.5, p: [2.4, 5], tics: ['mira', 'encoge', 'ladea'] },
  carmen: { r: 4, tics: ['ladea', 'mira', 'asiente'] },
  charo: { a: 1.1, r: 3.4, p: [2.5, 5], tics: ['ladea', 'asiente', 'mira'] },
  nico: { gira: true, r: 3.3, p: [2.5, 5], tics: ['asiente', 'mira', 'encoge'] },
  virtudes: { a: 1.1, r: 3.9, p: [2, 4.5], tics: ['asoma', 'ladea', 'mira'] },
  eusebio: { a: .9, r: 5, tics: ['suspira', 'cabecea', 'ladea'] },
  protagonista: { a: .95, r: 4.1, p: [4, 8], tics: ['ladea', 'mira', 'suspira', ['piensa', 2.8]] },
  tecnica: { r: 3.6, tics: ['ladea', 'mira', ['reaccion', 2.2], 'asiente'] },                                 // mira un tubo al trasluz
  fig_repartidor: { a: 1.15, r: 2.4, p: [1, 2.2], g: [2.6, 5], tics: ['carga', 'carga', 'encoge'] },   // impaciente y con peso
  fig_periodico: { a: .55, r: 5.2, p: [9, 16], g: [8, 15], tics: ['ladea', 'suspira', ['habla', 1.6]], ve: ['habla', 1.5] },   // casi ni se mueve; mira por encima del periódico
  fig_huellas: { a: .7, r: 3.4, p: [2, 4], g: [2, 4], tics: ['cepilla', 'cepilla', ['habla', 1.6]], ve: ['habla', 1.4] },
  fig_conductor: { r: 3.2, p: [1.8, 4], g: [3, 6], tics: ['mira', 'ladea', 'encoge'] },                 // no encuentra el coche
  fig_nina: { a: 1.2, r: 2.6, p: [1, 2.6], g: [2.8, 6], tics: ['botito', 'ladea', 'mira', ['habla', 1.1]] },
  fig_municipal: { a: .8, r: 5.2, p: [6, 11], g: [6, 11], tics: ['cabecea', 'suspira', ['habla', 1.8]], ve: ['habla', 1.2] },
};
/* gestos: segundos y movimiento en u (0→1). Devuelven [giro °, estirón]. Son recortes planos: más de medio grado o de un 1 % ya canta */
const meseta = (u, a = .3) => { const k = u < a ? u / a : u > 1 - a ? (1 - u) / a : 1; return k * k * (3 - 2 * k); }, onditas = (u, n) => Math.sin(u * Math.PI * 2 * n) * Math.sin(u * Math.PI);
const TICS = {
  ladea: [2.6, (u, d) => [d * .4 * meseta(u), 0]],
  mira: [2.8, (u, d) => [d * .28 * meseta(u), .002 * meseta(u)]],
  asiente: [1.1, (u) => [0, -.005 * Math.max(0, onditas(u, 2))]],
  encoge: [1.2, (u) => [0, .006 * meseta(u, .4)]],
  suspira: [3, (u) => [0, u < .45 ? .009 * Math.sin(u / .45 * Math.PI / 2) : .009 * Math.cos((u - .45) / .55 * Math.PI / 2)]],
  cabecea: [3.4, (u, d) => { const k = u < .7 ? u / .7 : 1 - meseta(.5 * Math.min(1, (u - .7) / .15), .5); return [d * .35 * k * k, -.007 * k * k]; }],   // da una cabezada y se endereza
  carga: [.9, (u, d) => [d * .25 * Math.sin(u * Math.PI), -.005 * Math.sin(u * Math.PI)]],
  cepilla: [1.9, (u) => [.35 * onditas(u, 4), 0]],
  botito: [.8, (u) => [0, .007 * onditas(u, 2)]],
  asoma: [2.6, (u, d) => [d * .5 * meseta(u), 0]],
  alerta: [.9, (u) => [0, .006 * Math.sin(u * Math.PI)]],
};
const PJ = new Map(); let relojP = 0, rafP = 0, antesP = 0;
const entre = (a) => a[0] + Math.random() * (a[1] - a[0]);
const figHTML = (sp, src, vuelta, alt = '') => `<div class="cuerpo"><div class="giro ${vuelta ? 'vuelta' : ''}">${src ? `<img class="on" src="${esc(src)}" alt="${esc(alt)}" draggable="false">` : ''}</div></div>`;
/* da vida a una figura ya pintada. op: genio (clave de GENIO), amp, vuelta, puedeGirar */
function vivir(k, el, sp, op = {}) {
  const g = { a: 1, r: 3.4 + Math.abs(ladeo(op.genio || k, 1)) * 1.2, p: [3, 6.5], g: [4, 9], tics: ['ladea', 'mira', 'suspira', 'asiente'], ...GENIO[op.genio] }, v = PJ.get(k), T = relojP;
  const a = { fase: Math.random(), s: Math.random() * 90, peso: 0, pt: Math.random() < .5 ? .6 : -.6, np: -1, tp: T + entre([.5, g.p[1]]), tg: T + entre([1.5, g.g[1]]), tic: null, hasta: 0, voz: 0, fijo: null, anda: 0, sac: 0, vol: !!op.vuelta, de: !!op.vuelta };
  if (v && op.sigue) for (const c of ['fase', 's', 'peso', 'pt', 'tp', 'tg', 'vol', 'de']) a[c] = v[c];
  Object.assign(a, { k, el, sp, g, amp: (op.amp || 1) * g.a, gira: !!op.puedeGirar && !!g.gira, c: $('.cuerpo', el), v: $('.giro', el), som: $('.sombra', el), pose: {}, vista: null, base: $('.giro img', el), tv: -1 });
  a.v.classList.toggle('vuelta', a.vol); PJ.set(k, a); ponPoses(a); latir(); return a;
}
/* las poses entran cuando ya están descodificadas: el primer cruce no da tirones.
   Las que faltan por bajar van de una en una para no frenar los toques; las de la inspectora y las ya vistas, directas */
let turnoP = Promise.resolve();
function ponPoses(a) {
  const sp = a.sp || {}, bw = sp.ancho / sp.alto;
  Object.entries(sp.poses || {}).forEach(([n, p]) => { if (!p || !p.img) return; const pon = () => {
    if (!a.el.isConnected || !(CACHE.get(p.img) || {}).ok) return; const i = new Image(), e = p.escala || 1, w = e * (p.ancho / p.alto || bw) / bw * 100;
    i.src = p.img; i.alt = ''; i.draggable = false; i.className = 'pose'; i.style.cssText = `width:${w.toFixed(2)}%;height:${(e * 100).toFixed(2)}%;left:${(50 - w / 2 + (p.dx || 0) * 100).toFixed(2)}%${p.mira && sp.mira && p.mira !== sp.mira ? ';transform:scaleX(-1)' : ''}`;
    a.v.append(i); a.pose[n] = i;
  };
    if (a.k === 'insp' || a.k[0] === '@' || (CACHE.get(p.img) || {}).ok) precarga(p.img).then(pon);
    else turnoP = turnoP.then(() => a.el.isConnected && precarga(p.img).then(pon).then(() => espera(40)));
  });
}
const PARECIDA = { senala: 'habla' };
function posar(a, n, seco) {
  const i = (n && (a.pose[n] || a.pose[PARECIDA[n]])) || a.base; if (!i || i === (a.vista || a.base)) return;
  a.v.classList.toggle('seco', !!seco); (a.vista || a.base).classList.remove('on'); i.classList.add('on'); a.vista = i;
}
const pj = (k) => PJ.get(k);
const tic = (a, n) => { if (!a || !TICS[n]) return; a.tic = { n, t: relojP, d: Math.random() < .5 ? 1 : -1 }; a.tg = relojP + TICS[n][0] + entre(a.g.g); };
const voltea = (a, v) => { if (!a || a.de === v) return; a.de = v; a.tv = relojP; };
/* tiempo que se tarda en decir algo */
const dura = (t) => lim(.55 + String(t).length * .052, .9, 7);
function hablar(a, t) { if (!a) return; a.hasta = relojP + dura(t); a.abre = true; a.ta = relojP + entre([1.3, 2.1]); }
/* pose sostenida s segundos (o hasta que calle) */
const fijar = (a, n, s = 1e6) => { if (a) a.fijo = { n, t: relojP + s }; };
const silencio = (a) => { if (a) { a.hasta = 0; a.fijo = null; } };
/* le ha tocado la fibra: gesto de sorpresa y sacudida que se apaga */
const sobresalto = (a, s, f = 1) => { if (!a) return; fijar(a, 'reaccion', s); a.sac = f; a.ts = relojP; tic(a, 'alerta'); };
const callarTodos = () => PJ.forEach(silencio);
/* Andar: con dos dibujos (paso1 = zancada, paso2 = pierna que pasa) las fases salen de la distancia, no del reloj, para que el pie no patine:
   una zancada avanza ≈ 0,42 de su altura. Empieza y acaba en paso2, que enlaza mejor con estar de pie */
const zancada = (y) => altoEn(y) * 42 / M.ar, msAndar = (d, y) => { const n = Math.max(1, Math.round(d / zancada(y))); return lim(n * 300, 300, 660); };
function andarI(ms, d) { const a = pj('insp'); if (a) { a.fases = 2 * lim(Math.round(d / zancada(INS.y)), 1, Math.floor(ms / 200)) + 1; a.durA = ms / 1000; a.t0 = relojP; a.anda = relojP + a.durA; a.tic = a.fijo = null; } latir(); }
/* ha llegado (o la tapa una ventana): de pie, sin quedarse a medio paso */
function parada() { const a = pj('insp'); if (a && a.np >= 0) { a.anda = 0; a.np = -1; posar(a, null, true); } }
/* los de la escena miran a la inspectora si les pilla cerca (o si les habla) */
function atender(quien, ya) {
  if (!INS) return;
  OBJ.forEach((o) => { const a = pj(o.id); if (!a || !a.gira) return; const cx = o.caja.x + o.caja.w / 2, d = INS.x - cx, cerca = Math.abs(d) < 26 || o.id === quien; clearTimeout(a.ti);
    a.ti = setTimeout(() => voltea(a, cerca && Math.abs(d) > 3 ? (d > 0 ? 'der' : 'izq') !== (a.sp.mira || 'der') : a.de0), ya || o.id === quien ? 60 : cerca ? 160 + Math.random() * 260 : 1500 + Math.random() * 1500); });
}
/* acaba de entrar: cada uno a su tiempo, la han visto */
function saludar() { OBJ.forEach((o) => { const a = pj(o.id); if (a) setTimeout(() => { if (pj(o.id) !== a) return; tic(a, 'alerta'); if (a.g.ve && !a.fijo && relojP > a.hasta) fijar(a, ...a.g.ve); }, 320 + Math.random() * 600); }); atender(); }
const tapados = () => !!capa && abiertos.has(capa.tipo);
function latir() { if (!rafP) { antesP = performance.now(); rafP = requestAnimationFrame(latido); } }
function latido(t) {
  rafP = 0; const dt = lim((t - antesP) / 1000, 0, .05), q = calma(), tapa = tapados(); antesP = t; relojP += dt; let n = 0;
  PJ.forEach((a, k) => { if (!a.el.isConnected) { PJ.delete(k); return; } if (tapa && k[0] !== '@') return; n++; mover(a, dt, q); });
  if (n && !enMenu) rafP = requestAnimationFrame(latido);
}
function mover(a, dt, quieto) {
  const T = relojP, g = a.g, anda = T < a.anda, voz = T < a.hasta; if (a.fijo && T >= a.fijo.t) a.fijo = null;
  /* qué pose toca */
  if (anda) { const paso = Math.min(a.fases - 1, Math.floor((T - a.t0) / a.durA * a.fases)); if (paso !== a.np) { a.np = paso; posar(a, paso % 2 ? 'paso1' : 'paso2', true); } }
  else {
    if (voz && T >= a.ta) { a.abre = !a.abre; a.ta = T + (a.abre ? entre([1.3, 2.1]) : entre([.6, 1])); if (a.abre) a.bote = T; }
    const f = a.fijo && a.fijo.n; posar(a, f || (voz && a.abre ? 'habla' : null), a.np >= 0); a.np = -1;   // al pararse, corte limpio: sin piernas fantasma
  }
  /* volteo: corte limpio, con un pelín de encogimiento para que se lea como giro */
  let sx = 1; if (a.vol !== a.de) { a.vol = a.de; a.v.classList.toggle('vuelta', a.vol); a.tv = T; a.vino = !anda; } if (a.vino) { const u = (T - a.tv) / .16; if (u >= 1) a.vino = false; else sx -= .06 * (1 - u) * (1 - u); }
  if (quieto) return;
  a.voz += ((voz ? 1 : 0) - a.voz) * Math.min(1, dt * 5);
  a.fase += dt / g.r * (1 + a.voz * .15); const p = a.fase % 1, r = p < .4 ? p / .4 : (1 - p) / .6, aire = r * r * (3 - 2 * r);
  if (T > a.tp) { a.pt = -Math.sign(a.pt || 1) * entre([.35, 1]); a.tp = T + entre(g.p); }
  a.peso += (a.pt - a.peso) * Math.min(1, dt * 1.6);
  let rot = Math.sin(T * .7 + a.s) * .07 + a.peso * .13, sy = aire * .0075, x = 0, y = 0;
  if (!a.tic && T > a.tg && !anda && !voz) { const n = azar(g.tics); if (Array.isArray(n)) { if (!a.fijo) { fijar(a, ...n); a.tg = T + n[1] + entre(g.g); } } else tic(a, n); }
  if (a.tic) { const [d, f] = TICS[a.tic.n], u = (T - a.tic.t) / d; if (u >= 1) a.tic = null; else { const m = f(u, a.tic.d); rot += m[0]; sy += m[1]; } }
  if (a.voz > .02) { rot += a.voz * (Math.sin(T * 2.9 + a.s) * .1 + Math.sin(T * 1.9 + a.s) * .12); const b = (T - (a.bote || -9)) / .45; if (b < 1) sy += .004 * Math.sin(b * Math.PI); }
  if (a.sac) { const u = T - a.ts; if (u > .5) a.sac = 0; else x += a.sac * Math.sin(u * 36) * .5 * Math.exp(-u * 7); }
  /* al andar, el cuerpo sube cuando la pierna pasa y baja en la zancada */
  if (anda) { const u = (T - a.t0) / a.durA * a.fases; y = a.pose.paso1 ? -.45 * (1 + Math.cos((u - .5) * Math.PI)) : -Math.abs(Math.sin(u * Math.PI)); rot = 0; sy = 0; }
  a.c.style.transform = `translate(${x.toFixed(2)}%,${y.toFixed(2)}%) rotate(${(rot * a.amp).toFixed(3)}deg) scale(${(sx * (1 - sy * .3 * a.amp)).toFixed(4)},${(1 + sy * a.amp).toFixed(4)})`;
  if (a.som && (anda || a.somA)) { a.somA = anda; a.som.style.transform = anda ? `scaleX(${(1.12 + y * .06).toFixed(3)})` : ''; }
}

/* ============================ ESCENA ============================
   Todo se mide en % de la ilustración. OBJ = lo tocable ahora: {id, tipo, caja:{x,y,w,h}, prio, …} */
const btn = (t, a, v, c = '', x = '') => `<button type="button" class="${c}" data-a="${a}" data-v="${esc(v ?? '')}" ${x}>${t}</button>`;
const SUELO0 = { x1: 10, x2: 90, y1: 74, y2: 94, escala1: .40, escala2: .56 };
/* extras de suelo: están donde pisa la inspectora, así que ceden ante todo lo demás */
const deSuelo = (x) => x.suelo || /_(suelo|alfombra|adoquines|linea|estrella|sol)$/.test(x.id);
const COLOR = { inspectora: '#ffd98f', narrador: '#f6ead2' }, TONOS = ['#ffb9a8', '#a9dcff', '#c6ecae', '#e2c6ff', '#ffe1a6', '#a8eadf', '#ffc6de', '#d3d9ff', '#e9e39b', '#ffcf9e', '#bfe6ee'];
const color = (q) => COLOR[q === 'protagonista' ? 'inspectora' : q] || TONOS[Math.max(0, arr(C.personas).findIndex((p) => p.id === q)) % TONOS.length];
let sitioPJ = null, OBJ = [], M = { sw: 0, sh: 0, vw: 0, vh: 0, ar: .75, x: 0, y: 0 }, INS = null, firma = '';

function medir() {
  const z = Z.lugares[S.lugar] || {}, vw = innerWidth, vh = innerHeight, ar = (z.ancho || 3) / (z.alto || 4);
  /* móvil: se recorta como mucho un 22 % de ancho (la cámara se mueve) y debajo queda la mesa con los objetos */
  const util = vw < 700 && vh > vw ? vh - 70 : vh;
  let sh = Math.min(util, vw * 1.28 / ar), sw = sh * ar;
  if (sw < vw && sw > vw * .9) { sw = vw; sh = sw / ar; }
  M = { vw, vh, ar, sw, sh, x: Math.max(0, (vw - sw) / 2), y: Math.min(0, (vh - sh) / 2) };
}
const suelo = () => ({ ...SUELO0, ...(SPR.lugares[S.lugar] || {}).suelo });
/* Perspectiva del lugar: ÚNICA fuente de tamaños. Alto (fracción de la escena) de un adulto de pie con los pies en y; recta que pasa por (y1,escala1) y (y2,escala2) y sigue fuera de ellas */
const altoEn = (y) => { const s = suelo(); return s.escala1 + (s.escala2 - s.escala1) * (y - s.y1) / ((s.y2 - s.y1) || 1); };
/* qué parte del alto de un adulto ocupa un dibujo: `cuerpo` = alto que tendría de pie / alto del dibujo (bustos, agachados), `talla` = estatura (1 = adulto) */
const parte = (sp) => (sp && (sp.talla || 1) / (sp.cuerpo || 1)) || 1;
/* `prof` = dónde estarían sus pies si no se ven (sentados tras una mesa); `alto` a mano solo para quien no pisa este suelo (un balcón) */
const altoDe = (p, sp) => p.alto || altoEn(p.prof || p.y) * parte(sp);
const anchoPct = (alto, sp) => alto * 100 * (sp.ancho / sp.alto) / M.ar;
const cajaPies = (x, y, alto, sp) => { const w = anchoPct(alto, sp); return { x: x - w / 2, y: y - alto * 100, w, h: alto * 100 }; };

function objetos() {
  const l = LUG[S.lugar], z = (Z.lugares[l.id] || {}).zonas || {}, sl = SPR.lugares[l.id] || {}, o = [], sueltos = []; let np = 0;
  const deFig = (q, sp) => { const p = { ...q, alto: altoDe(q, sp) }, c = cajaPies(p.x, p.y, p.alto, sp); if (p.tapadoPor && !p.tapadoPor.img) c.h = lim(p.tapadoPor.y - c.y, 6, c.h); return { caja: c, fig: { ...p, sp } }; };
  elems(l).forEach((e) => {
    if (e.tipo === 'persona') {
      const pos = (sl.personas || {})[e.id], sp = sprite(e.persona), b = { id: e.id, tipo: 'persona', e, nombre: e.nombre, prio: 0 };
      if (pos && sp && sp.img) return o.push({ ...b, ...deFig(pos, sp) });
      /* sin figura todavía: su retrato, fundido con la escena */
      const c = z[e.id] || { x: 6 + (np++ % 3) * 32, y: 67, w: 24, h: 30 }, h = 34, w = h / M.ar * .8, cx = c.x + c.w / 2, cy = c.y + c.h / 2;
      return o.push({ ...b, caja: { x: lim(cx - w / 2, 0, 100 - w), y: cy - h / 2, w, h }, oval: srcRet(e.persona) });
    }
    if (!z[e.id]) return sueltos.push(e);
    o.push({ id: e.id, tipo: e.tipo, e, nombre: e.nombre, prio: { pista: 1, salida: 2 }[e.tipo] || 3, caja: z[e.id] });
  });
  /* sin zona dibujada: se reparten por la escena para que nunca falte nada */
  sueltos.forEach((e, i) => o.push({ id: e.id, tipo: e.tipo, e, nombre: e.nombre, prio: 2, caja: { x: 4 + (i % 3) * 32, y: 8 + Math.floor(i / 3) * 20, w: 28, h: 18 }, suelto: true }));
  figurantes(l.id).forEach((f) => o.push({ id: f.id, tipo: 'figurante', f, nombre: f.nombre, prio: 0, ...deFig(f, { img: f.img, ancho: f.ancho || 400, alto: f.alto_px || 900, mira: f.mira, poses: f.poses, cuerpo: f.cuerpo, talla: f.talla }) }));
  arr(EXT[l.id]).forEach((x) => o.push({ id: x.id, tipo: 'extra', x, nombre: x.nombre, prio: deSuelo(x) ? 5 : 4, caja: x.zona }));
  return o;
}

const estilo = (c) => `left:${c.x}%;top:${c.y}%;width:${c.w}%;height:${c.h}%`;
function figura(o) {
  if (o.oval) return `<div class="fig oval" data-f="${esc(o.id)}" style="${estilo(o.caja)};z-index:${Math.round(o.caja.y + o.caja.h)}">${figHTML(null, o.oval)}</div>`;
  const p = o.fig, c = cajaPies(p.x, p.y, p.alto, p.sp), corta = p.tapadoPor && !p.tapadoPor.img ? Math.max(0, (p.y - p.tapadoPor.y) / (p.alto * 100) * 100) : 0;
  return `<div class="fig ${p.apoyado ? 'apoya' : ''}" data-f="${esc(o.id)}" style="${estilo(c)};z-index:${Math.round(p.tapadoPor ? p.tapadoPor.y : p.y)}${corta ? `;clip-path:inset(-20% -30% ${corta.toFixed(1)}% -30%)` : ''}">${p.tapadoPor || p.apoyado ? '' : '<i class="sombra"></i>'}${figHTML(p.sp, p.sp.img, p.voltear)}</div>${p.tapadoPor && p.tapadoPor.img ? `<img class="tapa0" src="${esc(p.tapadoPor.img)}" alt="" draggable="false" style="${estilo(p.tapadoPor.zona)};z-index:${Math.round(p.y) + 1}">` : ''}`;
}

/* Pinta el lugar entero. Solo al cambiar de sitio, de tamaño o si aparece o desaparece alguien */
function pintarEscena() {
  medir(); fxParar();
  const l = LUG[S.lugar], z = Z.lugares[l.id] || {}; let J = $('.juego');
  if (!J) { $('#app').innerHTML = `<div class="juego"><div class="tras"></div><div class="escena"><div class="camara"></div>${['izq', 'der'].map((x) => `<i class="borde ${x}" aria-hidden="true"><b><svg viewBox="0 0 24 40"><path d="M18 5L6 20l12 15"/></svg></b></i>`).join('')}</div><div class="mesa"></div></div>`; J = $('.juego'); engancharEscena($('.escena')); }
  OBJ = objetos(); firma = OBJ.map((o) => o.id).join();
  J.classList.toggle('banda', M.vh - M.sh > 40); J.style.setProperty('--sh', M.sh + 'px');
  const E = $('.escena'), K = $('.camara'); E.style.cssText = `width:${Math.min(M.sw, M.vw)}px;height:${M.sh}px;transform:translate(${M.x}px,${M.y}px)`; K.style.width = M.sw + 'px'; K.style.height = M.sh + 'px';
  $('.tras').innerHTML = z.fondo ? `<img src="${esc(z.fondo)}" alt="">` : '';
  K.innerHTML = `<div class="lienzo ${z.fondo ? '' : 'sinarte'}">${z.fondo ? `<img src="${esc(z.fondo)}" alt="${esc(l.nombre)}" draggable="false">` : ''}<div class="capas0"></div></div><div class="gente">${OBJ.filter((o) => o.fig || o.oval).map(figura).join('')}${OBJ.filter((o) => o.suelto).map((o) => `<div class="fig nota" style="${estilo(o.caja)};z-index:99">${esc(o.nombre)}</div>`).join('')}</div><div class="frente"></div><div class="zonas">${OBJ.map((o) => `<button type="button" class="z" data-v="${esc(o.id)}" data-t="${o.tipo}" aria-label="${esc(o.nombre)}" style="${estilo(o.caja)}"></button>`).join('')}</div><div class="brillos"></div>`;
  const otra = sitioPJ !== S.lugar; if (otra) [...PJ.keys()].forEach((k) => k[0] !== '@' && PJ.delete(k)); sitioPJ = S.lugar;
  OBJ.forEach((o) => { const d = (o.fig || o.oval) && $(`.fig[data-f="${o.id}"]`, K), p = o.fig || {}; if (d) vivir(o.id, d, p.sp, { genio: o.e ? o.e.persona : o.id, vuelta: p.voltear, sigue: !otra, amp: p.apoyado ? .9 : 1, puedeGirar: o.fig && !p.apoyado && !p.tapadoPor }).de0 = !!p.voltear; });
  ponerCapas(); ponerInspectora(); ponerBordes(); camCentra(INS ? (INS.x + 50) / 2 : 50, 0); encenderFx(); mesa(); if (marca.el) senalar(marca.el);
}
/* pone o quita las capas sin rehacer la escena; la que aparece a la vista entra fundida */
function ponerCapas(viva) {
  const D = $('.capas0'); if (!D) return; const l = capasDe(S.lugar), k = (c) => [c.img, c.x, c.y, c.ancho].join(), antes = D._k || [], ya = l.map(k); if (ya.join('|') === antes.join('|')) return;
  D._k = ya; D.innerHTML = l.map((c) => `<img class="${viva && !antes.includes(k(c)) ? 'llega' : ''}" src="${esc(c.img)}" alt="" draggable="false" style="left:${+c.x}%;top:${+c.y}%;width:${+c.ancho}%">`).join('');
}
/* Dónde llueve de verdad (visto fondo por fondo): solo a cielo abierto. En los demás sitios la lluvia es la pintada tras los cristales.
   Manda `exterior: true|false` del lugar (en CASO o en ZONAS) si está escrito. El molino del caso 5 no tiene tejado */
const RASO = { caso1: ['calle'], caso2: ['patio', 'bascula', 'vina'], caso3: ['cementerio', 'plaza'], caso4: ['curva', 'pueblo', 'playa'], caso5: ['embarcadero', 'embalse', 'tejar', 'cementerio', 'soto', 'molino'] };
const alRaso = (id) => { const e = LUG[id].exterior ?? (Z.lugares[id] || {}).exterior; return e == null ? arr(RASO[caso]).includes(id) : !!e; };
function encenderFx() {
  if (fxVivos.length || !$('.lienzo')) return;
  const l = LUG[S.lugar], z = Z.lugares[l.id] || {}, raso = alRaso(l.id), ef = arr(l.ambiente).filter((x) => x !== 'panoramica' && (x !== 'lluvia' || raso)), del = ['lluvia', 'niebla'];
  fxMontar($('.lienzo'), { ...(z.fx || {}), efectos: ef.filter((x) => !del.includes(x)), luces: arr(z.luces) });
  if (ef.some((x) => del.includes(x))) fxMontar($('.frente'), { ...(z.fx || {}), efectos: ef.filter((x) => del.includes(x)), luces: [], vineta: false });
}
/* tras hallar o descubrir algo: rehace la escena solo si ha cambiado qué hay en ella */
function refrescar() { if (!$('.juego')) return; if (objetos().map((o) => o.id).join() !== firma) { const p = INS && { ...INS }, x = cam.x; pintarEscena(); if (p && INS) moverI(p.x, p.y, 0); camPon(x); } else { ponerCapas(true); bordes(); mesa(); } guardar(); }

/* ---------- Cámara ---------- */
let cam = { x: 0, z: 1 }, tVaiven = 0, tPaseo = 0, tBorde = 0;
function camPon(x, ms = 0, z = 1, curva = 'cubic-bezier(.3,.7,.3,1)') {
  const K = $('.camara'); if (!K) return; const min = Math.min(0, M.vw - M.sw);
  clearTimeout(tPaseo); tPaseo = 0; cam = { x: lim(x, min, 0), z }; K.style.transition = ms && !calma() ? `transform ${ms}ms ${curva}` : 'none';
  K.style.transform = z === 1 ? `translate3d(${cam.x.toFixed(1)}px,0,0)` : `translate3d(${((M.vw - M.sw * z) / 2).toFixed(1)}px,${(M.sh * (1 - z) / 2).toFixed(1)}px,0) scale(${z})`;
  clearTimeout(tBorde); tBorde = setTimeout(bordes, ms > 900 ? ms * .8 : 130);   // fuera del toque, para no frenarlo
}
const camCentra = (pct, ms) => camPon(M.vw / 2 - M.sw * pct / 100, ms);
/* sin tocar nada un rato, la cámara enseña despacio los dos lados */
function vaiven(primera) {
  clearTimeout(tVaiven); if (calma() || M.sw <= M.vw + 8) return;
  tVaiven = setTimeout(function va() { if (enMenu || capa || sub || arrastre || document.hidden) { tVaiven = setTimeout(va, 2500); return; } const min = M.vw - M.sw; camPon(cam.x < min / 2 ? 0 : min, 6500, 1, 'ease-in-out'); cam.sola = true; tVaiven = setTimeout(va, 8000); }, primera || 6000);
}
/* primera vez en un sitio más ancho que la pantalla: un paseo corto de lado a lado y se queda donde toca. Va por debajo de todo: un toque lo corta */
function paseo() {
  if (calma() || M.sw <= M.vw + 8 || cam.z !== 1) return; const min = M.vw - M.sw, lado = cam.x < min / 2 ? [min, 0] : [0, min];
  const pasos = [[lado[0], 650], [lado[1], 1100], [null, 700]], va = () => { const p = pasos.shift(); if (!p || enMenu || capa || arrastre) return; const o = p[0] == null && marca.el && bot(marca.el);
    if (o) camCentra(foco(o).x, p[1]); else camPon(p[0] ?? M.vw / 2 - M.sw * (INS ? (INS.x + 50) / 2 : 50) / 100, p[1], 1, 'ease-in-out'); cam.sola = true; tPaseo = pasos.length ? setTimeout(va, p[1] + 120) : 0; };
  tPaseo = setTimeout(va, 450);
}
/* lo que aún puede dar juego: prueba sin coger, persona sin saludar, puerta abierta sin cruzar */
const porVer = (o) => { const e = o.e; return !!e && (o.tipo === 'pista' ? !S.pistas.includes(e.pista) : o.tipo === 'persona' ? !S.hablado[e.persona] : o.tipo === 'salida' && lugarAbierto(e.destino) && !S.visitados[e.destino]) && cumple(e.si); };
/* Flechas de los bordes: hay más escena por ahí; laten si por ese lado queda algo por ver. Se ponen a la altura donde menos cosas tapan */
function ponerBordes() {
  $$('.borde').forEach((B, i) => { const a = 34 / M.sw * 100, x = i ? 100 - a : 0; let mejor = 50, nota = Infinity;
    for (const y of [50, 44, 56, 38, 62, 32, 68]) { const n = OBJ.filter((o) => o.prio < 4).reduce((t, o) => t + Math.max(0, Math.min(x + a, o.caja.x + o.caja.w) - Math.max(x, o.caja.x)) * Math.max(0, Math.min(y + 6, o.caja.y + o.caja.h) - Math.max(y - 6, o.caja.y)), Math.abs(y - 50) * .05); if (n < nota) { nota = n; mejor = y; } }
    B.style.setProperty('--y', mejor + '%'); B._y = mejor; });
}
function bordes() {
  const min = Math.min(0, M.vw - M.sw), v0 = -cam.x, v1 = v0 + M.vw;
  $$('.borde').forEach((B, i) => { const hay = cam.z === 1 && (i ? cam.x > min + 6 : cam.x < -6), c = 'borde ' + (i ? 'der' : 'izq') + (hay ? ' hay' : '') + (hay && OBJ.some((o) => { const x = (o.caja.x + o.caja.w / 2) / 100 * M.sw; return (i ? x > v1 - 8 : x < v0 + 8) && porVer(o); }) ? ' queda' : ''); if (B.className !== c) B.className = c; });
}
/* ¿se ha tocado una flecha? 0 = la izquierda, 1 = la derecha, -1 = ninguna */
const enBorde = (x, y) => $$('.borde').findIndex((B, i) => B.classList.contains('hay') && (i ? x > M.x + M.vw - 48 : x < M.x + 48) && Math.abs(y - M.y - B._y / 100 * M.sh) < 40);

/* Dónde señalar una cosa (en %): su centro, o el punto más cercano a él que no esté bajo un objeto de la mesa y que de verdad responda por ella */
function foco(o, v) {
  const c = o.caja, cx = c.x + c.w / 2, cy = c.y + c.h * (o.prio === 0 ? .28 : .5), K = v || { x: null, y: M.y, z: 1 }, w = M.sw * K.z, h = M.sh * K.z;
  const obj = $$('.obj').map((e) => e.getBoundingClientRect()), x0 = K.x ?? M.x + lim(M.vw / 2 - M.sw * cx / 100, Math.min(0, M.vw - M.sw), 0), r = 14;
  const malo = (x, y) => { const X = x0 + x / 100 * w, Y = K.y + y / 100 * h; return (Y < 8 || Y > M.vh - 8 || obj.some((b) => X > b.left - r && X < b.right + r && Y > b.top - r && Y < b.bottom + r) ? 2 : 0) + (en(x, y) === o ? 0 : 1); };
  let m = { x: cx, y: cy }, n = malo(cx, cy) * 1e3; if (!n) return m;
  for (let i = 1; i < 12; i++) for (let j = 1; j < 12; j++) { const x = c.x + c.w * i / 12, y = c.y + c.h * j / 12, k = malo(x, y) * 1e3 + Math.hypot(x - cx, (y - cy) / M.ar); if (k < n) { n = k; m = { x, y }; } }
  return m;
}

/* ---------- La inspectora ---------- */
const spI = () => { const s = sprite('protagonista'); return s && s.img ? s : null; };
const altoI = () => suelo().escala2;
/* su marca en cada lugar; si el lugar no la trae, el hueco donde menos tape */
function sitioI() {
  const m = (SPR.lugares[S.lugar] || {}).inspectora; if (m) return m;
  const w = anchoPct(altoEn(92), spI()) * .8, tapa = (x) => OBJ.filter((o) => o.prio < 3).reduce((t, o) => t + (o.prio ? 1 : 5) * Math.max(0, Math.min(x + w / 2, o.caja.x + o.caja.w) - Math.max(x - w / 2, o.caja.x)), Math.abs(x - 50) * .05);
  return { x: [50, 42, 58, 34, 66, 26, 74, 18, 82].reduce((a, b) => (tapa(b) < tapa(a) ? b : a)), y: 92 };
}
function ponerInspectora() {
  INS = null; const sp = spI(); if (!sp) return;
  const p = sitioI(), h = altoI() * M.sh, w = h * sp.ancho / sp.alto;
  INS = { x: p.x, y: p.y, mira: sp.mira || 'der', w, h };
  const d = document.createElement('div'); d.className = 'fig insp'; d.style.width = w + 'px'; d.style.height = h + 'px';
  INS.tapa = p.tapadoPor ? p.tapadoPor.y : 0; d.innerHTML = `${INS.tapa ? '' : '<i class="sombra"></i>'}${figHTML(sp, sp.img, p.voltear)}`; $('.gente').append(d); vivir('insp', d, sp, { genio: 'protagonista', vuelta: p.voltear, sigue: true }); moverI(p.x, p.y, 0);
}
function moverI(x, y, ms) {
  const d = $('.insp'); if (!d) return; const k = altoEn(y) / altoI();
  d.style.transition = ms && !calma() ? `transform ${ms}ms cubic-bezier(.3,.2,.6,.9)` : 'none';
  d.style.transform = `translate3d(${(x / 100 * M.sw - INS.w / 2).toFixed(1)}px,${(y / 100 * M.sh - INS.h).toFixed(1)}px,0) scale(${k.toFixed(3)})`; d.style.zIndex = Math.round(INS.tapa || y); if (INS.tapa) d.style.clipPath = `inset(-20% -60% ${((y - INS.tapa) / altoEn(y)).toFixed(1)}% -60%)`; INS.x = x; INS.y = y;
}
const mirar = (hacia) => { if (INS && Math.abs(hacia - INS.x) > 1) voltea(pj('insp'), (hacia > INS.x ? 'der' : 'izq') !== INS.mira); };
/* entra andando hasta su marca */
function entrar() { if (!INS || calma()) return; const s = suelo(), x = INS.x, y = INS.y, a = pj('insp'), v = a.de, x0 = [x - 13, x + 13].map((q) => lim(q, s.x1, s.x2)).sort((p, q) => Math.abs(q - x) - Math.abs(p - x))[0]; if (Math.abs(x0 - x) < 4) return; const D = $('.insp'); const ms = msAndar(Math.abs(x - x0), y); moverI(x0, y, 0); D.offsetWidth; a.vol = a.de = (x > x0 ? 'der' : 'izq') !== INS.mira; a.v.classList.toggle('vuelta', a.vol); moverI(x, y, ms); andarI(ms, Math.abs(x - x0)); clearTimeout(D._t); D._t = setTimeout(() => voltea(a, v), ms + 60); }
/* Se acerca a lo tocado por el lado que menos estorba; nunca hace esperar */
function acercar(o) {
  if (!INS) return; const c = o.caja, s = suelo(), cx = c.x + c.w / 2, medio = (s.y1 + s.y2) / 2, fondo = c.y + c.h + 1,
    /* junto a la gente, a su misma profundidad; para lo que cuelga de la pared basta con media sala (y a las puertas sí se llega) */
    y = lim(o.fig ? (o.fig.prof || o.fig.y) + 1 : o.tipo === 'salida' || fondo > s.y1 ? fondo : Math.min(INS.y, medio), s.y1, s.y2), a = altoEn(y), w = anchoPct(a, spI());
  const pers = OBJ.filter((q) => q.prio === 0), cruza = (x, q) => Math.max(0, Math.min(x + w / 2, q.x + q.w) - Math.max(x - w / 2, q.x)) * Math.max(0, Math.min(y, q.y + q.h) - Math.max(y - a * 100, q.y)) / 100;
  let mejor = INS.x, nota = Infinity;
  const libre = o.tipo === 'salida' ? [cx, cx - 6, cx + 6] : [cx - c.w / 2 - w * .55, cx + c.w / 2 + w * .55, cx - c.w / 2 - w * .9, cx + c.w / 2 + w * .9, INS.x, s.x1, s.x2];
  pers.forEach((q) => libre.push(q.caja.x - w * .52, q.caja.x + q.caja.w + w * .52));   // los huecos junto a cada persona: que no acabe pegada detrás de nadie
  libre.forEach((x0) => { const x = lim(x0, s.x1, s.x2), n = Math.abs(x - INS.x) * .12 + Math.abs(x - cx) * .25 + (o.tipo === 'salida' ? 0 : cruza(x, c) * 4) + pers.reduce((t, q) => t + cruza(x, q.caja) * 3.5, 0); if (n < nota) { nota = n; mejor = x; } });
  const d = Math.hypot(mejor - INS.x, (y - INS.y) * 1.3), ms = d < 3 ? 0 : msAndar(d, y);
  mirar(ms ? mejor : cx); const D = $('.insp');
  if (ms) { moverI(mejor, y, ms); andarI(ms, d); clearTimeout(D._t); D._t = setTimeout(() => mirar(cx), ms); }
  atender(o.fig && o.id);
  camCentra(lim((mejor + cx) / 2, 0, 100), Math.max(420, ms));
}
/* cuánto estorba la inspectora de pie en (x, y): qué parte tapa de cada cosa, según lo que importa */
const ESTORBA = [6, 5, 3, 1.6, .8];
function estorba(x, y) {
  const a = altoEn(y) * 100, w = anchoPct(a / 100, spI()) * .72, x1 = x - w / 2, y1 = y - a;
  return OBJ.reduce((t, o) => { const c = o.caja, k = o.fig && y < o.fig.y ? 1.2 : ESTORBA[o.prio]; if (!k) return t; const s = Math.max(0, Math.min(x1 + w, c.x + c.w) - Math.max(x1, c.x)) * Math.max(0, Math.min(y, c.y + c.h) - Math.max(y1, c.y)) / (c.w * c.h); return t + k * (s > .08 ? s : 0); }, 0);
}
/* al quedarse quieta, si tapa algo que se puede tocar (gente, pistas, puertas o decorado) se va a donde menos estorbe: su marca o, si la mejora, otro hueco */
function apartar() {
  if (!INS) return; const p = sitioI(), s = suelo(), ya = estorba(INS.x, INS.y); if (ya < .25) return;
  const l = [{ x: p.x, y: p.y, n: estorba(p.x, p.y) }]; if (!INS.tapa) for (let x = s.x1; x <= s.x2; x += 5) for (const y of [p.y, INS.y]) l.push({ x, y, n: estorba(x, y) + .12 + Math.abs(x - INS.x) * .004 });
  const q = l.reduce((a, b) => (b.n < a.n ? b : a)), d = Math.hypot(q.x - INS.x, (q.y - INS.y) * 1.3); if (d < 2 || q.n > ya - .1) return;
  const ms = msAndar(d, q.y); mirar(q.x); moverI(q.x, q.y, ms); andarI(ms, d); clearTimeout($('.insp')._t); atender();
  const X = cam.x + q.x / 100 * M.sw; if (X < M.vw * .14 || X > M.vw * .86) camCentra((q.x + 50) / 2, Math.max(420, ms));   // la cámara solo se mueve si ella se sale: quien va a tocar algo ya ha apuntado
}
const cabeza = (o) => (o && o.caja ? { x: o.caja.x + o.caja.w / 2, y: o.caja.y } : INS && { x: INS.x, y: INS.y - altoEn(INS.y) * 100 });

/* ---------- Tocar ---------- */
let arrastre = null, orden = 0; const veces = {};
function engancharEscena(E) {
  E.addEventListener('pointerdown', (ev) => { clearTimeout(tVaiven); arrastre = { x: ev.clientX, m: false, id: ev.pointerId, c: cam.z === 1 ? new DOMMatrix(getComputedStyle($('.camara')).transform).m41 : cam.x };
    const K = $('.camara').getBoundingClientRect(); E._p = { X: ev.clientX, Y: ev.clientY, x: (ev.clientX - K.left) / K.width * 100, y: (ev.clientY - K.top) / K.height * 100 };   // lo que tenía bajo el dedo al tocar, aunque la cámara siga moviéndose
    E._corte = !!tPaseo; if (cam.sola || tPaseo) camPon(arrastre.c); });   // si la cámara se movía sola, se para justo donde se ha tocado
  E.addEventListener('pointermove', (ev) => { if (!arrastre || arrastre.id !== ev.pointerId || M.sw <= M.vw) return; const d = ev.clientX - arrastre.x; if (!arrastre.m && Math.abs(d) < 12) return; arrastre.m = true; camPon(arrastre.c + d); });
  const fin = () => { const m = arrastre && arrastre.m; arrastre = null; vaiven(); if (m) E._quieto = performance.now(); };
  E.addEventListener('pointerup', fin); E.addEventListener('pointercancel', fin); E.addEventListener('pointerleave', fin);
  E.addEventListener('click', (ev) => {
    if (E._quieto && performance.now() - E._quieto < 400) { E._quieto = 0; return; }
    setTimeout(() => { E._p = null; }); const b = ev.target.closest('.z'); if (b && ev.detail === 0) return tocar(b.dataset.v);   // teclado o lector de pantalla
    if (sub && sub.i < sub.t.length - 1) { sigue(); const h = E._corte && !capa && marca.el && bot(marca.el); if (h) camCentra(foco(h).x, 350); return; }   // aún está hablando: siguiente línea
    const K = $('.camara').getBoundingClientRect(), p = E._p, suyo = p && Math.hypot(p.X - ev.clientX, p.Y - ev.clientY) < 20, x = suyo ? p.x : (ev.clientX - K.left) / K.width * 100, y = suyo ? p.y : (ev.clientY - K.top) / K.height * 100, o = en(x, y), f = enBorde(ev.clientX, ev.clientY), c = o && o.caja;
    /* la flecha del borde, salvo que justo ahí debajo esté el centro de otra cosa */
    if (f >= 0 && !(o && o.prio < 4 && enBorde(K.left + (c.x + c.w / 2) / 100 * K.width, K.top + (c.y + c.h / 2) / 100 * K.height) === f)) { clearTimeout(tVaiven); return camPon(f ? M.vw - M.sw : 0, 450); }
    if (o) tocar(o.id); else if (sub) sigue();
  });
}
/* Qué hay en ese punto (en %). Dentro de varias zonas gana la prioridad y, a igualdad, la más pequeña; si no, lo más cercano (≈ 6 %) */
function en(x, y) {
  const area = (o) => o.caja.w * o.caja.h, dentro = OBJ.filter((o) => { const c = o.caja, m = o.prio === 0 ? c.w * .12 : 0; return x >= c.x + m && x <= c.x + c.w - m && y >= c.y && y <= c.y + c.h; });
  if (dentro.length) {
    dentro.sort((a, b) => a.prio - b.prio || area(a) - area(b)); const p = dentro[0];
    /* una pista cuyo centro queda detrás de alguien se perdería: ahí gana la pista */
    if (p.prio === 0) { const c = p.caja, q = dentro.find((o) => { const X = o.caja.x + o.caja.w / 2, Y = o.caja.y + o.caja.h / 2; return o.prio === 1 && X > c.x + c.w * .2 && X < c.x + c.w * .8 && Y > c.y && Y < c.y + c.h && area(o) < area(p) * .7; }); if (q) return q; }
    if (p.prio < 4) return p;
  }
  let mejor = dentro[0] || null, d = dentro.length ? 3 : 6;   // junto a un adorno, una pista o una puerta rozadas cuentan antes
  OBJ.forEach((o) => { if (o.prio > (dentro.length ? 2 : 4)) return; const c = o.caja, q = Math.hypot(Math.max(c.x - x, 0, x - c.x - c.w), Math.max(c.y - y, 0, y - c.y - c.h) / M.ar) + o.prio * .3; if (q < d) { d = q; mejor = o; } });
  return mejor;
}
function onda(x, y) { const i = document.createElement('i'); i.className = 'onda'; i.style.transform = `translate(${x}px,${y}px)`; i.innerHTML = '<b></b>'; document.body.append(i); setTimeout(() => i.remove(), 520); }
addEventListener('pointerdown', (e) => { if (!enMenu && e.isPrimary) onda(e.clientX, e.clientY); }, { passive: true });

const bot = (id) => OBJ.find((o) => o.id === id);
function tocar(id) {
  const o = bot(id); if (!o || ocupado || capa) return;
  callar(); if (capa) return;
  const t = ++orden, sigo = (ms, f) => setTimeout(() => { if (t === orden && !capa && !ocupado) f(); }, ms), e = o.e, rota = (tx) => { const n = veces[id] = (veces[id] || 0) + 1; return tx[(n - 1) % tx.length]; };
  quitarMarca(); silencio(pj('insp')); acercar(o); vaiven();
  if (o.tipo === 'figurante') { reaccionar(id); return decir([{ quien: 'figurante', texto: rota(arr(o.f.textos)) || '…' }], { ancla: o, nombre: o.f.nombre }); }
  if (o.tipo === 'extra') return comentar(rota(arr(o.x.textos)));
  if (!cumple(e.si)) return comentar(e.bloqueado);
  if (e.tipo === 'salida') return lugarAbierto(e.destino) ? viajar(e.destino, { puerta: o }) : comentar(e.bloqueado || 'Todavía no tengo motivos para ir ahí.');
  if (e.tipo === 'persona') { reaccionar(id); return sigo(INS ? 180 : 0, () => abrirCharla(e.persona)); }
  if (e.tipo === 'pista') { fijar(pj('insp'), 'piensa'); return sigo(INS ? 140 : 0, () => primerPlano(e.pista, e)); }
  const nv = dar(e.da); comentar(e.textos ? rota(e.textos) : e.texto); if (nv.length) anotar(nv);
}
/* pequeño gesto de quien se da por aludido */
const reaccionar = (id) => tic(pj(id), 'alerta');
/* mira la cosa pensativa mientras la comenta */
const comentar = (t) => decir((arr(t).length ? arr(t) : ['Nada interesante.']).map((x) => ({ quien: 'inspectora', ...linea(x) })), { pose: 'piensa' });

/* ---------- Lupa: un par de segundos de destellos sobre todo lo que responde ---------- */
function lupa() {
  const B = $('.brillos'); if (!B || capa) return; callar(); clearTimeout(tVaiven);
  const fuera = M.sw > M.vw + 8, z = fuera ? M.vw / M.sw : 1, V = { x: fuera ? M.x : M.x + cam.x, y: M.y + M.sh * (1 - z) / 2, z }; if (fuera) camPon(cam.x, 260, z);
  $('.juego').classList.add('mirando');
  B.innerHTML = OBJ.filter((o) => o.prio < 5).map((o) => { const c = o.caja, p = foco(o, V), f = o.prio === 4 || (o.tipo === 'pista' && S.pistas.includes(o.e.pista)) || o.tipo === 'decorado' || o.tipo === 'figurante', r = f ? 44 : lim(Math.min(c.w * M.sw, c.h * M.sh) / 100, 74, 130); return `<i class="${f ? 'tenue' : ''}" style="left:${p.x.toFixed(2)}%;top:${p.y.toFixed(2)}%;width:${r}px;height:${r}px;margin:${-r / 2}px"></i>`; }).join('');
  clearTimeout(lupa.t); lupa.t = setTimeout(sinLupa, 2300);
}
function sinLupa() { clearTimeout(lupa.t); const J = $('.juego'); if (!J || !J.classList.contains('mirando')) return; $('.brillos').innerHTML = ''; J.classList.remove('mirando'); if (cam.z !== 1) { const x = INS ? INS.x : 50, q = OBJ.filter(porVer).map((o) => o.caja.x + o.caja.w / 2).sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0]; camCentra(q ?? x, 350); } vaiven(); }   // vuelve hacia lo más cercano que quede por ver
/* halo que señala adónde ir (cuando ayuda el teléfono) */
function senalar(id) { const o = bot(id); quitarMarca(); if (!o) return; marca = { el: id }; const c = o.caja, p = foco(o), d = Math.max(74, Math.min(c.w * M.sw, c.h * M.sh) / 100); $('.zonas').insertAdjacentHTML('beforeend', `<i class="halo" style="left:${p.x.toFixed(2)}%;top:${p.y.toFixed(2)}%;width:${d}px;height:${d}px;margin:${-d / 2}px"></i>`); camCentra(p.x, 350); clearTimeout(tVaiven); }
function quitarMarca() { marca = {}; $$('.halo').forEach((x) => x.remove()); }

/* ============================ SUBTÍTULOS ============================
   decir(turnos, op): una línea cada vez, casi al instante; un toque pasa a la siguiente.
   op: ancla (objeto que habla), nombre, rotulo, fin(), charla (dentro de una conversación) */
let sub = null;
function decir(turnos, op = {}) {
  callar(); const t = arr(turnos).map(linea).filter((x) => x && x.texto); if (!t.length) { if (op.fin) op.fin(); return; }
  sub = { t, i: 0, op }; pintaSub();
}
function pintaSub() {
  const { t, i, op } = sub, x = t[i]; clearTimeout(sub.tm);
  /* una línea entera entre paréntesis es lo que piensa la inspectora; «…» es un silencio que pasa solo */
  const gesto = /^\([^()]*\)\.?$/.test(x.texto.trim()), q = gesto || x.quien === 'protagonista' ? 'inspectora' : x.quien || 'narrador', calla = /^…\.?$/.test(x.texto.trim());
  const nom = gesto ? '' : q === 'narrador' ? (i === 0 && op.rotulo) || '' : q === 'figurante' ? op.nombre || '' : q === 'inspectora' && !op.charla ? '' : nombreDe(q);
  const html = esc(gesto ? x.texto.trim().replace(/^\(|\)\.?$/g, '') : x.texto).replace(/\(([^()]*)\)/g, '<i>$1</i>');
  const B = $('#sub'); B.className = `sub q-${q === 'inspectora' || q === 'narrador' ? q : 'otro'}${op.charla ? ' enc' : ''}${gesto ? ' piensa' : ''}`; B.style.cssText = `--c:${q === 'figurante' ? '#e6e0d2' : color(q)}`;
  B.innerHTML = `<div>${nom ? `<b>${esc(nom)}</b>` : ''}<p>${html}</p>${i < t.length - 1 || op.charla ? '<i class="mas"></i>' : ''}</div>`; B.hidden = false;
  actua(q, gesto, calla, x, op); if (op.charla) gestos(gesto ? '' : q, gesto);
  else {
    const c = q === 'narrador' ? null : cabeza(q === 'inspectora' ? null : op.ancla), alto = B.offsetHeight, ancho = B.offsetWidth;
    let px = M.vw / 2, py = M.y + M.sh - alto - (M.vh - M.sh > 40 ? 22 : 120);
    if (c) { px = M.x + cam.x + c.x / 100 * M.sw; py = Math.max(74, M.y + c.y / 100 * M.sh - alto - 12); }
    px = lim(px, ancho / 2 + 8, M.vw - ancho / 2 - 8); B.style.transform = `translate(${(px - ancho / 2).toFixed(0)}px,${py.toFixed(0)}px)`;
  }
  /* la pregunta que se acaba de elegir y los comentarios sueltos pasan solos; lo demás espera al toque */
  const ms = calla && i < t.length - 1 ? 650 : x.solo ? 750 + x.texto.length * 36 : !op.charla && i === t.length - 1 ? 3400 + x.texto.length * 62 : 0;
  if (ms) sub.tm = setTimeout(() => sigue(), ms);
}
/* quién gesticula en esta línea */
function actua(q, gesto, calla, x, op) {
  const yo = pj(op.charla ? '@izq' : 'insp'), el = pj(op.charla ? '@der' : op.ancla && op.ancla.id); silencio(yo); silencio(el); if (q === 'narrador') return;
  if (q === 'inspectora') {
    if (gesto && el) { if ((op.toca && !op.tocado) || (ch && ch.sello)) fijar(el, 'reaccion'); else tic(el, 'ladea'); }   // ella observa; él, bajo la lupa
    if (gesto || op.pose) fijar(yo, gesto ? 'piensa' : op.pose, gesto ? 1e6 : dura(x.texto) + .6); else if (op.ensena && sub.i === 0) fijar(yo, 'senala'); hablar(gesto ? null : yo, x.texto); return;
  }
  if (!el) return; const toca = op.toca && !op.tocado;
  if (calla) { sobresalto(el, 1e6, .35); return; }
  if (toca) { op.tocado = 1; fijar(el, 'reaccion', .7); } else if (/^…/.test(x.texto.trim())) fijar(el, 'reaccion', .8);
  hablar(el, x.texto); if (el.fijo) el.hasta += .7;
}
function sigue() {
  if (!sub) return; clearTimeout(sub.tm);
  if (++sub.i < sub.t.length) { pintaSub(); if (sub.op.charla && sub.i === sub.t.length - 1) finCharla(); return; }
  callar();
}
function callar() { if (!sub) return; clearTimeout(sub.tm); const f = sub.op.fin; sub = null; callarTodos(); $('#sub').hidden = true; if (f) f(); }

/* ---------- Papelitos: lo que se apunta solo. No paran el juego ---------- */
let cola = [], tPap = 0;
function papelito(h, obj) { cola.push([h, obj]); if (!tPap) otroPapel(); }
let papel = null;   // {x, t}: el que se está viendo
function otroPapel() {
  const P = $('#aviso'), x = capa ? null : cola.shift(); papel = x && { x, t: performance.now() }; if (!x) { tPap = 0; P.innerHTML = ''; return; }
  P.innerHTML = `<div class="papelito">${x[0]}</div>`; botar(x[1]); tPap = setTimeout(otroPapel, 2300 + x[0].length * 26);
}
/* al abrir algo encima se quita; si apenas se había visto, saldrá luego */
function guardaPapel() { if (!tPap) return; if (papel && performance.now() - papel.t < 1300) cola.unshift(papel.x); clearTimeout(tPap); tPap = 0; $('#aviso').innerHTML = ''; }
function sinPapeles() { clearTimeout(tPap); tPap = 0; cola = []; $('#aviso').innerHTML = ''; }
const botar = (o) => anima($(`.obj[data-o="${o}"]`), [{ translate: '0 0', rotate: '0deg' }, { translate: '0 -14px', rotate: '-6deg' }, { translate: '0 0', rotate: '4deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 520 });
/* lo hallado ya está en el cuaderno: aquí solo se cuenta */
function anotar(nv) {
  const l = arr(nv).filter((n) => n.hecho).map((n) => n.texto), p = arr(nv).filter((n) => n.pista);
  if (p.length) papelito('Otra prueba: <b>' + p.map((n) => esc(n.texto)).join(', ') + '</b>', 'cuaderno');
  if (l.length) papelito('<i>Apuntado:</i> ' + l.map(esc).join(' '), 'cuaderno'); refrescar(); novedades();
}

/* ============================ PRIMER PLANO DE UNA PISTA ============================ */
const datosHTML = (d) => arr(d).length ? `<dl class="datos">${d.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : '';
const polaroid = (im, pie, x = '') => `<span class="pola" ${x}><span class="f">${im}</span><i class="m"></i>${pie ? `<span class="pie">${esc(pie)}</span>` : ''}</span>`;
function primerPlano(id, e) {
  const p = PIS[id], n = !S.pistas.includes(id), nv = n ? [...dar(id).slice(1), ...dar(e && e.da)] : []; if (n) guardar();
  abrir('primer', `<div class="objeto ${arr(p.datos).length ? 'papeles' : ''}" style="--g:${ladeo(id, 3)}deg">${polaroid(imPista(id), p.nombre)}${datosHTML(p.datos)}</div><div class="dice"><p>${esc(arr(p.descripcion).join(' '))}</p></div>`, { a: 'guardarPista', v: id, nombre: p.nombre }); capa.n = n; capa.nv = nv;
}
function guardarPista(id) {
  const { n, nv } = capa, o = $('.objeto .pola'), d = $('.obj[data-o="cuaderno"]');
  if (n && o && d && !calma()) {
    const a = o.getBoundingClientRect(), b = d.getBoundingClientRect(), f = o.cloneNode(true); f.classList.add('vuela'); f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${o.offsetWidth}px`; document.body.append(f);
    f.animate([{ transform: 'none' }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.12) rotate(-24deg)`, opacity: .85 }], { duration: 380, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }).finished.then(() => { f.remove(); botar('cuaderno'); });
  }
  cerrar(); if (!n) return;
  if (PIS[id].analisis) papelito(`Se lo mando a ${esc(corto(TEC) || 'laboratorio')}, a ver qué ve.`, 'telefono');
  anotar(nv);
}
/* al rato llama el laboratorio: suena el teléfono, sin interrumpir */
let tTel = 0;
function llamadaPendiente() {
  clearTimeout(tTel); if (!pendientes().some((x) => !S.avisado[x])) return;
  tTel = setTimeout(() => { if (enMenu || !S || S.fin >= 0) return; if (capa || sub) return llamadaPendiente(); const p = pendientes().filter((x) => !S.avisado[x]); p.forEach((x) => { S.avisado[x] = 1; }); papelito(`¡Teléfono! ${esc(corto(TEC) || 'El laboratorio')} ya sabe algo: <b>${p.map((x) => esc(PIS[x].nombre)).join(', ')}</b>`, 'telefono'); mesa(); guardar(); }, 3200);
}

/* ============================ CAPAS ============================
   Una sola a la vez. abrir(tipo, html, op): op.a/op.v = acción al tocar fuera de cualquier botón */
const abiertos = new Set(['charla', 'cuaderno', 'plano', 'telefono', 'informe', 'placa']);   // tapan la escena: el ambiente descansa
function abrir(tipo, html, op = {}) {
  callar(); sinLupa(); guardaPapel(); [tVaiven, tPaseo].forEach(clearTimeout); tPaseo = 0; ++orden; const X = $('#capa'), igual = capa && capa.tipo === tipo;
  capa = { tipo, op }; X.innerHTML = `<div class="capa c-${tipo} ${igual || op.quieta ? '' : 'entra'}" role="dialog" aria-modal="true" aria-label="${esc(op.nombre || tipo)}" tabindex="-1" ${op.a ? `data-a="${op.a}" data-v="${esc(op.v ?? '')}"` : ''}>${html}</div>`;
  if (abiertos.has(tipo)) { fxParar(); document.body.classList.add('tapada'); }
  const J = $('.juego'); if (J) J.inert = true; X.firstChild.focus({ preventScroll: true });
}
function cerrar() {
  if (!capa) return; capa = null; callar(); $('#capa').innerHTML = ''; document.body.classList.remove('tapada');
  const J = $('.juego'); if (J) { J.inert = false; silencio(pj('insp')); refrescar(); latir(); requestAnimationFrame(() => { if (!capa && !enMenu) encenderFx(); }); vaiven(); }
  if (cola.length && !tPap) otroPapel();
}
const objeto = (k, a, txt, extra = '') => `<button type="button" class="obj" data-o="${k}" data-a="${a}" aria-label="${esc(txt)}">${(window.UI || {})[k] ? `<img src="${esc(UI[k])}" alt="" data-obj="${k}" draggable="false">` : OBJ_SVG[k]}${extra}</button>`;
const salirB = (t = 'Volver', a = 'cerrar') => `<button type="button" class="vuelve" data-a="${a}" aria-label="${esc(t)}">${(window.UI || {}).volver ? `<img src="${esc(UI.volver)}" alt="" draggable="false">` : '<b>←</b>'}</button>`;
/* sustitutos dibujados por si faltan los objetos de UI */
const dib = (c) => `<svg viewBox="0 0 80 80" aria-hidden="true">${c}</svg>`;
const OBJ_SVG = {
  cuaderno: dib('<path d="M16 12l46-6 6 58-46 8z" fill="#7a4319" stroke="#e0b46a" stroke-width="2"/><path d="M50 8l6 58" stroke="#1d1410" stroke-width="5"/>'),
  plano: dib('<path d="M8 22l20-8 22 8 22-8v46l-22 8-22-8-20 8z" fill="#e9d3a2" stroke="#8b6a38" stroke-width="2"/><path d="M28 14v46M50 22v46" stroke="#b99558" stroke-width="2"/>'),
  telefono: dib('<rect x="22" y="6" width="36" height="68" rx="7" fill="#5c3517" stroke="#e0b46a" stroke-width="2"/><rect x="27" y="14" width="26" height="50" rx="3" fill="#123c40"/>'),
  lupa: dib('<circle cx="32" cy="32" r="22" fill="#bfe0dd88" stroke="#d3a445" stroke-width="6"/><path d="M49 49l22 22" stroke="#6a3916" stroke-width="10" stroke-linecap="round"/>'),
  placa: dib('<path d="M40 6l26 10v24c0 16-12 26-26 34C26 66 14 56 14 40V16z" fill="#c79a3c" stroke="#5a3b10" stroke-width="3"/><circle cx="40" cy="36" r="11" fill="#17585c"/>'),
};
let firmaMesa = '';
function mesa() {
  const B = $('.mesa'); if (!B) return; const n = pendientes().filter((x) => S.avisado[x]).length, nm = arr(C.lugares).filter((l) => enMapa(l.id) && !S.visitados[l.id]).length, f = [caso, S.pistas.length, n, nm].join();
  if (B.firstChild && f === firmaMesa) return; firmaMesa = f;
  const r = (t) => `<span class="rot">${t}</span>`;
  B.innerHTML = objeto('placa', 'placa', 'Menú: salir, letra, empezar de nuevo') + objeto('cuaderno', 'cuaderno', `Cuaderno: ${S.pistas.length} de ${NP} pruebas`, `<span class="cuenta">${S.pistas.length}<small>/${NP}</small></span>${r('Cuaderno')}`) + objeto('plano', 'plano', 'Plano del barrio', (nm ? '<span class="aviso1">!</span>' : '') + r('Plano')) + objeto('lupa', 'lupa', 'Lupa: ver qué se puede tocar', r('Lupa')) + objeto('telefono', 'telefono', `Llamar a ${corto(TEC) || 'la ayuda'}`, (n ? `<span class="aviso1">${n}</span>` : '') + r(esc(corto(TEC) || 'Ayuda')));
  B.classList.toggle('suena', n > 0);
}

/* ============================ VIAJAR ============================
   Funde a negro (130 ms) mientras se asegura de que la imagen está lista, cambia y descubre */
const velo = (de, a, ms) => { const V = $('#velo'); V.getAnimations().forEach((x) => x.cancel()); V.style.opacity = a; V.style.pointerEvents = a ? 'auto' : 'none'; return anima(V, [{ opacity: de }, { opacity: a }], { duration: ms }); };
async function viajar(id, op = {}) {
  if (!LUG[id] || ocupado) return; if (id === S.lugar) { pintarEscena(); return op.luego && op.luego(); }
  ocupado = true; ++orden; callar(); clearTimeout(tVaiven); const K = $('.camara'), listas = Promise.all(imagenesDe(id).map(precarga));
  if (K && op.puerta && !calma()) { const c = op.puerta.caja, z = 1.12, px = (c.x + c.w / 2) / 100 * M.sw, py = (c.y + c.h / 2) / 100 * M.sh; K.animate([{ transform: `translate3d(${cam.x}px,0,0)` }, { transform: `translate3d(${cam.x + px * (1 - z)}px,${py * (1 - z)}px,0) scale(${z})` }], { duration: 150, fill: 'forwards', easing: 'ease-in' }); }
  await Promise.all([velo(0, 1, 130), hasta(listas, 2500)]);
  if (enMenu) { ocupado = false; velo(0, 0, 1); return; }
  if (K) K.getAnimations().forEach((a) => a.cancel());
  S.lugar = id; if (!op.marca) marca = {}; const prim = pisar(); pintarEscena(); ocupado = false; velo(1, 0, 170); entrar(); saludar();
  guardar(); precargaVecinos(); vaiven(5000);
  if (op.luego) op.luego(); else llegada(prim);
}
/* primera visita: {l, nv} con lo que se descubre solo por entrar */
function pisar() { const l = LUG[S.lugar], prim = !S.visitados[l.id]; S.visitados[l.id] = 1; S.conocidos[l.id] = 1; return prim ? { l, nv: dar(l.da) } : null; }
function llegada(r) {
  if (!r) return novedades();
  const t = arr(r.l.descripcion).map(linea);
  /* la primera escena enseña jugando: la inspectora piensa en voz alta y un halo señala por dónde empezar */
  if (!S.tuto.explorar) {
    S.tuto.explorar = 1; t.push(...arr(C.arranque || `INSP: A ver… Miro lo que me llame la atención y pregunto a quien se deje. Y si me atasco, llamo a ${corto(TEC) || 'comisaría'}.`));
    const g = arr(C.ayuda).find((a) => cumple(a.si)), ir = (g && !modoAyuda().sinGuia && (g.ir || irHacia(g.si, g.texto))) || {}, k = ir.per, o = OBJ.find((x) => (ir.lugar === S.lugar && x.id === ir.el) || (k && x.e && x.e.persona === k)); if (o) senalar(o.id);
  }
  decir(t, { rotulo: r.l.nombre, fin: () => anotar(r.nv) }); paseo();
}

/* ============================ CONVERSACIÓN ============================ */
let ch = null;   // {k, nuevas:Set, ev, n apuntado, fin}
/* VARIANTES: la primera con `si` cumplido; si no, una libre al azar (sin repetir la última) */
const ultima = {};
function elige(v, clave_) {
  if (typeof v === 'string') return [v];
  const l = arr(v), c = l.find((x) => x && x.si && cumple(x.si)); if (c) return arr(c.lineas);
  const li = l.filter((x) => !(x && x.si)); if (!li.length) return []; let i = Math.floor(Math.random() * li.length); if (li.length > 1 && i === ultima[clave_]) i = (i + 1) % li.length; ultima[clave_] = i; return arr(li[i].lineas || li[i]);
}
const actor = (k, lado) => {
  const sp = sprite(k), v = sp && (lado === 'izq' ? sp.mira !== 'der' : sp.mira === 'der'), src = (sp && sp.img) || srcRet(k);
  return `<div class="actor ${lado} ${sp && sp.img ? (sp.ancho / sp.alto > .55 ? 'busto' : 'pie') : 'retrato'}" style="--r:${parte(sp).toFixed(3)}">${figHTML(sp, src, v, nombreDe(k))}</div>`;
};
const dice = (k, l) => arr(l).map((x) => ({ quien: k, ...linea(x) }));
function abrirCharla(k, ir = {}) {
  parada(); const p = PER[k], prim = !S.hablado[k], z = Z.lugares[S.lugar] || {}, o = OBJ.find((x) => x.e && x.e.persona === k), c = o ? o.caja : { x: 40, y: 30, w: 20, h: 40 }; S.hablado[k] = 1; quitarMarca();
  abrir('charla', `<div class="fondo">${z.fondo ? `<img src="${esc(z.fondo)}" alt="" style="transform-origin:${lim(c.x + c.w / 2, 12, 88)}% ${lim(c.y + 12, 10, 90)}%">` : ''}</div>${actor(k, 'der')}${spI() ? actor('protagonista', 'izq') : ''}<div class="ense"></div><div class="tiras"></div><i class="mas abajo"></i>${salirB('Dejar la conversación', 'salirCharla')}`, { nombre: 'Conversación con ' + p.nombre, a: 'fueraCharla' });
  $('.c-charla').addEventListener('scroll', hayMas, { capture: true, passive: true });
  [['@der', '.actor.der', k], ['@izq', '.actor.izq', 'protagonista']].forEach(([n, q, g]) => { const el = $(q), sp = sprite(g); if (el) vivir(n, el, sp, { genio: g, vuelta: $('.giro', el).classList.contains('vuelta'), amp: el.classList.contains('pie') ? .72 : 1 }); });
  ch = { k, nuevas: new Set(ir.preg ? [ir.preg.split('.')[1]] : []), ev: ir.prueba, n: 0, fin: true };
  const s = prim ? arr(p.saludo) : elige(p.saludoVuelta, k + 'v'), nv = prim ? dar(p.da) : [];
  if (s.length) hablaCharla(dice(k, s), nv);
  else { tiras(); const B = $('#sub'); B.className = 'sub enc q-otro'; B.style.cssText = `--c:${color(k)}`; B.innerHTML = `<div><b>${esc(p.nombre)}</b><p>${esc(p.rol)}</p></div>`; B.hidden = false; gestos(''); }   // sin saludo escrito: quién es, y ya se puede preguntar
  guardar();
}
/* Dice las líneas y, con la última todavía en pantalla, vuelven las tiras: ni un toque de más */
function hablaCharla(turnos, nv, sello, op) {
  $('.c-charla').classList.add('hablan'); ch.fin = false; ch.nv = nv; ch.sello = sello; $$('.sello.con').forEach((x) => x.remove()); decir(turnos, { charla: true, ...op }); if (sub && sub.t.length === 1) finCharla();
}
function finCharla() {
  if (!ch || ch.fin) return; ch.fin = true; ch.t = performance.now(); if (ch.sello) pillado(); $('.c-charla').classList.remove('hablan'); const n = arr(ch.nv); ch.nv = [];
  if (n.length) {
    ch.n += n.length; $('.c-charla').insertAdjacentHTML('beforeend', '<div class="apunte">Lo apunto…</div>'); setTimeout(() => $$('.apunte').forEach((x) => x.remove()), 1700);
    n.filter((x) => x.pista).forEach((x) => cola.push([`Otra prueba: <b>${esc(x.texto)}</b>`, 'cuaderno']));
  }
  tiras(); guardar(); $$('.sello.con').forEach((x) => setTimeout(() => x.remove(), Math.max(0, 800 - (performance.now() - x.t))));
}
function gestos(q, gesto) {
  const X = $('.c-charla'); if (!X) return; if (ch && ch.sello && q && q !== 'inspectora') pillado(); const yo = q === 'inspectora'; X.classList.toggle('habla-i', yo); X.classList.toggle('piensa-i', !!gesto);
}
/* el sello cae cuando contesta quien se contradice, no antes */
function pillado() {
  const t = ch.sello; ch.sello = '';   const X = $('.c-charla'); X.insertAdjacentHTML('beforeend', `<div class="golpazo"></div><div class="sello con"><span>${esc(t)}</span></div>`); const g = $('.golpazo'), s = $('.sello.con');
  { const a = pj('@der'); sobresalto(a, 1.4, 1.3); if (a && a.hasta) a.hasta += 1; } setTimeout(() => g.remove(), 420); s.t = performance.now(); setTimeout(() => s.remove(), 2600);
}
const tiraHTML = (t, a, v, c = '') => `<button type="button" class="tira ${c}" data-a="${a}" data-v="${esc(v ?? '')}" style="--g:${ladeo(v || t, .9)}deg"><span>${t}</span></button>`;
function tiras() {
  const T = $('.c-charla .tiras'); if (!T) return; const k = ch.k, hecha = (q) => S.preg[k + '.' + q.id], qs = pregDe(k).filter((q) => !(q.unaVez && hecha(q)));
  const nu = qs.filter((q) => ch.nuevas.has(q.id) && !hecha(q)), sin = qs.filter((q) => !hecha(q) && !ch.nuevas.has(q.id)), ya = qs.filter(hecha), tm = [...new Set(sin.map((q) => q.tema || ''))], temas = tm.length > 1 && sin.length > 3;
  const una = (q, c) => tiraHTML(esc(q.texto), 'preguntar', k + '.' + q.id, c); let ult = null, h = nu.map((q) => una(q, 'nueva')).join('');
  (temas ? tm.flatMap((t) => sin.filter((q) => (q.tema || '') === t)) : sin).forEach((q) => { if (temas && (q.tema || '') !== ult) { ult = q.tema || ''; h += `<h3>${esc(ult || 'Otras cosas')}</h3>`; } h += una(q); });
  if (k === TEC) h = pendientes().map((x) => tiraHTML(`¿Qué hay de «${esc(PIS[x].nombre)}»?`, 'informe', x, 'nueva')).join('') + h;
  if (ya.length) h += (temas ? '<h3>Ya hablado</h3>' : '') + ya.map((q) => una(q, 'usada')).join('');
  const f = S.pistas.filter(lista).slice(-3);
  T.innerHTML = `<div class="lista">${h}</div>${f.length ? `<button type="button" class="fajo ${ch.ev ? 'late' : ''}" data-a="mostrar"><span class="mazo">${f.map((x, i) => `<i style="rotate:${(i - 1) * 9}deg">${imPista(x)}</i>`).join('')}</span><span>Enseñar una prueba</span></button>` : ''}`;
  $('.c-charla').classList.remove('elige'); T.scrollTop = 0; hayMas(); anima(T, [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 170 });
}
/* flechita sobre el borde de abajo mientras la lista (preguntas o pruebas) siga más allá */
function hayMas() { const X = $('.c-charla'), l = X && (X.classList.contains('elige') ? $('.tiras', X) : $('.lista', X)); if (X) X.classList.toggle('baja', !!l && l.scrollHeight - l.scrollTop - l.clientHeight > 26); }
function repreguntas(antes) { const k = ch.k; ch.nuevas = new Set(pregDe(k).map((x) => x.id).filter((x) => !antes.has(x) && !S.preg[k + '.' + x])); }
function preguntar(v) {
  const [k, id] = v.split('.'), q = arr(PER[k].preguntas).find((x) => x.id === id), antes = new Set(pregDe(k).map((x) => x.id)), otra = S.preg[v] && q.repetir;
  const r = arr(q.variantes).find((x) => cumple(x.si) && arr(x.respuesta).length) || q;   // se decide con lo que se sabía ANTES de preguntar
  let l = dice(k, otra ? elige(q.repetir, v) : r.respuesta); S.preg[v] = 1; const nv = otra ? [] : dar(r.da), des = otra ? [] : arr(r.desmiente), nuevoD = des.some((d) => !S.desm[clavePreg(k, d)]); des.forEach((d) => { S.desm[clavePreg(k, d)] = 1; });
  /* formato antiguo: la tira es la frase entera y la dice la inspectora */
  if (!otra && l[0] && !l.some((x) => x.quien === 'inspectora')) l.unshift({ quien: 'inspectora', texto: q.texto });
  if (l[0] && l[0].quien === 'inspectora' && l.length > 1) l[0].solo = true;
  $('.c-charla .ense').innerHTML = ''; repreguntas(antes); hablaCharla(l, nv, nuevoD ? 'Se contradice' : '');
}
function mostrar() {
  const k = ch.k, T = $('.c-charla .tiras'), vis = (x) => !!S.mostradas[k + '+' + x], l = S.pistas.filter(lista).sort((a, b) => (b === ch.ev) - (a === ch.ev) || vis(a) - vis(b) || (LARGO ? S.pistas.indexOf(b) - S.pistas.indexOf(a) : 0));   // en los casos largos, lo último hallado delante
  callar(); $('#sub').hidden = true; $$('.sello.con').forEach((x) => x.remove()); $('.c-charla').classList.add('elige');
  T.innerHTML = `<h2>¿Qué le enseño a ${esc(corto(k))}?</h2><div class="fotos ${LARGO ? 'densa' : ''}">${l.map((x) => `<button type="button" class="${ch.ev === x ? 'late' : ''} ${vis(x) ? 'vista' : ''}" data-a="ensenar" data-v="${k}+${x}" style="--g:${ladeo(x, 2.5)}deg">${polaroid(imPista(x))}<b>${esc(PIS[x].nombre)}</b></button>`).join('')}</div>`; T.scrollTop = 0; hayMas();
  anima(T, [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 170 });
}
const OFRECE = ['Quiero que vea una cosa.', '¿Le dice algo esto?', 'Fíjese bien en esto.', 'A ver qué me cuenta de esto.'];
function ensenar(v) {
  const [k, id] = v.split('+'), p = PER[k], antes = new Set(pregDe(k).map((x) => x.id)), mudo = p.silencio && cumple(p.silencio.si), r = !mudo && reaccion(k, id); let l, nv = [], nuevo = false; ch.ev = null;
  if (r) {
    S.mostradas[v] = 2 + formas(k, id).indexOf(r);
    const des = arr(r.desmiente); nuevo = des.some((d) => !HEC[d] && !S.desm[clavePreg(k, d)]); des.forEach((d) => { if (!HEC[d]) S.desm[clavePreg(k, d)] = S.desm[clavePreg(k, d)] || id; });
    l = dice(k, r.respuesta); nv = dar(r.da);
  } else { S.mostradas[v] = S.mostradas[v] || 1; l = dice(k, elige(mudo ? p.silencio.lineas : p.neutras, k + 'n')); if (!l.length) l = dice(k, 'De eso no sé nada.'); }
  if (!l.some((x) => x.quien === 'inspectora')) l.unshift({ quien: 'inspectora', texto: OFRECE[Object.keys(S.mostradas).length % OFRECE.length] });
  if (l[0].quien === 'inspectora' && l.length > 1) l[0].solo = true;
  $('.c-charla').classList.remove('elige'); $('.c-charla .ense').innerHTML = polaroid(imPista(id)); repreguntas(antes); hablaCharla(l, nv, nuevo ? 'Se contradice' : '', { ensena: true, toca: !!r || mudo });
  if (r) { const a = pj('@der'), t = sub; setTimeout(() => { if (sub === t && t.i === 0) sobresalto(a, 1e6, .5); }, 420); }   // la ve antes de contestar
}
/* al irse se despide ya sobre la escena, sin retener a nadie */
function salirCharla() {
  if (!ch) return; const k = ch.k, n = ch.n + arr(ch.nv).length, o = OBJ.find((x) => x.e && x.e.persona === k); ch = null; cerrar(); if (n) botar('cuaderno'); apartar();
  const d = elige(PER[k].despedida, k + 'd'); if (d.length && o) decir(dice(k, d), { ancla: bot(o.id) || o, nombre: nombreDe(k), fin: novedades }); else novedades();
}

/* ============================ LABORATORIO POR TELÉFONO ============================ */
/* CASO.ayudaModo (opcional, casos muy difíciles): sinGuia = solo orienta, ni «Llévame» ni «Dímelo más claro» (tampoco el halo del principio);
   parcaTras = tras tantas ayudas seguidas sin avanzar, sale ayuda[].parca. Avanzar = una prueba, un dato, un análisis, un sitio o alguien nuevo */
const modoAyuda = () => C.ayudaModo || {};
function textoAyuda(g) {
  const f = [S.pistas.length, S.hechos.length, Object.values(S.lab).filter((x) => x === 'ok').length, Object.keys(S.visitados).length, Object.keys(S.hablado).length].join(), y = S.ayu && S.ayu.f === f ? S.ayu : (S.ayu = { f, n: 0 }), n = modoAyuda().parcaTras;
  return ++y.n > n && g.parca ? g.parca : g.texto;
}
function telefono(claro) {
  const p = pendientes(); p.forEach((x) => { S.avisado[x] = 1; }); let msg, acc = []; const R = (t, a, v, c = '') => `<button type="button" class="bur yo ${c}" data-a="${a}" data-v="${esc(v ?? '')}">${t}</button>`;
  if (S.resuelto) msg = 'Caso cerrado, inspectora. Aquí ya solo queda archivar.';
  else if (p.length && !claro) { msg = p.length === 1 ? `Tengo lo de «${PIS[p[0]].nombre}».` : `Tengo ${p.length} resultados para ti.`; acc = p.map((x) => R(p.length === 1 ? 'Cuéntame' : esc(PIS[x].nombre), 'informe', x, 'oro')); acc.push(R('Dime por dónde sigo', 'telefono', 'claro')); }
  else if (modoAyuda().sinGuia) { const g = arr(C.ayuda).find((a) => cumple(a.si)); msg = g ? textoAyuda(g) : 'No tengo nada que añadir. Repasa el cuaderno con calma: lo que falta está en lo que ya sabes.'; }
  else {
    const g = claro === 'mas' ? null : arr(C.ayuda).find((a) => cumple(a.si)), h = g ? null : paso(), ir = g ? g.ir || irHacia(g.si, g.texto) || (g.si ? null : { sec: 'acusar' }) : h.ir; msg = g ? textoAyuda(g) : h.texto;
    if (ir) acc.push(R('Llévame', 'llevar', JSON.stringify(ir), 'oro')); if (g && !ir) acc.push(R('Dímelo más claro', 'telefono', 'mas', 'oro'));
  }
  acc.push(R('Gracias. Cuelgo', 'cerrar'));
  abrir('telefono', `<div class="movil"><div class="pan"><header>${PER[TEC] ? imPer(TEC) : ''}<b>${esc(corto(TEC) || 'Comisaría')}</b></header><p class="bur">${esc(msg)}</p>${acc.join('')}</div><i class="marco"></i></div>`, { nombre: 'Teléfono', a: 'cerrar' }); mesa(); guardar();
}
function informe(id) {
  const an = PIS[id].analisis, cmp = conJuego(id), de = capa && capa.tipo === 'cuaderno'; let nv = (capa && capa.nv) || [];
  if (S.lab[id] !== 'ok') { if (cmp) S.lab[id] = 'visto'; else { S.lab[id] = 'ok'; nv = dar(an.revela); } }
  const ok = S.lab[id] === 'ok', j = cmp && juego(id), rev = ok ? arr(an.revela).map((h) => (HEC[h] || {}).texto).filter(Boolean) : []; S.avisado[id] = 1;
  abrir('informe', `<div class="hoja"><i class="clip"></i><p class="mem">Laboratorio · Informe</p><h2>${esc(an.titulo || PIS[id].nombre)}</h2><div class="muestra0">${j ? j.muestra : imPista(id)}</div>${ok || !cmp ? parr(an.informe) : parr(an.previo || j.previo)}${rev.map((r) => `<p class="mano">${esc(r)}</p>`).join('')}</div><div class="pie">${!ok ? tiraHTML(esc(j.boton), 'comparar', id, 'nueva') : tiraHTML('Al cuaderno', de ? 'cuaderno' : 'cierraInforme', de ? 'p:' + id : '')}</div>`, { nombre: 'Informe' }); capa.nv = nv; ch = null; guardar();
}
function comparar(id, mal = []) {
  const j = juego(id), u = mal[mal.length - 1];
  abrir('informe', `<div class="banco"><h2>${esc(j.titulo)}</h2><div class="ocular">${j.muestra}</div><p class="${u ? 'fallo' : ''}">${u ? esc('No es esa. ' + j.m[u].mal) : j.rasgos.map(esc).join(' ')}</p><div class="porta">${j.orden.map((k) => `<button type="button" class="${mal.includes(k) ? 'mal' : ''}" data-a="muestra" data-v="${k}"><i>${j.m[k].dib}</i><b>${esc(j.m[k].pie)}</b></button>`).join('')}</div></div>${salirB('Dejarlo para luego')}`, { nombre: j.titulo, quieta: !!u }); capa.juego = { id, mal };
}
function muestra(k) {
  const { id, mal } = capa.juego, j = juego(id);
  if (k !== j.bien) { const y = $('.c-informe').scrollTop; comparar(id, mal.filter((x) => x !== k).concat(k)); $('.c-informe').scrollTop = y; anima($('.porta .mal'), [0, -6, 6, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 240 }); return; }
  S.lab[id] = 'ok'; const nv = dar(PIS[id].analisis.revela);
  abrir('informe', `<div class="banco"><h2>¡Coincide!</h2><div class="pareja"><div class="ocular">${j.muestra}</div><div class="ocular">${j.m[k].dib}</div></div><p>${esc(j.si)}</p></div><div class="pie">${tiraHTML('Leer el informe', 'informe', id, 'nueva')}</div>`, { nombre: 'Coincide', quieta: true }); capa.nv = nv; guardar();
}

/* ============================ CUADERNO ============================ */
let cu = { pest: 'pistas', det: null };
const HOJAS = [['pistas', 'Pistas'], ['gente', 'Gente'], ['horas', 'Horas'], ['acusar', 'Acusar']];
/* v: 'pistas' | 'p:idPista' | 'g:idPersona' | 'mismo' (repinta sin mover la página) */
function cuaderno(v) {
  const s = capa && capa.tipo === 'cuaderno' ? $('.pagina').scrollTop : 0, mismo = v === 'mismo';
  if (v && !mismo) { const [a, b] = v.split(':'); cu = b ? { pest: a === 'p' ? 'pistas' : 'gente', det: b } : { pest: a, det: null }; }
  if (cu.det && !(cu.pest === 'pistas' ? PIS : PER)[cu.det]) cu.det = null;
  const f = cu.det ? (cu.pest === 'pistas' ? hojaPista : hojaPersona)(cu.det) : HOJA[cu.pest]();
  abrir('cuaderno', `<div class="tapa"><nav>${HOJAS.map(([k, t], i) => `<button type="button" data-a="cuaderno" data-v="${k}" style="--i:${i}" ${cu.pest === k ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</nav><div class="pagina"><div class="tinta">${f}</div></div></div>${salirB(cu.det ? 'Volver' : 'Cerrar el cuaderno', cu.det ? 'hojaAtras' : 'cerrar')}`, { nombre: 'Cuaderno' });
  if (mismo) $('.pagina').scrollTop = s;
}
const foto = (im, nom, a, v, c = '') => `<button type="button" class="pegada ${c}" data-a="${a}" data-v="${esc(v)}" ${c.includes('cerco') ? 'aria-pressed="true"' : ''} style="--g:${ladeo(v, 2.6)}deg">${polaroid(im)}<i class="celo"></i><b>${esc(nom)}</b></button>`;
const HOJA = {
  pistas: () => S.pistas.length ? `<h2>Lo que tengo <small>${S.pistas.length} de ${NP}</small></h2><div class="album ${LARGO ? 'densa' : ''}">${S.pistas.map((id) => foto(imPista(id), PIS[id].nombre, 'cuaderno', 'p:' + id, lista(id) ? '' : 'lab')).join('')}</div>` : '<h2>Lo que tengo</h2><p>De momento, un cuaderno en blanco.</p>',
  gente() {
    const c = arr(C.personas).filter((p) => S.hablado[p.id]), so = c.filter(esSos), no = c.filter((p) => !esSos(p));
    const album = (l) => `<div class="album ${LARGO ? 'densa' : ''}">${l.map((p) => foto(imPer(p.id), p.nombre, 'cuaderno', 'g:' + p.id, mentiras(p.id) ? 'miente' : '')).join('')}</div>`;
    if (!c.length) return '<h2>Quién es quién</h2><p>Todavía no he hablado con nadie.</p>';
    return LARGO && so.length && no.length ? `<h2>Sospechosos</h2>${album(so)}<h2>Los demás</h2>${album(no)}` : `<h2>Quién es quién</h2>${album([...so, ...no])}`;
  },
  horas() {
    const vale = (h) => h && h.texto && !h.oculto, hs = S.hechos.map((h) => HEC[h]).filter(vale), con = hs.filter((h) => h.hora).sort((a, b) => minutos(a) - minutos(b)), sin = hs.filter((h) => !h.hora);
    /* en los casos largos, lo último apuntado delante y lo viejo recogido */
    if (LARGO) sin.reverse(); const ver = LARGO && !cu.todas && sin.length > 14 ? sin.slice(0, 12) : sin;
    return `<h2>Hora a hora</h2>${con.length ? `<ol class="horas">${con.map((h) => `<li><time>${esc(h.hora)}</time><span>${esc(h.texto)}</span></li>`).join('')}</ol>` : '<p>Aún no sé quién estaba dónde.</p>'}${sin.length ? `<h2>Además</h2><ul class="guion">${ver.map((h) => `<li>${esc(h.texto)}</li>`).join('')}</ul>${ver.length < sin.length ? tiraHTML(`Ver las ${sin.length - ver.length} notas anteriores`, 'masNotas') : ''}` : ''}`;
  },
  acusar() {
    if (S.resuelto) return `<h2>Caso resuelto</h2><p>Fue ${esc(PER[C.solucion.culpable].nombre)}.</p>${tiraHTML('Ver otra vez cómo ocurrió', 'verFinal')}`;
    if (S.acu.firme) return hojaPregunta();
    const l = S.pistas.filter(lista), U = S.acu; U.ev = U.ev.filter(lista); const n = U.ev.length;
    if (l.length < NCLAVES) return `<h2>Mi acusación</h2><p>Sin ${NCLAVES} pruebas en la mano, el fiscal ni me abre la puerta. ${l.length ? `Tengo ${l.length}.` : 'No tengo ninguna.'}</p>`;
    return `<h2>Acuso a…</h2><div class="album ${LARGO ? 'densa' : ''}">${sospechosos().map((p) => foto(imPer(p.id), p.nombre, 'culpable', p.id, U.quien === p.id ? 'cerco' : '')).join('')}</div><h2 class="demu">…y lo demuestran <small>${n} de ${NCLAVES}</small></h2><div class="album ${LARGO ? 'densa' : ''}">${l.map((id) => foto(imPista(id), PIS[id].nombre, 'prueba', id, U.ev.includes(id) ? 'cerco' : '')).join('')}</div><div class="firma">${LARGO && n ? `<div class="elegidas">${U.ev.map((id) => `<button type="button" data-a="prueba" data-v="${id}" aria-label="Quitar ${esc(PIS[id].nombre)}">${imPista(id)}</button>`).join('')}</div>` : ''}${tiraHTML(!U.quien ? 'Falta decir a quién' : n < NCLAVES ? `Me ${NCLAVES - n === 1 ? 'falta 1 prueba' : `faltan ${NCLAVES - n} pruebas`}` : `Firmar: acuso a ${esc(corto(U.quien))}`, 'presentar', '', U.quien && n === NCLAVES ? 'nueva' : 'usada')}</div>`;
  },
};
const hojaPista = (id) => { const p = PIS[id], an = p.analisis, ok = lista(id); return `<h2>${esc(p.nombre)}</h2><div class="enorme">${polaroid(imPista(id))}<i class="celo"></i></div>${parr(p.descripcion)}${datosHTML(p.datos)}${an ? (ok ? `<div class="grapado"><p class="mem">Laboratorio</p>${parr(an.informe)}</div>` : tiraHTML(`Llamar a ${esc(corto(TEC))} por el resultado`, 'informe', id, 'nueva')) : ''}`; };
const dondeEsta = (k) => { const con = (l) => l && arr(l.elementos).some((e) => e.persona === k && cumple(e.si)); return con(LUG[S.lugar]) ? LUG[S.lugar] : arr(C.lugares).find((x) => enMapa(x.id) && con(x)); };
function hojaPersona(k) {
  const p = PER[k], d = dichos(k), vio = S.pistas.map((ev) => [ev, S.mostradas[k + '+' + ev]]).filter((x) => x[1] >= 2).map(([ev, n]) => { const r = formas(k, ev)[n - 2]; return r ? `<div class="dicho"><b>Al ver «${esc(PIS[ev].nombre)}»</b><q>${propio(r.respuesta, k)}</q></div>` : ''; }).join('');
  return `<h2>${esc(p.nombre)}</h2><div class="enorme">${polaroid(imPer(k))}<i class="celo"></i>${mentiras(k) ? '<div class="sello con chico"><span>Miente</span></div>' : ''}</div><p><u>${esc(p.rol)}${p.edad ? `, ${p.edad} años` : ''}</u></p>${parr(p.ficha)}${p.coartada ? `<p><u>Coartada.</u> ${esc(arr(p.coartada).join(' '))}</p>` : ''}${dondeEsta(k) ? tiraHTML(`Ir a hablar con ${esc(corto(k))}`, 'llevar', JSON.stringify({ per: k }), 'nueva') : ''}${d.length || vio ? '<h2>Lo que me ha dicho</h2>' : ''}${d.map((q) => { const no = S.desm[k + '.' + q.id]; return `<div class="dicho ${no ? 'no' : ''}"><b>${esc(q.texto)}</b><q>${propio(q.respuesta, k)}</q>${no ? `<em>¡Mentira!${PIS[no] ? ' Mírese «' + esc(PIS[no].nombre) + '».' : ''}</em>` : ''}</div>`; }).join('')}${vio}`;
}
/* Método y móvil (CASO.acusacion.preguntas): con culpable y pruebas ya aceptados, el fiscal quiere oírlo entero.
   Va en la hoja de acusar del cuaderno, para poder consultar las demás. S.acu: firme, resp {pregunta: opción}, mal {pregunta: [opciones falladas]} */
const preguntasA = () => arr((C.acusacion || {}).preguntas).filter((q) => arr(q.opciones).some((o) => o.id === q.correcta));
const porContestar = () => preguntasA().find((q) => (S.acu.resp || {})[q.id] !== q.correcta);
function hojaPregunta() {
  const Q = preguntasA(), q = porContestar(), i = Q.indexOf(q), mal = arr((S.acu.mal || {})[q.id]);
  return `<h2>${esc(q.texto)} <small>${i + 1} de ${Q.length}</small></h2>${mal.length ? `<div class="nones"><p class="mem">El fiscal</p><p>${esc(q.fallo || 'Eso no encaja con las pruebas. Piénselo otra vez, inspectora.')}</p></div>`
    : `<p>${i ? 'Eso encaja. Pero el fiscal quiere saber algo más.' : `Fue ${esc(corto(S.acu.quien))}, y las pruebas aguantan. Ahora el fiscal quiere que se lo cuente entero.`}</p>`}<div class="respuestas">${q.opciones.map((o) => tiraHTML(esc(o.texto), 'responder', q.id + '+' + o.id, mal.includes(o.id) ? 'usada tachada' : '')).join('')}</div>`;
}
function responder(v) {
  const [p, o] = v.split('+'), q = preguntasA().find((x) => x.id === p), U = S.acu; if (!q || q !== porContestar()) return;
  if (o !== q.correcta) { U.mal = U.mal || {}; U.mal[p] = arr(U.mal[p]).filter((x) => x !== o).concat(o); guardar(); cuaderno('acusar'); $('.pagina').scrollTop = 0; anima($('.nones'), [0, -7, 7, -4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 300 }); return; }
  U.resp = { ...U.resp, [p]: o }; guardar(); if (porContestar()) { cuaderno('acusar'); $('.pagina').scrollTop = 0; } else resolver();
}
function resolver() { S.resuelto = true; S.fin = 0; cola = []; cerrar(); sinPapeles(); pintar(); }
function presentar() {
  const falta = !S.acu.quien ? $('.tinta h2') : S.acu.ev.length !== NCLAVES ? $('.demu') : null;
  if (falta) { if (LARGO) falta.scrollIntoView({ behavior: calma() ? 'auto' : 'smooth', block: 'start' }); return anima($('.firma'), [0, -7, 7, -4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 300 }); }
  const f = fiscal(); if (!f) { if (!porContestar()) return resolver(); S.acu.firme = true; guardar(); cuaderno('acusar'); $('.pagina').scrollTop = 0; return; }
  S.fallos++; dar('fallo_acusacion'); guardar();
  abrir('informe', `<div class="hoja"><i class="clip"></i><p class="mem">Fiscalía · Respuesta</p><h2>Devuelto sin firmar</h2>${parr(f)}<p>Vuelva cuando quiera, inspectora. La puerta sigue abierta.</p><div class="sello rec chico"><span>Rechazado</span></div></div><div class="pie">${tiraHTML('Cambiar la acusación', 'cuaderno', 'acusar', 'nueva')}${tiraHTML('Seguir investigando', 'cerrar')}</div>`, { nombre: 'Respuesta del fiscal' });
}

/* ============================ PLANO ============================ */
function plano() {
  const eds = [...new Set(arr(C.lugares).map((l) => l.edificio || l.nombre))], de = (e) => arr(C.lugares).filter((l) => (l.edificio || l.nombre) === e), aqui = LUG[S.lugar].edificio || LUG[S.lugar].nombre;
  const F = Math.ceil(eds.length / 2), caja = (e, i) => ((MAPA || {}).edificios || {})[e] || { x: i % 2 ? 55 : 9, y: 5 + Math.floor(i / 2) * (92 / F), w: 36, h: Math.max(92 / F - 9, 92 / F * .74), propio: true };
  const pieza = (e, i) => {
    const ls = de(e).filter((l) => enMapa(l.id)), b = caja(e, i); if (!ls.length) return b.propio ? '' : `<i class="bruma" style="${estilo(b)}"></i>`;
    const ent = ls.find((l) => l.id === b.lugar) || ls[0], nu = ls.some((l) => !S.visitados[l.id]), r = b.rotulo || { x: b.x + b.w / 2, y: b.y + b.h - 1 };
    return `<button type="button" class="edi ${b.propio ? 'dibujo' : ''}" data-a="viajar" data-v="${ent.id}" aria-label="${esc(e)}" style="${estilo(b)}">${b.propio ? imagen((Z.lugares[ent.id] || {}).fondo, e) : ''}</button><span class="letrero ${nu ? 'nu' : ''}" style="left:${MAPA && eds.length > 8 ? lim(r.x, 17, 83) : r.x}%;top:${r.y}%">${esc(e)}</span>${e === aqui ? `<i class="pin" style="left:${b.x + b.w / 2}%;top:${b.y + b.h * .5}%"></i>` : ''}`;
  };
  abrir('plano', `<div class="hojamapa ${MAPA ? '' : 'propia'} ${MAPA && eds.length > 8 ? 'juntos' : ''}" style="--ar:${MAPA ? (MAPA.ancho / MAPA.alto).toFixed(4) : .753}">${MAPA ? `<img src="${esc(MAPA.fondo)}" alt="Plano ilustrado" draggable="false">` : ''}${eds.map(pieza).join('')}</div>${salirB('Cerrar el plano')}`, { nombre: 'Plano', a: 'cerrar' });
}

/* ============================ PLACA (menú del juego) ============================ */
const placa = () => abrir('placa', `<div class="cartera"><div class="carne">${polaroid(imPer('protagonista'))}<p><b>${INSP}</b><br>Homicidios</p></div>${tiraHTML('Seguir con el caso', 'cerrar', '', 'nueva')}${tiraHTML(S.grande ? 'Letra normal' : 'Letra más grande', 'letra')}${tiraHTML('Empezar el caso de nuevo', 'reiniciar')}${hayMenu() ? tiraHTML('Salir a los expedientes', 'salir') : ''}</div>`, { nombre: 'Placa', a: 'cerrar' });

/* ============================ PRINCIPIO Y FINAL ============================ */
/* La intro es una página de tebeo: cada toque destapa la viñeta siguiente. S.intro = viñetas ya vistas */
function vIntro() {
  const I = arr(C.intro).map(linea), n = I.length, lug = (Z.lugares[C.inicio] || {}).fondo, v = Math.max(1, Math.min(S.intro, n));
  const im = (o, i) => (o.vineta && vin(o.vineta)) || (i === n - 1 ? Z.retratos.protagonista : i === 0 ? lug : Z.portada) || Z.portada;
  callar(); fxParar(); $('#app').innerHTML = `<div class="tebeo" data-a="intro" role="button" tabindex="0" aria-label="Siguiente"><h1>${esc(C.titulo)}${C.real ? `<small class="tampon">${esc(C.real.etiqueta || 'Basado en un caso real')}</small>` : ''}</h1>${I.map((o, i) => `<figure class="${i < v ? 'vista' : ''}">${im(o, i) ? `<img src="${esc(im(o, i))}" alt="" class="${i === n - 1 ? 'cara' : ''}">` : ''}<figcaption>${esc(o.texto)}</figcaption></figure>`).join('')}<button type="button" class="saltar" data-a="saltar">Saltar</button></div>`;
  S.intro = v;
}
function intro() { const n = arr(C.intro).length; if (S.intro >= n) return empezar(); S.intro++; $$('.tebeo figure')[S.intro - 1].classList.add('vista'); guardar(); }
async function empezar() {
  if (ocupado) return; ocupado = true; S.intro = arr(C.intro).length + 1; await Promise.all([velo(0, 1, 130), hasta(Promise.all(imagenesDe(S.lugar).map(precarga)), 2500)]); ocupado = false; if (enMenu) return velo(0, 0, 1);
  const r = pisar(); $('#app').innerHTML = ''; pintarEscena(); velo(1, 0, 200); entrar(); saludar(); precargaVecinos(); vaiven(9000); guardar(); llegada(r);
}
function vFinal() {
  const F = arr(C.solucion.final).map(linea).filter((x) => x.texto || x.vineta), E = arr(C.solucion.epilogo).map(linea), R = C.real, i = S.fin, n = F.length + E.length + (R ? 1 : 0); callar(); fxParar();
  const pag = (src, h, c = '') => {
    const A = $('.final'), im = A && $('.vin img', A);
    if (im && i && im.getAttribute('src') === src) { $('.cart', A).innerHTML = h; return anima($('.cart', A), [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 180 }); }
    $('#app').innerHTML = `<div class="final ${c}" data-a="finSig"><div class="vin">${src ? `<img src="${esc(src)}" alt="">` : ''}</div><div class="cart">${h}</div>${i ? salirB('Anterior', 'finAtras') : ''}</div>`;
  };
  if (i < F.length) { const v = F.slice(0, i + 1).map((x) => x.vineta).filter(Boolean).pop(); [i + 1, i + 2].forEach((x) => F[x] && F[x].vineta && precarga(vin(F[x].vineta))); return pag(v ? vin(v) : Z.portada, `${i === 0 ? '<h1>Así ocurrió</h1>' : ''}${parr(F[i].texto)}`); }
  if (R && i === n - 1) {   // recorte de periódico pegado al expediente: es largo, así que solo pasa con su botón
    $('#app').innerHTML = `<div class="recorte" tabindex="-1"><article><i class="clip"></i><p class="cabecera">Archivo · Sucesos</p><h1>${esc(R.titulo || 'El caso real')}</h1><div class="sello real0"><span>${esc(R.etiqueta || 'Basado en un caso real')}</span></div><div class="columna">${parr(R.texto)}</div>${arr(R.fuentes).length ? `<div class="fuentes"><b>Fuentes</b>${parr(R.fuentes)}</div>` : ''}</article><div class="pie">${tiraHTML('Cerrar el expediente', 'finSig', '', 'nueva')}${tiraHTML('Volver atrás', 'finAtras')}</div></div>`; return;
  }
  if (i < n) { const e = E[i - F.length], per = e.persona || arr(C.personas).map((p) => p.id).find((k) => e.texto.replace(/^(Doña|Don|El agente|Agente)\s+/i, '').startsWith(corto(k))); return pag((e.vineta && vin(e.vineta)) || (per && srcRet(per)) || Z.portada, `${i === F.length ? '<h1>Qué fue de ellos</h1>' : ''}${parr(e.texto)}`, 'epi'); }
  $('#app').innerHTML = `<div class="cierre"><div class="expe"><i class="clip"></i>${polaroid(imPer('protagonista'))}<h1>${esc(C.titulo)}</h1><div class="sello res"><span>Caso resuelto</span></div><p>Buen trabajo, inspectora.</p><p>Lo demostraron: ${S.acu.ev.map((e) => esc(PIS[e].nombre)).join(', ')}.</p></div><div class="pie">${hayMenu() ? tiraHTML('Volver a los expedientes', 'salir', '', 'nueva') : ''}${tiraHTML('Ver otra vez cómo ocurrió', 'verFinal')}${C.real ? tiraHTML('Leer el caso real', 'verReal') : ''}${tiraHTML('Volver a la escena', 'cerrarFinal')}</div></div>`;
}
function pintar() {
  if (enMenu) return; document.documentElement.classList.toggle('grande', !!S.grande);
  if (S.intro <= arr(C.intro).length) vIntro(); else if (S.fin >= 0) vFinal(); else { if (!$('.juego')) $('#app').innerHTML = ''; pintarEscena(); saludar(); }
  guardar();
}

/* orden de la línea de tiempo: `orden` manda; las madrugadas y el «lunes» van después de la noche */
function minutos(h) {
  if (h.orden != null) return h.orden;
  const m = /(\d{1,2})[:.](\d{2})/.exec(h.hora) || /(\d{1,2})/.exec(h.hora); if (!m) return 9e3;
  return +m[1] * 60 + +(m[2] || 0) + (+m[1] < 6 || /lunes|martes|mañana/i.test(h.hora) ? 1440 : /s[áa]bado|viernes/i.test(h.hora) ? -1440 : 0);
}
const dichos = (p) => arr(PER[p].preguntas).filter((q) => S.preg[p + '.' + q.id] || S.desm[p + '.' + q.id]);
const mentiras = (p) => arr(PER[p].preguntas).filter((q) => S.desm[p + '.' + q.id]).length;
const propio = (l, k) => arr(l).map(linea).filter((x) => (!x.quien || x.quien === k) && !/^\([^()]*\)$/.test(x.texto.trim())).map((x) => esc(x.texto)).join(' ');

/* ============================ AYUDA ============================
   1) el texto del guion; 2) «Dímelo más claro»: el motor busca el siguiente paso real y lleva hasta él */
function paso() {
  const pe = pendientes();
  if (pe.length) return { texto: `Tengo el resultado de «${PIS[pe[0]].nombre}».`, ir: { sec: 'lab', pista: pe[0] } };
  const libres = (l) => arr(l.elementos).filter((e) => cumple(e.si));
  const ls = [S.lugar, ...arr(C.lugares).map((l) => l.id).filter((x) => x !== S.lugar && enMapa(x))].map((x) => LUG[x]).filter(Boolean);
  for (const l of ls) { const e = libres(l).find((x) => x.tipo === 'pista' && PIS[x.pista] && !S.pistas.includes(x.pista)); if (e) return { texto: `Te falta mirar algo en «${l.nombre}»: ${e.nombre}.`, ir: { lugar: l.id, el: e.id } }; }
  const gente = new Map(); ls.forEach((l) => libres(l).forEach((e) => { if (e.tipo === 'persona' && PER[e.persona] && !gente.has(e.persona)) gente.set(e.persona, { l, e }); }));
  for (const [k, { l, e }] of gente) if (!S.hablado[k]) return { texto: `Habla con ${PER[k].nombre}. Está en «${l.nombre}».`, ir: { lugar: l.id, el: e.id } };
  for (const l of ls) { const e = libres(l).find((x) => x.tipo === 'salida' && lugarAbierto(x.destino) && !S.visitados[x.destino]); if (e) return { texto: `Desde «${l.nombre}» puedes ir a un sitio que no has visto: ${LUG[e.destino].nombre}.`, ir: { lugar: l.id, el: e.id } }; }
  const nl = arr(C.lugares).find((l) => enMapa(l.id) && !S.visitados[l.id]); if (nl) return { texto: `Hay un sitio nuevo en el plano: ${nl.nombre}. Vamos a verlo.`, ir: { lugar: nl.id } };
  const ks = arr(C.personas).map((p) => p.id).filter((k) => S.hablado[k] || gente.has(k));
  const util = (ids) => arr(ids).some((x) => !(PIS[x] ? S.pistas : S.hechos).includes(x));
  for (const solo of [true, false]) {
    for (const k of ks) { const q = pregDe(k).find((x) => !S.preg[k + '.' + x.id] && (!solo || util(x.da))); if (q) return { texto: `Pregunta a ${PER[k].nombre}: «${q.texto}»`, ir: { per: k, preg: k + '.' + q.id } }; }
    for (const k of ks) { const ev = S.pistas.find((x) => { const r = lista(x) && reaccion(k, x); return r && (util(r.da) || arr(r.desmiente).some((d) => !HEC[d] && !S.desm[clavePreg(k, d)]) || (!solo && !S.mostradas[k + '+' + x])); }); if (ev) return { texto: `Enséñale a ${PER[k].nombre} esta prueba: «${PIS[ev].nombre}».`, ir: { per: k, prueba: ev } }; }
  }
  return { texto: S.fallos ? 'Piensa en quién mintió sobre esa noche y en qué pruebas lo colocan allí.' : 'Ya lo tienes todo. ¿Quién mintió? ¿A quién le convenía? Elige tus pruebas y acusa.', ir: { sec: 'acusar' } };
}
/* de «!candelabro», «!lugar:tienda»… deduce adónde llevar; null si aún no hay camino directo */
function irHacia(cond, texto = '') {
  /* si varios saben lo mismo, primero quien nombra el consejo y luego quien está más a mano */
  const cerca = (k) => (texto.includes(corto(k)) ? -4 : 0) + (S.hablado[k] ? -1 : 0) + (arr(LUG[S.lugar].elementos).some((e) => e.persona === k && cumple(e.si)) ? -2 : 0), gente = [...arr(C.personas)].sort((a, b) => cerca(a.id) - cerca(b.id));
  for (const t of String(cond || '').split(/\s+/)) {
    if (t[0] !== '!' || !cumple(t)) continue;
    const [a, b] = partes(t), L = arr(C.lugares).filter((l) => l.id === S.lugar || enMapa(l.id));
    /* si el sitio aún no está en el mapa, lleva a la primera puerta del camino */
    const donde = (f) => {
      const en = (l) => arr(l.elementos).find((x) => cumple(x.si) && f(x)), via = new Map(L.map((l) => [l.id, null]));
      for (const l of L) { const e = en(l); if (e) return { lugar: l.id, el: e.id }; }
      for (const id of via.keys()) for (const e of arr(LUG[id].elementos)) {
        if (e.tipo !== 'salida' || !cumple(e.si) || !lugarAbierto(e.destino) || via.has(e.destino)) continue;
        const primero = via.get(id) || { lugar: id, el: e.id }; via.set(e.destino, primero);
        if (en(LUG[e.destino])) return primero;
      }
      return null;
  };
    if (a === 'lab') { if (S.pistas.includes(b)) return { sec: 'lab', pista: b }; const d = donde((e) => e.pista === b); if (d) return d; continue; }
    if (a === 'lugar') { const d = donde((e) => e.tipo === 'salida' && e.destino === b) || (enMapa(b) ? { lugar: b } : null); if (d) return d; continue; }
    if (a === 'persona') { const d = donde((e) => e.persona === b); if (d) return d; continue; }
    if (PIS[b]) { const d = donde((e) => e.pista === b); if (d) return d; continue; }
    const lb = S.pistas.find((x) => !lista(x) && arr((PIS[x].analisis || {}).revela).includes(b)); if (lb) return { sec: 'lab', pista: lb };
    const pi = donde((e) => e.pista && PIS[e.pista] && !S.pistas.includes(e.pista) && arr(PIS[e.pista].da).includes(b)); if (pi) return pi;
    for (const p of gente) {
      if (!S.hablado[p.id] && !donde((e) => e.persona === p.id)) continue;
      const ev = S.pistas.find((x) => { const y = lista(x) && reaccion(p.id, x); return y && arr(y.da).includes(b); }), q = pregDe(p.id).find((x) => arr(x.da).includes(b));
      if (!q && !ev) continue;
      if (!S.hablado[p.id]) return donde((e) => e.persona === p.id);
      return q ? { per: p.id, preg: p.id + '.' + q.id } : { per: p.id, prueba: ev };
    }
  }
  return null;
}
function llevar(ir) {
  cerrar(); const k = ir.per || ir.persona;
  if (ir.sec === 'acusar') return cuaderno('acusar');
  if (ir.pista) return informe(ir.pista);
  if (k) { const l = dondeEsta(k), va = () => abrirCharla(k, ir); return l && l.id !== S.lugar ? viajar(l.id, { luego: va }) : va(); }
  if (ir.lugar && ir.lugar !== S.lugar) { marca = { el: ir.el }; return viajar(ir.lugar, { marca: true }); }
  if (ir.el) senalar(ir.el);
}

/* ============================ ACUSAR ============================ */
function fiscal() {
  const so = C.solucion, { quien, ev } = S.acu, f = so.fallo || {}, pon = (t, x) => String(t).replaceAll('{persona}', PER[quien].nombre).replaceAll('{prueba}', x ? `«${PIS[x].nombre}»` : '');
  if (quien !== so.culpable) return pon((f.porPersona || {})[quien] || f.culpable || 'Ninguna de estas pruebas sitúa a {persona} en el lugar a la hora de la muerte.');
  const mal = ev.filter((e) => !PIS[e].clave);
  if (mal.length) return (f.porPrueba || {})[mal[0]] ? pon(f.porPrueba[mal[0]], mal[0]) : `${mal.map((m) => `«${PIS[m].nombre}»`).join(' y ')} no ${mal.length > 1 ? 'demuestran' : 'demuestra'} nada contra ${PER[quien].nombre}.` + (f.pruebas ? '\n' + pon(f.pruebas, mal[0]) : '');
  if (arr(C.pistas).some((p) => p.situa) && !ev.some((e) => PIS[e].situa)) return pon(f.situa || 'Estas pruebas hablan del crimen o del motivo, pero ninguna sitúa a {persona} allí esa noche.');
  return null;
}

/* ============================ ACCIONES ============================ */
const A = {
  intro, saltar: empezar, placa, lupa, plano, informe, comparar, muestra, mostrar, ensenar, preguntar, salirCharla, guardarPista, presentar, responder,
  comparar: (id) => comparar(id), cuaderno: (v) => cuaderno(v || undefined), telefono: (v) => telefono(v), llevar: (j) => llevar(JSON.parse(j)),
  cerrar() { const nv = capa && capa.nv; cerrar(); if (nv && nv.length) anotar(nv); else novedades(); },
  cierraInforme() { const nv = capa.nv || []; cerrar(); anotar(nv); if (pendientes().length) telefono(); },
  /* tocar fuera: si hablan, siguiente línea; si se está eligiendo prueba, vuelve a las preguntas; si no, deja la conversación */
  fueraCharla() { if (!ch.fin) return sigue(); if (performance.now() - (ch.t || 0) < 450) return; if ($('.c-charla').classList.contains('elige')) return tiras(); salirCharla(); },
  masNotas() { cu.todas = true; cuaderno('mismo'); },
  hojaAtras() { cu.det = null; cuaderno('mismo'); },
  viajar(id) { cerrar(); if (id !== S.lugar) viajar(id); },
  culpable(k) { S.acu.quien = k; guardar(); cuaderno('mismo'); },
  prueba(id) { const e = S.acu.ev; if (e.includes(id)) S.acu.ev = e.filter((x) => x !== id); else { e.push(id); if (e.length > NCLAVES) e.shift(); } guardar(); cuaderno('mismo'); },
  finSig() { S.fin++; pintar(); }, finAtras() { S.fin--; pintar(); }, verReal() { S.fin--; pintar(); }, verFinal() { S.fin = 0; cerrar(); $('#app').innerHTML = ''; pintar(); }, cerrarFinal() { S.fin = -1; $('#app').innerHTML = ''; pintar(); },
  letra() { S.grande = !S.grande; document.documentElement.classList.toggle('grande', S.grande); placa(); guardar(); },
  salir() { if (!ocupado) { cerrar(); menuInicio('casos'); } },
  reiniciar() { abrir('informe', `<div class="hoja"><h2>¿Empezar de nuevo?</h2><p>Se arrancan todas las hojas del cuaderno y el caso vuelve al principio.</p></div><div class="pie">${tiraHTML('No, seguir como estaba', 'cerrar', '', 'nueva')}${tiraHTML('Sí, empezar de nuevo', 'borrar')}</div>`, { nombre: 'Empezar de nuevo' }); },
  borrar() { const g = S.grande; cerrar(); S = nueva(); S.grande = g; marca = {}; ch = null; sinPapeles(); clearTimeout(tTel); $('#app').innerHTML = ''; pintar(); },
};
document.addEventListener('click', (e) => { if (enMenu) return; const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v, e); });
document.addEventListener('keydown', (e) => {
  if (enMenu) return;
  if (e.key === 'Escape' && capa) return ch && capa.tipo === 'charla' ? salirCharla() : A.cerrar();
  if ((e.key === ' ' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button'))) { const d = $('.capa[data-a],.tebeo,.final'); if (d) { e.preventDefault(); d.click(); } else if (sub) sigue(); }
});

/* ============================ ARRANQUE ============================ */
const valida = (d) => d && typeof d === 'object' && d.v === 2 && d.caso === caso && Array.isArray(d.pistas) && Array.isArray(d.hechos) && !!LUG[d.lugar];
/* si el guion cambia entre versiones, se olvidan los ids que ya no existen */
function limpia(d) {
  d.pistas = d.pistas.filter((x) => PIS[x]); d.atras = arr(d.atras).filter((x) => LUG[x]); d.acu.ev = d.acu.ev.filter((x) => PIS[x]);
  if ((d.acu.quien && !PER[d.acu.quien]) || (d.acu.firme && !d.resuelto && (d.acu.ev.length !== NCLAVES || !preguntasA().length))) d.acu = { paso: 1, quien: null, ev: [] };
  d.sec = 'explorar'; d.sub = null;   // las partidas de la v1 guardaban la pestaña abierta
  return d;
}
/* ---------- Varios casos y pantalla de inicio ---------- */
const hayMenu = () => !!(window.MENU && window.MENU.iniciar);
const leer = (id) => { if (EST[id]) return EST[id]; try { return JSON.parse(localStorage.getItem(clave(id))); } catch (e) { return null; } };
let ultimo_ = null; const ultimoCaso = () => ultimo_ || probar(() => localStorage.getItem('crimenes-ultimo'), null);
/* Archivos de un caso, solo cuando hacen falta. Promesa de true si hay caso que jugar. Los que falten (adornos, zonas) no paran nada;
   `archivos` en su ficha de catalogo.js dice cuáles tiene, para no pedir lo que no existe */
const cargar = (src) => new Promise((r) => { const e = document.createElement('script'); e.src = src; e.onload = () => r(true); e.onerror = () => { e.remove(); r(false); }; document.head.append(e); });
const cargando = {};
function cargarCaso(id) {
  if (id === 'caso1') return Promise.resolve(!!datosDe(id));
  const f = ficha(id); if (!f || !f.disponible) return Promise.resolve(false);
  return cargando[id] = cargando[id] || Promise.all([hasta(cargar(`js/caso${f.numero}.js`), 20000), hasta(Promise.all(arr(f.archivos || ['zonas', 'sprites', 'extras', 'mapa']).map((a) => cargar(`js/${a}${f.numero}.js`))), 8000)])
    .then(() => { const hay = !!datosDe(id); if (!hay) delete cargando[id]; return hay; });   // sin conexión: se puede reintentar
}
function progreso() {
  const r = {};
  ids().forEach((id) => { const d = leer(id), hay = d && d.v === 2 && d.caso === id; r[id] = { estado: !hay || !(d.intro > 0) ? 'nuevo' : d.resuelto ? 'resuelto' : 'en_curso', pistas: hay ? arr(d.pistas).length : 0, total: datosDe(id) ? arr(datosDe(id).pistas).length : (ficha(id) || {}).pistas || 0, ultimo: id === ultimoCaso() }; });
  return r;
}
/* devuelve si se ha podido abrir; si no, el menú lo cuenta y sigue donde estaba */
async function abrirCaso(id) {
  if (!(await cargarCaso(id))) return false;
  if (hayMenu()) probar(() => window.MENU.cerrar());
  const g = S ? S.grande : ids().some((x) => (leer(x) || {}).grande);
  usar(id); const d = leer(id);
  S = valida(d) ? limpia(Object.assign(nueva(), JSON.parse(JSON.stringify(d)))) : nueva();
  ultimo_ = id; probar(() => localStorage.setItem('crimenes-ultimo', id));
  S.grande = g; enMenu = false; ocupado = false; marca = {}; ch = null; capa = null; $('#app').innerHTML = ''; sinPapeles();
  pintar(); document.title = C.titulo; imagenesDe(S.lugar).forEach(precarga);
  if (S.intro > arr(C.intro).length && S.fin < 0) { precargaVecinos(); vaiven(); novedades(); }
  return true;
}
function menuInicio(pantalla) {
  if (S && !enMenu) guardarYa();
  fxParar(); callar(); sinPapeles(); [tVaiven, tPaseo, tBorde, tTel, tPre].forEach(clearTimeout); firmaMesa = ''; enMenu = true; $('#app').innerHTML = ''; document.title = 'Los casos de la Inspectora De la Peña';
  window.MENU.iniciar(document.body, {
    catalogo: arr(window.CATALOGO), progreso: progreso(), pantalla, alElegir: abrirCaso,
    alReiniciar(id) { delete EST[id]; probar(() => localStorage.removeItem(clave(id))); },
  });
}
const instantanea = () => !listo ? null : ({ v: 3, pantalla: enMenu ? 'menu' : 'caso', caso, casos: Object.fromEntries(ids().map((id) => [id, leer(id)]).filter((x) => x[1])) });
function start(datos) {
  if (listo) return; listo = true;
  const d = datos && typeof datos === 'object' ? datos : {};
  if (d.v === 3 && d.casos) EST = JSON.parse(JSON.stringify(d.casos)); else if (d.v === 2 && d.caso) EST[d.caso] = d;
  const id = d.caso || 'caso1', alli = d.v && d.pantalla !== 'menu'; if (d.caso) ultimo_ = d.caso;
  if (hayMenu() && !alli) return menuInicio();
  abrirCaso(id).then((ok) => { if (!ok) { if (hayMenu()) menuInicio(); else abrirCaso('caso1'); } });
}
/* Comprobación para los autores: MOTOR.revisar() devuelve la lista de problemas de los datos */
function revisar() {
  const p = [], usados = new Set(), sab = new Set([...Object.keys(PIS), ...Object.keys(HEC), 'fallo_acusacion']);
  const preg = (x) => { const [a, b] = x.split('.'); return PER[a] && arr(PER[a].preguntas).some((q) => q.id === b); };
  const cond = (c, d) => String(c || '').trim().split(/\s+/).filter(Boolean).forEach((t) => { const [a, b] = partes(t); const ok = a === 'lab' ? PIS[b] && PIS[b].analisis : a === 'lugar' ? LUG[b] : a === 'persona' ? PER[b] : a === 'preg' ? preg(b) : a === '' && sab.has(b); if (!ok) p.push(`${d}: condición desconocida «${t}»`); });
  const da = (l, d) => arr(l).forEach((x) => { if (!sab.has(x)) p.push(`${d}: da/revela «${x}», que no existe`); });
  if (!LUG[C.inicio]) p.push('inicio: no existe el lugar');
  arr(C.lugares).forEach((l) => {
    cond(l.visibleSi, l.id); const z = Z.lugares[l.id]; if (!z) p.push(`ZONAS: falta el lugar «${l.id}»`);
    [z, SPR.lugares[l.id]].forEach((q) => arr((q || {}).capas).forEach((c) => { cond(c.si, l.id + '.capas'); if (!c.img || [c.x, c.y, c.ancho].some((n) => typeof n !== 'number')) p.push(`${l.id}.capas: hacen falta img, x, y y ancho`); }));
    arr(l.elementos).forEach((e) => {
      if (usados.has(e.id)) p.push(`elemento repetido «${e.id}»`); usados.add(e.id); cond(e.si, e.id); da(e.da, e.id);
      if (e.tipo === 'salida' && !LUG[e.destino]) p.push(`${e.id}: destino «${e.destino}» no existe`);
      if (e.tipo === 'pista' && !PIS[e.pista]) p.push(`${e.id}: pista «${e.pista}» no existe`);
      if (e.tipo === 'persona' && !PER[e.persona]) p.push(`${e.id}: persona «${e.persona}» no existe`);
      if (z && !(z.zonas || {})[e.id]) p.push(`ZONAS ${l.id}: falta la zona «${e.id}»`);
    });
    if (z) Object.keys(z.zonas || {}).forEach((k) => { if (!arr(l.elementos).some((e) => e.id === k)) p.push(`ZONAS ${l.id}: zona sin elemento «${k}»`); });
  });
  arr(C.pistas).forEach((x) => { da(x.da, x.id); if (x.analisis) da(x.analisis.revela, x.id); if (!Z.pistas[x.id]) p.push(`ZONAS: falta la ficha de «${x.id}»`); });
  arr(C.personas).forEach((x) => {
    if (!srcRet(x.id)) p.push(`ZONAS: falta el retrato de «${x.id}»`);
    arr(x.preguntas).forEach((q) => { cond(q.si, x.id + '.' + q.id); da(q.da, x.id + '.' + q.id); });
    Object.keys(x.alMostrar || {}).forEach((k) => { if (!PIS[k]) p.push(`${x.id}.alMostrar: pista «${k}» no existe`); formas(x.id, k).forEach((y) => { cond(y.si, `${x.id}+${k}`); da(y.da, `${x.id}+${k}`); arr(y.desmiente).forEach((d) => { if (!HEC[d] && !preg(clavePreg(x.id, d))) p.push(`${x.id}+${k}: desmiente «${d}», que no existe`); }); }); });
  });
  arr(C.ayuda).forEach((a, i) => cond(a.si, 'ayuda ' + i));
  arr(C.personas).forEach((x) => cond(x.sospechosoSi, x.id + '.sospechosoSi'));
  arr((C.acusacion || {}).preguntas).forEach((q) => { if (!arr(q.opciones).some((o) => o.id === q.correcta)) p.push(`acusacion.${q.id}: la respuesta correcta no está entre las opciones`); if (!q.fallo) p.push(`acusacion.${q.id}: sin fallo`); });
  Object.entries(SPR.lugares).forEach(([k, v]) => { if (!LUG[k]) return p.push(`SPRITES: lugar «${k}» no existe`); arr(v.figurantes).forEach((f) => { const g = figurantes(k).find((y) => y.id === f.id); if (!g) p.push(`SPRITES ${k}: figurante «${f.id}» sin imagen`); else if (!arr(g.textos).length) p.push(`${k}: figurante «${f.id}» sin textos`); }); });
  if (!PER[C.solucion.culpable]) p.push('solucion.culpable no existe');
  if (arr(C.pistas).filter((x) => x.clave).length < NCLAVES) p.push('faltan pistas con clave:true');
  arr(C.solucion.final).forEach((f) => { if (f.vineta && !vin(f.vineta)) p.push(`ZONAS: falta la viñeta «${f.vineta}»`); });
  return p;
}
/* MOTOR.revisar('caso2') revisa los datos de otro caso sin abrirlo */
window.MOTOR = {
  revisar(id) { const a = caso; if (id && !datosDe(id)) return [`no hay datos de «${id}»`]; usar(id || a || 'caso1'); try { return revisar(); } finally { if (a) usar(a); } },
  estado: () => S, foto: instantanea, progreso, cargarCaso, sospechosos: () => sospechosos().map((p) => p.id), paso, cumple, datos: () => C, objetos: () => OBJ, en,
  /* para pruebas: centro en pantalla de algo tocable, y punto donde lo señala la lupa */
  foco(id) { const K = $('.camara').getBoundingClientRect(), p = foco(bot(id), { x: K.left, y: K.top, z: K.width / M.sw }); return { x: K.left + p.x / 100 * K.width, y: K.top + p.y / 100 * K.height }; },
  punto(id) { const o = bot(id), K = $('.camara').getBoundingClientRect(), c = o && o.caja; return o && { x: K.left + (c.x + c.w / 2) / 100 * K.width, y: K.top + (c.y + c.h / 2) / 100 * K.height }; },
};
window.claude?.hot?.snapshot?.(instantanea);
let girar = 0; window.addEventListener('resize', () => { clearTimeout(girar); girar = setTimeout(() => { if (!enMenu && S && $('.juego')) { const p = INS && { ...INS }; pintarEscena(); if (p && INS) moverI(p.x, p.y, 0); if (capa) fxParar(); if (sub) pintaSub(); } }, 120); });
/* rutas absolutas para usar las imágenes de UI desde el CSS */
const vestir = () => Object.entries(window.UI || {}).forEach(([k, v]) => { if (typeof v === 'string') document.documentElement.style.setProperty('--ui-' + k, `url("${new URL(v, document.baseURI).href}")`); });
const arranca = () => { vestir(); if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {}); };
arranca();
})();
