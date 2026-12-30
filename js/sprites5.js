// SPRITES del caso 5: personajes de cuerpo entero y su sitio en cada escena. Generado por test/pers5/gen.py (colocación en test/pers5/tabla.py).
// Formato y modelo de tamaños: el de js/sprites1.js. Todo sale de `suelo` (recta y1,escala1 - y2,escala2); `talla` = estatura respecto a la inspectora,
//   `cuerpo` (figurantes) = alto de pie / alto del dibujo (paraguas, caña, sentado), `prof` = `y` real de los pies cuando los tapa un mueble.
// Visi, Román, Olvido y Úrsula son de cuerpo entero y los corta `tapadoPor` en el borde trasero de su mueble. En comisaría, Baltasar y Román
//   usan el mismo dibujo, cortado en el borde de la mesa y con la cabeza a la altura de un sentado (como Julián en el caso 1).
// La inspectora e Inés reutilizan sprites y poses del caso 1; comisaria y laboratorio, su colocación.
window.SPRITES = window.SPRITES || {};
window.SPRITES.caso5 = {
  personas: {
    protagonista: { img:'img/s_protagonista.webp', ancho:273, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_protagonista_habla.webp', ancho:274, alto:900, escala:0.9999, dx:-0.0005 },
        paso1:{ img:'img/s_protagonista_paso1.webp', ancho:472, alto:886, escala:0.985, dx:0.1217 },
        paso2:{ img:'img/s_protagonista_paso2.webp', ancho:321, alto:900, escala:1, dx:-0.0098 },
        piensa:{ img:'img/s_protagonista_piensa.webp', ancho:274, alto:897, escala:0.9968, dx:0.0004 },
        senala:{ img:'img/s_protagonista_senala.webp', ancho:373, alto:887, escala:0.9851, dx:-0.1785 } } },
    tecnica: { img:'img/s_tecnica.webp', ancho:245, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_tecnica_habla.webp', ancho:274, alto:900, escala:0.9998, dx:-0.0354 },
        reaccion:{ img:'img/s_tecnica_reaccion.webp', ancho:305, alto:895, escala:0.9941, dx:0.0793 } } },
    roman: { img:'img/c5_s_roman.webp', ancho:243, alto:900, talla:0.97, mira:'izq', poses:{
        habla:{ img:'img/c5_s_roman_habla.webp', ancho:266, alto:896, escala:0.9961, dx:-0.0398 },
        reaccion:{ img:'img/c5_s_roman_reaccion.webp', ancho:246, alto:897, escala:0.997, dx:0.0217 } } },
    baltasar: { img:'img/c5_s_baltasar.webp', ancho:432, alto:900, talla:1.02, mira:'der', poses:{
        habla:{ img:'img/c5_s_baltasar_habla.webp', ancho:416, alto:897, escala:0.997, dx:0.0134 },
        reaccion:{ img:'img/c5_s_baltasar_reaccion.webp', ancho:388, alto:889, escala:0.988, dx:-0.0221 } } },
    irene: { img:'img/c5_s_irene.webp', ancho:231, alto:900, talla:0.99, mira:'izq', poses:{
        habla:{ img:'img/c5_s_irene_habla.webp', ancho:247, alto:897, escala:0.9962, dx:-0.0057 },
        reaccion:{ img:'img/c5_s_irene_reaccion.webp', ancho:225, alto:894, escala:0.9934, dx:0.0367 } } },
    fermin: { img:'img/c5_s_fermin.webp', ancho:340, alto:900, talla:1.02, mira:'izq', poses:{
        habla:{ img:'img/c5_s_fermin_habla.webp', ancho:360, alto:900, escala:1.0004, dx:-0.0351 },
        reaccion:{ img:'img/c5_s_fermin_reaccion.webp', ancho:317, alto:893, escala:0.9924, dx:0.0196 } } },
    lola: { img:'img/c5_s_lola.webp', ancho:270, alto:900, talla:0.95, mira:'izq', poses:{
        habla:{ img:'img/c5_s_lola_habla.webp', ancho:276, alto:896, escala:0.9956, dx:0.0107 },
        reaccion:{ img:'img/c5_s_lola_reaccion.webp', ancho:278, alto:897, escala:0.9971, dx:0.027 } } },
    visi: { img:'img/c5_s_visi.webp', ancho:342, alto:900, talla:0.95, mira:'izq', poses:{
        habla:{ img:'img/c5_s_visi_habla.webp', ancho:357, alto:897, escala:0.9966, dx:0.0123 },
        reaccion:{ img:'img/c5_s_visi_reaccion.webp', ancho:338, alto:878, escala:0.9752, dx:0.0035 } } },
    elias: { img:'img/c5_s_elias.webp', ancho:285, alto:900, talla:1.01, mira:'izq', poses:{
        habla:{ img:'img/c5_s_elias_habla.webp', ancho:293, alto:899, escala:0.9994, dx:-0.01 },
        reaccion:{ img:'img/c5_s_elias_reaccion.webp', ancho:318, alto:894, escala:0.9929, dx:-0.0404 } } },
    crispin: { img:'img/c5_s_crispin.webp', ancho:314, alto:900, talla:0.95, mira:'izq', poses:{
        habla:{ img:'img/c5_s_crispin_habla.webp', ancho:321, alto:900, escala:1.0003, dx:-0.0112 },
        reaccion:{ img:'img/c5_s_crispin_reaccion.webp', ancho:318, alto:899, escala:0.9993, dx:0.0203 } } },
    nati: { img:'img/c5_s_nati.webp', ancho:324, alto:900, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c5_s_nati_habla.webp', ancho:394, alto:899, escala:0.9986, dx:-0.1092 },
        reaccion:{ img:'img/c5_s_nati_reaccion.webp', ancho:355, alto:900, escala:1.0016, dx:-0.0566 } } },
    olvido: { img:'img/c5_s_olvido.webp', ancho:267, alto:900, talla:0.94, mira:'izq', poses:{
        habla:{ img:'img/c5_s_olvido_habla.webp', ancho:278, alto:896, escala:0.9958, dx:-0.0004 },
        reaccion:{ img:'img/c5_s_olvido_reaccion.webp', ancho:267, alto:900, escala:1.0, dx:0.0215 } } },
    ursula: { img:'img/c5_s_ursula.webp', ancho:269, alto:900, talla:0.98, mira:'izq', poses:{
        habla:{ img:'img/c5_s_ursula_habla.webp', ancho:308, alto:900, escala:0.9999, dx:-0.0804 },
        reaccion:{ img:'img/c5_s_ursula_reaccion.webp', ancho:267, alto:899, escala:0.9985, dx:-0.0426 } } },
    eladio: { img:'img/c5_s_eladio.webp', ancho:293, alto:900, talla:1.01, mira:'izq', poses:{
        habla:{ img:'img/c5_s_eladio_habla.webp', ancho:305, alto:895, escala:0.9949, dx:0.0098 },
        reaccion:{ img:'img/c5_s_eladio_reaccion.webp', ancho:298, alto:898, escala:0.9978, dx:0.0138 } } }
  },
  lugares: {
    embarcadero: {
      suelo: { x1:42, x2:51, y1:74, y2:91, escala1:0.335, escala2:0.45 },
      inspectora: { x:43, y:90, voltear:true },
      personas: {
        em_lola: { x:64, y:73, voltear:false, tapadoPor:null }
      },
      figurantes: [
        { id:'fig_paraguas', img:'img/c5_s_fig_paraguas.webp', ancho:415, alto_px:900, cuerpo:0.893, talla:0.95, mira:'der', nombre:"Jubilado con paraguas",
          poses:{
            habla:{ img:'img/c5_s_fig_paraguas_habla.webp', ancho:413, alto:900, escala:1.0, dx:-0.0022 } },
          x:32.5, y:67, voltear:false, tapadoPor:null,
          textos:["Yo miro el río, señora. El río no me mira a mí.", "Hoy baja marrón. Mañana, ya veremos."] }
      ]
    },
    hostal: {
      suelo: { x1:31, x2:35, y1:84, y2:94, escala1:0.53, escala2:0.6 },
      inspectora: { x:32, y:91, voltear:true },
      personas: {
        ho_visi: { x:73, y:58, voltear:false, tapadoPor:{ y:34.6 }, prof:61 },
        ho_fermin: { x:13, y:68, voltear:true, tapadoPor:null }
      },
      figurantes: []
    },
    aserradero: {
      suelo: { x1:28, x2:64, y1:74, y2:91, escala1:0.39, escala2:0.51 },
      inspectora: { x:38, y:90, voltear:true },
      personas: {
        as_irene: { x:54, y:72.5, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    oficina: {
      suelo: { x1:26, x2:68, y1:76, y2:92, escala1:0.51, escala2:0.62 },
      inspectora: { x:35, y:91, voltear:true },
      personas: {
        of_roman: { x:71, y:59, voltear:false, tapadoPor:{ y:40.4 }, prof:60 }
      },
      figurantes: []
    },
    nave: {
      suelo: { x1:22, x2:70, y1:74, y2:92, escala1:0.43, escala2:0.56 },
      inspectora: { x:27, y:90, voltear:true },
      personas: {
        na_elias: { x:73.5, y:68, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    comisaria: {
      suelo: { x1:23, x2:26, y1:96, y2:98, escala1:0.624, escala2:0.636 },
      inspectora: { x:24.5, y:97.5, voltear:true },
      personas: {
        co_baltasar: { x:52, y:92.5, voltear:false, tapadoPor:{ y:50.6 }, prof:92 },
        co_roman: { x:51, y:91, voltear:false, tapadoPor:{ y:50.6 }, prof:92 }
      },
      figurantes: []
    },
    laboratorio: {
      suelo: { x1:45, x2:47, y1:97, y2:98, escala1:0.672, escala2:0.68 },
      inspectora: { x:46, y:98, voltear:true, tapadoPor:{ y:68.8 } },
      personas: {
        la_ines: { x:72, y:98, voltear:false, tapadoPor:{ y:68.8 } }
      },
      figurantes: []
    },
    embalse: {
      suelo: { x1:44, x2:54, y1:70, y2:90, escala1:0.36, escala2:0.5 },
      inspectora: { x:46, y:88, voltear:true },
      personas: {
        eb_crispin: { x:66, y:68, voltear:false, tapadoPor:null }
      },
      figurantes: [
        { id:'fig_pescador', img:'img/c5_s_fig_pescador.webp', ancho:455, alto_px:900, cuerpo:0.945, talla:0.98, mira:'izq', nombre:"Pescador",
          poses:{
            habla:{ img:'img/c5_s_fig_pescador_habla.webp', ancho:446, alto:895, escala:0.9949, dx:0.0055 } },
          x:16, y:66.5, voltear:false, tapadoPor:null, apoyado:true,
          textos:["…", "(Niega con la cabeza sin apartar la vista del corcho. Aquí el silencio es reglamento.)"] }
      ]
    },
    tejar: {
      suelo: { x1:36, x2:68, y1:74, y2:92, escala1:0.37, escala2:0.5 },
      inspectora: { x:41, y:90, voltear:true },
      personas: {
        te_baltasar: { x:78.5, y:81, voltear:false, tapadoPor:null },
        te_nati: { x:56, y:72, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    gabinete: {
      suelo: { x1:31, x2:40, y1:76, y2:92, escala1:0.48, escala2:0.59 },
      inspectora: { x:32, y:91, voltear:true },
      personas: {
        ga_olvido: { x:45, y:55, voltear:false, tapadoPor:{ y:40.2 }, prof:55 }
      },
      figurantes: [
        { id:'fig_alumno', img:'img/c5_s_fig_alumno.webp', ancho:700, alto_px:900, cuerpo:1.4, talla:1.0, mira:'izq', nombre:"Alumno dormido",
          poses:{
            habla:{ img:'img/c5_s_fig_alumno_habla.webp', ancho:700, alto:896, escala:0.9952, dx:-0.0015 } },
          x:66, y:75, voltear:false, tapadoPor:null,
          textos:["(Duerme sobre un libro de helechos. No se me ocurre mejor sitio.)", "Hum… entra en el examen…"] }
      ]
    },
    casa_forestal: {
      suelo: { x1:22, x2:74, y1:74, y2:92, escala1:0.47, escala2:0.6 },
      inspectora: { x:73, y:91, voltear:false },
      personas: {
        cf_ursula: { x:45, y:51.5, voltear:false, tapadoPor:{ y:35.4 }, prof:52 }
      },
      figurantes: []
    },
    cementerio: {
      suelo: { x1:24, x2:46, y1:78, y2:93, escala1:0.34, escala2:0.45 },
      inspectora: { x:28, y:92, voltear:true },
      personas: {
        ce_eladio: { x:64, y:80, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    soto: {
      suelo: { x1:30, x2:66, y1:72, y2:90, escala1:0.36, escala2:0.48 },
      inspectora: { x:52, y:88, voltear:true },
      personas: {},
      figurantes: []
    },
    molino: {
      suelo: { x1:26, x2:68, y1:74, y2:92, escala1:0.4, escala2:0.53 },
      inspectora: { x:29.5, y:90, voltear:true },
      personas: {},
      figurantes: []
    }
  }
};
