// SPRITES del caso 1: personajes de cuerpo entero y su sitio en cada escena.
// Coordenadas en % de la imagen de fondo; x,y = centro de los pies (borde inferior del sprite).
// `mira` = hacia dónde mira el dibujo original; `voltear:true` = pintarlo en espejo.
// `apoyado:true` = busto sentado con los brazos sobre una mesa: sin sombra de pies ni desplazamiento.
// `tapadoPor:{y}` = no pintar el sprite por debajo de esa línea (lo tapa un mueble).
// `tapadoPor:{y,img,zona}` (solo Virtudes): si el motor admite `img`, pinta el sprite ENTERO y encima `img` estirada a `zona` (% de la escena):
//   es la barandilla recortada y se ve a Virtudes a través del hierro. Si no, basta con cortar en `y`.
// TAMAÑOS. Salen TODOS de `suelo`: la recta (y1,escala1)-(y2,escala2) da el alto de un adulto de pie con los pies en esa `y` (fracción del alto de la escena),
// también para la gente (no hace falta `alto`). y1-y2 y x1-x2 son además los límites por donde anda la inspectora: estrechos, para que nunca se vaya al fondo diminuta.
//   `cuerpo` (en la persona) = alto que tendría de pie / alto del dibujo: bustos y agachados. Medido por la cabeza (coronilla-barbilla ≈ 0,134 del alto de un adulto).
//   `talla` = estatura respecto a un adulto (niña, señora encogida). `prof` = `y` donde estarían sus pies si un mueble los tapa.
//   `alto` a mano solo para quien no pisa ese suelo (el balcón). Comprobar con: node test/escala.js
// `poses`: `escala` = alto de la imagen de la pose / alto de la base; `dx` = centro de la pose respecto al centro de la base, en anchos de base.
// Todas miran hacia el mismo lado que la base (también paso1/paso2): al voltear al personaje se voltean juntas.
window.SPRITES = window.SPRITES || {};
window.SPRITES.caso1 = {
  personas: {
    protagonista: { img:'img/s_protagonista.webp', ancho:273, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_protagonista_habla.webp', ancho:274, alto:900, escala:0.9999, dx:-0.0005 },
        paso1:{ img:'img/s_protagonista_paso1.webp', ancho:472, alto:886, escala:0.985, dx:0.1217 },
        paso2:{ img:'img/s_protagonista_paso2.webp', ancho:321, alto:900, escala:1.0, dx:-0.0098 },
        piensa:{ img:'img/s_protagonista_piensa.webp', ancho:274, alto:897, escala:0.9968, dx:0.0004 },
        senala:{ img:'img/s_protagonista_senala.webp', ancho:373, alto:887, escala:0.9851, dx:-0.1785 } } },
    marta:    { img:'img/s_marta.webp',    ancho:627, alto:900, cuerpo:2.64, mira:'izq', poses:{
        habla:{ img:'img/s_marta_habla.webp', ancho:625, alto:900, escala:1.0009, dx:-0.0002 },
        reaccion:{ img:'img/s_marta_reaccion.webp', ancho:617, alto:900, escala:1.0021, dx:0.007 } } },
    julian:   { img:'img/s_julian.webp',   ancho:799, alto:786, cuerpo:2.89, mira:'izq', poses:{
        habla:{ img:'img/s_julian_habla.webp', ancho:803, alto:787, escala:1.001, dx:-0.0036 },
        reaccion:{ img:'img/s_julian_reaccion.webp', ancho:751, alto:774, escala:0.9842, dx:-0.0304 } } },
    carmen:   { img:'img/s_carmen.webp',   ancho:272, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_carmen_habla.webp', ancho:311, alto:899, escala:0.9992, dx:-0.072 },
        reaccion:{ img:'img/s_carmen_reaccion.webp', ancho:213, alto:860, escala:0.9559, dx:0.0814 } } },
    tomas:    { img:'img/s_tomas.webp',    ancho:313, alto:900, mira:'der', poses:{
        habla:{ img:'img/s_tomas_habla.webp', ancho:325, alto:900, escala:1.0001, dx:-0.0132 },
        reaccion:{ img:'img/s_tomas_reaccion.webp', ancho:317, alto:900, escala:1.0024, dx:0.0318 } } },
    nico:     { img:'img/s_nico.webp',     ancho:272, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_nico_habla.webp', ancho:295, alto:899, escala:0.9986, dx:-0.0085 },
        reaccion:{ img:'img/s_nico_reaccion.webp', ancho:264, alto:877, escala:0.975, dx:0.0283 } } },
    virtudes: { img:'img/s_virtudes.webp', ancho:295, alto:900, talla:0.95, mira:'der', poses:{
        habla:{ img:'img/s_virtudes_habla.webp', ancho:281, alto:894, escala:0.9931, dx:0.0008 },
        reaccion:{ img:'img/s_virtudes_reaccion.webp', ancho:290, alto:899, escala:0.9983, dx:-0.0098 } } },
    charo:    { img:'img/s_charo.webp',    ancho:385, alto:900, mira:'der', poses:{
        habla:{ img:'img/s_charo_habla.webp', ancho:418, alto:899, escala:0.9983, dx:0.0414 },
        reaccion:{ img:'img/s_charo_reaccion.webp', ancho:384, alto:900, escala:0.9995, dx:-0.0009 } } },
    eusebio:  { img:'img/s_eusebio.webp',  ancho:631, alto:900, cuerpo:2.6, mira:'der', poses:{
        habla:{ img:'img/s_eusebio_habla.webp', ancho:631, alto:900, escala:0.9996, dx:-0.0003 },
        reaccion:{ img:'img/s_eusebio_reaccion.webp', ancho:639, alto:892, escala:0.9906, dx:-0.0012 } } },
    amparo:   { img:'img/s_amparo.webp',   ancho:309, alto:900, mira:'der', poses:{
        habla:{ img:'img/s_amparo_habla.webp', ancho:408, alto:899, escala:0.9983, dx:0.1666 },
        reaccion:{ img:'img/s_amparo_reaccion.webp', ancho:266, alto:894, escala:0.9928, dx:0.1771 } } },
    tecnica:  { img:'img/s_tecnica.webp',  ancho:245, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_tecnica_habla.webp', ancho:274, alto:900, escala:0.9998, dx:-0.0354 },
        reaccion:{ img:'img/s_tecnica_reaccion.webp', ancho:305, alto:895, escala:0.9941, dx:0.0793 } } }
  },
  lugares: {
    calle: {
      suelo: { x1:26, x2:70, y1:80, y2:92, escala1:0.372, escala2:0.447 },
      inspectora: { x:46, y:91, voltear:true },
      personas: {
        ca_nico:     { x:66, y:83, voltear:false, tapadoPor:null },
        ca_virtudes: { x:79.8, y:21.5, alto:0.195, voltear:true, 
                       tapadoPor:{ y:12.6, img:'img/s_tapa_balcon.webp', zona:{ x:69.96, y:10.55, w:20.51, h:12.27 } } }
      },
      figurantes: [
        { id:'fig_repartidor', img:'img/s_fig_repartidor.webp', ancho:468, alto_px:900, cuerpo:1.03, mira:'der', nombre:'Repartidor con prisa',
          poses:{
            habla:{ img:'img/s_fig_repartidor_habla.webp', ancho:471, alto:900, escala:1.0009, dx:-0.0012 } },
          x:25.5, y:81, voltear:false,
          textos:['¡Paso, paso, que esto pesa! Si es una multa, la furgoneta no es mía.',
                  'Llevo once pisos sin ascensor, señora. Hoy no contesto ni a mi madre.',
                  '¿Una firmita? ¿No? Pues entonces no puedo ayudarla.'] }
      ]
    },
    tienda: {
      suelo: { x1:54, x2:84, y1:75, y2:90, escala1:0.414, escala2:0.533 },
      inspectora: { x:80, y:89, voltear:false },
      personas: { ti_tomas: { x:62, y:74, voltear:false, tapadoPor:null } },
      figurantes: []
    },
    trastienda: {
      suelo: { x1:22, x2:74, y1:82, y2:94, escala1:0.50, escala2:0.57 },
      inspectora: { x:27, y:93, voltear:true },
      personas: {}, figurantes: []
    },
    despacho: {
      suelo: { x1:24, x2:66, y1:82, y2:95, escala1:0.532, escala2:0.608 },
      inspectora: { x:30, y:93, voltear:true },
      personas: {},
      figurantes: [
        { id:'fig_huellas', img:'img/s_fig_huellas.webp', ancho:810, alto_px:900, cuerpo:1.95, mira:'izq', nombre:'Técnica de huellas',
          poses:{
            habla:{ img:'img/s_fig_huellas_habla.webp', ancho:735, alto:892, escala:0.9916, dx:0.0466 } },
          x:57, y:91, voltear:false,
          textos:['No pise ahí. Ni ahí. Mire, mejor no pise.',
                  'Llevo tres horas a gatas. De momento, la alfombra es culpable de mi lumbago.',
                  'Lo que yo encuentre va al laboratorio, con Inés. Yo solo cepillo.'] }
      ]
    },
    taller: {
      suelo: { x1:44, x2:80, y1:75, y2:91, escala1:0.514, escala2:0.625 },
      inspectora: { x:79, y:90, voltear:false },
      personas: { ta_carmen: { x:57, y:74, voltear:false, tapadoPor:null } },
      figurantes: []
    },
    cafeteria: {
      suelo: { x1:45, x2:52, y1:70, y2:93, escala1:0.478, escala2:0.645 },
      inspectora: { x:48, y:93, voltear:true },
      personas: {
        cf_charo: { x:71, y:66, voltear:true, tapadoPor:{ y:58.8 } },
        cf_marta: { x:78, y:74.8, prof:101, voltear:false, tapadoPor:null, apoyado:true }
      },
      figurantes: [
        { id:'fig_periodico', img:'img/s_fig_periodico.webp', ancho:498, alto_px:900, cuerpo:1.36, mira:'izq', nombre:'Cliente con periódico',
          poses:{
            habla:{ img:'img/s_fig_periodico_habla.webp', ancho:494, alto:900, escala:1.0003, dx:0.0049 } },
          x:31, y:68, prof:76, voltear:false, apoyado:true,
          textos:['Chsss. Estoy en los pasatiempos.',
                  'Yo vengo por el café y por el silencio. El café, bien.',
                  'Si quiere el periódico, póngase a la cola. La cola soy yo.'] }
      ]
    },
    parking: {
      suelo: { x1:30, x2:86, y1:78, y2:92, escala1:0.454, escala2:0.559 },
      inspectora: { x:70, y:90, voltear:false },
      personas: { pk_eusebio: { x:44, y:42.8, prof:75, voltear:false, tapadoPor:null, apoyado:true } },
      figurantes: [
        { id:'fig_conductor', img:'img/s_fig_conductor.webp', ancho:403, alto_px:899, talla:0.95, mira:'der', nombre:'Conductor despistado',
          poses:{
            habla:{ img:'img/s_fig_conductor_habla.webp', ancho:409, alto:900, escala:1.0001, dx:-0.0067 } },
          x:15.5, y:94, voltear:false,
          textos:['Era la planta azul. O la verde. O el aparcamiento de enfrente.',
                  'Perdone, no puedo atenderla: se me están ablandando los puerros.',
                  'Mi mujer dijo «apúntalo». Y lo apunté. En un papel. Que está en el coche.'] }
      ]
    },
    cine: {
      suelo: { x1:20, x2:56, y1:73, y2:92, escala1:0.39, escala2:0.506 },
      inspectora: { x:28, y:91, voltear:true },
      personas: { ci_amparo: { x:60, y:72, voltear:true, tapadoPor:null } },
      figurantes: [
        { id:'fig_nina', img:'img/s_fig_nina.webp', ancho:258, alto_px:900, talla:0.72, mira:'izq', nombre:'Niña con palomitas',
          poses:{
            habla:{ img:'img/s_fig_nina_habla.webp', ancho:259, alto:900, escala:0.9999, dx:-0.0006 } },
          x:11, y:87.5, voltear:true,
          textos:['Mi abuela dice que no hable con desconocidos. Ni con la boca llena.',
                  '¿Eres detective de verdad? ¿Y dónde tienes la lupa gigante?',
                  'No te doy palomitas. Tú tienes sueldo.'] }
      ]
    },
    comisaria: {
      suelo: { x1:19, x2:23, y1:96, y2:98, escala1:0.624, escala2:0.636 },
      inspectora: { x:21, y:97.5, voltear:true },
      personas: { co_julian: { x:49.5, y:52.4, prof:92, voltear:false, tapadoPor:null, apoyado:true } },
      figurantes: [
        { id:'fig_municipal', img:'img/s_fig_municipal.webp', ancho:366, alto_px:900, mira:'izq', nombre:'Agente en su descanso',
          poses:{
            habla:{ img:'img/s_fig_municipal_habla.webp', ancho:366, alto:899, escala:0.9984, dx:0.002 } },
          x:69, y:57, voltear:false, tapadoPor:{ y:50.6 },
          textos:['Estoy en mi descanso, inspectora. Desde 2009.',
                  'Yo aquí ni oigo ni veo. Y con este café, tampoco despierto.',
                  'Pregúntele a él, que para eso está sentado.'] }
      ]
    },
    laboratorio: {
      suelo: { x1:45, x2:47, y1:97, y2:98, escala1:0.672, escala2:0.68 },
      inspectora: { x:46, y:98, voltear:true, tapadoPor:{ y:68.8 } },
      personas: { la_ines: { x:72, y:98, voltear:false, tapadoPor:{ y:68.8 } } },
      figurantes: []
    }
  }
};
