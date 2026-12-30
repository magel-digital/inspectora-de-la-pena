/* CASO 1 — «La escalera del anticuario»  (dueño: DIÁLOGOS)
   Formato: CONTRATO.md. Campos ampliados que usa este archivo:

   LÍNEAS (respuesta, saludo, lineas…): lista de cadenas de 160 caracteres como mucho.
   · 'INSP: …'            → la dice la Inspectora De la Peña (quitar el prefijo al pintar).
   · '(línea entera)'     → pensamiento u observación de la inspectora. Un '(gesto)' dentro de una línea es acotación del personaje.
   · '…'                  → silencio del personaje: conviene una pausa de medio segundo.

   VARIANTES (saludoVuelta, despedida, neutras, silencio.lineas, repetir): lista cuyas entradas son
     ['línea', 'línea']            → variante libre
     { si:'hecho', lineas:[…] }    → variante con condición
   Se usa la PRIMERA entrada con `si` que se cumpla; si no hay ninguna, una de las libres (sin repetir la última).
     const elige = (v) => typeof v === 'string' ? [v]
       : (v.find((x) => x.si && cumple(x.si)) || {}).lineas || alAzar(v.filter(Array.isArray));

   PERSONAS
   · saludo: líneas (solo la primera vez) · saludoVuelta, despedida, neutras: VARIANTES.
   · silencio (solo Julián): { si, lineas:VARIANTES } → si se cumple `si`, al enseñarle CUALQUIER prueba responde con esto.
   PREGUNTAS
   · texto: intención para la tira (≤ 28) · tema: grupo · unaVez:true: desaparece tras hacerla.
   · repetir: cadena (una línea) o VARIANTES → lo que se oye al volver a preguntar. No da hechos.
   · si:'preg:persona.pregunta' → repregunta; va justo detrás de su madre o de sus hermanas en la lista.
   · variantes:[{si, respuesta, da}] → como en alMostrar: la primera que cumpla sustituye a la respuesta base.
   alMostrar[pista].variantes=[{si, respuesta, da, desmiente}] · pistas[].da=[hechos] · hechos[].hora=null (va al tablero)
   · solucion.final[].arte (descripción de la viñeta).
   Comprobación: node test/guion_check.js */
(function () {
'use strict';

/* ───────────────────────── LUGARES ───────────────────────── */
const LUGARES = [
{
  id: 'calle', nombre: 'Calle de los Libreros', edificio: 'Casco viejo',
  descripcion: 'Lunes, diez de la mañana. Llueve. Un cordón policial en Antigüedades Valcárcel y una vecina que no se pierde nada.',
  arte: 'Calle peatonal empedrada de un casco viejo español, mañana lluviosa de noviembre, adoquines mojados con reflejos cálidos. CENTRO: fachada de una tienda de antigüedades de madera verde oscuro, con su puerta de cristal grande y entreabierta (salida) y, pegado a su IZQUIERDA, un escaparate iluminado con un caballito de cartón y porcelanas. IZQUIERDA, primer plano: puerta de una cafetería con toldo granate y luz cálida dentro. DERECHA, segundo plano: boca de un aparcamiento, arco de piedra oscuro con barrera a rayas rojas y blancas. ABAJO DERECHA, primer plano: coche patrulla blanco y azul aparcado, visto de costado. ARRIBA DERECHA, encima del arco: balcón de hierro con geranios, grande y vacío (ahí se superpondrá una vecina). Farola encendida a la izquierda de la tienda. Dejar libre el tramo de acera entre la puerta de la tienda y el coche patrulla (ahí va el agente). Sin rótulos legibles.',
  ambiente: ['lluvia', 'niebla', 'panoramica'], visibleSi: null,
  elementos: [
    { id: 'ca_puerta_tienda', tipo: 'salida', nombre: 'Entrar en la tienda', destino: 'tienda', si: null },
    { id: 'ca_puerta_cafe', tipo: 'salida', nombre: 'Café La Perla', destino: 'cafeteria', si: null },
    { id: 'ca_parking', tipo: 'salida', nombre: 'Aparcamiento', destino: 'parking', si: 'tique', bloqueado: 'El aparcamiento de al lado. De momento no se me ha perdido nada ahí dentro.' },
    { id: 'ca_patrulla', tipo: 'salida', nombre: 'Coche patrulla: ir a comisaría', destino: 'comisaria', si: null },
    { id: 'ca_nico', tipo: 'persona', nombre: 'Agente Nico Salas', persona: 'nico', si: null },
    { id: 'ca_virtudes', tipo: 'persona', nombre: 'Doña Virtudes, la vecina', persona: 'virtudes', si: null },
    { id: 'ca_escaparate', tipo: 'decorado', nombre: 'Escaparate', texto: 'Un caballito de cartón, porcelanas y ni un precio. Cuando no lo ponen, ya sabe una cómo es.' },
    { id: 'ca_farola', tipo: 'decorado', nombre: 'Farola', texto: 'Encendida a las diez de la mañana. En esta calle hasta la luz llega tarde.' }
  ]
},
{
  id: 'tienda', nombre: 'Sala de ventas', edificio: 'Antigüedades Valcárcel',
  descripcion: 'Cera y madera vieja. La caja, sin forzar; las vitrinas, intactas. Si alguien entró anoche, no vino a robar.',
  arte: 'Interior de tienda de antigüedades, techos altos con vigas, luz de mañana gris por la izquierda y lámparas ámbar. IZQUIERDA: puerta de cristal a la calle (salida) y junto a ella, a la altura de los ojos, un panel de alarma moderno, blanco, con pantallita encendida, bien visible. CENTRO-IZQUIERDA: gran reloj de pie de caoba con puerta de cristal y péndulo dorado. FONDO CENTRO: vano con cortina de terciopelo granate recogida que da a la trastienda (salida). FONDO DERECHA: escalera de obra con barandilla de madera que sube a una puerta cerrada en el altillo (salida). ABAJO CENTRO, primer plano: mostrador de madera con una bandeja de plata vacía y grande. DERECHA, media altura: espejo veneciano dorado en la pared. Dejar libre el primer plano DERECHA (ahí va una persona de pie).',
  ambiente: ['polvo', 'pendulo', 'lampara'], visibleSi: null,
  elementos: [
    { id: 'ti_puerta_calle', tipo: 'salida', nombre: 'Salir a la calle', destino: 'calle', si: null },
    { id: 'ti_cortina', tipo: 'salida', nombre: 'Trastienda', destino: 'trastienda', si: null },
    { id: 'ti_escalera_despacho', tipo: 'salida', nombre: 'Subir al despacho', destino: 'despacho', si: 'llave', bloqueado: 'El despacho de Ernesto. Cerrado con llave. Alguien guardará una copia por aquí abajo…' },
    { id: 'ti_reloj', tipo: 'pista', nombre: 'Reloj de pie', pista: 'llave', si: null },
    { id: 'ti_alarma', tipo: 'pista', nombre: 'Panel de la alarma', pista: 'registro_alarma', si: null },
    { id: 'ti_bandeja', tipo: 'pista', nombre: 'Bandeja del mostrador', pista: 'tique_restaurante', si: 'tomas_cena', bloqueado: 'Una bandeja de plata, vacía. Cuesta más de lo que pesa, y pesa mucho.' },
    { id: 'ti_tomas', tipo: 'persona', nombre: 'Tomás Rey', persona: 'tomas', si: null },
    { id: 'ti_espejo', tipo: 'decorado', nombre: 'Espejo veneciano', texto: 'Doscientos años de experiencia y ni pizca de tacto. Vaya cara de lunes.' }
  ]
},
{
  id: 'trastienda', nombre: 'Trastienda', edificio: 'Antigüedades Valcárcel',
  descripcion: 'Aquí encontraron a Ernesto, al pie de la escalera. «Se cayó», dicen todos. Demasiada gente de acuerdo para un lunes.',
  arte: 'Escena principal. Trastienda abarrotada pero ordenada, sin cuerpo, luz cálida de una lámpara de techo y ventanuco gris. CENTRO: escalera de mano de madera, alta, apoyada en una estantería alta; uno de sus peldaños, a media altura, está astillado y se ve la madera clara. ARRIBA CENTRO, donde llega la escalera: último estante con cajas y jarrones cubiertos de una capa de polvo gris uniforme. IZQUIERDA, media altura: otra estantería polvorienta con un candelabro de bronce grande de base cuadrada, llamativamente brillante. SUELO CENTRO, al pie de la escalera: tres marcadores policiales amarillos sin números sobre una alfombra. DERECHA, media altura: mesita redonda con mantel y dos tazas de té, una con marca de pintalabios rojo. ABAJO DERECHA, primer plano: cómoda baja con patas y, asomando por debajo, un papelito blanco. BORDE IZQUIERDO: vano con cortina granate hacia la tienda (salida). FONDO DERECHA: puerta de madera entornada con luz blanca, que da al taller (salida).',
  ambiente: ['polvo', 'lampara'], visibleSi: null,
  elementos: [
    { id: 'tr_puerta_tienda', tipo: 'salida', nombre: 'Volver a la tienda', destino: 'tienda', si: null },
    { id: 'tr_puerta_taller', tipo: 'salida', nombre: 'Taller de restauración', destino: 'taller', si: null },
    { id: 'tr_candelabro', tipo: 'pista', nombre: 'Candelabro', pista: 'candelabro', si: null },
    { id: 'tr_escalera', tipo: 'pista', nombre: 'Escalera de mano', pista: 'peldano', si: null },
    { id: 'tr_estante', tipo: 'pista', nombre: 'Estante de arriba', pista: 'estante', si: null },
    { id: 'tr_taza', tipo: 'pista', nombre: 'Mesita del té', pista: 'taza', si: null },
    { id: 'tr_comoda', tipo: 'pista', nombre: 'Debajo de la cómoda', pista: 'tique', si: null },
    { id: 'tr_marcadores', tipo: 'decorado', nombre: 'Donde cayó Ernesto', texto: 'Boca arriba y con las gafitas puestas. Se cae de una escalera y no se le mueven ni las gafas. Qué caída tan considerada.' }
  ]
},
{
  id: 'despacho', nombre: 'Despacho de Ernesto', edificio: 'Antigüedades Valcárcel',
  descripcion: 'La mesa, impecable. Los cajones, revueltos. Uno trabajaba aquí; otro vino a buscar algo.',
  arte: 'Despacho pequeño en un altillo con techo inclinado y vigas, lámpara de banquero verde encendida. CENTRO, primer plano: escritorio de madera con una agenda grande de cuero abierta, bien visible. IZQUIERDA: librería con una hilera de tomos iguales encuadernados en piel granate, y uno de ellos colocado del revés (lomo hacia dentro, se ven las hojas claras). DERECHA, pared: corcho con papeles y, en el centro, una carta grande desplegada sujeta con chincheta. ABAJO DERECHA: cajonera con los cajones abiertos y papeles revueltos por el suelo. FONDO CENTRO: ventana redonda que da a la calle, con lluvia. ABAJO IZQUIERDA: hueco de la escalera con barandilla (salida). ARRIBA, sobre el corcho: fotografía enmarcada en blanco y negro de una tienda antigua.',
  ambiente: ['lampara', 'polvo'], visibleSi: 'llave',
  elementos: [
    { id: 'de_bajar', tipo: 'salida', nombre: 'Bajar a la tienda', destino: 'tienda', si: null },
    { id: 'de_agenda', tipo: 'pista', nombre: 'Agenda', pista: 'agenda', si: null },
    { id: 'de_libreria', tipo: 'pista', nombre: 'Tomo del revés', pista: 'libro_cuentas', si: null },
    { id: 'de_corcho', tipo: 'pista', nombre: 'Carta en el corcho', pista: 'carta', si: null },
    { id: 'de_cajones', tipo: 'decorado', nombre: 'Cajones revueltos', texto: 'Buscaron con prisa y no lo encontraron: quien encuentra lo que busca deja de abrir cajones.' },
    { id: 'de_ventana', tipo: 'decorado', nombre: 'Ventana redonda', texto: 'Justo enfrente del café. Si aquí se enciende una luz de noche, allí se ve.' },
    { id: 'de_foto', tipo: 'decorado', nombre: 'Fotografía antigua', texto: 'Tres generaciones de Valcárcel ante la misma puerta. Y las tres con cara de no hacer descuentos.' }
  ]
},
{
  id: 'taller', nombre: 'Taller de restauración', edificio: 'Antigüedades Valcárcel',
  descripcion: 'Barniz, trementina y un ventanal. Carmen Lillo limpia un pincel que ya está limpio.',
  arte: 'Taller de restauración de cuadros, luminoso, gran ventanal al FONDO con patio y lluvia. CENTRO-IZQUIERDA: caballete con el retrato antiguo de una dama y, delante, una cámara de fotos negra sobre trípode, grande y con la pantallita encendida. DERECHA, media altura: estante con botes de barniz, pigmentos y latas, con un hueco vacío. ABAJO DERECHA: cubo metálico de basura con un paño manchado de gris asomando. ABAJO CENTRO, suelo de tablas con serrín: dos marcas rectangulares limpias junto a la pared, como si faltara una escalera. ARRIBA IZQUIERDA, pared: varios bodegones pequeños con limones, sin marco. BORDE IZQUIERDO: puerta de madera a la trastienda (salida). Dejar libre el CENTRO-DERECHA (ahí va una persona de pie).',
  ambiente: ['polvo', 'lluvia'], visibleSi: null,
  elementos: [
    { id: 'ta_puerta', tipo: 'salida', nombre: 'Volver a la trastienda', destino: 'trastienda', si: null },
    { id: 'ta_camara', tipo: 'pista', nombre: 'Cámara de fotos', pista: 'foto_carmen', si: null },
    { id: 'ta_cubo', tipo: 'pista', nombre: 'Cubo de la basura', pista: 'trapo', si: null },
    { id: 'ta_carmen', tipo: 'persona', nombre: 'Carmen Lillo', persona: 'carmen', si: null },
    { id: 'ta_marcas', tipo: 'decorado', nombre: 'Marcas en el serrín', texto: 'Dos marcas limpias en el serrín, del ancho de una escalera. Aquí vivía. Alguien la ha mudado.' },
    { id: 'ta_bodegones', tipo: 'decorado', nombre: 'Bodegones', texto: 'Limones, limones y más limones. Todos copias, todos estupendos. A mí se me pudren en el frutero.' },
    { id: 'ta_estante', tipo: 'decorado', nombre: 'Botes y barnices', texto: 'Los botes, alineados como en un desfile. Menos un hueco: falta el limpiametales.' }
  ]
},
{
  id: 'cafeteria', nombre: 'Café La Perla', edificio: 'Café La Perla',
  descripcion: 'Huele a café y las conversaciones se apagan al entrar yo. Junto a la ventana, la sobrina de Ernesto mira la tienda sin verla.',
  arte: 'Cafetería clásica española, cálida, azulejos y madera. IZQUIERDA: barra larga con cafetera cromada grande y humeante. FONDO CENTRO: gran ventanal por el que se ve, enfrente, la tienda verde de antigüedades y una ventana redonda en su altillo. DERECHA, primer plano: mesa de mármol con una silla vacía y un café (ahí irá sentada una mujer; dejar espacio sobre la silla). ABAJO IZQUIERDA, sobre la barra: periódico doblado, sin texto legible. FONDO DERECHA: puerta de cristal lateral que da a una avenida con luces de cine (salida). BORDE IZQUIERDO al fondo: puerta principal a la calle con campanilla (salida). Dejar libre el espacio detrás de la barra (ahí va la camarera).',
  ambiente: ['lampara', 'lluvia'], visibleSi: null,
  elementos: [
    { id: 'cf_puerta', tipo: 'salida', nombre: 'Salir a la calle', destino: 'calle', si: null },
    { id: 'cf_puerta_avenida', tipo: 'salida', nombre: 'Avenida: Cine Lumbreras', destino: 'cine', si: 'marta_cine', bloqueado: 'Da a la avenida, camino del cine. No estoy yo hoy para películas… salvo que alguien me dé un motivo.' },
    { id: 'cf_charo', tipo: 'persona', nombre: 'Charo, la camarera', persona: 'charo', si: null },
    { id: 'cf_marta', tipo: 'persona', nombre: 'Marta Valcárcel', persona: 'marta', si: null },
    { id: 'cf_cafetera', tipo: 'decorado', nombre: 'Cafetera', texto: 'Ruge como una locomotora. La de comisaría, en cambio, llora.' },
    { id: 'cf_ventanal', tipo: 'decorado', nombre: 'Ventanal', texto: 'Primera fila: la puerta de la tienda y la ventana redonda del despacho. Desde aquí no se escapa nada.' },
    { id: 'cf_periodico', tipo: 'decorado', nombre: 'Periódico', texto: 'Mi horóscopo: «Un día sin sobresaltos». Tomo nota de quién lo firma.' }
  ]
},
{
  id: 'parking', nombre: 'Garita del aparcamiento', edificio: 'Aparcamiento San Roque',
  descripcion: 'Una estufa, una radio bajita y un vigilante con un crucigrama. Aquí, todo el que entra o sale deja rastro.',
  arte: 'Interior de un aparcamiento cubierto antiguo, bóveda de ladrillo, fluorescentes y una luz cálida en la garita. CENTRO: garita acristalada con mostrador y, sobre él, un gran libro de registro abierto (sin texto legible). IZQUIERDA: barrera a rayas rojas y blancas y rampa de salida a la calle con luz de día (salida). ARRIBA DERECHA: cámara de seguridad grande sobre un soporte. DERECHA: columna con dos coches aparcados detrás. ABAJO CENTRO, en la repisa de la garita: radio antigua y, al lado, revista de crucigramas con un lápiz. Dejar libre el espacio a la DERECHA de la garita (ahí va el vigilante).',
  ambiente: ['neon', 'niebla'], visibleSi: 'tique',
  elementos: [
    { id: 'pk_salida', tipo: 'salida', nombre: 'Salir a la calle', destino: 'calle', si: null },
    { id: 'pk_registro', tipo: 'pista', nombre: 'Libro de registro', pista: 'registro_parking', si: null },
    { id: 'pk_eusebio', tipo: 'persona', nombre: 'Eusebio, el vigilante', persona: 'eusebio', si: null },
    { id: 'pk_camara', tipo: 'decorado', nombre: 'Cámara de seguridad', texto: 'Lee la matrícula al entrar y la imprime en el tique. La única del barrio que no opina.' },
    { id: 'pk_crucigrama', tipo: 'decorado', nombre: 'Crucigrama', texto: '«Seis letras: lo que siempre deja un culpable». Ha escrito RASTRO. Este hombre me cae bien.' },
    { id: 'pk_coches', tipo: 'decorado', nombre: 'Coches aparcados', texto: 'Una nota en el parabrisas: «Vuelvo en cinco minutos». Le ha salido musgo.' }
  ]
},
{
  id: 'cine', nombre: 'Vestíbulo del cine', edificio: 'Cine Lumbreras',
  descripcion: 'A diez minutos a pie de la tienda. Terciopelo gastado, palomitas y una taquillera en primer plano.',
  arte: 'Vestíbulo de cine de barrio de los años cincuenta, terciopelo rojo, dorados y bombillas. CENTRO: taquilla de madera y cristal con ventanilla redonda y, sobre su repisa, una hoja grande de planilla (sin texto legible). IZQUIERDA: puertas de cristal a la calle con luz de día (salida). DERECHA: máquina de palomitas roja y dorada. ARRIBA CENTRO y paredes: marcos con carteles de cine negro inventados, sin letras. ABAJO DERECHA, primer plano: sofá circular de terciopelo rojo, vacío. Dejar libre el espacio a la DERECHA de la taquilla (ahí va la taquillera).',
  ambiente: ['neon', 'polvo'], visibleSi: 'marta_cine',
  elementos: [
    { id: 'ci_salida', tipo: 'salida', nombre: 'Volver al café', destino: 'cafeteria', si: null },
    { id: 'ci_planilla', tipo: 'pista', nombre: 'Planilla de la taquilla', pista: 'entrada_cine', si: null },
    { id: 'ci_amparo', tipo: 'persona', nombre: 'Amparo, la taquillera', persona: 'amparo', si: null },
    { id: 'ci_palomitas', tipo: 'decorado', nombre: 'Máquina de palomitas', texto: 'Recién hechas. Estoy de servicio. Estoy de servicio. Estoy de servicio.' },
    { id: 'ci_carteles', tipo: 'decorado', nombre: 'Carteles', texto: 'En las películas, el culpable confiesa bajo la lluvia. En la vida real pide agua y un abogado.' },
    { id: 'ci_sofa', tipo: 'decorado', nombre: 'Sofá de terciopelo', texto: 'Desde la taquilla se ve entero. Quien se siente aquí tiene público.' }
  ]
},
{
  id: 'comisaria', nombre: 'Sala de interrogatorios', edificio: 'Comisaría',
  descripcion: 'Julián Ores ha venido a declarar sin que lo llame nadie. Tweed, bufanda y la historia aprendida de memoria.',
  arte: 'Sala de interrogatorios sobria, paredes verde grisáceo, lámpara colgante cálida. CENTRO, primer plano: mesa metálica con una grabadora antigua grande. FONDO CENTRO, detrás de la mesa: silla vacía con mucho espacio libre alrededor (ahí irá sentado el sospechoso). IZQUIERDA: espejo de observación rectangular grande. ARRIBA CENTRO-DERECHA: reloj de pared redondo. DERECHA: puerta con cristal esmerilado y luz blanca azulada hacia el laboratorio (salida). BORDE IZQUIERDO ABAJO: puerta gris entreabierta al exterior (salida). ABAJO DERECHA: máquina de café pequeña sobre un archivador.',
  ambiente: ['lampara', 'panoramica'], visibleSi: null,
  elementos: [
    { id: 'co_salida', tipo: 'salida', nombre: 'Volver a la calle de la tienda', destino: 'calle', si: null },
    { id: 'co_puerta_lab', tipo: 'salida', nombre: 'Laboratorio', destino: 'laboratorio', si: null },
    { id: 'co_julian', tipo: 'persona', nombre: 'Julián Ores', persona: 'julian', si: null },
    { id: 'co_grabadora', tipo: 'decorado', nombre: 'Grabadora', texto: 'No interrumpe, no juzga y no olvida. La compañera ideal. Que no me oiga Inés.' },
    { id: 'co_espejo', tipo: 'decorado', nombre: 'Espejo', texto: 'Todos saben que hay alguien detrás. Aun así, todos se arreglan el pelo.' },
    { id: 'co_cafe', tipo: 'decorado', nombre: 'Máquina de café', texto: 'Técnicamente, es café. Técnicamente.' }
  ]
},
{
  id: 'laboratorio', nombre: 'Laboratorio', edificio: 'Comisaría',
  descripcion: 'El reino de Inés Quiroga. Aquí está todo etiquetado, incluida la planta.',
  arte: 'Laboratorio forense moderno pero acogedor, luz blanca con lámpara cálida de mesa. CENTRO, primer plano: mesa blanca larga con un microscopio grande a la IZQUIERDA y una carpeta de informe cerrada, color crema, a la DERECHA. FONDO CENTRO: estanterías con frascos y cajas de pruebas. ARRIBA IZQUIERDA, pared: tablero blanco con fotos y un hilo rojo, sin texto. DERECHA, sobre un armario: planta frondosa en maceta con una etiqueta en blanco. BORDE IZQUIERDO: puerta con cristal esmerilado (salida). Dejar libre el espacio CENTRO-DERECHA detrás de la mesa (ahí va la técnica).',
  ambiente: ['neon', 'lampara'], visibleSi: null,
  elementos: [
    { id: 'la_salida', tipo: 'salida', nombre: 'Sala de interrogatorios', destino: 'comisaria', si: null },
    { id: 'la_informe', tipo: 'pista', nombre: 'Informe forense', pista: 'informe_forense', si: null },
    { id: 'la_ines', tipo: 'persona', nombre: 'Inés Quiroga', persona: 'tecnica', si: null },
    { id: 'la_microscopio', tipo: 'decorado', nombre: 'Microscopio', texto: 'Inés lo llama Ramón. Dice que es el único que mira las cosas dos veces.' },
    { id: 'la_tablero', tipo: 'decorado', nombre: 'Tablero', texto: 'Fotos unidas con hilo rojo. Inés admite que no sirve para nada, pero «viste mucho».' },
    { id: 'la_planta', tipo: 'decorado', nombre: 'Planta etiquetada', texto: '«No es una prueba. NO REGAR». Alguien la ha regado. Caso abierto.' }
  ]
}
];

/* ───────────────────────── PISTAS ───────────────────────── */
const PISTAS = [
{ id: 'candelabro', nombre: 'Candelabro de bronce', clave: true,
  descripcion: 'Pesado, de base cuadrada. Brilla como recién comprado en una estantería que nadie limpia desde hace meses. ¿Quién limpia un solo candelabro?',
  arte: 'Candelabro antiguo de bronce de un solo brazo, macizo, con base cuadrada de aristas marcadas, muy pulido y brillante, sobre un estante de madera cubierto de polvo gris.',
  analisis: { tipo: 'huella', revela: ['huella_julian'],
    informe: 'El luminol reacciona en una esquina de la base: hubo sangre y la limpiaron. Y debajo hay una huella parcial, marcada en el propio limpiametales. Quien la dejó es quien lo limpió: Julián Ores. Tanto frotar para acabar firmando. — Inés Quiroga' },
  datos: null },
{ id: 'peldano', nombre: 'Peldaño astillado', clave: true,
  descripcion: 'Un peldaño roto por el borde. La madera de la astilla es clara: la rotura es reciente. Enganchada en ella, una hebra de lana verde.',
  arte: 'Primer plano de un peldaño de escalera de madera vieja con el borde astillado, madera clara a la vista y una hebra de lana verde oscuro enganchada en la astilla.',
  analisis: { tipo: 'fibra', revela: ['fibra_julian'],
    informe: 'He comparado la hebra con la ropa de todos. No es del abrigo de Marta, ni del blazer de Tomás, ni del delantal de Carmen. Es lana verde de la bufanda de Julián Ores: mismo tinte, misma torsión. — Inés Quiroga' },
  datos: null },
{ id: 'estante', nombre: 'Polvo intacto', clave: false,
  descripcion: 'La escalera está colocada justo debajo de este estante, pero el polvo de arriba está entero. Ni un dedo, ni una marca. Ernesto no subió a coger nada.',
  arte: 'Estante alto de madera con cajas y jarrones antiguos cubiertos por una capa de polvo gris perfectamente uniforme, con el extremo de una escalera apoyado en el borde.',
  analisis: null, datos: null },
{ id: 'taza', nombre: 'Taza con pintalabios', clave: false,
  descripcion: 'Dos tazas de té. Una tiene una marca de pintalabios rojo. Ernesto tuvo visita ayer. La cuestión es a qué hora.',
  arte: 'Dos tazas de porcelana antigua con restos de té sobre un mantelito; una con marca clara de pintalabios rojo en el borde.',
  analisis: { tipo: 'informe', revela: ['taza_marta'],
    informe: 'El pintalabios es de Marta Valcárcel. Pero el té llevaba muchas horas seco: la merienda fue por la tarde, hacia las seis. Cuando murió Ernesto, estas tazas ya estaban frías. Como yo a estas horas. — Inés Quiroga' },
  datos: null },
{ id: 'tique', nombre: 'Tique de aparcamiento', clave: true, da: ['coche_entra'],
  descripcion: 'Estaba debajo de la cómoda, limpio y sin polvo: lleva ahí muy poco. Alguien que vino en coche lo perdió anoche.',
  arte: 'Tique de aparcamiento pequeño de papel blanco, algo doblado, en el suelo de madera bajo las patas de una cómoda antigua; sin texto legible.',
  analisis: null,
  datos: [['Aparcamiento', 'San Roque'], ['Fecha', 'Domingo'], ['Hora de entrada', '20:47'], ['Matrícula', '4718 KRN']] },
{ id: 'llave', nombre: 'Llave del despacho', clave: false,
  descripcion: 'Colgada dentro del reloj, detrás del péndulo. El escondite perfecto… que conocían todos los de la casa. Abre el despacho de arriba.',
  arte: 'Llave antigua de hierro colgada de un ganchito en el interior de un reloj de pie, junto al péndulo dorado.',
  analisis: null, datos: null },
{ id: 'registro_alarma', nombre: 'Registro de la alarma', clave: false, da: ['julian_sale', 'carmen_sale', 'puerta_abre', 'puerta_cierra'],
  descripcion: 'La alarma apunta quién sale con su código y cuándo se abre la puerta. A las 20:55 abrieron desde dentro: Ernesto dejó entrar a alguien.',
  arte: 'Panel de alarma doméstico blanco con teclado y pantallita iluminada, en una pared de madera antigua; pantalla sin texto legible.',
  analisis: null,
  datos: [['19:02', 'Salida — código de J. Ores'], ['20:03', 'Salida — código de C. Lillo'], ['20:55', 'Puerta abierta desde dentro'], ['21:46', 'Puerta cerrada de golpe'], ['Alarma', 'No se conectó en toda la noche']] },
{ id: 'tique_restaurante', nombre: 'Cuenta del restaurante', clave: false, da: ['tomas_paga'],
  descripcion: 'La cuenta que Tomás ha dejado en la bandeja con mucha ceremonia. El mesón está a 50 kilómetros.',
  arte: 'Cuenta de restaurante de papel sobre una bandeja de plata antigua, junto a una cartera de piel; sin texto legible.',
  analisis: null,
  datos: [['Mesón', 'El Zaguán'], ['Pueblo', 'Robledal del Monte, a 50 km'], ['Cubiertos', '2'], ['Hora de cobro', 'Domingo, 21:30'], ['Firma', 'T. Rey']] },
{ id: 'agenda', nombre: 'Agenda de Ernesto', clave: true,
  descripcion: 'Alguien arrancó la hoja del domingo. Se le olvidó pasar la página: el martes, Ernesto pensaba ir a comisaría.',
  arte: 'Agenda grande de cuero marrón abierta sobre un escritorio, con una hoja arrancada que deja un borde dentado, y una pluma al lado; sin texto legible.',
  analisis: null,
  datos: [['Domingo', '(hoja arrancada)'], ['Lunes', 'Cerrado. Llamar a Marta: decirle que SÍ'], ['Martes', '10:00 — Comisaría. Llevar el libro de cuentas']] },
{ id: 'libro_cuentas', nombre: 'Libro de cuentas', clave: true,
  descripcion: 'Escondido entre tomos iguales. Ernesto subrayó en rojo las ventas falsas: copias baratas cobradas como auténticas. Todas las vendió la misma persona.',
  arte: 'Libro de contabilidad antiguo encuadernado en piel granate, abierto, con columnas de anotaciones y varias líneas subrayadas en rojo; sin texto legible.',
  analisis: null,
  datos: [['Bodegón del limón', 'Copia: 300 € — Vendido a T. Rey: 4.800 €'], ['Reloj francés', 'Copia: 150 € — Vendido: 2.900 €'], ['Arqueta', 'Copia: 200 € — Vendida: 3.500 €'], ['Vendedor', 'J. O., en los tres casos'], ['Nota en rojo', '«¿Desde cuándo?»']] },
{ id: 'carta', nombre: 'Carta de Tomás Rey', clave: false,
  descripcion: 'Una carta furiosa de un cliente estafado. Amenaza a Ernesto. Pero, si se lee despacio, denuncia algo más: la tienda vende copias.',
  arte: 'Carta manuscrita con letra enérgica, clavada con chincheta en un corcho, con el sobre rasgado al lado; texto ilegible.',
  analisis: null,
  datos: [['De', 'Tomás Rey'], ['Dice', '«El Bodegón del limón es FALSO»'], ['Añade', '«Detrás lleva unas iniciales: C. L.»'], ['Amenaza', '«O me devuelve mi dinero o lo pagará caro»']] },
{ id: 'foto_carmen', nombre: 'Fotografía del taller', clave: false, da: ['foto_hecha'],
  descripcion: 'La última foto de la cámara: un cuadro en el caballete. Al fondo, contra la pared, la escalera de mano. Entera, sin astillas.',
  arte: 'Pantalla de una cámara de fotos que muestra el retrato antiguo de una dama en un caballete y, al fondo, una escalera de mano de madera intacta apoyada en la pared de un taller.',
  analisis: null,
  datos: [['Tomada', 'Domingo, 19:48'], ['En primer plano', 'Retrato de una dama'], ['Al fondo', 'La escalera, en el taller y entera']] },
{ id: 'trapo', nombre: 'Paño manchado', clave: false,
  descripcion: 'Un paño con limpiametales, tirado en el cubo del taller. El taller es de Carmen. Aunque la puerta no tiene llave.',
  arte: 'Paño de algodón arrugado con manchas grises de limpiametales dentro de un cubo metálico, con un bote de pulimento sin etiqueta al lado.',
  analisis: { tipo: 'informe', revela: ['trapo_sangre'],
    informe: 'Limpiametales y restos de sangre de Ernesto: con este paño se limpió el arma. Ojo: no hay barniz ni pintura, y en las manos de Carmen los hay siempre. No creo que lo usara ella. — Inés Quiroga' },
  datos: null },
{ id: 'registro_parking', nombre: 'Registro del aparcamiento', clave: true, da: ['coche_sale'],
  descripcion: 'La misma matrícula del tique. Al salir, el conductor había perdido el papel y tuvo que firmar un impreso. Con su nombre.',
  arte: 'Libro de registro grande y gastado, abierto, con un impreso firmado sujeto con un clip y un bolígrafo atado con cordel; texto ilegible.',
  analisis: null,
  datos: [['Matrícula', '4718 KRN'], ['Entrada', 'Domingo, 20:47'], ['Salida', 'Domingo, 21:52'], ['Incidencia', 'Tique perdido. Paga el día entero'], ['Firma', 'Julián Ores']] },
{ id: 'entrada_cine', nombre: 'Planilla del cine', clave: false, da: ['marta_entra_cine'],
  descripcion: 'La hoja de la sesión de noche del domingo. Una butaca apuntada a nombre de Marta.',
  arte: 'Hoja de planilla de butacas de un cine antiguo sobre una repisa de madera, con un taco de entradas rojas; sin texto legible.',
  analisis: null,
  datos: [['Sesión', 'Domingo, de 20:00 a 22:30'], ['Reserva', 'M. Valcárcel'], ['Butaca', 'Fila 7, butaca 12'], ['Entrada recogida', '19:55']] },
{ id: 'informe_forense', nombre: 'Informe forense', clave: false, da: ['muerte'],
  descripcion: 'Ernesto no murió de una caída. El golpe lo dio un objeto pesado con una base cuadrada. Esto es un homicidio.',
  arte: 'Carpeta de informe forense color crema, abierta, con un dibujo esquemático a lápiz de una marca cuadrada y una regla; sin texto legible, sin sangre.',
  analisis: null,
  datos: [['Hora de la muerte', 'Entre las 21:00 y las 22:00'], ['Causa', 'Un solo golpe en la cabeza'], ['Forma de la herida', 'Esquina recta: objeto de base cuadrada'], ['Otras lesiones', 'Ninguna. Nadie cae sin un moratón'], ['Firma', 'Inés Quiroga']] }
];

/* ───────────────────────── PERSONAS ───────────────────────── */
const PERSONAS = [
{ id: 'julian', nombre: 'Julián Ores', rol: 'Socio de la tienda', edad: 57, sospechoso: true, retrato: 'julian',
  arte: 'Retrato ya hecho: cincuenta y tantos, pelo gris peinado hacia atrás, bigote, chaqueta de tweed, bufanda de lana verde oscuro.' },
{ id: 'marta', nombre: 'Marta Valcárcel', rol: 'Sobrina y heredera', edad: 34, sospechoso: true, retrato: 'marta',
  arte: 'Retrato ya hecho: treinta y tantos, melena castaña oscura, pintalabios rojo, abrigo burdeos.' },
{ id: 'carmen', nombre: 'Carmen Lillo', rol: 'Restauradora', edad: 48, sospechoso: true, retrato: 'carmen',
  arte: 'Retrato ya hecho: cuarenta y muchos, pelo caoba canoso recogido, gafas redondas, delantal gris manchado de pintura.' },
{ id: 'tomas', nombre: 'Tomás Rey', rol: 'Coleccionista', edad: 66, sospechoso: true, retrato: 'tomas',
  arte: 'Retrato ya hecho: sesenta y tantos, corpulento, calvo, barba blanca, blazer azul marino con pañuelo de seda.' },
{ id: 'ernesto', nombre: 'Ernesto Valcárcel', rol: 'La víctima', edad: 62, sospechoso: false, retrato: 'ernesto',
  arte: 'Retrato ya hecho: pelo blanco fino, gafitas redondas, rebeca marrón, pajarita.' },
{ id: 'nico', nombre: 'Agente Nico Salas', rol: 'Policía de guardia', edad: 25, sospechoso: false, retrato: 'nico',
  arte: 'Agente de policía joven, 25 años, delgado, cara de buena persona, orejas algo despegadas, pelo castaño muy corto, uniforme azul marino español sin insignias legibles y chubasquero mojado; expresión entusiasta y algo nerviosa.' },
{ id: 'virtudes', nombre: 'Doña Virtudes Pardo', rol: 'Vecina del primero', edad: 81, sospechoso: false, retrato: 'virtudes',
  arte: 'Señora de 81 años, menuda, pelo blanco cardado con ondas, bata de flores azules y toquilla de punto lila, pendientes de perla, mirada vivísima y pícara; un gato gris atigrado y gordo en brazos. Medio cuerpo, para asomarla a un balcón.' },
{ id: 'charo', nombre: 'Charo Benítez', rol: 'Camarera del Café La Perla', edad: 52, sospechoso: false, retrato: 'charo',
  arte: 'Mujer de 52 años, robusta y risueña, pelo rubio teñido en coleta alta, aros dorados, camisa blanca remangada, mandil negro y paño al hombro; una ceja levantada, brazos en jarras.' },
{ id: 'eusebio', nombre: 'Eusebio Cano', rol: 'Vigilante del aparcamiento', edad: 63, sospechoso: false, retrato: 'eusebio',
  arte: 'Hombre de 63 años, flaco y alto, cara larga y arrugada, gorra de plato gris, cejas pobladas, sin barba ni bigote, jersey de pico azul sobre camisa y chaquetón de vigilante sin letras, lápiz en la oreja; gesto parsimonioso.' },
{ id: 'amparo', nombre: 'Amparo Luján', rol: 'Taquillera del cine', edad: 68, sospechoso: false, retrato: 'amparo',
  arte: 'Mujer de 68 años, elegante a la antigua, pelo negro teñido en moño alto, ojos muy maquillados, collar de cuentas ámbar, chaqueta de uniforme granate con botones dorados; pose de estrella de cine retirada.' },
{ id: 'tecnica', nombre: 'Inés Quiroga', rol: 'Técnica forense', edad: 41, sospechoso: false, retrato: 'tecnica',
  arte: 'Mujer de 41 años, piel morena, pelo negro corto y rizado, sin gafas puestas (gafas de laboratorio subidas en la cabeza), bata blanca abierta sobre jersey mostaza, guantes azules; media sonrisa irónica, mirada inteligente.' }
];

/* ───────────────────────── VIÑETAS DEL FINAL ───────────────────────── */
const VINETAS = {
  final1: 'Noche. Trastienda con luz de lámpara. Un anticuario de pelo blanco, rebeca marrón y pajarita, de pie junto a una mesa, pone la mano sobre un libro de cuentas granate y mira serio a un hombre de espaldas en primer plano (pelo gris peinado hacia atrás, tweed y bufanda verde oscuro). Tensión, sin violencia.',
  final2: 'Penumbra. Silueta de un hombre con bufanda, de espaldas, con el brazo en alto recortado contra una pared con la luz cálida de una lámpara; en la pared, la sombra de un candelabro de base cuadrada. No se ve a la víctima ni sangre.',
  final3: 'Noche. El mismo hombre, de espaldas, apoya una escalera de mano de madera en una estantería alta de la trastienda; la punta de su bufanda verde se engancha en un peldaño. A la izquierda, un candelabro de bronce reluciente en una estantería polvorienta. No se ve ningún cuerpo.',
  final4: 'Noche lluviosa en la salida de un aparcamiento de bóveda de ladrillo. El hombre de tweed y bufanda verde, de espaldas, firma un papel en la ventanilla iluminada de la garita, con su coche oscuro detrás ante la barrera; al otro lado del cristal, la silueta de un vigilante con gorra.'
};

/* ───────────────────────── HECHOS ───────────────────────── */
/* hora = domingo por la tarde-noche; null = hecho sin hora (tablero) */
const HECHOS = [
  { id: 'merienda', hora: '17:30', texto: 'Marta merienda con su tío en la trastienda.' },
  { id: 'marta_sale', hora: '18:15', texto: 'Marta se va de la tienda. Charo la ve salir llorando.' },
  { id: 'julian_sale', hora: '19:02', texto: 'Julián sale de la tienda con su código de alarma.' },
  { id: 'foto_hecha', hora: '19:48', texto: 'Carmen fotografía un cuadro. La escalera está en su taller, entera.' },
  { id: 'marta_entra_cine', hora: '19:55', texto: 'Marta recoge su entrada en el Cine Lumbreras.' },
  { id: 'carmen_sale', hora: '20:03', texto: 'Carmen sale de la tienda con su código de alarma.' },
  { id: 'coche_entra', hora: '20:47', texto: 'Entra en el aparcamiento el coche 4718 KRN.' },
  { id: 'puerta_abre', hora: '20:55', texto: 'Abren la puerta de la tienda desde dentro.' },
  { id: 'charo_visita', hora: '20:56', texto: 'Charo ve a Ernesto recibir a un hombre con paraguas, sin sorpresa.' },
  { id: 'muerte', hora: '21:00', texto: 'Entre las 21:00 y las 22:00 muere Ernesto, según el informe forense.' },
  { id: 'marta_vestibulo', hora: '21:10', texto: 'Marta habla por teléfono en el vestíbulo del cine, a la vista de Amparo.' },
  { id: 'golpe', hora: '21:20', texto: 'Doña Virtudes oye un golpe seco en la trastienda.' },
  { id: 'luz_despacho', hora: '21:25', texto: 'Charo ve luz en el despacho de arriba.' },
  { id: 'tomas_paga', hora: '21:30', texto: 'Tomás paga la cena a 50 km de la tienda.' },
  { id: 'arrastre', hora: '21:35', texto: 'Doña Virtudes oye arrastrar algo de madera.' },
  { id: 'puerta_cierra', hora: '21:46', texto: 'La puerta de la tienda se cierra de golpe.' },
  { id: 'coche_sale', hora: '21:52', texto: 'El coche 4718 KRN sale del aparcamiento. Firma Julián Ores.' },
  { id: 'llamada_julian', hora: '22:15', texto: 'Julián llama a Marta preguntando por su tío. Ella está en el cine.' },
  { id: 'marta_sale_cine', hora: '22:30', texto: 'Acaba la película. Amparo ve salir a Marta.' },

  { id: 'hallazgo', hora: null, texto: 'Carmen encontró a Ernesto el lunes a las 8:30, al pie de la escalera.' },
  { id: 'julian_dice_casa', hora: null, texto: 'Julián declara que se fue a las 19:00, no volvió y no tocó el coche.' },
  { id: 'marta_cine', hora: null, texto: 'Marta dice que estuvo en el Cine Lumbreras de 20:00 a 22:30.' },
  { id: 'tomas_cena', hora: null, texto: 'Tomás dice que cenaba en Robledal del Monte, a 50 km.' },
  { id: 'carmen_dice_1830', hora: null, texto: 'Carmen declara que se fue a las 18:30.' },
  { id: 'carmen_verdad', hora: null, texto: 'Carmen admite que mintió: se quedó hasta las 20:03 fotografiando un cuadro sin permiso.' },
  { id: 'ernesto_cita', hora: null, texto: 'Ernesto seguía vivo a las 20:03 y esperaba a alguien a las nueve «para hablar de las cuentas».' },
  { id: 'carmen_escalera', hora: null, texto: 'La escalera se quedó en el taller, entera. Alguien la movió después de las 20:03.' },
  { id: 'carmen_copias', hora: null, texto: 'Carmen pintaba copias por encargo de Julián, firmadas detrás con «C. L.». No sabía que las vendía como auténticas.' },
  { id: 'vertigo', hora: null, texto: 'Ernesto tenía vértigo: jamás subía a una escalera de mano.' },
  { id: 'marta_deudas', hora: null, texto: 'Marta debe tres meses de alquiler y pidió dinero a su tío.' },
  { id: 'marta_perdon', hora: null, texto: 'Ernesto había decidido ayudar a Marta. Ella no lo sabía.' },
  { id: 'tomas_vendedor', hora: null, texto: 'A Tomás siempre le vendió Julián. Ernesto no sabía nada del bodegón.' },
  { id: 'tomas_secreto', hora: null, texto: 'Tomás cenaba con otro comprador: quería colocarle el cuadro falso.' },
  { id: 'eusebio_olor', hora: null, texto: 'Al salir, el conductor olía a limpiametales y llevaba la bufanda enganchada.' },
  { id: 'julian_volvio', hora: null, texto: 'Julián cambia su versión: volvió «a por unos papeles» y dice que Ernesto ya estaba muerto.' },
  { id: 'julian_lapsus', hora: null, texto: 'A Julián se le escapa que Ernesto le abrió la puerta. Entonces, estaba vivo.' },
  { id: 'julian_acusa_carmen', hora: null, texto: 'Julián intenta cargar las falsificaciones a Carmen.' },
  { id: 'julian_derrumbe', hora: null, texto: 'Ante su huella en el candelabro, Julián se derrumba y pide un abogado.' },
  { id: 'huella_julian', hora: null, texto: 'La huella del candelabro es de Julián. La dejó al limpiarlo.' },
  { id: 'fibra_julian', hora: null, texto: 'La hebra del peldaño es de la bufanda de Julián.' },
  { id: 'taza_marta', hora: null, texto: 'El pintalabios es de Marta, pero de la merienda, no de la noche.' },
  { id: 'trapo_sangre', hora: null, texto: 'Con el paño del taller limpiaron el arma. No parece que fuera Carmen.' }
];

/* ───────────────────────── DIÁLOGOS ───────────────────────── */
const DIALOGOS = {
julian: {
  ficha: 'Veintidós años de socio de Ernesto. Lleva las ventas y el trato con los clientes. Educado, puntual y siempre bien abrigado.',
  coartada: 'Dice que salió a las 19:00, cenó solo en casa y no volvió.',
  saludo: [
    'INSP: ¿Señor Ores? Inspectora De la Peña. Me dicen que ha venido usted por su propio pie.',
    'Faltaría más. Julián, se lo ruego. He pensado que les ahorraba el viaje.',
    'Perdone que no me quite la bufanda. Soy muy friolero. De toda la vida.',
    '(Aquí dentro estamos a veinticinco grados.)'
  ],
  saludoVuelta: [
    { si: 'julian_derrumbe', lineas: ['INSP: El abogado viene de camino, Julián.', 'Gracias. (Tiene la bufanda doblada encima de la mesa. No la toca.)'] },
    { si: 'julian_lapsus', lineas: ['INSP: Seguimos, señor Ores.', 'Yo no quiero hablar más de puertas, si no le importa.', 'INSP: Pues hablemos de otra cosa.'] },
    { si: 'julian_volvio', lineas: ['Inspectora. Lo de antes… Yo no soy un mentiroso. Me asusté, nada más.', 'INSP: Pues ahora que ya se ha asustado, vamos a hablar tranquilos.'] },
    ['Inspectora. Usted dirá. Tengo toda la mañana.', 'INSP: Qué suerte. Yo también.'],
    ['¿Se sabe ya algo? Pobre Ernesto…', 'INSP: Algo se va sabiendo. Poquito a poco.'],
    ['Aquí sigo. Me han ofrecido un café de esa máquina.', 'INSP: Le acompaño en el sentimiento.']
  ],
  despedida: [
    { si: 'julian_derrumbe', lineas: ['INSP: Beba un poco de agua, Julián.', '…'] },
    { si: 'julian_volvio', lineas: ['¿Puedo irme ya a casa?', 'INSP: Todavía no. Póngase cómodo. Y si tiene calor, quítese la bufanda.'] },
    ['INSP: No se me vaya muy lejos.', '¿Yo? Dios me libre, inspectora. Aquí me tiene.'],
    ['INSP: De momento, nada más.', 'Para lo que necesite. Con mucho gusto.', '(«De momento» no le ha hecho ninguna gracia.)']
  ],
  silencio: { si: 'julian_derrumbe', lineas: [
    ['(Aparta la vista.) Ya le he pedido un abogado, inspectora.'],
    ['INSP: ¿Quiere decirme algo de esto?', '…', '(No. Ya no quiere decir nada de nada.)']
  ] },
  preguntas: [
    { id: 'ju_noche', tema: 'Anoche', texto: 'Su coartada', si: null, da: ['julian_dice_casa', 'julian_sale'],
      respuesta: [
        'INSP: Cuénteme su domingo, Julián. Desde que cerró hasta que se acostó.',
        'Poca cosa. Salí a las siete, como siempre. Cené solo, vi un rato la televisión y a la cama.',
        'INSP: ¿Y no volvió a salir? ¿Ni a por pan?',
        'Ni a por pan, inspectora. Y el coche, los domingos, ni lo toco.',
        '(Yo no le he preguntado por el coche.)'
      ],
      variantes: [{ si: 'julian_volvio', da: ['julian_dice_casa', 'julian_sale'], respuesta: [
        'INSP: Volvamos al principio. ¿Qué declaró usted al llegar aquí?',
        'Que salí a las siete, que cené en casa y que… que no volví. Ni toqué el coche.',
        'INSP: Tres cosas. Solo la primera era verdad.',
        '(Asiente sin mirarme.) Sí, señora.'
      ] }],
      repetir: [
        { si: 'julian_volvio', lineas: ['Me fui a las siete. Eso sí es verdad, inspectora. Lo demás… ya lo sabe.'] },
        ['Ya se lo he dicho, inspectora: a las siete, a casa. Y el coche, ni tocarlo.']
      ] },
    { id: 'ju_llamada', tema: 'Anoche', texto: 'La llamada a Marta', si: 'llamada_julian !julian_derrumbe', da: [],
      respuesta: [
        'INSP: Anoche, a las diez y cuarto, llamó usted a Marta.',
        'Ernesto no me cogía el teléfono y me preocupé. Es natural, ¿no?',
        'INSP: Naturalísimo. ¿Y a quién más llamó?',
        'A… a nadie más. Tampoco quería molestar.',
        '(Tan preocupado, y se fue a dormir tan tranquilo.)'
      ],
      repetir: 'Me preocupé, inspectora. No le busque más vueltas a una llamada.' },
    { id: 'ju_minutos', tema: 'Anoche', texto: 'Una hora larga', si: 'julian_volvio registro_parking !julian_derrumbe', da: [],
      respuesta: [
        'INSP: Aparcó a las 20:47 y salió a las 21:52. ¿En qué se le fue una hora?',
        'Di un paseo. Entré sobre las nueve y media, lo vi allí y me quedé… paralizado.',
        'INSP: Un paseo. En noviembre, de noche y lloviendo.',
        'Llevaba paraguas.',
        '(Más de media hora de paseo. Me duele la rodilla solo de pensarlo.)'
      ],
      repetir: 'Paseaba, inspectora. Hay gente que pasea.' },
    { id: 'ju_ernesto', tema: 'Ernesto', texto: 'Ernesto y usted', si: '!julian_derrumbe', da: [],
      respuesta: [
        'INSP: Veintidós años de socios. Eso es más que muchos matrimonios.',
        'Y con menos discusiones. Él entendía de objetos y yo, de clientes. Ni un sí ni un no.',
        'INSP: ¿Ni uno? Yo discuto con mi compañera del laboratorio por la temperatura del aire.',
        'Bueno… Lo normal. Cosas de la tienda. Nada, vamos.'
      ],
      repetir: 'Como hermanos, inspectora. Ya se lo he dicho.' },
    { id: 'ju_otros', tema: 'Los demás', texto: '¿Tenía enemigos?', si: 'preg:julian.ju_ernesto !julian_derrumbe', da: [],
      respuesta: [
        'INSP: Usted no discutía con él. ¿Y los demás?',
        'No me gusta señalar, inspectora.',
        'INSP: Haga un esfuerzo.',
        'Tomás Rey le escribió una carta amenazándolo. Y Marta, la sobrina, lo hereda todo.',
        'Ayer salió de la tienda llorando. Yo solo lo comento.',
        '(Para no gustarle señalar, le faltan dedos.)'
      ],
      repetir: 'La carta de don Tomás y el disgusto de Marta. Yo de ahí no paso.' },
    { id: 'ju_accidente', tema: 'Ernesto', texto: '¿Qué cree que pasó?', si: '!julian_derrumbe', da: [],
      respuesta: [
        'INSP: Usted conocía esa trastienda como nadie. ¿Qué cree que pasó?',
        'Se subiría a por alguna caja y perdió pie. Mil veces le dije: «Ernesto, avísame a mí».',
        'INSP: ¿Mil?',
        'Es un decir. Una tontería, inspectora. Una tontería y una desgracia.'
      ],
      repetir: 'Una caída. ¿Qué otra cosa iba a ser?' },
    { id: 'ju_vertigo', tema: 'Ernesto', texto: '¿Y el vértigo?', si: 'vertigo preg:julian.ju_accidente !julian_derrumbe', da: [],
      respuesta: [
        'INSP: Mil veces le dijo que le avisara. Pero Ernesto tenía vértigo: no se subía nunca.',
        'Bueno… vértigo, vértigo… Él exageraba mucho. Alguna vez subiría, digo yo.',
        'INSP: ¿Usted lo vio?',
        '¿Yo? Verlo, lo que se dice verlo… no.',
        '(Se ajusta la bufanda. Otra vez.)'
      ],
      repetir: 'No sé qué decirle. Alguna vez tenía que ser la primera.' },
    { id: 'ju_puerta', tema: 'Las pruebas', texto: '¿Quién le abrió?', si: 'julian_volvio registro_alarma', da: ['julian_lapsus'],
      respuesta: [
        'INSP: La alarma apuntó que abrieron a las 20:55. Desde dentro. ¿Quién le abrió?',
        'Ernesto, quién si no…',
        'INSP: Ernesto.',
        '…',
        'No. Quiero decir… que estaría abierta. Me he confundido. Con los nervios, uno…',
        '(No se ha confundido. Los muertos no abren puertas.)'
      ],
      variantes: [{ si: 'julian_derrumbe', da: ['julian_lapsus'], respuesta: [
        'INSP: Solo una cosa más. A las 20:55, ¿quién le abrió la puerta?',
        '(Tarda.) Él. Me abrió antes de que llamara. Y me dijo que pasara, que me iba a mojar.',
        '(Entonces estaba vivo. Y le sostuvo la puerta.)'
      ] }],
      repetir: [
        { si: 'julian_derrumbe', lineas: ['Me abrió él. No me haga repetirlo, por favor.'] },
        ['Estaba abierta. Le digo que estaba abierta.', '(Cada vez lo dice más bajito.)']
      ] },
    { id: 'ju_escalera', tema: 'Las pruebas', texto: 'La escalera', si: 'julian_volvio carmen_escalera lab:peldano !julian_derrumbe', da: [],
      respuesta: [
        'INSP: La escalera estaba en el taller. Alguien la llevó junto a Ernesto. Y en un peldaño hay lana de su bufanda.',
        'Yo no la moví. Me agacharía a ver cómo estaba y… se me engancharía.',
        'INSP: Ese peldaño me llega a mí al pecho, Julián.',
        '…',
        'Pues entonces no lo sé. No lo sé, inspectora.',
        '(Nadie se agacha hacia arriba.)'
      ],
      repetir: 'No me acuerdo de ninguna escalera. Me acuerdo de él.' },
    { id: 'ju_huella', tema: 'Las pruebas', texto: 'Su huella', si: 'julian_volvio lab:candelabro', da: ['julian_derrumbe'],
      respuesta: [
        'INSP: Limpió usted muy bien el candelabro, Julián. Pero dejó la huella en el propio limpiametales.',
        '…',
        'Veintidós años, inspectora. Veintidós. Y me iba a llevar a comisaría como a un ratero.',
        'INSP: ¿Y no podían haberlo hablado?',
        'Si yo solo quería eso. Que me escuchara. (Se quita la bufanda. La dobla muy despacio.)',
        'INSP: Tómese su tiempo.',
        'No. Ya no. Quiero un abogado, por favor.'
      ],
      variantes: [{ si: 'julian_derrumbe', da: ['julian_derrumbe'], respuesta: [
        'INSP: La huella del candelabro es suya. Lo sabemos los dos.',
        'Froté y froté. Quería que quedara como antes. Todo como antes.',
        '(Eso no hay limpiametales que lo arregle.)'
      ] }],
      repetir: 'No tengo nada más que decir. De verdad que no.' }
  ],
  alMostrar: {
    tique: { da: ['julian_volvio'], desmiente: 'ju_noche',
      respuesta: [
        'INSP: Es de anoche. Estaba debajo de la cómoda, en la trastienda. ¿Me lee usted la matrícula?',
        'Cuatro, siete, uno… (Traga saliva.)',
        '…',
        'Está bien. Volví. A por unos papeles, sobre las nueve y media. Ernesto ya estaba en el suelo. Muerto.',
        'INSP: Y no llamó a nadie.',
        'Me asusté y me marché. Fui un cobarde, inspectora. Pero nada más que eso.'
      ],
      variantes: [
        { si: 'julian_volvio', respuesta: ['INSP: El tique que perdió usted. Le salió caro.', 'Ya le he reconocido que volví. ¿Qué más quiere que le diga?', '(Todo. Quiero que me diga todo.)'], da: [] },
        { si: 'julian_dice_casa', da: ['julian_volvio'], desmiente: 'ju_noche', respuesta: [
          'INSP: «Los domingos el coche ni lo toco». ¿Me lee usted esta matrícula?',
          'Cuatro, siete, uno… (Traga saliva.)',
          '…',
          'Está bien. Volví. A por unos papeles, sobre las nueve y media. Ernesto ya estaba en el suelo. Muerto.',
          'INSP: Y no llamó a nadie.',
          'Me asusté y me marché. Fui un cobarde, inspectora. Pero nada más que eso.'
        ] }
      ] },
    registro_parking: { da: ['julian_volvio'], desmiente: 'ju_noche',
      respuesta: [
        'INSP: Bonita firma. Un poco temblona. ¿Es suya?',
        '(Se queda mirando su propio nombre.) Sí. Es mía.',
        'Volví a por unos papeles y lo encontré ya muerto. Me asusté.',
        'INSP: Para pagar el aparcamiento no se asustó.',
        'Debí llamar a alguien. Me fui a casa. No sabe usted lo que me avergüenza.'
      ],
      variantes: [{ si: 'julian_volvio', respuesta: [
        'INSP: Salió a las 21:52, y con prisa. Pagó el día entero.',
        'Había perdido el tique. ¿Qué iba a hacer?',
        'INSP: Acordarse de dónde lo perdió, por ejemplo.',
        '(Eso sí que le ha dolido.)'
      ], da: [] }] },
    candelabro: { da: [],
      respuesta: [
        'INSP: ¿Qué me dice de este candelabro?',
        'Bronce, siglo diecinueve. Buena pieza. Mis huellas estarán ahí y en todas partes: es mi tienda.',
        '(Yo de huellas no he dicho ni media palabra.)'
      ],
      variantes: [
        { si: 'lab:candelabro julian_volvio', da: ['julian_derrumbe'], respuesta: [
          'INSP: Mírelo bien, Julián. Es lo único limpio de toda la trastienda. Y la huella es suya.',
          '…',
          'Me iba a denunciar. Después de veintidós años.',
          'INSP: ¿Se lo dijo él?',
          'Tan tranquilo. Con la mano encima del libro. Yo solo quería que me escuchara… (Se quita la bufanda y la dobla.)',
          'Quiero un abogado, por favor.'
        ] },
        { si: 'lab:candelabro', da: [], respuesta: [
          'INSP: Aquí hay una huella suya.',
          '¿Mía? Lo limpiaría yo cualquier día. Anoche, imposible: a esas horas yo no estaba en la tienda.',
          '(Se agarra a que no volvió. Hay que quitarle eso primero.)'
        ] }
      ] },
    peldano: { respuesta: [
      'INSP: ¿Ve esta hebra? Lana verde.',
      'Esa escalera la uso a diario. Me engancharía cualquier día, qué sé yo.',
      'INSP: La astilla es de ahora mismo. La madera está todavía clara.',
      'Pues… la semana pasada, entonces.'
    ], da: [] },
    estante: { respuesta: [
      'INSP: El polvo de arriba está sin tocar. Ernesto no llegó a coger nada.',
      '¿Polvo? Pues… se caería antes de llegar.',
      'INSP: ¿Y a qué subía?',
      'No lo sé, inspectora. Yo no puedo saberlo todo.'
    ], da: [] },
    taza: { respuesta: [
      'INSP: Dos tazas. Una, con carmín.',
      'De Marta, claro. Merendó con él. Y no fue una merienda tranquila, por lo que oí.',
      'INSP: ¿Por lo que oyó?',
      'Las paredes, inspectora. Son muy finas.'
    ], da: [] },
    llave: { respuesta: [
      'INSP: ¿Sabía usted dónde estaba esta llave?',
      'La del despacho. Toda la vida en el reloj. Lo sabíamos los tres: Carmen, Marta y yo.',
      '(Se ha incluido él solo. Qué detalle.)'
    ], da: [] },
    registro_alarma: { da: ['julian_sale'],
      respuesta: [
        'INSP: Este es el registro de la alarma.',
        'Ahí lo tiene: 19:02, mi salida. Lo que pasara después ya no es cosa mía.',
        'Pregúntele a Carmen, que por lo visto se fue pasadas las ocho.',
        '(Se ha leído la lista entera en un segundo. Buena vista.)'
      ],
      variantes: [{ si: 'julian_volvio', da: ['julian_sale'], respuesta: [
        'INSP: Su salida, 19:02. La vuelta no sale con su código.',
        'Porque no lo usé. La puerta… bueno. Da igual.',
        '(No da igual. Le voy a preguntar por esa puerta.)'
      ] }] },
    agenda: { respuesta: [
      'INSP: Aquí falta el domingo. Pero el martes Ernesto pensaba venir a vernos.',
      '¿A comisaría? No me dijo nada. Sería por algún robo pequeño…',
      '(Mira la hoja del martes como si se la hubiera encontrado en la sopa.)'
    ], da: [] },
    libro_cuentas: { da: ['julian_acusa_carmen'], respuesta: [
      'INSP: Copias baratas vendidas como auténticas. Vendedor: J. O.',
      '¿Dónde estaba…? Quiero decir… errores de tasación. Le pasa a cualquiera.',
      'INSP: ¿Tres veces? ¿Y siempre a su favor?',
      'Las copias las pintaba Carmen. Pregúntele a ella por sus limones.'
    ] },
    carta: { da: ['julian_acusa_carmen'], respuesta: [
      'INSP: ¿Conocía esta carta?',
      'La famosa carta. ¿Lo ve? «Lo pagará caro».',
      'INSP: También dice que el cuadro es falso.',
      'Y que lleva las iniciales de Carmen. De Carmen, inspectora. No las mías.'
    ] },
    foto_carmen: { respuesta: [
      'INSP: Esto se hizo ayer por la tarde, en el taller.',
      '¿Carmen, haciendo fotos a escondidas? Yo que usted tiraba de ese hilo.',
      'INSP: Me gustan los hilos. Sobre todo, los verdes.'
    ], da: [] },
    trapo: { respuesta: [
      'INSP: Este paño estaba en el cubo del…',
      'Del taller de Carmen. No sé qué quiere que le diga yo.',
      '(No me ha dejado ni terminar la frase.)'
    ], da: [] },
    informe_forense: { respuesta: [
      'INSP: No fue una caída, Julián. A Ernesto lo golpearon.',
      '¿Un golpe? ¿Está usted segura? Si estaba al pie de la escalera…',
      '(Bebe agua. El vaso le tiembla.)'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'No sabría decirle, inspectora. Con mucho gusto la ayudaría.'],
    ['INSP: Écheme una mano con esto.', 'No me suena de nada. Pregunte usted a los demás.'],
    ['INSP: ¿Y de esto, qué me cuenta?', 'Nada, me temo.', '(Es la tercera vez que se toca la bufanda.)']
  ]
},

marta: {
  ficha: 'Única familia de Ernesto. Tiene una floristería que no va bien. Hereda la tienda.',
  coartada: 'Cine Lumbreras, de 20:00 a 22:30.',
  saludo: [
    'INSP: ¿Marta? Soy la inspectora De la Peña. ¿Me puedo sentar?',
    'Sí, claro. Perdone. Llevo una hora con este café y creo que ya es de ayer.',
    'INSP: Siento mucho lo de su tío.',
    'Gracias. Es usted la primera que me lo dice sin mirar la tienda de reojo.'
  ],
  saludoVuelta: [
    { si: 'marta_perdon', lineas: ['He estado pensando en esa nota. «Decirle que sí». Con mayúsculas.', 'INSP: Con mayúsculas y subrayado, seguramente.'] },
    ['Ah, es usted. Perdone, estaba… no sé dónde estaba.', 'INSP: No pasa nada. Yo también me voy a veces.'],
    ['¿Hay algo nuevo?', 'INSP: Todavía no. Pero he vuelto, que ya es algo.'],
    ['Charo me ha traído otro café. Con este van tres.', 'INSP: Y no se ha bebido ninguno. ¿Hablamos un poco?']
  ],
  despedida: [
    ['INSP: Coma algo, Marta. Aunque sea una tostada.', 'Eso mismo me diría él.'],
    ['INSP: La dejo tranquila.', 'Tranquila, no sé. Pero gracias.'],
    ['Si necesita algo, estoy aquí. No sé muy bien adónde ir, la verdad.', 'INSP: Pues aquí se está calentita.']
  ],
  preguntas: [
    { id: 'ma_noche', tema: 'Anoche', texto: '¿Y anoche?', si: null, da: ['marta_cine'],
      respuesta: [
        'INSP: Tengo que preguntárselo, Marta. ¿Dónde estuvo anoche?',
        'En el Lumbreras, el cine de aquí al lado. La sesión de ocho a diez y media.',
        'INSP: ¿Con alguien?',
        'Sola. Era una comedia. Yo allí, con las palomitas, y él… (No termina la frase.)'
      ],
      repetir: 'En el cine. De ocho a diez y media. Ni me acuerdo de cómo acababa.' },
    { id: 'ma_llamada', tema: 'Anoche', texto: 'Una llamada a oscuras', si: 'marta_vestibulo', da: ['marta_deudas'],
      respuesta: [
        'INSP: En mitad de la película salió usted a llamar por teléfono.',
        '¿También sabe eso? Era mi casero. Le debo tres meses y le pedí una semana más.',
        'Lloré en un sofá de terciopelo, delante de la taquillera. Si buscaba una coartada elegante…',
        'INSP: Las elegantes son las que no me gustan.'
      ],
      repetir: 'Era mi casero. Me dio la semana, por cierto. Con intereses.' },
    { id: 'ma_ultima', tema: 'Su tío', texto: 'La última vez que lo vio', si: null, da: ['merienda', 'marta_sale'],
      respuesta: [
        'INSP: ¿Cuándo vio a su tío por última vez?',
        'Ayer mismo. Merendamos en la trastienda a las cinco y media, como todos los domingos.',
        'INSP: ¿Hasta qué hora?',
        'Seis y cuarto. Me dio un beso y me dijo que me abrigara. Tengo treinta y cuatro años, ¿sabe?',
        'INSP: Para eso no hay edad.'
      ],
      repetir: 'De cinco y media a seis y cuarto. Me dijo que me abrigara. Fue lo último.' },
    { id: 'ma_llanto', tema: 'Su tío', texto: 'Salió llorando', si: 'marta_sale', da: ['marta_deudas'],
      respuesta: [
        'INSP: Se fue de la tienda llorando.',
        '(Baja la voz.) Le pedí dinero. Debo tres meses de alquiler. Se puso muy serio y dijo: «Ya hablaremos».',
        'INSP: ¿Y por qué no me lo ha contado antes?',
        'La sobrina arruinada que hereda. Dígalo en voz alta, verá qué mal suena.',
        'INSP: Suena peor si me entero por otro.'
      ],
      repetir: 'Por el dinero. Me da más vergüenza eso que llorar en la calle.' },
    { id: 'ma_vertigo', tema: 'Su tío', texto: '¿Subía a la escalera?', si: null, da: ['vertigo'],
      respuesta: [
        'INSP: Una cosa. ¿Su tío usaba mucho la escalera de mano?',
        '¿Mi tío? ¡Si tenía vértigo! Al despacho subía agarrado a la barandilla y sin mirar.',
        'A una escalera de esas no se subía ni por un Velázquez.',
        'INSP: Ya. Pues lo encontraron al pie de una.',
        'Es que no lo entiendo. Llevo toda la mañana sin entenderlo.'
      ],
      repetir: 'Vértigo, inspectora. Del de verdad. En las fotos altas salgo yo sola.' },
    { id: 'ma_herencia', tema: 'Su tío', texto: 'La herencia', si: 'preg:marta.ma_ultima', da: [],
      respuesta: [
        'INSP: La tienda pasa a ser suya, ¿verdad?',
        'Eso dicen. Yo solo sé de flores. Ni siquiera sé lo que vale ese reloj tan feo.',
        'INSP: No le ha hecho ilusión.',
        'Mi tío decía que una tienda no se hereda: se padece.'
      ],
      repetir: 'Sí, heredo. No me lo pregunte más, que parece que lo he pedido yo.' },
    { id: 'ma_julian', tema: 'Julián', texto: '¿Y Julián?', si: null, da: ['llamada_julian'],
      respuesta: [
        'INSP: ¿Qué tal con Julián, el socio?',
        'Bien. Muy correcto. De los que te dan la mano como si fueras una tía suya.',
        'Anoche me llamó, mire. A las 22:15. Lo vi al salir del cine.',
        'INSP: ¿La llama mucho?',
        'Nunca. Creo que ni sabía que tenía mi número.'
      ],
      repetir: 'Muy correcto. Y una llamada suya a las 22:15. No sé más.' },
    { id: 'ma_mensaje', tema: 'Julián', texto: '¿Qué quería?', si: 'preg:marta.ma_julian', da: [],
      respuesta: [
        'INSP: ¿Le dejó algún mensaje?',
        'Que si mi tío estaba conmigo. Me quedé un poco… no sé. Rara.',
        'INSP: ¿Por qué?',
        'Porque mi tío jamás estaba conmigo un domingo por la noche. Y Julián eso lo sabe.'
      ],
      repetir: 'Que si mi tío estaba conmigo. Con una voz muy tranquila, ahora que lo pienso.' }
  ],
  alMostrar: {
    taza: { da: ['merienda', 'marta_sale'], respuesta: [
      'INSP: ¿Este pintalabios es suyo?',
      'Sí, es mi taza. Té con limón. Para mí siempre sacaba la porcelana buena.',
      'Fue por la tarde. Me marché a las seis y cuarto, y él se quedó tan vivo, recogiendo las migas.',
      'INSP: ¿Las migas?',
      'De una en una. Con el dedo.'
    ] },
    agenda: { da: ['marta_deudas', 'marta_perdon'],
      respuesta: [
        'INSP: Mire lo que tenía apuntado para hoy.',
        '«Llamar a Marta: decirle que SÍ»… (Se tapa la boca.)',
        '…',
        'Le había pedido dinero para el alquiler. Iba a ayudarme. Y yo me fui enfadada.',
        'INSP: Él ya sabía que se le pasaría.',
        'Gracias. No tenía por qué enseñármelo.'
      ],
      variantes: [{ si: 'marta_perdon', da: [], respuesta: ['¿Me deja verlo otra vez?', 'INSP: Las que quiera.', '(Pasa el dedo por la palabra «SÍ». Me hago la distraída.)'] }] },
    entrada_cine: { da: ['marta_cine'], respuesta: [
      'INSP: Fila siete, butaca doce.',
      'Mi sitio de siempre. Amparo me lo guarda. ¿Ha ido usted hasta allí a mirarlo?',
      'INSP: Yo lo miro todo. Esta vez, me alegro.'
    ] },
    peldano: { da: ['vertigo'], respuesta: [
      'INSP: La escalera tiene un peldaño roto.',
      'Pero él no se habría subido ahí. Jamás. Si tenía vértigo…',
      '¿Por qué nadie me hace caso con eso?',
      'INSP: Yo le estoy haciendo caso.'
    ] },
    estante: { da: ['vertigo'], respuesta: [
      'INSP: Arriba del todo, el polvo está entero.',
      'Entonces no subió. Se lo habría jurado sin mirar: tenía vértigo.',
      'INSP: Mirando, me quedo más tranquila.'
    ] },
    llave: { respuesta: [
      'INSP: ¿Conocía esta llave?',
      'La del reloj. De pequeña me aupaba para cogerla. Era el gran secreto de la casa.',
      'INSP: ¿Quién más lo sabía?',
      'Todos, claro.'
    ], da: [] },
    libro_cuentas: { respuesta: [
      'INSP: En la tienda se vendían copias como si fueran auténticas.',
      'Mi tío, no. Mi tío devolvía dinero aunque no se lo pidieran.',
      'INSP: Quien lo subrayó en rojo fue él.',
      'Entonces acababa de enterarse. Por eso estaba tan serio…'
    ], da: [] },
    carta: { respuesta: [
      'INSP: ¿Había visto esta carta?',
      'En el corcho. Mi tío estaba hundido.',
      'INSP: ¿Por la amenaza?',
      'No. Me dijo: «Tiene razón, Marta. Y eso es lo peor».'
    ], da: [] },
    candelabro: { respuesta: [
      'INSP: ¿Le suena este candelabro?',
      'Lleva ahí desde el año pasado, lleno de polvo. No lo compra nadie porque pesa como un muerto…',
      'Ay. Perdón.',
      'INSP: No pida perdón, mujer.'
    ], da: [] },
    informe_forense: { respuesta: [
      'INSP: Marta, no fue un accidente.',
      '(Deja la taza muy despacio.) ¿Alguien le…?',
      'INSP: Sí.',
      'Entonces encuéntrelo. Por favor.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Esto le suena?', 'No lo sé. Lo siento. Hoy no sé ni qué día es.'],
    ['INSP: Mire esto un momento.', 'Mi tío lo sabría. Siempre sabía de dónde venía cada cosa.'],
    ['INSP: ¿Y esto?', '(Lo mira, mira la tienda y niega con la cabeza.) No. Perdone.']
  ]
},

carmen: {
  ficha: 'Doce años restaurando en el taller de la trastienda. Encontró el cuerpo. Manos de oro y nervios de cristal.',
  coartada: 'Dice que se fue a las 18:30.',
  saludo: [
    '¡Ay! Qué susto. Perdone. Es que hoy cualquier ruido…',
    'INSP: Culpa mía, que piso flojito. Inspectora De la Peña. ¿Usted es Carmen?',
    'Carmen, sí. Carmen Lillo. Restauro. O sea, restauraba. O sea… no sé.',
    'INSP: Respire, Carmen. Ese pincel no puede estar más limpio.'
  ],
  saludoVuelta: [
    { si: 'carmen_verdad', lineas: ['Hoy ya no le miento más, inspectora. No me sale. Me salen ronchas.', 'INSP: Pues mejor para las dos.'] },
    ['¡Ay! Ah, es usted. Pase, pase. No toque ahí, que mancha.', 'INSP: Yo no toco nada. Solo pregunto.'],
    ['Estaba… ordenando. Bueno, moviendo cosas de sitio.', 'INSP: En mi casa a eso también lo llamamos ordenar.'],
    ['¿Otra vez? Digo… que bien. Que claro. Pregunte.', '(Le tiembla el pincel.)']
  ],
  despedida: [
    { si: 'carmen_verdad', lineas: ['Oiga… ¿me va a pasar algo? Por haber mentido, digo.', 'INSP: Que esta noche dormirá mejor.'] },
    ['INSP: Descanse un poco, Carmen.', 'Si descanso, pienso. Prefiero limpiar.'],
    ['INSP: Por ahora la dejo con sus damas.', 'Ellas no preguntan. Es lo bueno que tienen.']
  ],
  preguntas: [
    { id: 'cr_noche', tema: 'Ayer', texto: '¿A qué hora se fue?', si: null, da: ['carmen_dice_1830'],
      respuesta: [
        'INSP: Y ayer, Carmen, ¿a qué hora se fue?',
        'A las seis y media. Seis y media, sí. Las seis y media.',
        'INSP: Con una vez me vale.',
        'Me fui directa a casa. Directa.',
        '(Lo repite como quien se aprende un teléfono.)'
      ],
      variantes: [{ si: 'carmen_verdad', da: ['carmen_dice_1830'], respuesta: [
        'INSP: Para que quede escrito. ¿A qué hora pensaba decirme que se fue?',
        'A las seis y media. Lo tenía ensayado y todo, delante del espejo.',
        'INSP: ¿Y la verdad?',
        'Pasadas las ocho. Qué descanso, oiga.'
      ] }],
      repetir: [
        { si: 'carmen_verdad', lineas: ['A las ocho y tres. Esta es la buena.'] },
        ['A las seis y media. ¿No se lo he dicho ya? Se lo he dicho, ¿verdad?']
      ] },
    { id: 'cr_hallazgo', tema: 'Ernesto', texto: 'Cómo lo encontró', si: null, da: ['hallazgo'],
      respuesta: [
        'INSP: Fue usted quien lo encontró. Cuéntemelo despacito.',
        'Llegué a las ocho y media. Abrí y la alarma no pitó. Y eso ya… Él la ponía siempre.',
        'Luego vi la escalera. Y al pie…',
        'INSP: ¿Tocó algo?',
        'Nada. Llamé y me senté en el suelo a esperar. No quería que estuviera solo.'
      ],
      repetir: 'A las ocho y media, al pie de la escalera. No me haga cerrar los ojos otra vez.' },
    { id: 'cr_vertigo', tema: 'Ernesto', texto: '¿Usaba esa escalera?', si: 'preg:carmen.cr_hallazgo', da: ['vertigo'],
      respuesta: [
        'INSP: ¿Ernesto se subía mucho a esa escalera?',
        'Nunca. Pero nunca, nunca. Tenía vértigo. Si hacía falta algo de arriba, subíamos Julián o yo.',
        'INSP: ¿Y no le extrañó verlo allí?',
        'Me extrañó todo. No supe por dónde empezar.'
      ],
      repetir: 'Nunca subía. Se mareaba hasta en el bordillo.' },
    { id: 'cr_llave', tema: 'La casa', texto: 'El despacho de arriba', si: '!llave', da: [],
      respuesta: [
        'INSP: El despacho está cerrado. ¿Hay otra llave?',
        'Hay una copia dentro del reloj de pie, en la tienda. Detrás del péndulo.',
        'Pero es un secreto, ¿eh?',
        'INSP: ¿Quién lo sabe?',
        'Pues… todo el mundo.'
      ],
      repetir: 'Dentro del reloj, detrás del péndulo. Yo no le he dicho nada.' },
    { id: 'cr_julian', tema: 'Julián', texto: '¿Qué tal con Julián?', si: null, da: [],
      respuesta: [
        'INSP: ¿Se lleva bien con Julián?',
        'Bien. Correcto. Me encarga copias de cuadros, «para el escaparate». Paga tarde, pero paga.',
        'INSP: No he visto ninguna copia en el escaparate.',
        'Ya. Yo tampoco. Ahora que lo dice, yo tampoco.'
      ],
      repetir: 'Me encarga copias y me paga tarde. Eso es todo lo que hablo con él.' },
    { id: 'cr_copias', tema: 'Julián', texto: '¿Y Ernesto lo sabía?', si: 'preg:carmen.cr_julian', da: [],
      respuesta: [
        'INSP: Y Ernesto, ¿estaba al tanto de esas copias?',
        'La semana pasada me preguntó por ellas. Cuántas, cuáles, para quién.',
        'INSP: ¿Y qué le contestó?',
        'Que Julián me las pedía. Se le quedó una cara… Como cuando rascas un barniz y debajo no hay nada.'
      ],
      repetir: 'Le dije que eran para Julián. Y se fue sin decir ni adiós. Él, que saludaba a los muebles.' },
    { id: 'cr_cuadro', tema: 'La verdad', texto: 'El cuadro, a escondidas', si: 'carmen_verdad', da: [],
      respuesta: [
        'INSP: ¿A qué venía tanto secreto por un cuadro?',
        'Una clienta mía quería una copia de esa dama. Y no pedí permiso. A Ernesto esas cosas le dolían.',
        'INSP: ¿Y cuánto valía el disgusto?',
        'Cuatrocientos euros. Doce años de confianza, y le mentí por cuatrocientos euros.'
      ],
      repetir: 'Por un encargo. Cuatrocientos euros. No he empezado la copia ni la voy a empezar.' },
    { id: 'cr_cita', tema: 'La verdad', texto: 'Cómo estaba Ernesto', si: 'carmen_verdad', da: ['ernesto_cita'],
      respuesta: [
        'INSP: Cuando usted salió, a las ocho, ¿cómo estaba él?',
        'Vivo. Y muy serio. Me dijo: «Váyase, Carmen, que a las nueve viene alguien a hablar de las cuentas».',
        'INSP: ¿Alguien? ¿No le dijo quién?',
        'Se lo pregunté. Me contestó: «Alguien que me debe una explicación».'
      ],
      repetir: '«Alguien que me debe una explicación». A las nueve. Con esas palabras.' },
    { id: 'cr_escalera', tema: 'La verdad', texto: '¿Y la escalera?', si: 'carmen_verdad', da: ['carmen_escalera'],
      respuesta: [
        'INSP: Haga memoria. Al marcharse, ¿dónde estaba la escalera de mano?',
        'Aquí. Contra esa pared. La uso para las lámparas.',
        'INSP: ¿Entera?',
        'Enterita. A la trastienda la llevó alguien después de irme yo.',
        'Ay, madre. Después de irme yo…'
      ],
      repetir: 'En mi taller y entera. Eso se lo juro por mis pinceles.' }
  ],
  alMostrar: {
    registro_alarma: { da: ['carmen_verdad', 'ernesto_cita', 'carmen_sale'], desmiente: 'cr_noche',
      respuesta: [
        'INSP: Su código, Carmen. A las 20:03.',
        '(Se quita las gafas. Se las pone. Se las quita.)',
        'Iba a decirle que me fui a las seis y media. No es verdad. Me quedé fotografiando un cuadro sin permiso.',
        'INSP: ¿Y Ernesto?',
        '¡Vivo! Se lo juro. Esperaba a alguien a las nueve, «para hablar de las cuentas».'
      ],
      variantes: [
        { si: 'carmen_verdad', da: ['carmen_sale'], respuesta: ['INSP: Las 20:03. Cuadra con lo que me ha contado.', 'Menos mal. Es que cuando digo la verdad también me pongo nerviosa.'] },
        { si: 'carmen_dice_1830', da: ['carmen_verdad', 'ernesto_cita', 'carmen_sale'], desmiente: 'cr_noche', respuesta: [
          'INSP: Seis y media, me dijo. Tres veces. ¿De quién es este código de las 20:03?',
          '(Se quita las gafas. Se las pone. Se las quita.)',
          'Mío. Le he mentido. Me quedé a fotografiar un cuadro sin permiso.',
          'INSP: ¿Y Ernesto?',
          '¡Vivo! Se lo juro. Esperaba a alguien a las nueve, «para hablar de las cuentas».'
        ] }
      ] },
    foto_carmen: { da: ['carmen_verdad', 'ernesto_cita', 'foto_hecha'], desmiente: 'cr_noche',
      respuesta: [
        'INSP: Bonito retrato. Hecho ayer, a las 19:48.',
        'Ay… La cámara. La hora de la cámara.',
        'No me fui a las seis y media, no. Hacía esa foto sin permiso, para un encargo mío.',
        'Salí a las ocho. Y él estaba vivo: esperaba a alguien a las nueve, «para hablar de las cuentas».',
        'INSP: ¿Ve? No era tan difícil.'
      ],
      variantes: [{ si: 'carmen_verdad', da: ['foto_hecha'], respuesta: ['INSP: Esta es la famosa foto. Las 19:48.', 'Esa. Mire al fondo, ¿la ve? La escalera. En mi pared y sin un rasguño.'] }] },
    peldano: { da: [],
      respuesta: [
        'INSP: ¿Reconoce esta escalera?',
        '¡Es la mía! La del taller. Ayer por la tarde estaba ahí, y entera.',
        '¿Quién la ha llevado a la trastienda?',
        'INSP: Eso mismo me pregunto yo.'
      ],
      variantes: [{ si: 'carmen_verdad', da: ['carmen_escalera'], respuesta: [
        'INSP: Mire cómo está el peldaño.',
        'Pues cuando salí, a las ocho, estaba en mi taller y sin una astilla.',
        'INSP: ¿Segura?',
        'Eso me lo han roto después de irme yo.'
      ] }] },
    carta: { da: ['carmen_copias'], respuesta: [
      'INSP: Dice que el bodegón lleva detrás unas iniciales: «C. L.».',
      'Soy yo. Firmo así mis copias, por detrás, para que nadie las confunda.',
      'Espere. ¿Lo vendieron como auténtico?',
      'INSP: ¿Quién se lo encargó?',
      'Julián. «Para el escaparate». Me pagó trescientos euros… (Se sienta.)'
    ] },
    libro_cuentas: { da: ['carmen_copias'], respuesta: [
      'INSP: El Bodegón del limón. Vendido por 4.800 euros.',
      '¿Cuatro mil ocho…? ¡A mí me dio trescientos!',
      'INSP: ¿Quién?',
      'Julián. Me los encargó él, y yo los firmé como copias. Todos. Por detrás.',
      'Por eso me preguntaba Ernesto. Él ya lo sabía.'
    ] },
    trapo: { respuesta: [
      'INSP: Esto estaba en su cubo.',
      'Pues mío no es: yo uso gamuza. Y me falta el bote de limpiametales, ahora que lo dice.',
      'INSP: ¿Echa la llave al taller?',
      'Si no tiene. Aquí entra cualquiera de la casa.'
    ], da: [] },
    candelabro: { respuesta: [
      'INSP: ¿Lo ha limpiado usted?',
      '¿Yo? Qué va. Llevaba un año ahí, criando polvo.',
      'Además, está mal limpiado. Muy fuerte y con prisa. Así no se trata un bronce.'
    ], da: [] },
    estante: { respuesta: [
      'INSP: Usted que entiende de superficies: ¿ha subido alguien ahí?',
      'Nadie. El polvo es como el barniz: si lo tocas, se nota para siempre.'
    ], da: [] },
    llave: { respuesta: [
      'INSP: La encontré. Detrás del péndulo.',
      'La del despacho, sí. La conocíamos todos los de la casa. Vaya porquería de secreto.'
    ], da: [] },
    agenda: { respuesta: [
      'INSP: Le han arrancado una hoja.',
      'Él no ha sido. Él tachaba con regla. ¡Con regla! Arrancar una hoja le habría dolido como una muela.'
    ], da: [] },
    informe_forense: { respuesta: [
      'INSP: No se cayó, Carmen. Fue un golpe. Entre las nueve y las diez.',
      'Entonces… cuando yo me fui, le quedaba una hora.',
      '(Aprieta el pincel hasta doblarlo.)',
      'INSP: Usted no podía saberlo.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Sabe algo de esto?', 'No sé nada. De verdad. Esta vez, de verdad.'],
    ['INSP: ¿Y esto, Carmen?', 'Pregúnteme por barnices, inspectora. En lo demás me pongo nerviosa.'],
    ['INSP: Mírelo con calma.', '(Lo mira, niega y vuelve a limpiar el pincel limpio.)']
  ]
},

tomas: {
  ficha: 'Coleccionista con dinero, genio y poca paciencia. Compró en la tienda un bodegón que resultó falso.',
  coartada: 'Dice que cenaba en otro pueblo, a 50 km.',
  saludo: [
    '¡Por fin alguien que manda! Porque usted manda, ¿no?',
    'INSP: Los lunes, bastante. Inspectora De la Peña.',
    'Tomás Rey, coleccionista. Llevo aquí desde las nueve, de pie, y esa silla cuesta seis mil euros. No me atrevo.',
    'INSP: Hace bien. Yo tampoco me sentaría.'
  ],
  saludoVuelta: [
    { si: 'tomas_secreto', lineas: ['Usted otra vez. Que conste que no he vendido ningún limón desde que hablamos.', 'INSP: No sabe lo que me tranquiliza.'] },
    ['¿Ya? ¿Me devuelven mi dinero?', 'INSP: Primero el muerto, don Tomás. Luego los limones.'],
    ['¡Inspectora! He contado los relojes. Hay once y ninguno va bien.', 'INSP: Usted siga vigilándolos.'],
    ['Me duelen los pies y me duele el bolsillo. Pregunte, pregunte.', 'INSP: Empiezo por donde menos le duela.']
  ],
  despedida: [
    ['INSP: No se me marche todavía.', '¡Si no me deja el chico de la gorra! Ya se lo he dicho a él en tres tonos.'],
    ['INSP: Gracias, don Tomás.', 'De nada. Y si ve por ahí 4.800 euros, son míos.'],
    ['INSP: Siga usted admirando la porcelana.', 'La porcelana, bien. Los precios, un atraco. Con perdón.']
  ],
  preguntas: [
    { id: 'to_aqui', tema: 'El cuadro', texto: '¿Qué hace aquí?', si: null, da: [], unaVez: true,
      respuesta: [
        'INSP: Los lunes esto está cerrado. ¿Qué hace usted aquí?',
        '¡Reclamar lo mío! He llegado a las nueve y me he encontrado con la policía en la puerta.',
        'INSP: Y con un muerto dentro.',
        'Sí. (Baja el tono.) Lo siento por Ernesto, de verdad. Pero sigo teniendo un limón falso en el comedor.'
      ] },
    { id: 'to_cuadro', tema: 'El cuadro', texto: '¿Qué pasó con el cuadro?', si: null, da: ['tomas_vendedor'],
      respuesta: [
        'INSP: Hábleme de ese cuadro.',
        'Un bodegón del siglo diecisiete. 4.800 euros. Un experto le dio la vuelta y se echó a reír. ¡A reír!',
        'INSP: ¿Quién se lo vendió? ¿Ernesto?',
        '¡Qué va! Julián. A mí siempre me vende Julián. Ernesto, cuando se lo dije, se quedó blanco.',
        'No tenía ni idea, el pobre.'
      ],
      repetir: '4.800 euros por un limón. Me lo vendió Julián, y Ernesto ni lo sabía.' },
    { id: 'to_julian', tema: 'El cuadro', texto: '¿Y usted se fió?', si: 'preg:tomas.to_cuadro', da: [],
      respuesta: [
        'INSP: Con el genio que tiene, ¿cómo le colaron un limón falso?',
        'Porque ese hombre no vende, señora mía: le hace a uno un favor.',
        '«Don Tomás, esto no se lo enseño a cualquiera». Y uno, claro, no es cualquiera.',
        'INSP: Claro.',
        'No me mire así.'
      ],
      repetir: 'Me engañó con educación. Es la peor manera.' },
    { id: 'to_ernesto', tema: 'Ernesto', texto: 'Lo que dijo Ernesto', si: 'preg:tomas.to_cuadro', da: [],
      respuesta: [
        'INSP: ¿Volvió a hablar con Ernesto después de aquello?',
        'Me llamó él, el sábado. «El martes quedará todo aclarado, don Tomás. Delante de quien haga falta».',
        'INSP: ¿Delante de quién?',
        'Yo pensé en un notario. Un caballero, oiga. De los que ya no se encuadernan.'
      ],
      repetir: '«El martes quedará todo aclarado». Eso me dijo. Y hoy es lunes, fíjese.' },
    { id: 'to_amenaza', tema: 'Ernesto', texto: 'Su carta', si: 'carta', da: [],
      respuesta: [
        'INSP: «O lo pagará caro». Eso lo escribió usted.',
        '¡Me refería a los intereses, señora mía!',
        'INSP: Pues leído hoy, suena regular.',
        'Yo mato con abogados. Es más lento, pero no mancha.'
      ],
      repetir: 'Intereses, inspectora. De los del banco. No había otra intención.' },
    { id: 'to_noche', tema: 'Anoche', texto: '¿Y anoche?', si: null, da: ['tomas_cena'],
      respuesta: [
        'INSP: ¿Dónde estuvo usted anoche, don Tomás?',
        'Cenando en Robledal del Monte. A cincuenta kilómetros. Cordero, por si le interesa.',
        'INSP: A estas horas me interesa mucho. ¿Puede probarlo?',
        '¡La cuenta! Ahí se la dejo, en la bandeja del mostrador. Compruébelo usted misma.'
      ],
      repetir: 'En Robledal, cenando cordero. La cuenta está en la bandeja. ¡Mírela, mírela!' },
    { id: 'to_cena', tema: 'Anoche', texto: '¿Con quién cenó?', si: 'tique_restaurante', da: ['tomas_secreto'],
      respuesta: [
        'INSP: Aquí pone dos cubiertos. ¿Quién era el otro?',
        '(Se pone como un tomate.) Pues… un comprador. Bueno, un posible comprador.',
        'INSP: ¿De qué?',
        'Del bodegón. Sin entrar en el… pequeño detalle del limón.',
        'INSP: Don Tomás…',
        '¡No llegué a vendérselo! Y si me mira así, no se lo venderé nunca.'
      ],
      repetir: 'Un comprador. Que no compró. ¿Podemos dejarlo ahí? Se lo pido por favor.' }
  ],
  alMostrar: {
    tique_restaurante: { da: ['tomas_cena', 'tomas_paga', 'tomas_secreto'],
      respuesta: [
        'INSP: Las nueve y media, y con su firma.',
        '¡Lo ve! A cincuenta kilómetros. Ni volando.',
        'INSP: Dos cubiertos. ¿Tanta hambre tenía?',
        'Bueno… (Carraspea.) Cenaba con alguien a quien quizá pensaba venderle el cuadro. El falso. Quizá.'
      ],
      variantes: [{ si: 'tomas_secreto', da: ['tomas_cena', 'tomas_paga'], respuesta: ['INSP: Cobrada a las 21:30, en Robledal. Cenó usted a cincuenta kilómetros de aquí.', '¿Ve como no hacía falta mirarme así? El cordero no miente.'] }] },
    carta: { da: ['tomas_vendedor'], respuesta: [
      'INSP: ¿Reconoce la letra?',
      'La mía. Y bien escrita, reconózcalo. Todo lo que dice es verdad: me vendieron una copia.',
      'INSP: ¿Quién se la vendió?',
      'Julián. En esta casa Ernesto valoraba; el que vendía era Julián.'
    ] },
    libro_cuentas: { da: ['tomas_vendedor'], respuesta: [
      'INSP: Su bodegón no fue el único. Mire.',
      '¡Tres copias! ¡Y yo creyéndome el único tonto!',
      'Vendedor, J. O… Julián Ores. El mío también me lo vendió él. Qué bigote más caro.'
    ] },
    agenda: { respuesta: [
      'INSP: Martes, a las diez. Comisaría.',
      'Lo que me prometió por teléfono. Que lo aclararía todo.',
      '(Se le ha olvidado gritar.)'
    ], da: [] },
    candelabro: { respuesta: [
      'INSP: Usted que se fija en todo, ¿vio alguna vez este candelabro?',
      'Hace un mes. Tenía un dedo de polvo y me manché la manga. ¡La buena!',
      'Y ahora parece que lo han sacado para una boda.'
    ], da: [] },
    informe_forense: { respuesta: [
      'INSP: A Ernesto lo mataron, don Tomás.',
      '…',
      '(Se quita el pañuelo del bolsillo y se sienta en la silla de seis mil euros.) Y yo aquí, hablando de limones.'
    ], da: [] },
    tique: { respuesta: [
      'INSP: ¿Es suyo este tique?',
      '¿Mío? A mí me trae un taxista, señora mía. Yo no aparco: yo me bajo.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Qué me dice de esto?', 'No tengo ni idea. Y no suelo reconocerlo.'],
    ['INSP: Écheme una mano, usted que entiende.', 'Si no lleva marco, no es lo mío.'],
    ['INSP: ¿Le suena?', '¿Tiene algo que ver con mis 4.800 euros?', 'INSP: No.', 'Pues entonces, no.']
  ]
},

ernesto: {
  ficha: 'Anticuario, 62 años, viudo, de una familia con tres generaciones en el oficio. Meticuloso, honrado y con vértigo. Lo encontraron muerto el lunes a las 8:30.',
  coartada: null, preguntas: [], alMostrar: {}, neutras: []
},

nico: {
  ficha: 'Seis meses en el cuerpo. Es su primer homicidio, aunque él todavía cree que es una caída.',
  coartada: null,
  saludo: [
    '¡Inspectora! A sus órdenes. Todo controlado. Bueno, el cordón. El cordón está controladísimo.',
    'INSP: Buenos días, Nico. Lo has atado con un lazo.',
    'Es que con el nudo se me mojaba más.'
  ],
  saludoVuelta: [
    { si: 'julian_derrumbe', lineas: ['Dicen que lo ha resuelto, inspectora. ¿Es verdad? ¿Puedo contárselo a mi madre?', 'INSP: Mañana, Nico. Hoy, a callar.'] },
    ['Sin novedad, inspectora. Ha pasado un perro. Lo he apuntado.', 'INSP: ¿Llevaba prisa?', 'No, inspectora. Iba tranquilo.'],
    ['¡Inspectora! ¿Necesita algo? ¿Un paraguas? ¿Una mandarina?', 'INSP: Un minuto, Nico. Con eso me apaño.'],
    ['Aquí sigo. Me han hecho una foto unos turistas.', 'INSP: Habrás salido guapo.']
  ],
  despedida: [
    ['INSP: Que no entre nadie, Nico.', 'Ni una mosca, inspectora. Bueno, las moscas… lo intento.'],
    ['INSP: Y ponte la capucha, que te vas a constipar.', '¡A sus órdenes! Digo… sí, inspectora.'],
    ['Suerte, inspectora. Yo, aquí. Firme. Mojado, pero firme.']
  ],
  preguntas: [
    { id: 'ni_que', tema: 'El caso', texto: '¿Qué tenemos, Nico?', si: null, da: ['hallazgo'],
      respuesta: [
        'INSP: Venga, Nico. ¿Qué tenemos?',
        'Ernesto Valcárcel, el anticuario. Lo encontró la restauradora a las ocho y media, al pie de una escalera.',
        'Parece una caída.',
        'INSP: ¿Parece?',
        'Eso dicen todos, inspectora. Está en la trastienda, pasando la tienda.'
      ],
      repetir: 'Ernesto Valcárcel, a las ocho y media, al pie de una escalera. En la trastienda, al fondo.' },
    { id: 'ni_robo', tema: 'El caso', texto: '¿Falta algo?', si: 'preg:nico.ni_que', da: [],
      respuesta: [
        'INSP: ¿Han robado?',
        'Nada. La caja está llena y la puerta, sin forzar. Pero el despacho de arriba está cerrado con llave.',
        'INSP: ¿Y las llaves de Ernesto?',
        'Las tenía en el bolsillo; van camino del laboratorio. Dicen que hay una copia por la tienda.'
      ],
      repetir: 'No falta nada. Y para el despacho hay una copia de la llave en la tienda, por lo visto.' },
    { id: 'ni_gente', tema: 'La gente', texto: '¿Quién anda por aquí?', si: null, da: [],
      respuesta: [
        'INSP: ¿A quién tenemos por aquí?',
        'En la tienda, un señor enfadadísimo: Tomás Rey. En el taller, Carmen Lillo, que fue quien lo encontró.',
        'La sobrina está en el café. Y el socio, Julián Ores, se ha ido él solo a declarar a comisaría.',
        'INSP: ¿Él solo? ¿Sin que se lo pidiera nadie?',
        'Sí. Qué majo, ¿no?'
      ],
      repetir: 'Tomás Rey, en la tienda. Carmen, en el taller. Marta, en el café. Y Julián, en comisaría.' },
    { id: 'ni_consejo', tema: 'La gente', texto: '¿Cómo lo llevas?', si: null, da: [], unaVez: true,
      respuesta: [
        'INSP: ¿Y tú, cómo lo llevas?',
        'Bien. La vecina del balcón me ha bajado un caldo, dos mandarinas y una teoría.',
        'INSP: ¿Y qué tal?',
        'El caldo, buenísimo. Y la teoría, casi mejor. Yo hablaría con ella.'
      ] }
  ],
  alMostrar: {
    informe_forense: { respuesta: [
      'INSP: No es una caída, Nico. Es un homicidio.',
      '¿Un homi…? (Se cuadra de golpe y se le cae la gorra al charco.)',
      'INSP: Recoge la gorra, anda.',
      'A sus órdenes, inspectora.'
    ], da: [] },
    registro_alarma: { da: ['puerta_abre', 'puerta_cierra'], respuesta: [
      'INSP: Léeme esto y dime qué ves.',
      'A las 20:55 abren desde dentro. Y a las 21:46 se cierra de golpe. O sea… que Ernesto le abrió a alguien.',
      '¿Lo he dicho bien?',
      'INSP: Lo has dicho muy bien.',
      '(Este chico llegará lejos. En cuanto se seque.)'
    ] },
    tique: { da: ['coche_entra'], respuesta: [
      'INSP: ¿Te suena este aparcamiento?',
      'Es el de aquí al lado, el del arco. Ese coche entró a las 20:47, mire.',
      'El vigilante lo apunta todo, inspectora. Me ha apuntado hasta un estornudo.'
    ] },
    llave: { respuesta: [
      'INSP: La copia del despacho. Estaba dentro del reloj.',
      '¡Pero si yo miré el reloj! Miré la hora y todo.',
      'INSP: Hay que mirar también lo que hay detrás de la hora.',
      'Eso me lo apunto.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Qué te parece esto?', 'Lo apunto, inspectora. No sé para qué, pero lo apunto.'],
    ['INSP: A ver, Nico. ¿Tú qué opinas?', 'Eso me supera. Pero me supera menos que ayer.'],
    ['INSP: ¿Esto te dice algo?', 'No, inspectora. ¿Quiere una mandarina?']
  ]
},

virtudes: {
  ficha: 'Vive en el primero, encima del arco. Su patio da a la trastienda. Ve poco la tele y mucho lo demás.',
  coartada: null,
  saludo: [
    '¡Eh! ¡La del abrigo! ¿Tú eres la que manda?',
    'INSP: Inspectora De la Peña, señora. ¿Y usted?',
    'Virtudes Pardo, ochenta y un años y los dos oídos sanos. Este es Comisario.',
    'INSP: ¿El gato?',
    'Hija, comisario de verdad no he conseguido ninguno.'
  ],
  saludoVuelta: [
    { si: 'julian_derrumbe', lineas: ['¡Ya me he enterado! ¿Ves como el gato tenía razón?', 'INSP: Lo propondré para una medalla, doña Virtudes.'] },
    ['¡Ya estás aquí! Te he visto cruzar tres veces. Comes poco, hija.', 'INSP: Hoy, ni poco.'],
    ['¿Lo has cogido ya? ¿No? Pues sigue, sigue, que yo no me muevo.', 'INSP: Contaba con ello.'],
    ['Habla alto, que está pasando el del butano.', 'INSP: ¡Que si tiene un minuto!', 'Para ti, dos.']
  ],
  despedida: [
    ['INSP: No coja frío, doña Virtudes.', 'Frío, dice. Si esto está más animado que la tele.'],
    ['INSP: Me ha ayudado mucho.', 'Ya lo sé, hija. Luego subes y me cuentas cómo acaba.'],
    ['INSP: Hasta luego. Adiós, Comisario.', 'Dile adiós a la inspectora, no seas grosero. (El gato no dice nada.)']
  ],
  preguntas: [
    { id: 'vi_oyo', tema: 'Anoche', texto: '¿Oyó algo anoche?', si: null, da: ['golpe', 'arrastre'],
      respuesta: [
        'INSP: Doña Virtudes, ¿usted oyó algo anoche?',
        'Un golpe. Seco. ¡Pum! Ahí, en la trastienda, que da a mi patio. A las nueve y veinte.',
        'INSP: ¿Y después?',
        'Después, nada. Que es lo peor. Y al cuarto de hora, venga a arrastrar madera.',
        'Primero el golpe y luego los muebles, hija. Al revés de como lo cuentan ahí abajo.'
      ],
      repetir: 'El golpe, a las nueve y veinte. Lo de arrastrar madera, un cuarto de hora después. Apúntatelo.' },
    { id: 'vi_hora', tema: 'Anoche', texto: '¿Está segura de la hora?', si: 'preg:virtudes.vi_oyo', da: [],
      respuesta: [
        'INSP: Nueve y veinte. ¿Tan segura está?',
        '¿Que si estoy segura? Acababan de dar el tiempo. Yo el tiempo no me lo pierdo.',
        'INSP: ¿Y qué daban?',
        'Lluvia. ¿Tú qué ves?',
        '(Llueve. No tengo más preguntas.)'
      ],
      repetir: 'Con el hombre del tiempo, hija. Ese nunca acierta, pero llega siempre puntual.' },
    { id: 'vi_visitas', tema: 'Anoche', texto: '¿Vio entrar a alguien?', si: null, da: [],
      respuesta: [
        'INSP: ¿Y a la calle no se asomó?',
        'Pues no. Daban la película. Llevo toda la mañana sin perdonármelo.',
        'Pregunta a Charo, la del café, que tiene la puerta enfrente. Eso sí: lo cuenta todo.',
        'INSP: No como usted.',
        'No como yo, que soy muy discreta.'
      ],
      repetir: 'La puerta la ve Charo, desde el café. Yo solo tengo oídos, hija. Pero qué oídos.' },
    { id: 'vi_ernesto', tema: 'Los vecinos', texto: '¿Cómo era Ernesto?', si: null, da: ['vertigo'],
      respuesta: [
        'INSP: ¿Lo conocía mucho?',
        'Un santo con pajarita. Me arreglaba los relojes y me cobraba en croquetas.',
        'Una vez subió a verme y no hubo manera de sacarlo al balcón. Vértigo, tenía. Blanco se puso.',
        'INSP: ¿En un primero?',
        '¡En un primero, hija! Y ahora dicen que si una escalera… Anda ya.'
      ],
      repetir: 'Un santo. Y con un vértigo que no se asomaba ni a mi balcón.' },
    { id: 'vi_julian', tema: 'Los vecinos', texto: '¿Y al socio, lo conoce?', si: 'preg:virtudes.vi_ernesto', da: [],
      respuesta: [
        'INSP: ¿Y a Julián, el socio?',
        'Mucho «buenos días, doña Virtudes», mucho «qué bien la veo». Pero a Comisario no le gusta. Le bufa.',
        'INSP: ¿Le bufa a mucha gente?',
        'A él y al del gas. Y el del gas me cobró de más.'
      ],
      repetir: 'Le bufa. Yo no digo nada. Lo dice el gato.' }
  ],
  alMostrar: {
    peldano: { da: ['arrastre'], respuesta: [
      'INSP: ¿Pudo ser esto lo que arrastraban?',
      '¿Una escalera de madera? ¡Eso! ¡Eso era! Rascaba así: rrrrac, rrrrac.',
      'A las nueve y treinta y cinco. Clarísimo. Comisario se metió debajo de la cama.'
    ] },
    informe_forense: { da: ['golpe'], respuesta: [
      'INSP: Ernesto murió entre las nueve y las diez.',
      '(Se santigua.) Pues ahí tienes mi golpe, hija. Las nueve y veinte.',
      'Ay, Señor. Y yo mirando si llovía en Cuenca.'
    ] },
    candelabro: { respuesta: [
      'INSP: ¿Lo ve bien desde ahí?',
      'Hija, con eso se tumba a un buey. (Le tapa las orejas al gato.) Tú no escuches.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Le suena esto?', 'Acércalo… No. No lo he visto. Y me fastidia, no te creas.'],
    ['INSP: Mire, doña Virtudes.', 'Ni idea, hija. Pero si te enteras, sube a contármelo.'],
    ['INSP: ¿Y de esto sabe algo?', '(El gato bosteza. Ella también.) A la vista está que no.']
  ]
},

charo: {
  ficha: 'Lleva La Perla desde hace veinte años. Cierra a las diez. No cotillea: «informa».',
  coartada: null,
  saludo: [
    'Pasa, mujer, que te estás calando. ¿Tú eres de la policía o de las que vienen a mirar?',
    'INSP: De las dos cosas. Inspectora De la Peña.',
    'Charo. Yo te aviso: aquí no se cotillea. Aquí se informa.',
    'INSP: Pues póngame un café y un informe.'
  ],
  saludoVuelta: [
    { si: 'julian_derrumbe', lineas: ['Lo de la tila. Ya lo decía yo. ¿Lo decía o no lo decía?', 'INSP: Lo decía usted, Charo.'] },
    ['¡La inspectora! ¿Lo de siempre?', 'INSP: Pero si solo he venido una vez.', 'Pues ya es lo de siempre.'],
    ['Siéntate donde quieras, cielo. Aquí todo el mundo habla de lo mismo y nadie sabe nada.', 'INSP: Menos usted.'],
    ['Me pillas con la leche al fuego. Tú pregunta, que yo tengo dos manos y una boca.']
  ],
  despedida: [
    ['INSP: ¿Qué le debo del café?', 'Que me cuentes cómo acaba.'],
    ['INSP: Gracias, Charo.', 'A mandar. Y si te preguntan, yo no te he dicho nada. O sí. Lo que mejor te venga.'],
    ['Llévate un cruasán, que tienes cara de no haber desayunado.', 'INSP: Eso también es informar.']
  ],
  preguntas: [
    { id: 'ch_noche', tema: 'Anoche', texto: '¿Vio algo anoche?', si: null, da: ['charo_visita'],
      respuesta: [
        'INSP: Desde esta barra se ve la tienda entera. ¿Vio algo anoche?',
        'Casi a las nueve, Ernesto le abrió la puerta a un hombre. Con paraguas.',
        'INSP: ¿Quién era?',
        'Ay, si le hubiera visto la cara ya lo sabrías tú y media calle.'
      ],
      repetir: 'Un hombre con paraguas, casi a las nueve. Y Ernesto le abrió. La cara no se la vi.' },
    { id: 'ch_hombre', tema: 'Anoche', texto: '¿Ernesto lo esperaba?', si: 'preg:charo.ch_noche', da: [],
      respuesta: [
        'INSP: ¿Le dio la impresión de que se conocían?',
        'Le abrió antes de que llamara, cielo. Eso no se le hace a un desconocido.',
        'INSP: ¿Se saludaron?',
        'Ni la mano. Ernesto se apartó y el otro pasó. Muy serios los dos, para ser domingo.'
      ],
      repetir: 'Lo estaba esperando. Le abrió sin que llamara. Pongo la mano en la plancha.' },
    { id: 'ch_luz', tema: 'Anoche', texto: '¿Había luz?', si: null, da: ['luz_despacho'],
      respuesta: [
        'INSP: ¿Se veía luz en la tienda?',
        'Abajo, sí. Lo raro fue arriba. A las nueve y veinticinco se encendió la ventanita del despacho.',
        'INSP: ¿Por qué raro?',
        'Porque Ernesto de noche no subía. Por las rodillas y por el vértigo. Y pensé: ese no es él.'
      ],
      repetir: 'La ventanita de arriba. A las nueve y veinticinco. Y Ernesto de noche no subía.' },
    { id: 'ch_coche', tema: 'Anoche', texto: '¿Y al cerrar?', si: 'preg:charo.ch_luz', da: [],
      respuesta: [
        'INSP: Usted cierra a las diez. ¿Algo raro a esa hora?',
        'Un poco antes. Las diez menos diez serían. Salió un coche oscuro del aparcamiento como si quemara.',
        '¡Casi se me lleva la pizarra! Y eso que ayer tenía callos.',
        'INSP: ¿Vio la matrícula?',
        'Yo no. Pero Eusebio, el vigilante, apunta hasta las palomas.'
      ],
      repetir: 'Un coche oscuro, a las diez menos diez, con mucha prisa. Eusebio lo tendrá apuntado.' },
    { id: 'ch_marta', tema: 'La gente', texto: '¿Y Marta, ayer?', si: null, da: ['marta_sale'],
      respuesta: [
        'INSP: ¿Vio ayer a la sobrina?',
        '(Baja la voz.) Salió de la tienda a las seis y cuarto, llorando. Yo no pregunto.',
        'INSP: ¿No?',
        'Bueno, pregunté. No me contestó.',
        'Es buena chica, ¿eh? De las que riegan las plantas de los demás.'
      ],
      repetir: 'A las seis y cuarto, llorando. Y baja la voz, que está ahí mismo.' },
    { id: 'ch_julian', tema: 'La gente', texto: '¿Viene Julián por aquí?', si: 'preg:charo.ch_marta', da: [],
      respuesta: [
        'INSP: ¿Y el socio? ¿Es cliente?',
        'Todas las mañanas. Café solo, sin azúcar, el periódico y hasta mañana. Veintidós años.',
        'INSP: ¿Hoy también?',
        'Hoy ha pedido una tila. Y se ha dejado la mitad.',
        '(Veintidós años de café solo. Y hoy, tila.)'
      ],
      repetir: 'Una tila, inspectora. Una tila. Yo te informo y tú ya piensas.' }
  ],
  alMostrar: {
    registro_alarma: { da: ['charo_visita', 'puerta_abre'], respuesta: [
      'INSP: La alarma dice que abrieron a las 20:55.',
      '¡Eso es! Cuando Ernesto le abrió al del paraguas. ¿Ves como informo bien?',
      'INSP: Mejor que la alarma, Charo. La alarma no vio el paraguas.'
    ] },
    tique: { respuesta: [
      'INSP: ¿Le suena este aparcamiento?',
      'El San Roque, ahí al lado. De ahí salió el coche oscuro que casi se me lleva la pizarra.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Y de esto, me informa?', 'Ahí no llego, cielo. Desde la barra no se ve.'],
    ['INSP: ¿Le suena?', 'Ni idea. ¿Te pongo algo?'],
    ['INSP: ¿Sabe algo de esto?', 'Eso no me lo ha contado nadie. Y a mí me lo cuentan todo.']
  ]
},

eusebio: {
  ficha: 'Treinta años en la misma garita. No tiene prisa, no tiene móvil y no olvida una matrícula.',
  coartada: null,
  saludo: [
    'Buenas. Si viene a aparcar, hay sitio. Si viene a preguntar, también.',
    'INSP: A preguntar. Inspectora De la Peña.',
    '(Lo apunta.) De la Peña. Diez y… pico. A pie.',
    'INSP: ¿Me ha apuntado?',
    'Aquí consta todo el mundo.'
  ],
  saludoVuelta: [
    ['Usted otra vez. (Lo apunta.) Nueva entrada.', 'INSP: ¿Me hace precio?', 'A pie es gratis.'],
    ['A ver si usted lo sabe. Cinco letras: «no la dice el sospechoso».', 'INSP: Pues son seis: verdad.', '(Borra.) Ya decía yo que no cabía.'],
    ['Buenas. Siéntese junto a la estufa. No cobro.', 'INSP: Con lo que cobra usted por un tique perdido, ya puede.']
  ],
  despedida: [
    ['INSP: Gracias, Eusebio.', '(Lo apunta.) Salida, a pie. Sin incidencias.'],
    ['INSP: Que se le dé bien el crucigrama.', 'No hay prisa. Este es de marzo.'],
    ['Si se acuerda de un río de cuatro letras, vuelva.', 'INSP: Lo pondré en el informe.']
  ],
  preguntas: [
    { id: 'eu_coche', tema: 'El coche', texto: 'El coche 4718 KRN', si: null, da: ['coche_entra', 'coche_sale'],
      respuesta: [
        'INSP: Anoche tuvo aquí un coche. Matrícula 4718 KRN.',
        'Como para no acordarme. Entró a las 20:47. Salió a las 21:52. Y sin tique.',
        'INSP: ¿Lo había perdido?',
        'Eso dijo. Sin tique se paga el día entero y se firma un impreso. Está en el libro. Mírelo.'
      ],
      repetir: 'Entrada, 20:47. Salida, 21:52. Tique perdido. Consta en el libro.' },
    { id: 'eu_otros', tema: 'El coche', texto: '¿Hubo más coches?', si: 'preg:eusebio.eu_coche', da: [],
      respuesta: [
        'INSP: ¿Entró alguien más a esas horas?',
        '¿Un domingo, lloviendo? Nadie. La radio, la estufa y el siete vertical.',
        'INSP: ¿Y lo sacó?',
        'El coche, sí. El siete vertical, no.'
      ],
      repetir: 'Ninguno más. Si hubiera pasado una bicicleta, constaría.' },
    { id: 'eu_hombre', tema: 'El conductor', texto: '¿Cómo era el conductor?', si: null, da: ['eusebio_olor'],
      respuesta: [
        'INSP: ¿Recuerda al conductor de anoche?',
        'Bigote. Chaqueta buena. Bufanda verde, con un hilo colgando. Me dio las gracias tres veces.',
        'INSP: Un hombre educado.',
        'Tres veces no es educación. Y olía a limpiametales.',
        'INSP: ¿Seguro?',
        'Hice la mili sacando brillo a hebillas, señora. Ese olor no se olvida.'
      ],
      repetir: 'Bigote, bufanda verde con un hilo suelto y olor a limpiametales. No se me va de la nariz.' },
    { id: 'eu_nervios', tema: 'El conductor', texto: '¿Estaba nervioso?', si: 'preg:eusebio.eu_hombre', da: [],
      respuesta: [
        'INSP: ¿Lo notó nervioso?',
        'Discutió por los veinticuatro euros. Luego me dio cincuenta y se fue sin esperar el cambio.',
        'INSP: O sea, que le sobraba el dinero y le faltaba tiempo.',
        'El cambio lo tengo ahí, en un sobre. Yo no me quedo con nada de nadie.'
      ],
      repetir: 'Dejó veintiséis euros de cambio. Ahí siguen, en el sobre. Constan.' }
  ],
  alMostrar: {
    tique: { da: ['coche_entra'], respuesta: [
      'INSP: Creo que esto es suyo.',
      '¡Hombre! El tique perdido. 20:47. Misma matrícula.',
      '¿Dónde estaba? No me lo diga: donde no debía.',
      'INSP: Donde menos debía.'
    ] },
    registro_parking: { da: ['coche_sale'], respuesta: [
      'INSP: ¿Esta es la firma del conductor?',
      'La misma. A las 21:52. Le temblaba la mano, pero se lee.',
      'INSP: Julián Ores.',
      'Con apellido y todo. Otros ponen un garabato.'
    ] },
    peldano: { da: ['eusebio_olor'], respuesta: [
      'INSP: ¿Había visto antes una lana como esta?',
      '(Se la acerca a los ojos.) Anoche. El hilo que le colgaba de la bufanda. Al del limpiametales.',
      'INSP: ¿Qué limpiametales?',
      'Al que olía, señora. De arriba abajo.'
    ] },
    candelabro: { da: ['eusebio_olor'], respuesta: [
      'INSP: ¿Qué le parece?',
      '(Lo huele de lejos.) Limpiametales. A eso mismo olía el de anoche, el del tique perdido.',
      'INSP: Tiene usted mejor nariz que el laboratorio.',
      'Pues que conste.'
    ] }
  },
  neutras: [
    ['INSP: ¿Sabe algo de esto?', 'No consta en el libro. Y si no consta, no ha pasado.'],
    ['INSP: ¿Y esto?', 'No sé. ¿Sabe usted un río de cuatro letras?', 'INSP: Ebro.', '(Lo prueba. Cabe. Me mira con otro respeto.)'],
    ['INSP: Tómese su tiempo.', '(Se toma un minuto entero.) No.']
  ]
},

amparo: {
  ficha: 'Taquillera desde hace cuarenta y seis años. Conoce los finales de todas las películas y no se calla ninguno.',
  coartada: null,
  saludo: [
    'La sesión no empieza hasta las cuatro, querida.',
    'INSP: No vengo por la película. Inspectora De la Peña.',
    '¡Una inspectora! Por fin. Cuarenta y seis años esperando esta escena.',
    'Pregunte. De perfil, si puede. La luz viene de ahí.'
  ],
  saludoVuelta: [
    ['Ha vuelto. Todas vuelven. ¿Pasillo o centro?', 'INSP: De pie, gracias. Solo es un momento.'],
    ['Entra la inspectora. Lluvia. Música de violín.', 'INSP: Yo oigo la máquina de palomitas.', 'Le falta imaginación, querida.'],
    ['La esperaba. Llevo el pintalabios bueno.', 'INSP: Se nota, Amparo. Se nota.']
  ],
  despedida: [
    ['INSP: Muchas gracias, Amparo.', 'A usted. Salga despacio, que queda mejor.'],
    ['¿Quiere que le diga cómo acaba la de esta tarde?', 'INSP: No, por favor.', 'Es el mayordomo.'],
    ['INSP: Nos vemos.', '«Siempre nos quedará el Lumbreras». (Suspira.) Fundido a negro.']
  ],
  preguntas: [
    { id: 'am_marta', tema: 'Marta', texto: '¿Vino Marta anoche?', si: null, da: ['marta_entra_cine', 'marta_sale_cine'],
      respuesta: [
        'INSP: ¿Estuvo aquí anoche Marta Valcárcel?',
        'Fila siete, butaca doce. Recogió la entrada a las ocho menos cinco.',
        'INSP: ¿Y la vio salir?',
        'Con todo el mundo, a las diez y media. Con los ojos hinchados. Y era una comedia, imagínese.'
      ],
      repetir: 'Entró a las ocho menos cinco y salió a las diez y media. La siete, la doce.' },
    { id: 'am_salio', tema: 'Marta', texto: '¿Salió a media película?', si: null, da: ['marta_vestibulo'],
      respuesta: [
        'INSP: Piénselo bien. ¿Salió en algún momento de la sala?',
        'A las nueve y diez. A hablar por teléfono. Diez minutos, llorando en ese sofá, delante de mí.',
        'INSP: ¿No salió a la calle?',
        'La puerta, ni tocarla. Le di un pañuelo y volvió adentro.',
        'Lloraba muy bien. Sin hacer ruido. Eso no se enseña.'
      ],
      repetir: 'A las nueve y diez, diez minutos, en ese sofá. Y otra vez para dentro.' },
    { id: 'am_puerta', tema: 'Marta', texto: '¿Hay otra puerta?', si: 'preg:amparo.am_salio', da: [],
      respuesta: [
        'INSP: ¿Pudo irse después por otra puerta?',
        'La de emergencia. Pero tiene alarma, y suena como una ópera.',
        'INSP: ¿Y anoche?',
        'Anoche no hubo ópera, querida.'
      ],
      repetir: 'Solo la de emergencia. Y canta. Anoche, ni una nota.' },
    { id: 'am_ernesto', tema: 'Ernesto', texto: '¿Conocía a Ernesto?', si: null, da: [],
      respuesta: [
        'INSP: ¿Conocía usted al tío de Marta?',
        'Venía los miércoles. Solo. Siempre me daba el importe justo.',
        'Una vez me dijo que yo era «una pieza auténtica».',
        'INSP: Viniendo de él, eso era una declaración.',
        '(Se gira hacia los carteles.) Y yo le contesté: «Siguiente, por favor». Qué tonta.'
      ],
      repetir: '«Una pieza auténtica». Déjeme quedarme con esa frase, querida.' }
  ],
  alMostrar: {
    entrada_cine: { da: ['marta_entra_cine', 'marta_sale_cine'], respuesta: [
      'INSP: ¿Esta letra es suya?',
      'Cuarenta y seis años de caligrafía. La siete, la doce. Recogida a las ocho menos cinco.',
      'Y no se fue hasta las diez y media. Lo firmo donde haga falta. ¿Hay fotógrafos?',
      'INSP: De momento, no.',
      'Avíseme.'
    ] },
    taza: { respuesta: [
      'INSP: ¿Le suena este color?',
      'El rojo de Marta. Me lo dejó anoche en el pañuelo. Precioso tono. Trágico.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Y esto?', 'Eso no sale en esta película, querida.'],
    ['INSP: ¿Le suena de algo?', 'No. Y tengo memoria de actriz.'],
    ['INSP: Fíjese bien.', '(Se retoca el moño.) Siguiente pregunta.']
  ]
},

tecnica: {
  ficha: 'Firma los informes y tutea al microscopio. Compañera de la inspectora desde hace diez años.',
  coartada: null,
  saludo: [
    'De la Peña. Has tardado. Tengo el café frío y el informe caliente.',
    'INSP: Buenos días a ti también, Inés. ¿Has regado tú la planta?',
    'Nadie sabe quién riega la planta. Es mi caso más antiguo.'
  ],
  saludoVuelta: [
    { si: 'julian_derrumbe', lineas: ['Me han dicho que ha pedido abogado. ¿Le enseñaste mi huella?', 'INSP: Le enseñé la suya, Inés.'] },
    ['¿Me traes algo o vienes a por conversación?', 'INSP: ¿No pueden ser las dos cosas?', 'Los lunes, no.'],
    ['Pasa. No toques eso. Eso tampoco.', 'INSP: Diez años y todavía no te fías.', 'Diez años y sigues tocándolo todo.'],
    ['Ramón y yo te estábamos echando de menos.', 'INSP: Dale recuerdos al microscopio.']
  ],
  despedida: [
    ['INSP: Me voy a la calle, que aquí hace un frío…', 'Es por las pruebas. Y por ti, que así no te quedas.'],
    ['Tráeme cosas, ¿eh? Con bolsita y etiqueta.', 'INSP: Sí, mamá.'],
    ['INSP: Si te sale algo, llámame.', 'Si te atascas, llámame tú. Que te conozco.']
  ],
  preguntas: [
    { id: 'in_caida', tema: 'Ernesto', texto: '¿Fue una caída?', si: null, da: ['muerte'],
      respuesta: [
        'INSP: Dime que se cayó, Inés, y me voy a desayunar.',
        'Pues no desayunas. Quien se cae se da en los codos, en las rodillas, en la espalda. Ernesto tiene un golpe. Uno.',
        'INSP: Así que lo mataron.',
        'Entre las nueve y las diez de la noche. Tienes el informe en la mesa, firmado y sin faltas.'
      ],
      repetir: 'Que no, que no se cayó. Un solo golpe, entre las nueve y las diez. Está en el informe.' },
    { id: 'in_arma', tema: 'Ernesto', texto: '¿Qué arma busco?', si: 'preg:tecnica.in_caida', da: [],
      respuesta: [
        'INSP: ¿Con qué le dieron?',
        'Algo pesado y de base cuadrada. La herida tiene una esquina perfecta. Las escaleras no hacen eso.',
        'INSP: En una tienda de antigüedades. Muy fácil me lo pones.',
        'Busca lo que esté demasiado limpio. La gente limpia lo que le preocupa.'
      ],
      repetir: 'Pesado, base cuadrada y sospechosamente limpio. Como mi exmarido.' },
    { id: 'in_analisis', tema: 'El laboratorio', texto: '¿Qué puedes analizar?', si: null, da: [],
      respuesta: [
        'INSP: ¿Qué te traigo?',
        'Huellas, fibras y manchas. Tengo muestras de la ropa y las huellas de todos.',
        'INSP: ¿Y mis intuiciones?',
        'No caben en el microscopio. Lo hemos intentado.'
      ],
      repetir: 'Huellas, fibras y manchas. Intuiciones, en la ventanilla de al lado.' },
    { id: 'in_culpable', tema: 'El laboratorio', texto: 'Creo que ya lo tengo', si: 'julian_volvio lab:candelabro', da: [],
      respuesta: [
        'INSP: Creo que ya sé quién fue.',
        'Enhorabuena. Eso es media faena. Ahora elige tres pruebas que lo señalen a él, no solo al crimen.',
        'INSP: ¿Y luego?',
        'Luego, a dormir. Que tienes cara de lunes.'
      ],
      repetir: 'Tres pruebas que lo señalen a él. Las que solo digan «hubo un crimen» no te valen.' }
  ],
  alMostrar: {
    candelabro: { da: [],
      respuesta: [
        'INSP: Te traigo un regalo.',
        'Base cuadrada, limpísimo… Me encantas. Vamos a analizarlo y le buscamos huellas.'
      ],
      variantes: [{ si: 'lab:candelabro', da: [], respuesta: [
        'INSP: ¿Seguro que es el arma?',
        'Segurísimo. Y la huella está en el producto de limpieza.',
        'INSP: O sea, que no la dejó otro día.',
        'La dejó limpiando. Hay gente que no debería limpiar nunca.'
      ] }] },
    peldano: { da: [],
      respuesta: [
        'INSP: Mira lo que había en la astilla.',
        'Una hebra verde. Pásamela, que la analizo y la comparo con la ropa de todos.'
      ],
      variantes: [{ si: 'lab:peldano', da: [], respuesta: ['INSP: ¿Y la hebra?', 'De la bufanda de Julián, sin duda. La lana es muy habladora.'] }] },
    taza: { da: [],
      respuesta: [
        'INSP: Una taza con pintalabios.',
        'Bonito color. Pero lo que importa es la hora. Déjame analizar el té.'
      ],
      variantes: [{ si: 'lab:taza', da: [], respuesta: ['INSP: Entonces, la taza…', 'De la merienda. Por la tarde. Esa taza no estuvo en el crimen, solo en mal sitio.'] }] },
    trapo: { da: [],
      respuesta: [
        'INSP: Esto salió de un cubo de basura.',
        'Tú sí que sabes tratarme. Huele a limpiametales y a alguien con prisa. Vamos a analizarlo.'
      ],
      variantes: [{ si: 'lab:trapo', da: [], respuesta: ['INSP: Sangre en el taller de Carmen.', 'Sangre y limpiametales. Y ni rastro de pintura. Quisieron que miráramos a Carmen.'] }] },
    estante: { respuesta: [
      'INSP: El polvo del estante está entero.',
      'Pues si nadie tocó el polvo, nadie subió. La escalera es decorado. Como en el teatro.'
    ], da: [] },
    tique: { da: ['coche_entra'], respuesta: [
      'INSP: ¿Me sacas algo de esto?',
      'Una matrícula y una hora: las 20:47. Para leer no me necesitas a mí.',
      'Llévaselo al vigilante del aparcamiento.'
    ] },
    informe_forense: { da: ['muerte'], respuesta: [
      'INSP: ¿Esto lo mantienes delante de un juez?',
      'Del derecho y del revés: un golpe, una base cuadrada, entre las nueve y las diez.'
    ] }
  },
  neutras: [
    ['INSP: ¿Y con esto?', 'Eso no me dice nada. Y mira que yo hablo con piedras.'],
    ['INSP: ¿Te sirve?', 'A ti, quizá. A Ramón, no.'],
    ['INSP: ¿Qué hago con esto?', 'Guárdalo. A veces las piezas encajan al final. Otras veces son basura.']
  ]
}
};
PERSONAS.forEach(p => Object.assign(p, DIALOGOS[p.id]));

/* ───────────────────────── AYUDA (Inés, por teléfono) ─────────────────────────
   Se da la primera cuya condición se cumple: cada una desaparece al dar el paso. */
const AYUDA = [
  { si: '!hallazgo', texto: 'Empieza por Nico, el agente que está en la calle. Pregúntale qué tenemos. Y no me lo asustes.' },
  { si: '!lugar:tienda', texto: '¿Sigues en la calle? Entra en la tienda, mujer: la puerta de cristal.' },
  { si: '!lugar:trastienda', texto: 'Ernesto murió en la trastienda. Al fondo de la tienda, detrás de la cortina.' },
  { si: '!candelabro', texto: 'En la trastienda, a la izquierda, hay un estante lleno de polvo. Y algo que brilla demasiado. Míralo.' },
  { si: '!peldano', texto: 'Mira de cerca la escalera de mano de la trastienda. Peldaño a peldaño.' },
  { si: '!estante', texto: 'En la trastienda, mira arriba: el estante donde se apoya la escalera.' },
  { si: '!taza', texto: 'En la trastienda hay una mesita con dos tazas. Alguien merendó. Échale un ojo.' },
  { si: '!tique', texto: 'Agáchate un poco: mira debajo de la cómoda de la trastienda. Las cosas pequeñas ruedan.' },
  { si: '!informe_forense', texto: 'Ven a verme. Coge el coche patrulla de la calle y, en comisaría, cruza al laboratorio. El informe está en mi mesa.' },
  { si: '!lab:candelabro', texto: 'Ese candelabro me quita el sueño. Analízalo en el laboratorio: seguro que esconde una huella.' },
  { si: '!lab:peldano', texto: 'Tienes una hebra verde del peldaño sin analizar. Al laboratorio con ella.' },
  { si: '!lab:taza', texto: 'Analiza en el laboratorio la taza del pintalabios. El té me dirá la hora.' },
  { si: '!julian_dice_casa', texto: 'Julián sigue en comisaría, en la sala de interrogatorios. Pregúntale por su coartada.' },
  { si: '!registro_alarma', texto: 'Vuelve a la tienda. Junto a la puerta de la calle está el panel de la alarma, y guarda las horas.' },
  { si: '!llave', texto: 'El despacho de arriba está cerrado, pero hay una copia de la llave. Mira dentro del reloj de pie, en la tienda.' },
  { si: '!agenda', texto: 'Ya tienes la llave: sube al despacho por la escalera de la tienda y mira la agenda del escritorio.' },
  { si: '!libro_cuentas', texto: 'En el despacho, a la izquierda, hay un tomo colocado del revés. Nadie ordenado hace eso. Sácalo.' },
  { si: '!carta', texto: 'En el corcho del despacho hay una carta clavada. Léela, que para eso está.' },
  { si: '!tomas_cena', texto: 'Tomás Rey espera en la tienda, de morros. Pregúntale dónde estuvo anoche.' },
  { si: '!tique_restaurante', texto: 'Tomás ha dejado la cuenta de su cena en la bandeja del mostrador de la tienda. Mírala.' },
  { si: '!tomas_secreto', texto: 'En la cuenta de Tomás hay dos cubiertos. Pregúntale con quién cenó. Está en la tienda.' },
  { si: '!tomas_vendedor', texto: 'Pregúntale a Tomás qué pasó con el cuadro. Quiero saber quién se lo vendió.' },
  { si: '!foto_carmen', texto: 'Ve al taller, por la puerta del fondo de la trastienda, y mira la cámara de fotos.' },
  { si: '!trapo', texto: 'En el taller, mira el cubo de la basura. Ya, ya. Ponte guantes.' },
  { si: '!lab:trapo', texto: 'Ese paño del taller, tráemelo. Analízalo en el laboratorio y salimos de dudas.' },
  { si: '!carmen_dice_1830', texto: 'Carmen está en el taller. Pregúntale a qué hora se fue ayer.' },
  { si: '!carmen_verdad', texto: 'Carmen no se fue a las seis y media. Vuelve al taller y enséñale el registro de la alarma.' },
  { si: '!carmen_escalera', texto: 'Ahora que Carmen dice la verdad, pregúntale por la escalera: dónde estaba cuando se fue.' },
  { si: '!carmen_copias', texto: 'En la carta salen unas iniciales: «C. L.». ¿Carmen Lillo? Enséñasela, en el taller.' },
  { si: '!marta_cine', texto: 'La sobrina, Marta, está en el Café La Perla, en la misma calle. Pregúntale por anoche. Con cariño.' },
  { si: '!llamada_julian', texto: 'Sigue con Marta, en el café. Pregúntale por Julián.' },
  { si: '!vertigo', texto: 'Pregúntale a Marta, en el café, si su tío subía a la escalera.' },
  { si: '!marta_perdon', texto: 'En la agenda de Ernesto hay una nota para Marta. Enséñasela, en el café. Le va a hacer falta.' },
  { si: '!charo_visita', texto: 'Habla con Charo, la del café. Desde esa barra se ve la tienda: pregúntale si vio algo anoche.' },
  { si: '!luz_despacho', texto: 'Tira de Charo un poco más, en el café: pregúntale si había luz en la tienda.' },
  { si: '!lugar:cine', texto: 'Comprueba lo de Marta. Al cine se va por la puerta del fondo del café, la que da a la avenida.' },
  { si: '!marta_vestibulo', texto: 'En el cine, pregúntale a Amparo si Marta salió a media película. Ten paciencia: es muy de teatro.' },
  { si: '!entrada_cine', texto: 'En el cine, mira la planilla que hay en la taquilla.' },
  { si: '!golpe', texto: 'La vecina del balcón, en la calle, tiene un oído finísimo. Pregúntale qué oyó anoche.' },
  { si: '!registro_parking', texto: 'El tique es del aparcamiento de la calle, el del arco. Entra y mira el libro de registro.' },
  { si: '!eusebio_olor', texto: 'En el aparcamiento, pregúntale a Eusebio cómo era el conductor.' },
  { si: '!julian_volvio', texto: 'Julián dice que no volvió ni tocó el coche. Ve a comisaría y enséñale el tique del aparcamiento.' },
  { si: '!julian_lapsus', texto: 'Aprieta un poco a Julián, en comisaría: pregúntale quién le abrió la puerta.' },
  { si: '!julian_derrumbe', texto: 'Ahora sí. Pregúntale a Julián por su huella en el candelabro. Y respira.' },
  { si: null, texto: 'Lo tienes todo. Haz la acusación y elige tres pruebas que lo señalen a él, no solo al crimen.' }
];

/* ───────────────────────── SOLUCIÓN ───────────────────────── */
const FINAL = [
  { texto: 'Ernesto Valcárcel había descubierto que en su tienda se vendían copias como auténticas. Y que el vendedor era siempre el mismo: Julián Ores, su socio desde hacía veintidós años.' },
  { texto: 'El domingo, a las 20:55, le abrió la puerta. Quería una explicación. Y le avisó: el martes llevaría el libro de cuentas a comisaría.', vineta: 'final1' },
  { texto: 'Discutieron. A las 21:20, Julián cogió lo que tenía más a mano: un candelabro de bronce. Un solo golpe. Doña Virtudes lo oyó desde su casa.', vineta: 'final2' },
  { texto: 'A las 21:25 subió al despacho a por el libro. Revolvió los cajones y arrancó el domingo de la agenda. Ni pasó la página ni miró en la librería.' },
  { texto: 'A las 21:35 trajo la escalera del taller para fingir una caída. No pensó en el vértigo de Ernesto, ni en el polvo, ni en la hebra que dejaba su bufanda.', vineta: 'final3' },
  { texto: 'Limpió el candelabro y tiró el paño en el taller, para que miráramos a Carmen. Lo dejó tan limpio que era lo único que brillaba. Con su huella puesta.' },
  { texto: 'Se marchó a las 21:46. Al agacharse en la trastienda se le había caído el tique. A las 21:52 tuvo que firmar un impreso con su nombre y su apellido.', vineta: 'final4' },
  { texto: 'A las 22:15 llamó a Marta para parecer preocupado. Fue la llamada de más. Ernesto tasaba muy bien los objetos; a su socio lo tasó demasiado tarde.' }
];
FINAL.forEach(f => { if (f.vineta) f.arte = VINETAS[f.vineta]; });

window.CASO = {
  id: 'caso1', titulo: 'La escalera del anticuario',
  intro: [
    'Lunes por la mañana. En el casco viejo, la lluvia limpia las calles. Casi todas.',
    'Ernesto Valcárcel, anticuario, 62 años, ha aparecido muerto en su trastienda, al pie de una escalera. Un accidente, dicen.',
    'Pero hay accidentes demasiado ordenados. Y para esos llaman siempre a la misma persona: la Inspectora De la Peña.'
  ],
  inicio: 'calle',
  lugares: LUGARES, pistas: PISTAS, personas: PERSONAS, hechos: HECHOS, ayuda: AYUDA,
  laboratorio: { persona: 'tecnica', lugar: 'laboratorio' },
  solucion: {
    culpable: 'julian', clavesMinimas: 3,
    fallo: {
      culpable: 'Algo no encaja, inspectora. Esa persona tiene secretos, pero repase las horas: dónde estaba cada uno entre las nueve y las diez, y quién puede probarlo.',
      pruebas: 'Va por buen camino, pero estas pruebas no bastan. Algunas dicen que hubo un crimen, no quién lo cometió. Elija las que sitúen a esa persona allí o expliquen por qué lo hizo.'
    },
    final: FINAL,
    epilogo: [
      'Julián Ores confesó esa misma tarde. En su casa aparecieron once copias más y un paraguas todavía húmedo.',
      'Marta reabrió la tienda con flores en el escaparate. Junto a la caja, enmarcada, la nota de la agenda: «Decirle que SÍ».',
      'Carmen tiene ahora su propio rincón: «Copias auténticas, firmadas por delante». Se venden mejor que los originales.',
      'Tomás recuperó su dinero y se quedó el bodegón. Dice que le ha cogido cariño al limón.',
      'Eusebio devolvió el sobre con el cambio. Amparo ya cuenta el final del caso en la taquilla. Charo sigue informando.',
      'Doña Virtudes invitó a caldo a toda la comisaría. Nico repitió dos veces. El gato Comisario, por fin, ha dejado de bufar.',
      'Inés archivó el informe y escribió en la tapa: «No existe el crimen perfecto. Y menos, con De la Peña de guardia».'
    ]
  }
};
})();
