// SPRITES del caso 4 («La última luz del faro»). Generado por test/pers4/gen.py + datos.py: editar allí.
// Formato y modelo de perspectiva (`suelo`, `cuerpo`, `talla`, `prof`, `tapadoPor`, `apoyado`, `mira`, `poses`): ver la cabecera de js/sprites1.js.
// Quién aparece y cuándo lo decide `si` en js/caso4.js (Olaya: curva o parque; Ramiro: solo con `ramiro_vivo`). Aquí solo está su sitio.
window.SPRITES = window.SPRITES || {};
window.SPRITES.caso4 = {
  personas: {
    protagonista: { img:'img/s_protagonista.webp', ancho:273, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_protagonista_habla.webp', ancho:274, alto:900, escala:0.9999, dx:-0.0005 },
        paso1:{ img:'img/s_protagonista_paso1.webp', ancho:472, alto:886, escala:0.985, dx:0.1217 },
        paso2:{ img:'img/s_protagonista_paso2.webp', ancho:321, alto:900, escala:1.0, dx:-0.0098 },
        piensa:{ img:'img/s_protagonista_piensa.webp', ancho:274, alto:897, escala:0.9968, dx:0.0004 },
        senala:{ img:'img/s_protagonista_senala.webp', ancho:373, alto:887, escala:0.9851, dx:-0.1785 } } },
    begona: { img:'img/c4_s_begona.webp', ancho:222, alto:900, talla:0.98, mira:'izq', poses:{
        habla:{ img:'img/c4_s_begona_habla.webp', ancho:295, alto:896, escala:0.9954, dx:-0.159 },
        reaccion:{ img:'img/c4_s_begona_reaccion.webp', ancho:213, alto:897, escala:0.9962, dx:0.0119 } } },
    gonzalo: { img:'img/c4_s_gonzalo.webp', ancho:595, alto:675, cuerpo:2.293, talla:1.03, mira:'izq', poses:{
        habla:{ img:'img/c4_s_gonzalo_habla.webp', ancho:599, alto:675, escala:1.0009, dx:-0.0029 },
        reaccion:{ img:'img/c4_s_gonzalo_reaccion.webp', ancho:566, alto:675, escala:0.9955, dx:-0.0092 } } },
    fermin: { img:'img/c4_s_fermin.webp', ancho:306, alto:900, talla:0.97, mira:'izq', poses:{
        habla:{ img:'img/c4_s_fermin_habla.webp', ancho:338, alto:900, escala:1.0, dx:0.0329 },
        reaccion:{ img:'img/c4_s_fermin_reaccion.webp', ancho:302, alto:893, escala:0.9918, dx:0.0031 } } },
    lorena: { img:'img/c4_s_lorena.webp', ancho:255, alto:900, mira:'izq', poses:{
        habla:{ img:'img/c4_s_lorena_habla.webp', ancho:324, alto:899, escala:0.9984, dx:-0.1368 },
        reaccion:{ img:'img/c4_s_lorena_reaccion.webp', ancho:240, alto:898, escala:0.998, dx:0.0211 } } },
    ramiro: { img:'img/c4_s_ramiro.webp', ancho:971, alto:900, cuerpo:2.95, mira:'izq', poses:{
        habla:{ img:'img/c4_s_ramiro_habla.webp', ancho:963, alto:884, escala:0.9818, dx:-0.0004 },
        reaccion:{ img:'img/c4_s_ramiro_reaccion.webp', ancho:967, alto:892, escala:0.9914, dx:-0.0023 } } },
    olaya: { img:'img/c4_s_olaya.webp', ancho:314, alto:900, mira:'izq', poses:{
        habla:{ img:'img/c4_s_olaya_habla.webp', ancho:345, alto:900, escala:1.0021, dx:-0.0503 },
        reaccion:{ img:'img/c4_s_olaya_reaccion.webp', ancho:307, alto:900, escala:1.0, dx:-0.0029 } } },
    evaristo: { img:'img/c4_s_evaristo.webp', ancho:304, alto:900, mira:'izq', poses:{
        habla:{ img:'img/c4_s_evaristo_habla.webp', ancho:327, alto:898, escala:0.998, dx:-0.0373 },
        reaccion:{ img:'img/c4_s_evaristo_reaccion.webp', ancho:350, alto:900, escala:1.0, dx:-0.061 } } },
    nel: { img:'img/c4_s_nel.webp', ancho:301, alto:900, mira:'izq', poses:{
        habla:{ img:'img/c4_s_nel_habla.webp', ancho:327, alto:899, escala:0.9991, dx:-0.0408 },
        reaccion:{ img:'img/c4_s_nel_reaccion.webp', ancho:305, alto:900, escala:1.0, dx:-0.0112 } } },
    yoli: { img:'img/c4_s_yoli.webp', ancho:454, alto:900, cuerpo:1.72, mira:'izq', poses:{
        habla:{ img:'img/c4_s_yoli_habla.webp', ancho:493, alto:898, escala:0.9977, dx:-0.0037 },
        reaccion:{ img:'img/c4_s_yoli_reaccion.webp', ancho:396, alto:900, escala:0.9944, dx:0.0573 } } },
    casimiro: { img:'img/c4_s_casimiro.webp', ancho:680, alto:715, cuerpo:2.6, talla:0.97, mira:'izq', poses:{
        habla:{ img:'img/c4_s_casimiro_habla.webp', ancho:683, alto:711, escala:0.9944, dx:0.0049 },
        reaccion:{ img:'img/c4_s_casimiro_reaccion.webp', ancho:684, alto:711, escala:0.9943, dx:-0.0008 } } },
    cova: { img:'img/c4_s_cova.webp', ancho:327, alto:900, talla:0.96, mira:'izq', poses:{
        habla:{ img:'img/c4_s_cova_habla.webp', ancho:362, alto:894, escala:0.9929, dx:-0.0391 },
        reaccion:{ img:'img/c4_s_cova_reaccion.webp', ancho:321, alto:899, escala:0.9984, dx:0.0006 } } },
    tecnica:  { img:'img/s_tecnica.webp',  ancho:245, alto:900, mira:'izq', poses:{
        habla:{ img:'img/s_tecnica_habla.webp', ancho:274, alto:900, escala:0.9998, dx:-0.0354 },
        reaccion:{ img:'img/s_tecnica_reaccion.webp', ancho:305, alto:895, escala:0.9941, dx:0.0793 } } }
  },
  lugares: {
    curva: {
      suelo: { x1:38, x2:60, y1:77, y2:92, escala1:0.375, escala2:0.465 },
      inspectora: { x:52, y:91, voltear:true },
      personas: {
        cu_olaya: { x:71, y:75, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    faro: {
      suelo: { x1:38, x2:76, y1:76, y2:92, escala1:0.485, escala2:0.6 },
      inspectora: { x:42, y:91, voltear:true },
      personas: {
        fa_evaristo: { x:62, y:75, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    pueblo: {
      suelo: { x1:30, x2:66, y1:79, y2:92, escala1:0.36, escala2:0.445 },
      inspectora: { x:44, y:91, voltear:true },
      personas: {},
      figurantes: [
        { id:'fig_barrendero', img:'img/c4_s_fig_barrendero.webp', ancho:417, alto_px:900, mira:'der', nombre:'Barrendero',
          poses:{
            habla:{ img:'img/c4_s_fig_barrendero_habla.webp', ancho:440, alto:898, escala:0.9977, dx:0.0531 } },
          x:18, y:81, voltear:false, tapadoPor:null,
          textos:['¿Policía? Pues a ver si detiene al que inventó el confeti.',
                  'Barro lo mismo todos los años. Los mismos farolillos, los mismos novios.',
                  'Yo no he visto nada. Yo miro al suelo, que es donde cae todo.'] },
        { id:'fig_gaitero', img:'img/c4_s_fig_gaitero.webp', ancho:566, alto_px:900, cuerpo:1.38, mira:'izq', nombre:'Gaitero con resaca',
          poses:{
            habla:{ img:'img/c4_s_fig_gaitero_habla.webp', ancho:558, alto:900, escala:1.0099, dx:-0.0002 } },
          x:63, y:78, voltear:false, tapadoPor:null,
          textos:['Baje la voz, por favor. Y si puede, baje también las gaviotas.',
                  'Toqué hasta las cinco. O eso me han contado.',
                  '¿Un crimen? ¿Lo dice por cómo sonó la segunda parte?'] }
      ]
    },
    almacen: {
      suelo: { x1:24, x2:70, y1:75, y2:92, escala1:0.465, escala2:0.56 },
      inspectora: { x:33.5, y:91, voltear:true },
      personas: {
        al_gonzalo: { x:48.5, y:49.4, prof:71, voltear:false, tapadoPor:{ y:48.3 } }
      },
      figurantes: []
    },
    casa: {
      suelo: { x1:34, x2:74, y1:72, y2:92, escala1:0.455, escala2:0.585 },
      inspectora: { x:70, y:91, voltear:false },
      personas: {
        cs_begona: { x:32, y:63, voltear:true, tapadoPor:null }
      },
      figurantes: []
    },
    playa: {
      suelo: { x1:48, x2:66, y1:76, y2:92, escala1:0.4, escala2:0.49 },
      inspectora: { x:53, y:91, voltear:true },
      personas: {
        pl_nel: { x:70.5, y:73, voltear:false, tapadoPor:null }
      },
      figurantes: [
        { id:'fig_nina_piedras', img:'img/c4_s_fig_nina_piedras.webp', ancho:277, alto_px:900, talla:0.72, mira:'der', nombre:'Niña con cubo',
          poses:{
            habla:{ img:'img/c4_s_fig_nina_piedras_habla.webp', ancho:296, alto:900, escala:1.0037, dx:0.0408 } },
          x:11, y:70, voltear:false, tapadoPor:null,
          textos:['Estoy recogiendo deseos. La gente los tira al fuego y luego no los recoge.',
                  'Este dice «que se vaya mi cuñado». ¿Eso vale?',
                  'No puedo hablar con desconocidos. ¿Tú cómo te llamas?'] }
      ]
    },
    gasolinera: {
      suelo: { x1:66.3, x2:78, y1:72, y2:92, escala1:0.435, escala2:0.555 },
      inspectora: { x:66.5, y:91, voltear:false },
      personas: {
        ga_yoli: { x:20, y:47.8, prof:63, voltear:true, tapadoPor:{ y:41.8 } }
      },
      figurantes: [
        { id:'fig_camionero', img:'img/c4_s_fig_camionero.webp', ancho:402, alto_px:900, mira:'der', nombre:'Camionero',
          poses:{
            habla:{ img:'img/c4_s_fig_camionero_habla.webp', ancho:439, alto:899, escala:0.9994, dx:-0.0063 } },
          x:40, y:71, voltear:false, tapadoPor:null,
          textos:['Llevo merluza. La merluza no espera a la policía, señora.',
                  'Según el mapa, estoy en Portugal. Déjeme un momento.',
                  'Yo de coches quemados no sé. De cafés quemados, este.'] }
      ]
    },
    taller: {
      suelo: { x1:28, x2:68, y1:79, y2:92, escala1:0.42, escala2:0.5 },
      inspectora: { x:40, y:91, voltear:true },
      personas: {
        ta_fermin: { x:64, y:78, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    parque: {
      suelo: { x1:36, x2:64, y1:79, y2:92, escala1:0.42, escala2:0.5 },
      inspectora: { x:49.5, y:91, voltear:true },
      personas: {
        pq_olaya: { x:74, y:78, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    seguros: {
      suelo: { x1:38, x2:56, y1:78, y2:93, escala1:0.5, escala2:0.59 },
      inspectora: { x:38, y:93, voltear:true },
      personas: {
        sg_casimiro: { x:55, y:47.6, prof:72, voltear:false, tapadoPor:null, apoyado:true }
      },
      figurantes: []
    },
    albergue: {
      suelo: { x1:27, x2:30.5, y1:87, y2:93, escala1:0.513, escala2:0.55 },
      inspectora: { x:30, y:92, voltear:true },
      personas: {
        ab_cova: { x:57, y:75, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    peluqueria: {
      suelo: { x1:28, x2:66, y1:76, y2:92, escala1:0.42, escala2:0.53 },
      inspectora: { x:54, y:91, voltear:false },
      personas: {
        pe_lorena: { x:32, y:73, voltear:true, tapadoPor:null }
      },
      figurantes: [
        { id:'fig_rulos', img:'img/c4_s_fig_rulos.webp', ancho:525, alto_px:900, cuerpo:1.27, mira:'der', nombre:'Clienta con rulos',
          poses:{
            habla:{ img:'img/c4_s_fig_rulos_habla.webp', ancho:523, alto:897, escala:0.9972, dx:0.0008 } },
          x:83.5, y:90.5, voltear:true, tapadoPor:null,
          textos:['Habla más alto, hija, que estoy dentro del secador.',
                  'Aquí se viene a peinarse y a enterarse. Y peinada ya estoy.',
                  '¿Policía? Lorena, súbeme el volumen. Digo… bájame el aire.'] }
      ]
    },
    comisaria: {
      suelo: { x1:19, x2:23, y1:96, y2:98, escala1:0.624, escala2:0.636 },
      inspectora: { x:21, y:97.5, voltear:true },
      personas: {
        co_ramiro: { x:49.5, y:52.4, prof:92, voltear:false, tapadoPor:null, apoyado:true }
      },
      figurantes: []
    },
    laboratorio: {
      suelo: { x1:49, x2:51, y1:97, y2:98, escala1:0.672, escala2:0.68 },
      inspectora: { x:49.5, y:98, voltear:true, tapadoPor:{ y:68.8 } },
      personas: { la_ines: { x:73, y:98, voltear:false, tapadoPor:{ y:68.8 } } },
      figurantes: []
    }
  }
};
