// SPRITES del caso 6 («La noche del balneario»). Generado por test/pers6/gen.py (colocación en test/pers6/tabla.py): editar allí.
// Formato y modelo de tamaños: el de js/sprites1.js. Todo sale de `suelo` (recta y1,escala1 - y2,escala2); `talla` = estatura respecto a la inspectora,
//   `cuerpo` (figurantes) = alto de pie / alto del dibujo, `prof` = `y` que da el tamaño cuando un mueble tapa los pies.
// Todos son de cuerpo entero; Remedios, Leonor, Rocío, Cipriano, Merche y el camarero los corta `tapadoPor` en el borde trasero de su mueble. En comisaría,
//   Hugo, Víctor y Leonor usan el mismo dibujo cortado en el borde de la mesa y con la cabeza a la altura de un sentado.
// Quién aparece y cuándo lo decide `si` en js/caso6.js. La inspectora e Inés reutilizan sprites y poses del caso 1.
window.SPRITES = window.SPRITES || {};
window.SPRITES.caso6 = {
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
    jimena: { img:'img/c6_s_jimena.webp', ancho:299, alto:900, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c6_s_jimena_habla.webp', ancho:312, alto:900, escala:1.0007, dx:-0.0235 },
        reaccion:{ img:'img/c6_s_jimena_reaccion.webp', ancho:287, alto:900, escala:1.0, dx:0.0298 } } },
    remedios: { img:'img/c6_s_remedios.webp', ancho:305, alto:900, talla:0.9, mira:'izq', poses:{
        habla:{ img:'img/c6_s_remedios_habla.webp', ancho:318, alto:896, escala:0.996, dx:-0.0012 },
        reaccion:{ img:'img/c6_s_remedios_reaccion.webp', ancho:273, alto:897, escala:0.9963, dx:-0.0603 } } },
    silvia: { img:'img/c6_s_silvia.webp', ancho:231, alto:900, talla:1.01, mira:'izq', poses:{
        habla:{ img:'img/c6_s_silvia_habla.webp', ancho:288, alto:895, escala:0.9949, dx:-0.1002 },
        reaccion:{ img:'img/c6_s_silvia_reaccion.webp', ancho:228, alto:899, escala:0.9987, dx:0.0504 } } },
    victor: { img:'img/c6_s_victor.webp', ancho:256, alto:900, talla:1.06, mira:'izq', poses:{
        habla:{ img:'img/c6_s_victor_habla.webp', ancho:296, alto:896, escala:0.996, dx:-0.0793 },
        reaccion:{ img:'img/c6_s_victor_reaccion.webp', ancho:310, alto:900, escala:1.0, dx:-0.0803 } } },
    leonor: { img:'img/c6_s_leonor.webp', ancho:255, alto:900, talla:1.03, mira:'izq', poses:{
        habla:{ img:'img/c6_s_leonor_habla.webp', ancho:317, alto:895, escala:0.9942, dx:-0.0743 },
        reaccion:{ img:'img/c6_s_leonor_reaccion.webp', ancho:256, alto:900, escala:1.0, dx:-0.0225 } } },
    cipriano: { img:'img/c6_s_cipriano.webp', ancho:276, alto:900, talla:1.0, mira:'izq', poses:{
        habla:{ img:'img/c6_s_cipriano_habla.webp', ancho:314, alto:898, escala:0.9976, dx:0.0246 },
        reaccion:{ img:'img/c6_s_cipriano_reaccion.webp', ancho:328, alto:899, escala:0.9987, dx:0.0054 } } },
    consuelo: { img:'img/c6_s_consuelo.webp', ancho:243, alto:900, talla:0.96, mira:'izq', poses:{
        habla:{ img:'img/c6_s_consuelo_habla.webp', ancho:319, alto:899, escala:0.9988, dx:-0.1082 },
        reaccion:{ img:'img/c6_s_consuelo_reaccion.webp', ancho:248, alto:900, escala:1.0, dx:0.0143 } } },
    rogelio: { img:'img/c6_s_rogelio.webp', ancho:313, alto:900, talla:1.02, mira:'izq', poses:{
        habla:{ img:'img/c6_s_rogelio_habla.webp', ancho:368, alto:900, escala:1.0, dx:-0.0889 },
        reaccion:{ img:'img/c6_s_rogelio_reaccion.webp', ancho:318, alto:900, escala:1.0, dx:-0.0303 } } },
    hilario: { img:'img/c6_s_hilario.webp', ancho:340, alto:900, talla:0.95, mira:'izq', poses:{
        habla:{ img:'img/c6_s_hilario_habla.webp', ancho:333, alto:899, escala:0.9988, dx:-0.0015 },
        reaccion:{ img:'img/c6_s_hilario_reaccion.webp', ancho:329, alto:900, escala:1.0, dx:-0.017 } } },
    rocio: { img:'img/c6_s_rocio.webp', ancho:252, alto:900, talla:0.99, mira:'izq', poses:{
        habla:{ img:'img/c6_s_rocio_habla.webp', ancho:249, alto:896, escala:0.9956, dx:-0.012 },
        reaccion:{ img:'img/c6_s_rocio_reaccion.webp', ancho:221, alto:900, escala:1.0, dx:0.0121 } } },
    merche: { img:'img/c6_s_merche.webp', ancho:326, alto:900, talla:1.05, mira:'izq', poses:{
        habla:{ img:'img/c6_s_merche_habla.webp', ancho:295, alto:900, escala:1.0, dx:-0.0685 },
        reaccion:{ img:'img/c6_s_merche_reaccion.webp', ancho:312, alto:900, escala:1.0, dx:-0.1073 } } },
    hugo: { img:'img/c6_s_hugo.webp', ancho:274, alto:900, talla:1.03, mira:'izq', poses:{
        habla:{ img:'img/c6_s_hugo_habla.webp', ancho:307, alto:898, escala:0.9974, dx:-0.0565 },
        reaccion:{ img:'img/c6_s_hugo_reaccion.webp', ancho:316, alto:896, escala:0.996, dx:-0.0095 } } }
  },
  lugares: {
    carretera: {
      suelo: { x1:30, x2:41, y1:73, y2:76.5, escala1:0.342, escala2:0.364 },
      inspectora: { x:40, y:76, voltear:true },
      personas: {
        ca_jimena: { x:64, y:72, voltear:false, tapadoPor:null }
      },
      figurantes: [
        { id:'fig_ciclista', img:'img/c6_s_fig_ciclista.webp', ancho:691, alto_px:900, cuerpo:1.0, talla:1.02, mira:'der', nombre:"Ciclista empapado",
          poses:{
            habla:{ img:'img/c6_s_fig_ciclista_habla.webp', ancho:697, alto:899, escala:0.9988, dx:0.0034 } },
          x:23, y:58, voltear:false, tapadoPor:null,
          textos:["No, no vi nada. Llevo una hora sin ver nada. Es la lluvia.", "Mi mujer me regaló la bici. Empiezo a sospechar de ella.", "¿Hay cafetería en el balneario? Dígame que sí."] }
      ]
    },
    vestibulo: {
      suelo: { x1:46, x2:46.8, y1:82, y2:92, escala1:0.434, escala2:0.49 },
      inspectora: { x:46.8, y:91, voltear:true },
      personas: {
        ve_remedios: { x:20.5, y:55.5, voltear:false, tapadoPor:{ y:45 }, prof:62 },
        ve_jimena: { x:67, y:73, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    galeria: {
      suelo: { x1:22, x2:54, y1:73, y2:92, escala1:0.425, escala2:0.56 },
      inspectora: { x:22, y:91, voltear:true },
      personas: {
        ga_victor: { x:65.5, y:62, voltear:false, tapadoPor:null },
        ga_victor2: { x:65.5, y:62, voltear:false, tapadoPor:null },
        ga_silvia: { x:38, y:68, voltear:false, tapadoPor:null }
      },
      figurantes: [
        { id:'fig_camarero', img:'img/c6_s_fig_camarero.webp', ancho:246, alto_px:900, cuerpo:1.0, talla:1.02, mira:'der', nombre:"Camarero agotado",
          poses:{
            habla:{ img:'img/c6_s_fig_camarero_habla.webp', ancho:246, alto:895, escala:0.9944, dx:-0.0002 } },
          x:47.5, y:47, voltear:false, tapadoPor:{ y:38.2 }, prof:45,
          textos:["Se apagó la luz y me senté. Es lo único que recuerdo. Fue precioso.", "El alcalde pidió dos postres. Eso sí lo puedo declarar.", "Si detiene a alguien, que sea a quien inventó las servilletas en forma de cisne."] }
      ]
    },
    consulta: {
      suelo: { x1:26, x2:75, y1:75, y2:92, escala1:0.475, escala2:0.57 },
      inspectora: { x:74, y:90, voltear:false },
      personas: {
        cs_leonor: { x:58, y:60, voltear:false, tapadoPor:{ y:43 }, prof:60 }
      },
      figurantes: []
    },
    gabinete: {
      suelo: { x1:68, x2:74, y1:74, y2:92, escala1:0.46, escala2:0.55 },
      inspectora: { x:71, y:90, voltear:false },
      personas: {},
      figurantes: []
    },
    cochera: {
      suelo: { x1:17, x2:30, y1:76, y2:93, escala1:0.43, escala2:0.52 },
      inspectora: { x:19, y:91, voltear:true },
      personas: {},
      figurantes: []
    },
    estudio: {
      suelo: { x1:68, x2:74, y1:86, y2:93, escala1:0.5, escala2:0.54 },
      inspectora: { x:72, y:92, voltear:false },
      personas: {},
      figurantes: [
        { id:'fig_vecina', img:'img/c6_s_fig_vecina.webp', ancho:365, alto_px:900, cuerpo:1.0, talla:0.95, mira:'izq', nombre:"Vecina con foto",
          poses:{
            habla:{ img:'img/c6_s_fig_vecina_habla.webp', ancho:391, alto:899, escala:0.9988, dx:0.0193 } },
          x:45, y:65, voltear:true, tapadoPor:null,
          textos:["Venía a que me quitara al cuñado de la foto. Nino hace milagros.", "Subía al balneario a pie todas las tardes. «Para las rodillas», decía. Ya ve usted.", "Aquí le dejo la foto. Para cuando vuelva. Porque vuelve."] }
      ]
    },
    cuarto_oscuro: {
      suelo: { x1:71, x2:76, y1:75, y2:92, escala1:0.46, escala2:0.55 },
      inspectora: { x:75, y:90, voltear:false },
      personas: {},
      figurantes: []
    },
    hospital: {
      suelo: { x1:36, x2:44, y1:84, y2:92, escala1:0.5, escala2:0.54 },
      inspectora: { x:42, y:90, voltear:true },
      personas: {
        ho_rocio: { x:53, y:44, voltear:false, tapadoPor:{ y:26.5 }, prof:55 }
      },
      figurantes: [
        { id:'fig_bata', img:'img/c6_s_fig_bata.webp', ancho:397, alto_px:900, cuerpo:1.0, talla:1.02, mira:'der', nombre:"Paciente paseando",
          poses:{
            habla:{ img:'img/c6_s_fig_bata_habla.webp', ancho:455, alto:894, escala:0.9929, dx:0.0749 } },
          x:16, y:83, voltear:false, tapadoPor:null,
          textos:["Este es Gotelio. Lo saco dos veces al día.", "Aquí por la noche se oye todo. Lástima que yo no oiga nada.", "¿Policía? Pues que alguien investigue el puré."] }
      ]
    },
    comisaria: {
      suelo: { x1:23, x2:26, y1:96, y2:98, escala1:0.624, escala2:0.636 },
      inspectora: { x:24.5, y:97.5, voltear:true },
      personas: {
        co_hugo: { x:50, y:92.5, voltear:false, tapadoPor:{ y:51 }, prof:92 },
        co_victor: { x:50, y:92.5, voltear:false, tapadoPor:{ y:51 }, prof:92 },
        co_leonor: { x:50, y:92.5, voltear:false, tapadoPor:{ y:51 }, prof:92 }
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
    archivo: {
      suelo: { x1:91.5, x2:92, y1:92, y2:97, escala1:0.49, escala2:0.51 },
      inspectora: { x:91.5, y:96.5, voltear:false },
      personas: {
        ar_cipriano: { x:47, y:62, voltear:false, tapadoPor:{ y:42.5 }, prof:66 }
      },
      figurantes: []
    },
    casa_consuelo: {
      suelo: { x1:33, x2:72, y1:74, y2:92, escala1:0.45, escala2:0.55 },
      inspectora: { x:41, y:90, voltear:true },
      personas: {
        cn_consuelo: { x:64, y:66, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    casa_rogelio: {
      suelo: { x1:13, x2:16, y1:90, y2:95, escala1:0.587, escala2:0.61 },
      inspectora: { x:14, y:94.5, voltear:true },
      personas: {
        cr_rogelio: { x:73, y:72, voltear:false, tapadoPor:null }
      },
      figurantes: []
    },
    paso_nivel: {
      suelo: { x1:56, x2:62, y1:76, y2:91, escala1:0.37, escala2:0.45 },
      inspectora: { x:56, y:89, voltear:false },
      personas: {
        pn_hilario: { x:35, y:71, voltear:true, tapadoPor:null }
      },
      figurantes: []
    },
    taller: {
      suelo: { x1:10, x2:13, y1:82, y2:94, escala1:0.5, escala2:0.56 },
      inspectora: { x:11, y:93, voltear:true },
      personas: {
        ta_merche: { x:91, y:75, voltear:false, tapadoPor:{ y:59 }, prof:75 },
        ta_hugo: { x:41, y:80, voltear:false, tapadoPor:null }
      },
      figurantes: []
    }
  }
};
