// SPRITES del caso 3: personajes de cuerpo entero y su sitio en cada escena. Generado por test/pers3/gen.py (colocación en test/pers3/tabla.py).
// Formato y modelo de tamaños: el de js/sprites1.js. Todo sale de `suelo` (recta y1,escala1 - y2,escala2); `talla` = estatura respecto a la inspectora,
//   `cuerpo` = alto de pie / alto del dibujo (bustos de Celso y Amalia, jugador sentado, paciente con gotero), `prof` = `y` real de los pies cuando los tapa un mueble.
// Evaristo es de cuerpo entero y lo corta `tapadoPor` en el borde trasero del escritorio. Celso y Amalia, bustos `apoyado` en su mesa.
// fig_jugador no trae silla: se sienta en la pintada en el fondo (recorte en test/pers3/mascara.py); no moverlo sin ella.
// La inspectora e Inés reutilizan sprites y poses del caso 1; comisaria y laboratorio, su colocación.
window.SPRITES = window.SPRITES || {};
window.SPRITES.caso3 = {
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
    nuria: { img:'img/c3_s_nuria.webp', ancho:245, alto:900, talla:0.98, mira:'izq', poses:{
        habla:{ img:'img/c3_s_nuria_habla.webp', ancho:243, alto:900, escala:1.0004, dx:0.0033 },
        reaccion:{ img:'img/c3_s_nuria_reaccion.webp', ancho:244, alto:899, escala:0.9992, dx:0.0209 } } },
    beatriz: { img:'img/c3_s_beatriz.webp', ancho:297, alto:900, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c3_s_beatriz_habla.webp', ancho:351, alto:896, escala:0.9954, dx:-0.0975 },
        reaccion:{ img:'img/c3_s_beatriz_reaccion.webp', ancho:287, alto:900, escala:0.9996, dx:0.003 } } },
    damian: { img:'img/c3_s_damian.webp', ancho:241, alto:900, talla:1.02, mira:'izq', poses:{
        habla:{ img:'img/c3_s_damian_habla.webp', ancho:271, alto:900, escala:0.9995, dx:0.0454 },
        reaccion:{ img:'img/c3_s_damian_reaccion.webp', ancho:280, alto:897, escala:0.9968, dx:-0.0033 } } },
    celso: { img:'img/c3_s_celso.webp', ancho:825, alto:800, cuerpo:2.95, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c3_s_celso_habla.webp', ancho:826, alto:791, escala:0.9883, dx:-0.0011 },
        reaccion:{ img:'img/c3_s_celso_reaccion.webp', ancho:816, alto:797, escala:0.9959, dx:0.0047 } } },
    amalia: { img:'img/c3_s_amalia.webp', ancho:767, alto:800, cuerpo:2.95, talla:0.96, mira:'izq', poses:{
        habla:{ img:'img/c3_s_amalia_habla.webp', ancho:762, alto:800, escala:1.0002, dx:0.0007 },
        reaccion:{ img:'img/c3_s_amalia_reaccion.webp', ancho:763, alto:795, escala:0.9938, dx:0.011 } } },
    blasco: { img:'img/c3_s_blasco.webp', ancho:240, alto:900, talla:0.98, mira:'izq', poses:{
        habla:{ img:'img/c3_s_blasco_habla.webp', ancho:256, alto:898, escala:0.9973, dx:0.0304 },
        reaccion:{ img:'img/c3_s_blasco_reaccion.webp', ancho:253, alto:898, escala:0.9983, dx:0.0354 } } },
    paqui: { img:'img/c3_s_paqui.webp', ancho:362, alto:900, talla:0.94, mira:'izq', poses:{
        habla:{ img:'img/c3_s_paqui_habla.webp', ancho:310, alto:900, escala:1.0013, dx:-0.0456 },
        reaccion:{ img:'img/c3_s_paqui_reaccion.webp', ancho:287, alto:897, escala:0.9971, dx:-0.0332 } } },
    lola: { img:'img/c3_s_lola.webp', ancho:248, alto:900, talla:0.98, mira:'izq', poses:{
        habla:{ img:'img/c3_s_lola_habla.webp', ancho:317, alto:900, escala:0.9997, dx:-0.1361 },
        reaccion:{ img:'img/c3_s_lola_reaccion.webp', ancho:250, alto:898, escala:0.9977, dx:-0.0037 } } },
    anselmo: { img:'img/c3_s_anselmo.webp', ancho:308, alto:900, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c3_s_anselmo_habla.webp', ancho:366, alto:898, escala:0.9983, dx:-0.09 },
        reaccion:{ img:'img/c3_s_anselmo_reaccion.webp', ancho:269, alto:881, escala:0.979, dx:-0.0224 } } },
    fermin: { img:'img/c3_s_fermin.webp', ancho:358, alto:900, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c3_s_fermin_habla.webp', ancho:374, alto:900, escala:1.0028, dx:-0.0478 },
        reaccion:{ img:'img/c3_s_fermin_reaccion.webp', ancho:383, alto:897, escala:0.9964, dx:-0.0595 } } },
    evaristo: { img:'img/c3_s_evaristo.webp', ancho:278, alto:900, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c3_s_evaristo_habla.webp', ancho:294, alto:897, escala:0.9964, dx:0.0203 },
        reaccion:{ img:'img/c3_s_evaristo_reaccion.webp', ancho:292, alto:899, escala:0.9984, dx:-0.0285 } } }
  },
  lugares: {
    cementerio: {
      suelo: { x1:30, x2:64, y1:72, y2:91, escala1:0.373, escala2:0.5 },
      inspectora: { x:54, y:90, voltear:false },
      personas: {
        cm_lola: { x:39, y:69, voltear:true, tapadoPor:null },
        cm_anselmo: { x:73, y:60, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    plaza: {
      suelo: { x1:40, x2:51, y1:82, y2:93, escala1:0.365, escala2:0.42 },
      inspectora: { x:50, y:92, voltear:true },
      personas: {},
      figurantes: [
        { id:'fig_turista', img:'img/c3_s_fig_turista.webp', ancho:333, alto_px:900, cuerpo:1.0, talla:1.03, mira:'der', nombre:"Turista con mapa",
          poses:{
            habla:{ img:'img/c3_s_fig_turista_habla.webp', ancho:331, alto:898, escala:0.9974, dx:-0.0005 } },
          x:32, y:72, voltear:false, tapadoPor:null,
          textos:["¿Casas colgadas? ¿Por aquí? ¿O por allí?", "Gracias. Llevo dos horas subiendo. ¿Nunca se baja?"] },
        { id:'fig_panadera', img:'img/c3_s_fig_panadera.webp', ancho:418, alto_px:900, cuerpo:1.0, talla:0.98, mira:'izq', nombre:"Repartidora de pan",
          poses:{
            habla:{ img:'img/c3_s_fig_panadera_habla.webp', ancho:430, alto:900, escala:1.0008, dx:0.0176 } },
          x:70.5, y:78, voltear:false, tapadoPor:null,
          textos:["Con prisa, señora, que se me moja la mercancía.", "Que no, que no sé nada. Bueno, sí. Pero voy con prisa."] }
      ]
    },
    comisaria: {
      suelo: { x1:23, x2:26, y1:96, y2:98, escala1:0.624, escala2:0.636 },
      inspectora: { x:25, y:97.5, voltear:true },
      personas: {
        c3co_celso: { x:49.5, y:52.4, voltear:false, tapadoPor:null, prof:92, apoyado:true }
      },
      figurantes: []
    },
    laboratorio: {
      suelo: { x1:45, x2:47, y1:97, y2:98, escala1:0.672, escala2:0.68 },
      inspectora: { x:46, y:98, voltear:true, tapadoPor:{ y:68.8 } },
      personas: {
        c3la_ines: { x:72, y:98, voltear:false, tapadoPor:{ y:68.8 } }
      },
      figurantes: []
    },
    planta: {
      suelo: { x1:28, x2:68, y1:71, y2:92, escala1:0.4256, escala2:0.57 },
      inspectora: { x:48, y:91, voltear:true },
      personas: {
        pl_blasco: { x:30, y:62, voltear:true, tapadoPor:null },
        pl_paqui: { x:77.5, y:60, voltear:false, tapadoPor:null }
      },
      figurantes: [
        { id:'fig_paciente', img:'img/c3_s_fig_paciente.webp', ancho:423, alto_px:900, cuerpo:1.02, talla:0.98, mira:'izq', nombre:"Paciente con gotero",
          poses:{
            habla:{ img:'img/c3_s_fig_paciente_habla.webp', ancho:442, alto:898, escala:0.9976, dx:-0.0284 } },
          x:64, y:51, voltear:false, tapadoPor:null,
          textos:["¿Trae usted tabaco? Pues entonces no nos conocemos.", "Aquí lo mejor es la 412. Tiene vistas. A mí me tocó la del patio."] }
      ]
    },
    habitacion: {
      suelo: { x1:26, x2:72, y1:76, y2:92, escala1:0.485, escala2:0.59 },
      inspectora: { x:69.5, y:91, voltear:false },
      personas: {},
      figurantes: []
    },
    cocina: {
      suelo: { x1:63, x2:72, y1:78, y2:92, escala1:0.492, escala2:0.6 },
      inspectora: { x:65, y:91, voltear:true },
      personas: {
        ck_nuria: { x:82, y:72, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    estudio: {
      suelo: { x1:65, x2:68, y1:76, y2:92, escala1:0.5, escala2:0.61 },
      inspectora: { x:67.5, y:91, voltear:false },
      personas: {},
      figurantes: []
    },
    fabrica: {
      suelo: { x1:32, x2:66, y1:72, y2:92, escala1:0.382, escala2:0.53 },
      inspectora: { x:53, y:91, voltear:true },
      personas: {
        fa_fermin: { x:31, y:75, voltear:true, tapadoPor:null },
        fa_damian: { x:81, y:64.5, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    almacen: {
      suelo: { x1:45, x2:60, y1:76, y2:92, escala1:0.45, escala2:0.57 },
      inspectora: { x:46, y:91, voltear:true },
      personas: {},
      figurantes: []
    },
    salon: {
      suelo: { x1:36, x2:72, y1:71, y2:92, escala1:0.433, escala2:0.58 },
      inspectora: { x:36, y:91, voltear:true },
      personas: {
        sa_beatriz: { x:75, y:67, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    sotano: {
      suelo: { x1:36, x2:61, y1:76, y2:92, escala1:0.46, escala2:0.58 },
      inspectora: { x:39, y:91, voltear:true },
      personas: {},
      figurantes: []
    },
    residencia: {
      suelo: { x1:27.5, x2:74, y1:77, y2:92, escala1:0.525, escala2:0.62 },
      inspectora: { x:29.5, y:91, voltear:true },
      personas: {
        re_amalia: { x:48, y:43.8, voltear:false, tapadoPor:null, prof:57, apoyado:true }
      },
      figurantes: [
        { id:'fig_jugador', img:'img/c3_s_fig_jugador.webp', ancho:597, alto_px:900, cuerpo:1.33, talla:0.95, mira:'izq', nombre:"Compañero de cartas",
          poses:{
            habla:{ img:'img/c3_s_fig_jugador_habla.webp', ancho:489, alto:895, escala:0.995, dx:-0.0976 } },
          x:65.5, y:64.5, voltear:false, tapadoPor:null, apoyado:true,
          textos:["Chsss. Que me despista. Y me está desplumando.", "Esta mujer hace trampas. No puedo demostrarlo. ¿Usted es policía? Pues investigue."] }
      ]
    },
    notaria: {
      suelo: { x1:23, x2:30, y1:76, y2:92, escala1:0.495, escala2:0.61 },
      inspectora: { x:24, y:91, voltear:true },
      personas: {
        no_evaristo: { x:38.5, y:56, voltear:false, tapadoPor:{ y:38.4 }, prof:56 }
      },
      figurantes: []
    }
  }
};
