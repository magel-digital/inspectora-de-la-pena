/* mapa1.js — UIKIT: objetos pintados de la interfaz y plano ilustrado del caso 1.
   Solo datos: no toca el DOM. Las imágenes no llevan sombra ni texto: la sombra se pone en CSS y el texto en HTML.

   ── OBJETOS DE LAS ESQUINAS ── 256×256, WebP con alfa, objeto centrado con 4 px de aire. Se leen a 64 px.
      Uso: <button> transparente de 72-84 px con la imagen dentro (sin fondo ni borde) y
           filter: drop-shadow(0 0 1px #ffe2a8) drop-shadow(0 0 5px rgba(0,0,0,.7)) drop-shadow(0 4px 4px rgba(0,0,0,.65))
           (el filo claro hace falta: sin él, el cuaderno se pierde sobre los muebles de madera).
           Pulsado: scale(.93) rotate(-3deg).
      UI.cuaderno  Cuaderno de cuero con goma y pluma → abre el cuaderno (pistas, personas, línea de tiempo, acusar).
      UI.plano     Plano del barrio a medio desplegar → abre MAPAS.caso1.
      UI.telefono  Móvil con funda de cuero y auricular en pantalla → llamar a Inés (abre UI.movil, es el mismo aparato).
      UI.lupa      Lupa de latón → destello sobre lo tocable.
      UI.placa     Insignia → menú de sistema (guardar, sonido, salir).
      UI.volver    Tabla de madera con flecha de tiza a la IZQUIERDA. El dibujo ocupa todo el ancho y el 62 % central
                   del alto: en una caja de 84×56 usar object-fit:cover.  Para «seguir», transform:scaleX(-1).

   ── CUADERNO ABIERTO ──
      UI.tapa      594×800, WebP con alfa. Tapa de cuero con pespunte y cantoneras de latón.
                   Marco de la ventana del cuaderno, con border-image:
                     border:26px solid transparent; border-image:url(img/ui_tapa.webp) 72 fill / 34px / 0 stretch;
                   (corte de 72 px por lado = cantonera + pespunte; el centro es cuero liso y se puede estirar).
      UI.pagina    780×1280, JPG opaco. Papel crema con renglones y margen rojo. ENLOSABLE EN VERTICAL.
                     background:url(img/ui_pagina.jpg) top center / 100% auto repeat-y;
                   Un renglón cada 64 px de imagen = 8,205 % del ANCHO de la página. Para escribir sobre los renglones:
                     .pagina{container-type:inline-size}  .pagina p{margin:0; line-height:8.205cqw}
                   OJO: el elemento con container-type NO debe llevar padding (cqw mide sin él); el padding va en un div interior.
                   (con la página a 390 px sale a 32 px por renglón). Todo lo que se intercale (fotos, títulos) debe medir
                   de alto un múltiplo de 8.205cqw para no perder el paso. Texto a partir del 12 % por la izquierda
                   (margen rojo en el 9,5 %) y hasta el 95 % por la derecha.
      UI.pestanas  960×112, WebP con alfa. UNA imagen con 4 pestañas de 240×112 en fila: granate, petróleo, ocre, oliva.
                     background:url(img/ui_pestanas.webp) 0 0 / 400% 100%;  background-position-x: 0 | 33.333% | 66.667% | 100%
                   Van pegadas al borde superior de la página; la activa más alta y por delante. Texto claro (#fff3d8) y
                   centrado; zona útil: del 14 % al 86 % del ancho y del 18 % al 95 % del alto.
      UI.marco     352×410, WebP con alfa. Foto instantánea con el hueco TRANSPARENTE: la foto va DEBAJO del marco.
                   Hueco: left 8.2 %, top 7.3 %, width 84.1 %, height 68.3 % (casi cuadrado; object-fit:cover; ampliar la foto
                   un 1 % por lado para que no asome el fondo). Franja inferior (78-96 %) para el nombre manuscrito.
      UI.celo      320×120, WebP semitransparente. Celo sobre la foto, a caballo del borde superior, ~70×26 px, girado ±6°.
      UI.clip      76×220, WebP con alfa. Clip de latón vertical; ~22×64 px asomando por el borde superior del papel.
      UI.chincheta 89×160, WebP con alfa. Chincheta roja; la punta está en 50 % 100 %. ~22×40 px. Sirve en papeles y en el
                   plano para «estás aquí» (altura ~48 px).
      UI.selloResuelto    520×190, WebP con alfa. Cerco rectangular doble de tinta roja, vacío.
      UI.selloContradice  520×265, WebP con alfa. Cerco ovalado doble de tinta roja, vacío.
                   El texto en HTML encima, en negrita, mayúsculas, color UI.tinta.sello, dentro del 76 % central (rectangular)
                   o del 62 % central (ovalado). Girar -8° el conjunto y mix-blend-mode:multiply sobre papel.

   ── CONVERSACIÓN ──
      UI.tira      760×283, WebP con alfa. Tira de papel rasgada por los 4 lados. Estirable entera, de 1 a 4 líneas:
                     background:url(img/ui_tira.webp) 0/100% 100%; padding:16px 24px 13px;
                     filter:drop-shadow(0 3px 3px rgba(0,0,0,.55));
                   Zona útil: todo menos ~5 % de ancho y ~9 % de alto por lado (rasgado). En rótulos pequeños, padding 8px 12px 6px.
                   Para piezas muy altas, 9 cortes: border:14px solid transparent;
                     border-image:url(img/ui_tira.webp) 34 fill / 16px / 0 stretch;  SOLO sin girar (girada se ve una raya en los cortes).
                   Girar cada tira entre -1° y 1° y alternar scaleX(-1) solo en un ::before si se quiere que no sean iguales.
      UI.tiraUsada Igual (mismos cortes), papel más gris y reflejado: pregunta ya hecha. Texto #4b443a.

   ── TELÉFONO ABIERTO ──
      UI.movil     606×1240, WebP con alfa. Cuerpo del móvil de Inspectora con la pantalla TRANSPARENTE (esquinas redondas).
                   La pantalla en HTML va DEBAJO de la imagen: left 11.8 %, top 6.4 %, width 76.6 %, height 86.6 %.
                   Ampliarla un 0,5 % por lado y darle border-radius:22px. La imagen encima, con pointer-events:none.
                   Proporción fija (aspect-ratio:606/1240). En 390×844 cabe a 390 px de ancho × 798 de alto.

   ── TEXTURAS ── 512×512, JPG, enlosables en las dos direcciones; usar a background-size:256px.
      UI.papel  Papel envejecido (fichas, notas).   UI.cuero  Cuero oscuro (fondos de menú).
      UI.madera Mesa de nogal, veta horizontal (fondo bajo el cuaderno, el plano y el móvil; oscurecer con un degradado radial).

   ── PLANO ── UI no lo incluye: está en MAPAS.caso1.fondo. 1100×1460, JPG, sin texto.
      edificios: rectángulos en % de la imagen (x, y = esquina superior izquierda), comprobados sobre el dibujo y sin solapes.
      `rotulo` {x, y}: punto (%) donde CENTRAR el nombre en HTML, al pie de cada edificio (letrero de papel con UI.tira).
      `lugar`: lugar de entrada. El plano debe verse entero (proporción 1100/1460). */
(function () {
  window.MAPAS = window.MAPAS || {};
  window.MAPAS.caso1 = {
    fondo: 'img/ui_plano1.jpg', ancho: 1100, alto: 1460,
    edificios: {
      'Comisaría':               { x: 8,  y: 2.5,  w: 38, h: 23.5, lugar: 'comisaria', rotulo: { x: 26, y: 25.3 } },
      'Cine Lumbreras':          { x: 59, y: 2.5,  w: 35, h: 25,   lugar: 'cine',      rotulo: { x: 77, y: 27 } },
      'Antigüedades Valcárcel':  { x: 10, y: 27,   w: 38, h: 23,   lugar: 'tienda',    rotulo: { x: 28, y: 48.8 } },
      'Café La Perla':           { x: 55, y: 28.5, w: 39, h: 25,   lugar: 'cafeteria', rotulo: { x: 74, y: 52.5 } },
      'Casco viejo':             { x: 5,  y: 52,   w: 44, h: 28.5, lugar: 'calle',     rotulo: { x: 26, y: 79 } },
      'Aparcamiento San Roque':  { x: 54, y: 55.5, w: 39, h: 25,   lugar: 'parking',   rotulo: { x: 73, y: 80 } }
    }
  };
  window.UI = {
    cuaderno: 'img/ui_cuaderno.webp', plano: 'img/ui_plano_icono.webp', telefono: 'img/ui_telefono.webp',
    lupa: 'img/ui_lupa.webp', placa: 'img/ui_placa.webp', volver: 'img/ui_volver.webp',
    tapa: 'img/ui_tapa.webp', pagina: 'img/ui_pagina.jpg', pestanas: 'img/ui_pestanas.webp',
    marco: 'img/ui_foto_marco.webp', celo: 'img/ui_celo.webp', clip: 'img/ui_clip.webp', chincheta: 'img/ui_chincheta.webp',
    selloResuelto: 'img/ui_sello_resuelto.webp', selloContradice: 'img/ui_sello_contradice.webp',
    tira: 'img/ui_tira.webp', tiraUsada: 'img/ui_tira_usada.webp', movil: 'img/ui_movil.webp',
    papel: 'img/ui_papel.jpg', cuero: 'img/ui_cuero.jpg', madera: 'img/ui_madera.jpg',
    tinta: { texto: '#2b2118', azul: '#24405c', sello: '#a81a18' }
  };
})();
