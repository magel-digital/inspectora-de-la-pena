/* CASO 5 — «La barca vacía»  (dueño: GUION-5). Basado en un caso real.
   Formato: CONTRATO.md + cabecera de caso1.js (diálogos v2). Se registra en window.CASOS.caso5 y en window.CASOS[5] (alias no enumerable).
   Usa además: personas[].corto · hechos[].orden · pistas[].situa · analisis.fibra/prendas · solucion.fallo.porPersona/porPrueba/situa (ya los lee el motor).
   Nuevo y OPCIONAL para el motor:
   · acusacion.preguntas = [{id, texto, opciones:[{id,texto}], correcta, fallo}]  → método y móvil, tras elegir culpable y pruebas.
   · lugares[].figurantes = [{id, nombre, arte, textos}]  → para pasarlos a SPRITES.caso5.lugares[x].figurantes.
   Comprobación: node test/guion5_check.js [-v] */
(function () {
'use strict';
const sal = (id, nombre, destino, si, bloqueado) => ({ id, tipo: 'salida', nombre, destino, si: si || null, ...(bloqueado ? { bloqueado } : {}) });
const pis = (id, nombre, pista, si, bloqueado) => ({ id, tipo: 'pista', nombre, pista, si: si || null, ...(bloqueado ? { bloqueado } : {}) });
const per = (id, nombre, persona, si) => ({ id, tipo: 'persona', nombre, persona, si: si || null });
const dec = (id, nombre, texto) => ({ id, tipo: 'decorado', nombre, texto });

/* ───────────────────────── LUGARES ───────────────────────── */
const LUGARES = [
{
  id: 'embarcadero', nombre: 'Embarcadero', edificio: 'Puente Viejo',
  descripcion: 'Lunes, nueve de la mañana. Llueve sobre el Sera. De aquí salió una barca hace nueve días. Volvió ella sola.',
  arte: 'Embarcadero de madera en un río de montaña, mañana lluviosa de otoño, niebla baja y chopos amarillos. FONDO CENTRO: puente medieval de piedra de un solo arco. IZQUIERDA, al pie del puente: hostal de piedra de tres plantas con luz cálida en las ventanas y puerta de madera (salida al hostal). DERECHA, segundo plano: portón ancho de un aserradero con troncos apilados (salida). CENTRO: pasarela de madera sobre el agua, con un noray y una soga cortada al ras del que no cuelga nada. PRIMER PLANO IZQUIERDA: panel de madera con una tabla de anotaciones, sin texto legible. PRIMER PLANO DERECHA: furgoneta verde vieja aparcada, con la puerta abierta y el asiento muy adelantado; detrás, coche patrulla (salida). FONDO DERECHA: nave roja de bomberos junto al río (salida). FONDO IZQUIERDA: camino de tierra que sube entre árboles (salida al tejar y a la casa forestal), con dos flechas de madera sin letras. De pie: la agente Lola en el CENTRO-DERECHA, al principio de la pasarela.',
  ambiente: ['lluvia', 'niebla', 'panoramica'], visibleSi: null,
  elementos: [
    sal('em_hostal', 'Hostal El Tajamar', 'hostal'),
    sal('em_aserradero', 'Aserradero Escuín', 'aserradero'),
    sal('em_nave', 'Nave de bomberos', 'nave'),
    sal('em_patrulla', 'Coche patrulla: ir a comisaría', 'comisaria'),
    sal('em_tejar', 'Camino del tejar', 'tejar', 'bal_dice_casa', 'Un camino con barro hasta los tobillos. Sin un buen motivo, mis zapatos se niegan.'),
    sal('em_forestal', 'Pista de la casa forestal', 'casa_forestal', 'grano_fosil', 'La pista de los forestales. Hoy por hoy no tengo ninguna pregunta que hacerle a un árbol.'),
    pis('em_tablilla', 'Tabla del río', 'tablilla_rio'),
    per('em_lola', 'Agente Lola Arnal', 'lola')
  ],
  figurantes: [{ id: 'fig_paraguas', nombre: 'Jubilado con paraguas', arte: 'Hombre de unos 80 años, boina, gabardina y paraguas negro abierto, mirando el río de perfil.', textos: ['Yo miro el río, señora. El río no me mira a mí.', 'Hoy baja marrón. Mañana, ya veremos.'] }]
},
{
  id: 'hostal', nombre: 'Comedor del hostal', edificio: 'Hostal El Tajamar',
  descripcion: 'Leña, caldo y una ventana sobre el puente. Al fondo, un hombre enorme lleva una hora mirando el mismo vaso de vino.',
  arte: 'Comedor de hostal de montaña, vigas de madera, chimenea encendida a la IZQUIERDA, luz cálida. FONDO CENTRO: gran ventana con lluvia por la que se ven el puente de piedra y el embarcadero; en el marco, una camarita blanca que mira fuera y, debajo, una pantalla pequeña encendida con una imagen borrosa del puente. DERECHA: mostrador de recepción de madera con un libro de registro grande abierto y un casillero de llaves detrás. PRIMER PLANO IZQUIERDA: mesa con baraja española, tapete verde y un vaso de vino. ARRIBA DERECHA: pared con fotos antiguas de navateros en balsas de troncos. BORDE DERECHO: puerta a la calle (salida). De pie: Visi detrás del mostrador; Fermín, junto a la mesa de la IZQUIERDA.',
  ambiente: ['lampara', 'lluvia'], visibleSi: null,
  elementos: [
    sal('ho_salida', 'Salir al embarcadero', 'embarcadero'),
    pis('ho_libro', 'Libro de registro', 'libro_hostal'),
    pis('ho_pantalla', 'Pantalla de la ventana', 'foto_puente', 'camara_visi', 'Una pantallita con el puente en gris. Alguien aquí mira el tiempo sin levantarse. Habrá que preguntar.'),
    per('ho_visi', 'Visi Campo, la hostelera', 'visi'),
    per('ho_fermin', 'Fermín Abós', 'fermin'),
    dec('ho_fotos', 'Fotos de navateros', 'Hombres de pie sobre troncos, río abajo, sin casco ni chaleco. Ninguno sentado. Ni uno solo.'),
    dec('ho_chimenea', 'Chimenea', 'Buen fuego. Lo pienso dejar para el final, porque si me acerco ahora ya no me levanto.')
  ]
},
{
  id: 'aserradero', nombre: 'Aserradero', edificio: 'Aserradero Escuín',
  descripcion: 'La sierra lleva nueve días parada. Irene Escuín cuenta tablones como si alguien se los hubiera preguntado.',
  arte: 'Interior de aserradero antiguo, techo alto de cerchas, serrín en el suelo, luz gris por ventanales sucios y una lámpara cálida. CENTRO: gran sierra de cinta parada, con un tronco a medio cortar. IZQUIERDA, pared: calendario grande de taller con hojas y anotaciones ilegibles, y un clavo con papeles pinchados (una carta con membrete encima). DERECHA, segundo plano: portón abierto al patio con un coche pequeño azul claro aparcado; en su salpicadero se ve un papelito. PRIMER PLANO DERECHA: estufa de hierro encendida y, delante, unos botines de mujer de ante marrón con barro. FONDO IZQUIERDA: escalera de madera que sube a una oficina acristalada con luz (salida). BORDE DERECHO: calle (salida). FONDO DERECHA, tras el portón: verja lejana y un cementerio en la loma con un árbol alto y oscuro (salida). De pie: Irene, CENTRO-DERECHA, junto a una pila de tablones.',
  ambiente: ['polvo', 'lampara'], visibleSi: null,
  elementos: [
    sal('as_salida', 'Salir al embarcadero', 'embarcadero'),
    sal('as_escalera', 'Subir a la oficina', 'oficina'),
    sal('as_loma', 'Camino del cementerio', 'cementerio', 'irene_verdad', 'El cementerio, en la loma. Todavía no tengo a nadie a quien visitar allí. Ojalá siga así.'),
    pis('as_calendario', 'Calendario del taller', 'calendario'),
    pis('as_clavo', 'Papeles en el clavo', 'carta_nerin'),
    pis('as_coche', 'Coche de Irene', 'tique_gasolina'),
    pis('as_botines', 'Botines junto a la estufa', 'botines', 'grano_fosil', 'Unos botines secándose. Barro tienen, sí. Pero hoy tenemos barro todos.'),
    per('as_irene', 'Irene Escuín', 'irene')
  ]
},
{
  id: 'oficina', nombre: 'Oficina de la Asociación', edificio: 'Aserradero Escuín',
  descripcion: 'Asociación de Navateros del Sera. Cuatro archivadores, tres lápices en paralelo y un administrador que me espera de pie.',
  arte: 'Oficina pequeña y muy ordenada en un altillo acristalado sobre el aserradero, lámpara de flexo cálida. CENTRO: escritorio impecable con tres lápices alineados y una carpeta de extractos bancarios abierta. IZQUIERDA: archivador metálico con un cajón abierto del que asoma una factura con sello. DERECHA: perchero de pie con un jersey de lana gris y dos ganchos vacíos; debajo, unas botas de agua verdes casi nuevas sobre un periódico. PRIMER PLANO DERECHA: cajita metálica de recibos, abierta. FONDO CENTRO: maqueta de un museo con tejado de madera, bajo una urna. ARRIBA IZQUIERDA: vitrina con cañas de pescar. FONDO IZQUIERDA: barandilla y escalera que baja (salida). De pie: Román, detrás del escritorio, CENTRO-DERECHA.',
  ambiente: ['lampara', 'polvo'], visibleSi: null,
  elementos: [
    sal('of_bajar', 'Bajar al aserradero', 'aserradero'),
    pis('of_extracto', 'Carpeta del banco', 'extracto'),
    pis('of_archivador', 'Factura en el archivador', 'factura_tejado'),
    pis('of_caja', 'Caja de recibos', 'tique_botas'),
    pis('of_botas', 'Botas bajo el perchero', 'botas_roman', 'informe_forense', 'Botas de agua, talla media, casi nuevas. Por fuera las han lavado a conciencia. Yo las mías ni las miro.'),
    per('of_roman', 'Román Lacasta', 'roman', '!lab:botas_roman'),
    dec('of_maqueta', 'Maqueta', 'El Centro de la Navata, en pequeñito. El tejado es precioso. Por ochenta y cuatro mil euros, ya puede.'),
    dec('of_perchero', 'Perchero', 'Un gancho para cada uno, y las chaquetas tocándose. En las oficinas pequeñas se comparte hasta la pelusa.')
  ]
},
{
  id: 'nave', nombre: 'Nave de rescate', edificio: 'Parque de bomberos',
  descripcion: 'Trajes de buzo escurriendo y, sobre dos caballetes, la barca de Leandro. Nueve días buscando debajo del agua.',
  arte: 'Nave de bomberos de montaña con puerta grande abierta al río, luz gris exterior y focos cálidos. CENTRO: barca de madera de fondo plano, verde y blanca, de unos cuatro metros, sobre dos caballetes; se ven bien los dos remos atados a la borda con un cordel fino verde brillante y, en el fondo interior, una mancha de barro gris. IZQUIERDA: perchero con trajes de neopreno y un chaleco salvavidas naranja colgado. DERECHA: mesa metálica con una bandeja grande vacía (más tarde, con una chaqueta roja doblada). FONDO DERECHA: vehículo rojo todoterreno de bomberos (salida al embalse). FONDO IZQUIERDA: puerta pequeña (salida). ARRIBA CENTRO: mapa grande del río con chinchetas, sin texto. De pie: Elías, entre la barca y la mesa.',
  ambiente: ['lampara', 'lluvia'], visibleSi: null,
  elementos: [
    sal('na_salida', 'Salir al embarcadero', 'embarcadero'),
    sal('na_todoterreno', 'Todoterreno: ir al embalse', 'embalse', 'barca_hallada', 'Un todoterreno rojo. No me van a dejar conducirlo. Lo sé porque ya lo he preguntado con los ojos.'),
    pis('na_remos', 'Remos de la barca', 'remos'),
    pis('na_barro', 'Fondo de la barca', 'barro_barca'),
    pis('na_chaleco', 'Chaleco salvavidas', 'chaleco'),
    pis('na_bandeja', 'Bandeja de hallazgos', 'chaqueta', 'hallazgo', 'Una bandeja para lo que aparezca en el río. Vacía. De momento, el río no suelta prenda.'),
    per('na_elias', 'Elías Buj, jefe de bomberos', 'elias'),
    dec('na_mapa', 'Mapa del rastreo', 'Treinta kilómetros de río, peinados dos veces. Todas las chinchetas están en el agua. A lo mejor ese es el problema.')
  ]
},
{
  id: 'comisaria', nombre: 'Sala de interrogatorios', edificio: 'Comisaría',
  descripcion: 'Medio valle dice que ha sido Baltasar Nerín. Él ha venido a decir que no, y se le oye desde el aparcamiento.',
  arte: 'IMAGEN YA HECHA (img/l_comisaria.jpg, la del caso 1). Sentado tras la mesa: primero Baltasar; al final del caso, Román.',
  ambiente: ['lampara', 'panoramica'], visibleSi: null,
  elementos: [
    sal('co_salida', 'Volver al embarcadero', 'embarcadero'),
    sal('co_puerta_lab', 'Laboratorio', 'laboratorio'),
    per('co_baltasar', 'Baltasar Nerín', 'baltasar', '!lugar:tejar'),
    per('co_roman', 'Román Lacasta', 'roman', 'lab:botas_roman'),
    dec('co_grabadora', 'Grabadora', 'Con unos hace falta subirle el volumen. Con Baltasar Nerín, habría que ponerle tapones.'),
    dec('co_espejo', 'Espejo', 'Detrás del cristal hay una silla coja y un paquete de galletas. El misterio, para los de fuera.'),
    dec('co_cafe', 'Máquina de café', 'Han puesto un cartel: «Averiada». Es lo más sincero que ha dicho nunca.')
  ]
},
{
  id: 'laboratorio', nombre: 'Laboratorio', edificio: 'Comisaría',
  descripcion: 'Inés Quiroga ha hecho sitio en la mesa. «Tráeme barro», me dijo. Hay amigas que piden bombones.',
  arte: 'IMAGEN YA HECHA (img/l_laboratorio.jpg, la del caso 1). La carpeta crema de la mesa es el informe forense; el tablero de fotos hace de salida a la facultad.',
  ambiente: ['neon', 'lampara'], visibleSi: null,
  elementos: [
    sal('la_salida', 'Sala de interrogatorios', 'comisaria'),
    sal('la_tablero', 'Tablero: una dirección en la facultad', 'gabinete', 'lab:barro_barca', 'Inés ha estrenado hilo rojo. De momento une una foto de un río con otra foto del mismo río.'),
    pis('la_informe', 'Carpeta del informe forense', 'informe_forense', 'hallazgo', 'Una carpeta vacía con un nombre escrito: Leandro Escuín. Sin cuerpo no hay informe. Solo nombre.'),
    per('la_ines', 'Inés Quiroga', 'tecnica'),
    dec('la_microscopio', 'Microscopio', 'Ramón, el microscopio. Hoy le toca ver barro. Los hay con suerte y los hay con oficio.'),
    dec('la_planta', 'Planta etiquetada', 'La etiqueta dice ahora: «SÉ QUIÉN ERES». Y la tierra está húmeda.')
  ]
},
{
  id: 'embalse', nombre: 'Cola del embalse', edificio: 'Embalse de Lanuz',
  descripcion: 'Treinta kilómetros río abajo. Arena clara, pinos y un señor que me hace «chist» antes de darme los buenos días.',
  arte: 'Orilla de un embalse de montaña bajo lluvia fina, agua gris y ancha, playa de ARENA MUY CLARA y pinar al fondo. CENTRO: caseta de madera de un club de pesca con ventanilla abierta y un taco de fichas sobre la repisa. IZQUIERDA: hilera de estacas numeradas (sin números legibles) clavadas en la arena, con una banqueta plegable vacía en la última. PRIMER PLANO CENTRO: arena clara con pisadas, bien visible. DERECHA: tronco varado en el agua donde se enganchó la barca, con un trozo de cinta policial. PRIMER PLANO IZQUIERDA: cubo con agua y una trucha. BORDE DERECHO: camino con el todoterreno rojo de bomberos (salida). De pie: Crispín, a la derecha de la caseta, con el dedo en los labios.',
  ambiente: ['lluvia', 'niebla'], visibleSi: 'barca_hallada',
  elementos: [
    sal('eb_salida', 'Volver a la nave de bomberos', 'nave'),
    pis('eb_fichas', 'Fichas del concurso', 'ficha_concurso'),
    pis('eb_arena', 'Arena de la orilla', 'arena_embalse', 'roman_excusa', 'Arena clara, de la que se mete en todas partes. Ya la llevo en el bolso, y no la he invitado.'),
    per('eb_crispin', 'Crispín Laguarta', 'crispin'),
    dec('eb_tronco', 'Tronco varado', 'Aquí se enganchó la barca, panza arriba. Todos miraron el agua. Nadie miró los remos.'),
    dec('eb_puesto', 'Puesto catorce', 'El último puesto, detrás de unas cañas. El peor para pescar y el mejor para que nadie se fije en ti.'),
    dec('eb_trucha', 'Cubo con trucha', 'Me mira. Yo también tendría esa cara, hija.')
  ],
  figurantes: [{ id: 'fig_pescador', nombre: 'Pescador', arte: 'Hombre de mediana edad con chubasquero y gorro, de espaldas, caña tendida hacia el agua.', textos: ['…', '(Niega con la cabeza sin apartar la vista del corcho. Aquí el silencio es reglamento.)'] }]
},
{
  id: 'tejar', nombre: 'Tejar de Nerín', edificio: 'Tejar',
  descripcion: 'Un horno que respira y montañas de arcilla gris. El único sitio seco y caliente del valle. Ya podía ser simpático el dueño.',
  arte: 'Tejar antiguo aún en uso: gran horno abovedado de ladrillo con resplandor naranja al CENTRO, humo, pilas de tejas a la DERECHA. IZQUIERDA: montón grande de ARCILLA GRIS azulada bajo un cobertizo, con una pala. PRIMER PLANO IZQUIERDA: botas de trabajo negras grandes, embarradas de gris, sobre un ladrillo. CENTRO-DERECHA, pared junto al horno: libreta colgada de un cordel junto a un termómetro de esfera. FONDO DERECHA: todoterreno blanco sucio de barro gris. BORDE IZQUIERDO AL FONDO: camino embarrado (salida). De pie: Baltasar delante de las tejas (DERECHA) y Nati junto al horno (CENTRO).',
  ambiente: ['lampara', 'polvo', 'lluvia'], visibleSi: 'bal_dice_casa',
  elementos: [
    sal('te_salida', 'Bajar al embarcadero', 'embarcadero'),
    pis('te_botas', 'Botas embarradas', 'botas_baltasar', 'grano_fosil', 'Botas del cuarenta y seis con dos kilos de barro gris. Sin saber qué busco en el barro, solo es barro.'),
    pis('te_libreta', 'Libreta del horno', 'registro_horno'),
    per('te_baltasar', 'Baltasar Nerín', 'baltasar'),
    per('te_nati', 'Nati Sarrate, la hornera', 'nati'),
    dec('te_arcilla', 'Montón de arcilla', 'Arcilla gris, fría como un pez. Aquí hacen tejas con ella. A saber cuánto tiempo llevaba esperando a ser teja.'),
    dec('te_todoterreno', 'Todoterreno blanco', 'Blanco por arriba y gris por abajo. En este valle, un coche limpio sí que sería sospechoso.')
  ]
},
{
  id: 'gabinete', nombre: 'Gabinete de paleobotánica', edificio: 'Facultad de Ciencias',
  descripcion: 'Tres pisos sin ascensor. Cajones con flores de hace veinte millones de años y una profesora que las saluda por su nombre.',
  arte: 'Gabinete universitario antiguo, estanterías hasta el techo con cajones de madera y fósiles de hojas, luz cálida de lámparas de latón, ventana alta con lluvia. CENTRO, primer plano: mesa grande con un microscopio de latón y, al lado, una pantalla que muestra un grano de polen redondeado con tres poros. DERECHA, pared: gran mapa geológico del valle, de colores, con tres manchas naranjas, sin texto. IZQUIERDA: vitrina con una rama fósil de nogal en piedra gris. PRIMER PLANO DERECHA: torre inestable de libros con una taza encima. BORDE IZQUIERDO: puerta de cristal (salida). De pie: la doctora Barrachina, detrás de la mesa, CENTRO-IZQUIERDA.',
  ambiente: ['polvo', 'lampara', 'lluvia'], visibleSi: 'lab:barro_barca',
  elementos: [
    sal('ga_salida', 'Volver al laboratorio', 'laboratorio'),
    pis('ga_mapa', 'Mapa de colores', 'mapa_geologico', 'grano_fosil', 'Un mapa del valle pintado como un mantel de cumpleaños. Bonito. Necesito que alguien me lo traduzca.'),
    per('ga_olvido', 'Doctora Olvido Barrachina', 'olvido'),
    dec('ga_vitrina', 'Rama de piedra', 'Una hoja entera, con sus nervios, dentro de una piedra. Yo planté un ficus en marzo y ya no queda nada.'),
    dec('ga_libros', 'Torre de libros', 'Se sostiene por la taza de arriba. Si alguien bebe café, cae la ciencia entera.')
  ],
  figurantes: [{ id: 'fig_alumno', nombre: 'Alumno dormido', arte: 'Estudiante de unos 20 años con jersey y mochila, sentado en un taburete y dormido sobre un libro abierto.', textos: ['(Duerme sobre un libro de helechos. No se me ocurre mejor sitio.)', 'Hum… entra en el examen…'] }]
},
{
  id: 'casa_forestal', nombre: 'Casa forestal', edificio: 'Casa forestal',
  descripcion: 'Botas en fila, mapas en rollo y un búho disecado con cara de jefe. Aquí los árboles tienen ficha, como mis clientes.',
  arte: 'Interior de casa forestal de madera y piedra, chimenea pequeña, ventanas a un bosque lluvioso. CENTRO: mesa larga con un plano antiguo desplegado, con manchas verdes pintadas a mano, sujeto con piñas. IZQUIERDA: archivador de fichas de árboles con cajoncitos. ARRIBA DERECHA: búho disecado sobre una repisa. DERECHA: panel con ramitas, hojas y piñas clavadas, cada una con su etiqueta en blanco. BORDE DERECHO: puerta abierta al bosque (salida); fuera, una pista de tierra que baja hacia el río (salida al soto). De pie: Úrsula, detrás de la mesa, CENTRO-IZQUIERDA.',
  ambiente: ['lampara', 'lluvia'], visibleSi: 'grano_fosil',
  elementos: [
    sal('cf_salida', 'Bajar al embarcadero', 'embarcadero'),
    sal('cf_soto', 'Pista del soto', 'soto', 'soto_senalado', 'Una pista que baja hacia el río y se pierde. Tengo treinta kilómetros de orilla. Hay que afinar más.'),
    pis('cf_plano', 'Plano de plantaciones', 'plano_forestal'),
    per('cf_ursula', 'Úrsula Betrán, la forestal', 'ursula'),
    dec('cf_buho', 'Búho', 'Me sigue con la mirada. Llevará disecado cuarenta años y todavía está de servicio.'),
    dec('cf_ramas', 'Muestrario de ramas', 'Pino, chopo, sauce, aliso… Cada uno con su etiqueta. Ojalá los testigos vinieran así.')
  ]
},
{
  id: 'cementerio', nombre: 'Cementerio', edificio: 'Cementerio de la loma',
  descripcion: 'Un árbol altísimo, casi negro, y flores todavía frescas en una tumba. Se está tranquilo. Es la especialidad de la casa.',
  arte: 'Cementerio pequeño de pueblo de montaña en una loma, muros de piedra, lluvia suave. CENTRO: una PÍCEA (abeto rojo) altísima y oscura, con piñas colgantes y tierra parda al pie, bien visible. IZQUIERDA: lápida sencilla de piedra con un ramo de crisantemos amarillos, sin texto legible. DERECHA: caseta del guarda con una lámpara encendida. FONDO DERECHA: verja de hierro abierta (salida); abajo, a lo lejos, el pueblo y el río. PRIMER PLANO DERECHA: carretilla con rastrillo y hojas. De pie: Eladio, junto a la carretilla.',
  ambiente: ['lluvia', 'niebla'], visibleSi: 'irene_verdad',
  elementos: [
    sal('ce_salida', 'Bajar al aserradero', 'aserradero'),
    pis('ce_tierra', 'Tierra bajo el árbol grande', 'tierra_cementerio', 'lab:botines', 'Un árbol negro y enorme en medio de los cipreses. Desentona. Me cae bien.'),
    per('ce_eladio', 'Eladio Puyol, el guarda', 'eladio'),
    dec('ce_lapida', 'Tumba con flores', 'Teresa, la madre de Irene. Las flores son de hace poco más de una semana. Alguien vino y no lo dijo.'),
    dec('ce_carretilla', 'Carretilla', 'Hojas, hojas y más hojas. Este hombre tiene un caso que se le reabre cada otoño.')
  ]
},
{
  id: 'soto', nombre: 'Soto del Molino', edificio: 'Soto del Molino',
  descripcion: 'Sauces y alisos junto al agua, píceas detrás y, bajo los pies, barro gris. Las tres cosas. Aquí no se oye ni el río.',
  arte: 'Ribera escondida de un río de montaña, luz verdosa y triste, llovizna. IZQUIERDA: orilla con sauces y alisos inclinados sobre el agua. FONDO: hilera apretada de PÍCEAS altas y oscuras, plantadas en línea. DERECHA: talud erosionado de ARCILLA GRIS azulada en capas. CENTRO, entre los árboles: un montón de ramas cortadas de pícea, colocadas a propósito, ya algo secas. NO se ve ningún cuerpo ni nada que lo sugiera. FONDO DERECHA: muro de piedra de un molino en ruinas con un hueco de puerta (salida). PRIMER PLANO DERECHA: rodada de neumático en el barro gris, y una pista de tierra que se aleja (salida). PRIMER PLANO IZQUIERDA: flores azules o un martín pescador en una rama. Sin personajes (solo la inspectora).',
  ambiente: ['niebla', 'lluvia'], visibleSi: 'soto_senalado',
  elementos: [
    sal('so_salida', 'Volver a la casa forestal', 'casa_forestal'),
    sal('so_molino', 'Ruina del molino', 'molino'),
    pis('so_ramas', 'Ramas cortadas', 'ramas'),
    dec('so_talud', 'Talud gris', 'El mismo gris de la barca. Se deshace con el dedo. Millones de años quieto y se viene conmigo en la uña.'),
    dec('so_rodada', 'Rodada', 'Una furgoneta entró y salió. La lluvia ya se ha llevado el dibujo. Del barro, en cambio, algo se llevó ella.'),
    dec('so_martin', 'Martín pescador', 'Azul, rapidísimo. El único testigo, y no piensa declarar.')
  ]
},
{
  id: 'molino', nombre: 'Molino en ruinas', edificio: 'Soto del Molino',
  descripcion: 'Cuatro paredes y un cielo gris. Miro arriba para resguardarme y me llueve en la cara. Eso también es una pista.',
  arte: 'Interior de un molino de piedra en ruinas, SIN TEJADO: arriba, entre los muros, cielo gris y lluvia; quedan dos vigas podridas cruzadas. IZQUIERDA: cartel de obra nuevo, brillante, apoyado en la pared, sin texto legible, con el dibujo de un museo de tejado de madera. CENTRO: gran muela de molino tumbada, cubierta de musgo. DERECHA: hueco en el muro, a la altura del pecho, del que asoma una carpeta azul. SUELO: zarzas y charcos, ni rastro de andamios ni materiales. FONDO CENTRO: hueco de puerta hacia el soto (salida). Sin personajes (solo la inspectora).',
  ambiente: ['lluvia', 'niebla'], visibleSi: 'soto_senalado',
  elementos: [
    sal('mo_salida', 'Salir al soto', 'soto'),
    pis('mo_techo', 'Mirar hacia arriba', 'tejado'),
    pis('mo_hueco', 'Hueco en el muro', 'carpeta_azul', 'hallazgo', 'Un hueco en el muro, a la altura del pecho. Primero, lo de ahí fuera. Esas ramas no me gustan.'),
    dec('mo_cartel', 'Cartel de obra', 'Reluciente. Es lo único que se ha construido aquí en setenta años.'),
    dec('mo_muela', 'Muela', 'Media tonelada de piedra. Lleva aquí más que nadie y no ha dicho una palabra. Buena profesional.')
  ]
}
];

/* ───────────────────────── PISTAS ───────────────────────── */
const PISTAS = [
{ id: 'tablilla_rio', nombre: 'Tabla del río', clave: false, da: ['tiempo_rio'],
  descripcion: 'Los navateros apuntan lo que tarda la corriente en cada tramo. Una barca suelta llega al embalse tarde o temprano. Con alguien dentro o sin nadie.',
  arte: 'Tablero de madera con anotaciones a tiza y un dibujo esquemático de un río con marcas, bajo un tejadillo, mojado de lluvia; sin texto legible.',
  analisis: null, datos: [['Puente Viejo – Playa de las Gravas', '10 minutos'], ['Puente Viejo – Soto del Molino', '1 h 45 min'], ['Puente Viejo – Embalse', '5 h 30 min'], ['Por carretera al embalse', '25 km, 35 minutos']] },
{ id: 'libro_hostal', nombre: 'Libro del hostal', clave: false, da: ['irene_cena'],
  descripcion: 'El viernes, una habitación a nombre de Irene Escuín. Y una cena para dos que se alargó hasta casi medianoche.',
  arte: 'Libro de registro de hostal grande, abierto, con columnas manuscritas ilegibles, una llave con borla granate y un sello.',
  analisis: null, datos: [['Viernes, 21:10', 'Irene Escuín. Habitación 3'], ['Cena', 'Dos personas, en el reservado'], ['Se levantan', '23:45'], ['Sábado, 7:40', 'Deja la llave'], ['Letra', 'De Visi. No se le escapa ni un postre']] },
{ id: 'foto_puente', nombre: 'Foto de la cámara del tiempo', clave: false, da: ['barca_puente'],
  descripcion: 'La cámara del hostal hace una foto cada dos minutos. Niebla, una barca y una chaqueta roja con la capucha puesta. La cara no se ve. El muelle está vacío.',
  arte: 'Fotografía granulada y fría de cámara fija: puente de piedra entre niebla al amanecer, una barca pasando bajo el arco y en ella, SENTADA, una figura con chaqueta roja y capucha, sin rostro visible; al lado, un embarcadero vacío.',
  analisis: null, datos: [['Hora', 'Sábado, 7:12'], ['En la barca', 'Una persona, sentada, con capucha'], ['En el muelle', 'Nadie']] },
{ id: 'calendario', nombre: 'Calendario del taller', clave: false, da: ['cita_viernes'],
  descripcion: 'La letra grande de Leandro. El sábado: «Río». Y el viernes por la noche, una cita sin nombre y con enfado.',
  arte: 'Calendario de taller de hojas grandes, manchado de serrín, con dos casillas rodeadas en lápiz rojo de carpintero; sin texto legible.',
  analisis: null, datos: [['Jueves', '«Banco. Pedir copias»'], ['Viernes, 21:30', '«Que me enseñe ese tejado»'], ['Sábado', '«RÍO» (subrayado)'], ['Lunes', '«Asamblea. Contarlo TODO»']] },
{ id: 'carta_nerin', nombre: 'Carta de Baltasar Nerín', clave: false, da: ['amenaza_baltasar'],
  descripcion: 'Baltasar quiere explotar la orilla. Leandro, presidente de los navateros, votaba siempre que no. La carta no es de las que se perfuman.',
  arte: 'Carta con membrete en relieve de un tejar, arrugada, atravesada por un clavo de taller, con una firma enorme; texto ilegible.',
  analisis: null, datos: [['De', 'Baltasar Nerín, tejar'], ['Pide', 'Permiso para sacar arcilla de la ribera'], ['Dice', '«El río es de todos, no de Leandro Escuín»'], ['Acaba', '«Un día se lo llevará a usted la corriente»']] },
{ id: 'tique_gasolina', nombre: 'Tique de gasolina', clave: false, da: ['gasolina_irene'],
  descripcion: 'En el salpicadero del coche de Irene. Gasolinera de Riosera, viernes por la noche. Para estar en Zaragoza, ha repostado muy lejos.',
  arte: 'Tique pequeño de gasolinera sobre el salpicadero de un coche, junto a unas gafas de sol; sin texto legible.',
  analisis: null, datos: [['Gasolinera', 'Riosera, a la entrada del pueblo'], ['Fecha', 'Viernes, 20:50'], ['Importe', '40 €'], ['Zaragoza', 'A 150 km']] },
{ id: 'botines', nombre: 'Botines de Irene', clave: false,
  descripcion: 'Los llevaba aquel fin de semana. Barro pardo en la suela y dos agujitas verdes de un árbol que no es un pino.',
  arte: 'Par de botines de mujer de ante marrón con barro pardo seco en la suela y dos agujas de pícea pegadas, junto a una estufa de hierro.',
  analisis: { tipo: 'informe', revela: ['barro_irene'], informe: 'Aquí hay polen de pícea, y me puse muy contenta. Me duró poco: ni aliso, ni sauce, ni nogal fósil. Lo que hay es ciprés. Pícea y ciprés, y tierra parda. No es el barro de la barca. ¿Dónde plantan juntos esos dos árboles? — Inés Quiroga' }, datos: null },
{ id: 'tierra_cementerio', nombre: 'Tierra del cementerio', clave: false,
  descripcion: 'Un puñado de tierra parda de debajo del árbol más alto. Una pícea. Aquí, entre cipreses.',
  arte: 'Puñado de tierra parda con agujas de pícea en una bolsita de pruebas transparente, con una piña alargada al lado.',
  analisis: { tipo: 'informe', revela: ['irene_descartada'], informe: 'Pícea, ciprés y tierra parda: es, grano a grano, lo que llevaba Irene en los botines. Esa mujer no pisó la orilla del río. Fue a ver a su madre. — Inés Quiroga' }, datos: null },
{ id: 'extracto', nombre: 'Cheques del museo', clave: true, da: ['dinero_museo'],
  descripcion: 'Tres cheques contra la cuenta del museo, 84.000 euros en total, con la firma de Leandro. Parece que se fue con el dinero de todos. Parece.',
  arte: 'Tres cheques bancarios en fila sobre una carpeta abierta, cada uno con una firma idéntica en tinta azul; sin texto legible.',
  analisis: { tipo: 'informe', revela: ['firma_calcada'], informe: 'He puesto las tres firmas de Leandro una encima de otra. Son idénticas. Al milímetro. Nadie firma igual dos veces, y tres, menos: están calcadas. Las falsificó alguien con pulso, paciencia y los cheques a mano. — Inés Quiroga' },
  datos: [['Cuenta', 'Centro de la Navata'], ['Tres cheques', '28.000 € cada uno'], ['Firma', 'L. Escuín'], ['Prepara los cheques', 'Administración (R. Lacasta)']] },
{ id: 'factura_tejado', nombre: 'Factura del tejado', clave: true, da: ['obra_pagada'],
  descripcion: 'Un tejado de madera para el museo, pagado entero. Lleva grapado un certificado: el administrador fue en persona y lo encontró todo conforme.',
  arte: 'Factura con sello y un certificado grapado con firma pulcra, asomando de un archivador metálico; texto ilegible.',
  analisis: null, datos: [['Obra', 'Centro de la Navata: tejado completo'], ['Importe', '84.000 €. PAGADO'], ['Certificado', '«Visitada la obra. Conforme»'], ['Fecha de la visita', '3 de octubre'], ['Firma', 'Román Lacasta']] },
{ id: 'tique_botas', nombre: 'Recibo de la cooperativa', clave: true, da: ['botas_compradas'],
  descripcion: 'Entre sellos y grapas, el recibo de unas botas de agua. Román las cargó a la asociación. Un hombre que guarda hasta los recibos que no debe.',
  arte: 'Cajita metálica con recibos ordenados por tamaño; encima, el tique de una cooperativa agrícola; sin texto legible.',
  analisis: null, datos: [['Cooperativa', 'Riosera'], ['Artículo', 'Botas de agua, talla 41'], ['Compra', 'Viernes, 17:40'], ['Cargado a', 'Asociación, «material de oficina»']] },
{ id: 'botas_roman', nombre: 'Botas de Román', clave: true, situa: true,
  descripcion: 'Casi nuevas y muy lavadas. Pero el barro es como los parientes: siempre queda alguno en la rendija de la suela.',
  arte: 'Par de botas de agua verdes casi nuevas, limpias por fuera, sobre un periódico; en la costura de la suela, un hilo de barro gris azulado y encima unos granos de arena clara.',
  analisis: { tipo: 'informe', revela: ['barro_roman'], informe: 'Hay dos capas, como en una tarta. Abajo, barro gris con pícea, sauce, aliso y nogal fósil: lo mismo que en la barca. Encima, arena clara que no sé de dónde sale. Quien usó estas botas pisó primero el barro y después la arena. — Inés Quiroga' }, datos: null },
{ id: 'remos', nombre: 'Remos atados', clave: false,
  descripcion: 'Los dos remos, amarrados a la borda con un cordel fino y verde. Con los remos así no se puede remar. ¿Quién iba conduciendo?',
  arte: 'Primer plano de un remo de madera atado a la borda de una barca verde y blanca con un cordel trenzado fino, verde brillante, y un nudo pequeño muy apretado.',
  analisis: null, datos: [['Cordel', 'Trenzado de pescar, verde'], ['Nudo', 'Pequeño y muy apretado'], ['Los dos remos', 'Atados por fuera, desde la orilla']] },
{ id: 'barro_barca', nombre: 'Barro de la barca', clave: true,
  descripcion: 'Una costra de barro gris bajo el asiento, con el dibujo de una suela. La barca volcó, pero esto quedó pegado. En el embarcadero la tierra es marrón.',
  arte: 'Costra de barro gris azulado pegada al fondo de una barca de madera, con parte del dibujo de una suela de bota, junto a una regla de medir.',
  analisis: { tipo: 'informe', revela: ['barro_mezcla'], informe: 'El barro guarda polen: polvo de flores que casi nada destruye. En este hay sauce, aliso y pícea. Y un cuarto grano que no conozco. No está en mis libros. He clavado en el tablero la dirección de quien sí sabrá. — Inés Quiroga' }, datos: null },
{ id: 'chaleco', nombre: 'Chaleco salvavidas', clave: false, da: ['cuerpo_pequeno'],
  descripcion: 'Era de Leandro, que medía uno noventa. Pero las correas están apretadas hasta el último agujero. Así no le cerraba ni para salir en la foto.',
  arte: 'Chaleco salvavidas naranja gastado, colgado, con las correas negras ajustadas al mínimo y mucha cinta sobrante.',
  analisis: null, datos: [['Dueño', 'Leandro Escuín, 1,90 m'], ['Correas', 'Ajustadas para alguien delgado'], ['Estaba', 'Enganchado en la barca volcada']] },
{ id: 'chaqueta', nombre: 'Chaqueta roja', clave: true, situa: true, da: ['chaqueta_gravas'],
  descripcion: 'La chaqueta de Leandro. Escondida bajo unas raíces en la Playa de las Gravas, a diez minutos del puente. En el velcro del puño hay una hebra gris.',
  arte: 'Chaqueta impermeable roja doblada en una bandeja metálica, con hojas pegadas; en el velcro del puño, enganchada, una hebra de lana gris.',
  analisis: { tipo: 'fibra', revela: ['fibra_roman'], fibra: ['lana', 'gris'],
    prendas: { roman: ['lana', 'gris', 'Jersey'], baltasar: ['algodon', 'gris', 'Camisa'], irene: ['lana', 'granate', 'Bufanda'], fermin: ['lana', 'azul', 'Gorro'] },
    informe: 'La hebra es de lana gris, del jersey de Román Lacasta. Ojo, no cantes victoria: su chaqueta y la de Leandro colgaban del mismo perchero. Un abogado listo te lo desmonta en un minuto. Hace falta más. — Inés Quiroga' }, datos: null },
{ id: 'ficha_concurso', nombre: 'Ficha del concurso', clave: false, da: ['roman_firma'],
  descripcion: 'La coartada de Román: el sábado a las 8:30 estaba pescando a 25 kilómetros. El último en firmar. Capturas: cero.',
  arte: 'Taco de fichas de cartulina de un club de pesca sobre una repisa de madera, con un lápiz corto y un dibujo de trucha; sin texto legible.',
  analisis: null, datos: [['Concurso', 'Trucha de otoño, sábado'], ['Participante', 'Román Lacasta'], ['Llegada', '8:30 (el último)'], ['Puesto', '14'], ['Capturas', '0'], ['Socios que no vinieron', 'B. Nerín']] },
{ id: 'arena_embalse', nombre: 'Arena del embalse', clave: true,
  descripcion: 'Arena clara de la orilla donde pescó Román. Si su barro salió de aquí, tendrá que parecerse.',
  arte: 'Montoncito de arena muy clara con brillos de mica en una bolsita de pruebas, con dos agujas de pino.',
  analisis: { tipo: 'informe', revela: ['barro_embalse'], informe: 'Cuarzo y polen de pino. Es la capa de ARRIBA de las botas de Román. La de abajo, no: aquí no hay ni pícea, ni aliso, ni nogal fósil, ni una pizca de barro gris. Antes de ir a pescar, esas botas ya habían estado en otro sitio. — Inés Quiroga' }, datos: null },
{ id: 'botas_baltasar', nombre: 'Botas de Baltasar', clave: false,
  descripcion: 'Un cuarenta y seis con barro gris hasta el tobillo. El mismo gris que el de la barca. O eso parece a simple vista.',
  arte: 'Par de botas de trabajo negras muy grandes y gastadas, cubiertas de barro gris azulado, sobre un ladrillo.',
  analisis: { tipo: 'informe', revela: ['barro_baltasar'], informe: 'Tiene nogal fósil, sí. Casi te llamo a gritos. Pero no hay pícea, ni aliso, ni sauce: es arcilla recién sacada del montón del tejar. Mismo color, distinta historia. El grano fósil solo no basta. Tienen que estar los cuatro. — Inés Quiroga' }, datos: null },
{ id: 'registro_horno', nombre: 'Libreta del horno', clave: false, da: ['horno_viernes'],
  descripcion: 'El horno se vigila de noche, hora a hora. El viernes, cada anotación lleva una firma enorme que ya he visto en una carta.',
  arte: 'Libreta de tapas negras colgada de un cordel junto a un termómetro de esfera, con columnas y una firma grande repetida; sin texto legible.',
  analisis: null, datos: [['Viernes, 20:00', 'Encendido. Firma: B. Nerín'], ['21:00 – 22:00 – 23:00', '640, 710 y 780 grados. B. Nerín'], ['Medianoche', '850 grados. B. Nerín'], ['Sábado, 1:00', 'Relevo. Firma: N. Sarrate']] },
{ id: 'mapa_geologico', nombre: 'Mapa geológico', clave: false, da: ['afloramientos'],
  descripcion: 'Las manchas naranjas son el fondo de un lago de hace veinte millones de años. Hoy solo asoma en tres sitios del valle.',
  arte: 'Mapa geológico de un valle pintado en colores suaves, con un río azul y tres manchas naranjas bien visibles, sobre una mesa con lupa; sin texto legible.',
  analisis: null, datos: [['Arcilla del lago antiguo', 'Tejar de Nerín'], ['', 'Curva de la carretera'], ['', 'Soto del Molino']] },
{ id: 'plano_forestal', nombre: 'Plano de plantaciones', clave: false, da: ['piceas'],
  descripcion: 'La pícea no es de este valle: la trajeron en 1956. El plano marca los tres únicos sitios donde se plantó.',
  arte: 'Plano antiguo de un valle dibujado a tinta con tres manchas verdes pintadas a mano, sujeto con piñas en las esquinas; sin texto legible.',
  analisis: null, datos: [['Píceas plantadas en 1956', 'Cementerio'], ['', 'Jardín del balneario'], ['', 'Soto del Molino']] },
{ id: 'ramas', nombre: 'Ramas cortadas', clave: false, da: ['hallazgo'],
  descripcion: 'Las cortaron y las pusieron aquí para tapar tierra removida. He llamado al equipo. Una hora después me lo confirman: Leandro nunca se fue por el río.',
  arte: 'Montón de ramas de pícea cortadas y colocadas con cuidado sobre barro gris, con una cinta policial al fondo; nada más.',
  analisis: null, datos: null },
{ id: 'tejado', nombre: 'El tejado que no existe', clave: true, da: ['obra_fantasma'],
  descripcion: 'Este es el futuro Centro de la Navata, lo dice el cartel. Dos vigas podridas y lluvia. Aquí nadie ha puesto un tejado en setenta años.',
  arte: 'Vista hacia arriba desde el interior de un molino de piedra en ruinas: cielo gris y lluvia donde debería haber tejado, con dos vigas podridas.',
  analisis: null, datos: [['Según el cartel', 'Centro de la Navata, fase I'], ['Tejado', 'Ninguno'], ['Andamios, tejas, madera nueva', 'Nada']] },
{ id: 'carpeta_azul', nombre: 'Carpeta azul de Leandro', clave: false,
  descripcion: 'La dejó en el hueco para que no se mojara. Copias del banco y una foto de estas paredes. Vino a que alguien le explicara esto. En persona.',
  arte: 'Carpeta de cartón azul con gomas, húmeda en las esquinas, con fotocopias y una foto de unas ruinas asomando; sin texto legible.',
  analisis: null, datos: [['Dentro', 'Copias de los tres cheques'], ['Una nota de Leandro', '«Yo esto no lo he firmado»'], ['Otra', '«Primero le escucho. El lunes lo cuento»']] },
{ id: 'informe_forense', nombre: 'Informe forense', clave: false, da: ['muerte', 'no_ahogado'],
  descripcion: 'Leandro no murió en el río ni murió el sábado. Todas las coartadas que tengo son para el día equivocado.',
  arte: 'Carpeta de informe forense color crema, abierta, con dibujos a lápiz de una mosca y de algas microscópicas en forma de barquita; sin texto legible.',
  analisis: null, datos: [['Causa', 'Un solo golpe en la cabeza'], ['¿Ahogado?', 'No. Ni una diatomea, el alga diminuta del río'], ['Cuándo', 'Viernes, de 21:30 a 23:30. Lo dicen los insectos'], ['Ropa', 'De calle, y zapatos. No iba a navegar'], ['Firma', 'Inés Quiroga']] }
];

/* ───────────────────────── PERSONAS ───────────────────────── */
const PERSONAS = [
{ id: 'roman', nombre: 'Román Lacasta', rol: 'Administrador de la asociación', edad: 49, sospechoso: true, retrato: 'roman',
  arte: 'Hombre de 49 años, menudo y delgado, pelo castaño muy peinado con raya, gafas finas de metal, afeitado perfecto, jersey de lana gris de pico sobre camisa blanca abrochada hasta arriba, tres lápices en el bolsillo; sonrisa amable, manos juntas.' },
{ id: 'baltasar', nombre: 'Baltasar Nerín', rol: 'Dueño del tejar', edad: 57, sospechoso: true, retrato: 'baltasar',
  arte: 'Hombre de 57 años, enorme y ancho, cara colorada, patillas grises y bigotón, camisa gris de algodón remangada, chaleco acolchado marrón, manos con arcilla; barbilla levantada, gesto de estar siempre a punto de protestar.' },
{ id: 'irene', nombre: 'Irene Escuín', rol: 'Hija de Leandro', edad: 34, sospechoso: true, retrato: 'irene',
  arte: 'Mujer de 34 años, delgada, pelo rubio oscuro en coleta baja, ojeras, abrigo azul marino de ciudad y bufanda granate de lana; brazos cruzados, mirada inteligente y cansada.' },
{ id: 'fermin', nombre: 'Fermín Abós', rol: 'Navatero, amigo de Leandro', edad: 63, sospechoso: true, retrato: 'fermin',
  arte: 'Hombre de 63 años, grandote, barba blanca revuelta, piel curtida, gorro de lana azul, chaquetón marinero y pañuelo rojo de navatero al cuello; ojos claros y tristes, hombros caídos.' },
{ id: 'leandro', nombre: 'Leandro Escuín', rol: 'El desaparecido', edad: 61, sospechoso: false, retrato: 'leandro',
  arte: 'Hombre de 61 años, muy alto, pelo gris corto, cara angulosa y franca, camisa de cuadros y chaqueta impermeable roja; sonríe en una orilla del río.' },
{ id: 'lola', nombre: 'Agente Lola Arnal', rol: 'Policía local', edad: 27, sospechoso: false, retrato: 'lola',
  arte: 'Agente de policía de 27 años, bajita y fuerte, pelo negro en trenza, pecas, uniforme azul marino sin insignias legibles y chubasquero, libreta de espiral en la mano; expresión muy atenta.' },
{ id: 'visi', nombre: 'Visi Campo', rol: 'Dueña del hostal', edad: 60, sospechoso: false, retrato: 'visi',
  arte: 'Mujer de 60 años, redonda y ágil, pelo corto rojizo, mejillas sonrosadas, chaqueta de punto verde botella y delantal blanco, un cucharón en la mano; sonrisa de quien ya te está sirviendo.' },
{ id: 'elias', nombre: 'Elías Buj', rol: 'Jefe de bomberos', edad: 45, sospechoso: false, retrato: 'elias',
  arte: 'Hombre de 45 años, atlético, cabeza rapada, barba de tres días, pantalón de bombero con tirantes y camiseta azul oscura sin letras; brazos cruzados, cansancio en los ojos.' },
{ id: 'crispin', nombre: 'Crispín Laguarta', rol: 'Presidente del club de pesca', edad: 71, sospechoso: false, retrato: 'crispin',
  arte: 'Hombre de 71 años, bajito y seco, bigotito blanco, sombrero de pescador lleno de moscas de colores, chaleco de muchos bolsillos; un dedo en los labios.' },
{ id: 'nati', nombre: 'Nati Sarrate', rol: 'Hornera del tejar', edad: 38, sospechoso: false, retrato: 'nati',
  arte: 'Mujer de 38 años, alta y fibrosa, pelo castaño bajo un pañuelo amarillo, cara tiznada, mono de trabajo gris y guantes gruesos de cuero; mirada tranquila, sin prisa.' },
{ id: 'olvido', nombre: 'Doctora Olvido Barrachina', corto: 'Olvido', rol: 'Paleobotánica', edad: 70, sospechoso: false, retrato: 'olvido',
  arte: 'Mujer de 70 años, menuda, pelo blanco en moño atravesado por un lápiz, gafas de lupa colgadas al cuello, rebeca color mostaza con un broche en forma de hoja; cara de entusiasmo.' },
{ id: 'ursula', nombre: 'Úrsula Betrán', rol: 'Agente forestal', edad: 52, sospechoso: false, retrato: 'ursula',
  arte: 'Mujer de 52 años, robusta, pelo gris corto, piel curtida, uniforme verde de agente forestal sin insignias legibles, prismáticos al cuello y una ramita en el bolsillo; gesto serio y socarrón.' },
{ id: 'eladio', nombre: 'Eladio Puyol', rol: 'Guarda del cementerio', edad: 66, sospechoso: false, retrato: 'eladio',
  arte: 'Hombre de 66 años, larguirucho, orejas grandes, traje negro gastado con botas de goma, gorra en la mano y rastrillo; sonrisa dulce y formal.' },
{ id: 'tecnica', nombre: 'Inés Quiroga', rol: 'Técnica forense', edad: 41, sospechoso: false, retrato: 'tecnica',
  arte: 'RETRATO YA HECHO (img/r_tecnica.jpg).' }
];

/* ───────────────────────── VIÑETAS DEL FINAL ───────────────────────── */
const VINETAS = {
  final1: 'Noche en el interior de un molino de piedra sin tejado, llovizna. Un hombre muy alto de pelo gris y camisa de cuadros señala con una linterna hacia arriba, donde no hay tejado, con una carpeta azul en la mano; frente a él, un hombre menudo de gafas finas y jersey gris, encogido. Tensión, sin violencia.',
  final2: 'Noche en el embarcadero del puente de piedra. Una furgoneta verde aparcada con los faros apagándose; el hombre menudo, de espaldas, descuelga del asiento una chaqueta roja demasiado grande para él. Niebla sobre el río, una ventana encendida a lo lejos.',
  final3: 'Amanecer con niebla espesa. Vista desde arriba: una barca verde y blanca pasa bajo el arco de un puente medieval; dentro, sentada, una figura pequeña con una chaqueta roja enorme y la capucha puesta. En la ventana de un hostal, la lucecita roja de una cámara.',
  final4: 'Sala de laboratorio en penumbra, luz de microscopio. En primer plano, unas botas de agua verdes sobre papel blanco; sobre ellas, como una visión suave y luminosa, cuatro granos de polen dorados enormes y, detrás, transparente, un bosque de nogales a la orilla de un lago antiguo.'
};

/* ───────────────────────── HECHOS ───────────────────────── */
/* hora se muestra tal cual; `orden` (minutos desde el viernes a las 0:00) coloca en la línea de tiempo */
const V = (h, id, texto) => ({ id, hora: 'Vie ' + h, orden: +h.split(':')[0] * 60 + +h.split(':')[1], texto });
const D = (h, id, texto) => ({ id, hora: 'Sáb ' + h, orden: 1440 + +h.split(':')[0] * 60 + +h.split(':')[1], texto });
const N = (id, texto) => ({ id, hora: null, texto });
const HECHOS = [
  V('17:40', 'botas_compradas', 'Román compra unas botas de agua nuevas.'),
  V('20:00', 'horno_viernes', 'Baltasar enciende el horno. Firma cada hora hasta la una de la madrugada.'),
  V('20:50', 'gasolina_irene', 'Irene echa gasolina en Riosera, cuando decía estar en Zaragoza.'),
  V('21:00', 'fermin_viernes', 'Fermín juega a las cartas en el hostal hasta la una. Lo confirma Visi.'),
  V('21:10', 'irene_cena', 'Irene llega al hostal. Cena acompañada hasta las 23:45.'),
  V('21:30', 'cita_viernes', 'Leandro tiene una cita: «Que me enseñe ese tejado». No dice con quién.'),
  V('22:30', 'muerte', 'Leandro muere hacia esta hora: entre las 21:30 y las 23:30, según el informe forense.'),
  V('22:00', 'coche_baltasar', 'Úrsula ve subir hacia el tejar el todoterreno blanco de Baltasar.'),
  V('22:05', 'movil', 'El móvil de Leandro deja de dar señal.'),
  D('7:12', 'barca_puente', 'La barca pasa bajo el puente. A bordo, alguien con la chaqueta roja y la capucha puesta.'),
  D('7:20', 'chaqueta_gravas', 'La chaqueta se quedó en la Playa de las Gravas, a diez minutos del puente.'),
  D('7:25', 'fermin_verdad', 'Fermín llega tarde al embarcadero. La barca ya no está. No vio salir a Leandro.'),
  D('8:00', 'irene_tumba', 'Irene espera a que Eladio abra el cementerio y deja flores a su madre.'),
  D('8:30', 'roman_firma', 'Román firma en el concurso de pesca del embalse. El último.'),
  D('12:40', 'barca_hallada', 'La barca aparece volcada en el embalse, sin nadie.'),

  N('desaparicion', 'Leandro bajaba el río cada último sábado de octubre. Esta vez no llegó. Nueve días sin rastro de él.'),
  N('rumor_fuga', 'En el pueblo se dice que falta dinero del museo y que Leandro se ha fugado con él.'),
  N('tiempo_rio', 'De Puente Viejo a la Playa de las Gravas hay 10 minutos en barca. Al embalse, cinco horas y media.'),
  N('fermin_vio', 'Fermín declara que el sábado vio salir a Leandro y que lo saludó.'),
  N('camara_visi', 'La cámara del tiempo del hostal hace una foto del puente cada dos minutos.'),
  N('iba_sentado', 'Quien iba en la barca remaba sentado. Leandro remaba siempre de pie.'),
  N('nudo_pescador', 'Los remos se ataron con un nudo de pescador. Leandro no usaba ese nudo.'),
  N('sin_piloto', 'La barca pudo bajar sola desde las Gravas: no hacía falta nadie a bordo.'),
  N('cuerpo_pequeno', 'El último que se puso el chaleco era alguien delgado. Leandro medía uno noventa.'),
  N('amenaza_baltasar', 'Baltasar amenazó por carta a Leandro: «Un día se lo llevará a usted la corriente».'),
  N('irene_zaragoza', 'Irene dice que estuvo en Zaragoza todo el fin de semana.'),
  N('irene_verdad', 'Irene admite que estaba en Riosera: iba a vender su parte del aserradero sin decírselo a su padre.'),
  N('irene_venta', 'Irene cenó con un comprador de Barcelona. No llegó a firmar la venta.'),
  N('barro_irene', 'El barro de Irene tiene pícea y ciprés, pero no es el de la barca.'),
  N('irene_descartada', 'El barro de los botines de Irene es del cementerio.'),
  N('dinero_museo', 'De la cuenta del museo salieron 84.000 euros en tres cheques.'),
  N('obra_pagada', 'Se pagó un tejado de 84.000 euros. Román certificó por escrito que visitó la obra.'),
  N('firma_calcada', 'Las firmas de los cheques están calcadas. Leandro no sacó ese dinero.'),
  N('roman_concurso', 'Román dice que el sábado estaba en un concurso de pesca, en el embalse.'),
  N('roman_ultimo', 'Román llegó el último, con los pantalones mojados antes de acercarse al agua. No echó el sedal.'),
  N('roman_nunca', 'Román asegura que jamás ha puesto un pie en la obra del museo.'),
  N('roman_viernes', 'Román dice que el viernes por la noche estaba solo en casa, cuadrando cuentas.'),
  N('bal_dice_casa', 'Baltasar dice que pasó la noche del viernes y todo el sábado en casa.'),
  N('bal_verdad', 'Baltasar admite que mintió: encendió el horno con arcilla sacada sin permiso.'),
  N('barro_mezcla', 'El barro de la barca tiene polen de sauce, aliso y pícea, y un cuarto grano desconocido.'),
  N('grano_fosil', 'El cuarto grano es de un nogal americano que se extinguió aquí hace millones de años. Es polen fósil.'),
  N('afloramientos', 'La arcilla con polen fósil asoma en tres sitios: el tejar, la curva de la carretera y el Soto del Molino.'),
  N('piceas', 'Solo hay píceas en tres sitios: el cementerio, el balneario y el Soto del Molino.'),
  N('soto_senalado', 'Píceas, alisos, sauces y arcilla fósil: las cuatro cosas solo coinciden en el Soto del Molino.'),
  N('hallazgo', 'Leandro estaba en el Soto del Molino. Nunca llegó a subir a la barca.'),
  N('no_ahogado', 'Leandro no se ahogó. Llevaba ropa de calle.'),
  N('barro_baltasar', 'El barro de Baltasar tiene polen fósil, pero no pícea, aliso ni sauce. Es del tejar.'),
  N('fibra_roman', 'La hebra de la chaqueta es del jersey de Román, aunque compartían perchero.'),
  N('barro_roman', 'Las botas de Román tienen dos capas: abajo, el barro de la barca; encima, una arena clara.'),
  N('roman_excusa', 'Román dice que todo el barro de sus botas es del embalse.'),
  N('barro_embalse', 'La arena del embalse solo coincide con la capa de arriba de las botas de Román.'),
  N('obra_fantasma', 'El tejado de 84.000 euros no existe. Cobraron una obra que nadie hizo.'),
  N('roman_estuvo', 'Román cambia su versión: dice que visitó la obra una vez, el 3 de octubre.'),
  N('roman_mentira', 'Román no pudo mancharse esas botas el 3 de octubre: las compró el día de la muerte.'),
  N('roman_derrumbe', 'Atrapado entre dos mentiras, Román deja de defenderse y pide un abogado.')
];

/* ───────────────────────── DIÁLOGOS ───────────────────────── */
/* q(id, tema, texto, si, da, respuesta, repetir, extra) */
const q = (id, tema, texto, si, da, respuesta, repetir, extra) => ({ id, tema, texto, si, da, respuesta, ...(repetir ? { repetir } : {}), ...extra });
const m = (respuesta, da, extra) => ({ respuesta, da: da || [], ...extra });
const DIALOGOS = {
roman: {
  ficha: 'Lleva las cuentas de los navateros desde hace once años. Ordenado, servicial y con recibo de todo. Ha organizado él los turnos de búsqueda.',
  coartada: 'El sábado, concurso de pesca en el embalse. El viernes por la noche, solo en casa.',
  saludo: [
    'INSP: ¿El señor Lacasta? Inspectora De la Peña.',
    'La esperaba, inspectora. Le he preparado una carpeta con las horas de búsqueda, por colores.',
    'INSP: Qué detalle. ¿El rojo qué es?',
    'Lo que ya no tiene solución, si me permite la franqueza. (Pone recto un lápiz que ya estaba recto.)'
  ],
  saludoVuelta: [
    { si: 'roman_derrumbe', lineas: ['INSP: Su abogado está aparcando, Román.', 'Gracias. ¿Le importaría… ese papel? Está torcido.', '(Se lo pongo recto. No cuesta nada.)'] },
    { si: 'lab:botas_roman', lineas: ['¿Es necesario que hablemos aquí? En la oficina tengo mis cosas.', 'INSP: Por eso mismo, señor Lacasta.'] },
    ['Inspectora. Le he impreso las mareas. Ya sé que en el río no hay, pero por si acaso.', 'INSP: Me tranquiliza usted mucho.'],
    ['¿Alguna novedad? Pobre Irene… Le he hecho una tabla con los trámites.', 'INSP: Una tabla. Qué consuelo.'],
    ['Usted dirá. Tengo hasta las seis menos diez.', 'INSP: Pues yo no tengo prisa ninguna.']
  ],
  despedida: [
    { si: 'roman_derrumbe', lineas: ['INSP: Descanse un poco, Román.', '…'] },
    { si: 'lab:botas_roman', lineas: ['¿Puedo llamar para avisar de que no ficho?', 'INSP: Puede. Pero yo no contaría con fichar mañana.'] },
    ['INSP: Le dejo con sus lápices.', 'Tres. Con dos no me apaño y con cuatro me agobio.'],
    ['INSP: No se vaya de viaje.', '¿Yo? Si no he usado ni las vacaciones del año pasado.']
  ],
  silencio: { si: 'roman_derrumbe', lineas: [
    ['(Niega despacio.) Con el abogado delante, si es tan amable.'],
    ['INSP: ¿Quiere añadir algo?', '…', '(Mira los tres lápices que ya no están. No hay nada que alinear.)']
  ] },
  preguntas: [
    q('ro_sabado', 'Sus horas', 'Su sábado', null, ['roman_concurso'], [
      'INSP: ¿Dónde estaba usted el sábado, cuando salió la barca?',
      'En el embalse, en el concurso de la trucha. A veinticinco kilómetros. Firmé la ficha y todo.',
      'INSP: ¿Y picaron?',
      'Nada. Un desastre de mañana. Y luego vi llegar aquella barca, vacía… Fui yo quien la reconoció.',
      '(Tiene el sábado cerrado con candado y con testigos. Da gusto. Da casi demasiado gusto.)'
    ], [
      { si: 'roman_derrumbe', lineas: ['Ya sabe usted dónde estaba, inspectora. Y de dónde venía.'] },
      ['En el embalse, inspectora. Hay una ficha con mi firma. Puede pedirla.']
    ]),
    q('ro_leandro', 'Leandro', 'Leandro y usted', '!roman_derrumbe', [], [
      'INSP: Once años trabajando con Leandro. ¿Cómo era?',
      'Grande. Todo lo hacía en grande. Yo iba detrás, apuntando.',
      'INSP: ¿Y eso cansa?',
      'Alguien tiene que apuntar, inspectora. Si no, los sueños se quedan en servilletas.',
      '(Ha dicho «sueños» como quien dice «goteras».)'
    ], 'Un gran hombre. Con muy poca paciencia para los papeles, eso sí.'),
    q('ro_dinero', 'El museo', 'Los tres cheques', 'extracto !roman_derrumbe', ['rumor_fuga'], [
      'INSP: De la cuenta del museo han salido ochenta y cuatro mil euros.',
      '(Baja la voz.) Yo no quería ser quien lo dijera. Mire la firma. Es la de Leandro.',
      'INSP: ¿Insinúa que se ha fugado?',
      'Yo no insinúo. Yo sumo. Y si uno suma una barca vacía y una cuenta vacía… Pobre Irene.',
      '(Me lo sirve en bandeja y luego se limpia las manos.)'
    ], 'La firma es de Leandro. Me encantaría que no lo fuera, créame.'),
    q('ro_firmas', 'El museo', 'Las firmas calcadas', 'lab:extracto !roman_derrumbe', [], [
      'INSP: Las tres firmas son calcadas. Leandro no firmó nada. ¿Quién prepara los cheques?',
      'Yo los relleno. Pero los dejo en su bandeja, y a esta oficina sube medio pueblo.',
      'INSP: ¿Quién, por ejemplo?',
      'Irene. Fermín. El propio Nerín, que vino a gritar en septiembre. No cierro con llave, inspectora.',
      '(Alinea tres lápices, pero no cierra con llave. Ya.)'
    ], 'Pudo hacerlo cualquiera que subiera esa escalera. Y sube mucha gente.'),
    q('ro_obra', 'El museo', 'La obra del tejado', 'factura_tejado', ['roman_nunca'], [
      'INSP: Bonito tejado, el de la factura. ¿Ha ido usted a verlo?',
      '¿Yo? Por allí no he puesto un pie en mi vida. No tengo ni calzado para eso.',
      'INSP: Pues aquí certifica que visitó la obra el tres de octubre.',
      'Es una fórmula. Me lo manda el constructor y yo firmo. En los papeles todos hemos estado en todas partes.',
      '(Esa frase me la apunto. Y lo del calzado, también.)'
    ], [
      { si: 'roman_estuvo', lineas: ['Dije que no había estado nunca. Ya sabe usted que no era verdad.'] },
      ['No he estado nunca allí. Una fórmula administrativa, nada más.']
    ], { variantes: [{ si: 'roman_estuvo', da: ['roman_nunca'], respuesta: ['INSP: Al hablar de la obra, ¿qué iba a decirme usted al principio?', 'Que nunca había puesto un pie allí. Es lo que tenía preparado.', '(Lo tenía preparado. Hasta para mentir hace borrador.)'] }] }),
    q('ro_viernes', 'Sus horas', 'Su viernes por la noche', 'informe_forense', ['roman_viernes'], [
      'INSP: Cambiamos de día. ¿Dónde estaba el viernes, de nueve y media a once y media?',
      '¿El viernes? Pero… si la barca salió el sábado.',
      'INSP: La barca, sí. Conteste al viernes.',
      'En casa. Solo. Cuadrando el trimestre. Me faltaban diecisiete céntimos.',
      '(Para el sábado tenía ficha, firma y testigos. Para el viernes, diecisiete céntimos.)'
    ], [
      { si: 'roman_derrumbe', lineas: ['No estaba en casa. Eso ya lo sabe.'] },
      ['En casa, solo, con el trimestre. No hay más.']
    ]),
    q('ro_barro', 'Las botas', 'El barro de sus botas', 'lab:botas_roman !roman_estuvo !roman_derrumbe', ['roman_excusa'], [
      'INSP: En la rendija de sus botas hay barro gris. ¿De dónde lo ha sacado?',
      'Del embalse, naturalmente. Estuve allí toda la mañana, con aquella lluvia.',
      'INSP: ¿Todo?',
      'Todo. Solo me las he puesto ese día. Barro de pescador, inspectora. No tiene más misterio.',
      '(Que no tiene misterio, dice. A Inés le va a dar algo.)'
    ], 'Del embalse. Vaya usted misma y compare.'),
    q('ro_capa', 'Las botas', 'Las dos capas', 'roman_excusa lab:arena_embalse !roman_derrumbe', ['roman_estuvo'], [
      'INSP: He comparado, como usted dijo. La arena de encima es del embalse. El barro de debajo, no.',
      'Será… de otro día.',
      'INSP: Es de la orilla del Soto del Molino. Pícea, aliso, sauce y un nogal que ya no existe. Solo hay un sitio así.',
      '(Se quita las gafas. Las limpia. Se las pone.) Está bien. Fui una vez. El tres de octubre, a ver la obra.',
      'INSP: ¿No decía que jamás había puesto un pie allí?',
      'Me dio apuro reconocerlo, con lo que ha pasado. Pero está en el certificado. Compruébelo.'
    ], 'Fui el tres de octubre. Está certificado. Debí decírselo antes.', { desmiente: 'ro_obra' }),
    q('ro_tejado', 'Las botas', 'El tejado', 'roman_estuvo roman_mentira tejado', ['roman_derrumbe'], [
      'INSP: Elija, Román. Si no fue nunca al soto, ese barro es del viernes. Y si fue el día tres…',
      'Fui el día tres. Ya se lo he dicho.',
      'INSP: …entonces miró hacia arriba y vio que no había tejado. Y firmó que sí.',
      '…',
      'Iba a devolverlo. Tenía una tabla. En cuatro años y dos meses estaba todo devuelto. (Junta las manos.)',
      'INSP: ¿Se la enseñó a Leandro?',
      'Me dijo que el lunes se lo contaba a todos. Que me guardara la tabla. Quiero un abogado, por favor.'
    ], 'Cuatro años y dos meses, inspectora. Solo pedía eso.')
  ],
  alMostrar: {
    ficha_concurso: m(['INSP: El último en firmar y ni una trucha.', 'Me tocó el puesto catorce. Es el peor. No quise protestar.', '(No protestar por el peor puesto. O querer que nadie te mire.)']),
    foto_puente: m(['INSP: Sábado, siete y doce. ¿Quién va en la barca?', '¿Quién va a ir? Leandro. Es su chaqueta.', 'INSP: A la cara no se le ve.', 'Pues… la chaqueta sí. Eso es lo que se ve, ¿no?', '(Exacto. Eso es lo que alguien quería que se viera.)']),
    remos: m(['INSP: Los remos estaban atados con sedal. Usted pesca.', 'Yo y ciento cuarenta socios. Le puedo imprimir la lista. Está el señor Nerín, por cierto.']),
    extracto: m(['INSP: ¿Ve estas firmas?', 'De Leandro. ¿Hay algún problema?', 'INSP: Que son iguales.', 'Claro. Son suyas.', 'INSP: No. Son iguales. Demasiado. Nadie se repite tan bien.', '(Se le ha movido un lápiz. Lo deja movido.)']),
    factura_tejado: m(['INSP: Esta firma de aquí sí es suya.', 'La mía, sí. «Visitada la obra, conforme.» Es una fórmula.', 'INSP: Una fórmula de ochenta y cuatro mil euros.']),
    chaqueta: m(['INSP: Ha aparecido la chaqueta de Leandro. Con una hebra de su jersey en el puño.', '(Se mira la manga.) Mi chaqueta y la suya comparten perchero. Llevan once años rozándose.', 'INSP: Eso mismo me dijo el laboratorio que diría usted.', 'Entonces el laboratorio es muy sensato.']),
    chaleco: m(['INSP: ¿Se probaría usted este chaleco?', '¿Yo? No creo que sea… Prefiero no tocarlo. Era de él.', '(No le hace falta. Con mirarlos a los dos, a él y a las correas, ya me hago una idea.)']),
    botas_roman: m(['INSP: Son sus botas, señor Lacasta. Y esto es lo que había en la rendija.', 'Barro del embalse. Todo. Estuve allí la mañana entera, bajo la lluvia.', 'INSP: ¿Solo se las puso ese día?', 'Solo ese día. Compare, compare.'], ['roman_excusa'], {
      variantes: [{ si: 'roman_estuvo', da: [], respuesta: ['INSP: Volvamos a las botas.', 'Ya le he dicho que fui el día tres. ¿Qué más quiere?', '(La fecha. Quiero la fecha.)'] },
        { si: 'roman_excusa', da: [], respuesta: ['INSP: ¿Seguro que es todo del embalse?', 'Segurísimo.', '(Pues entonces habrá que traer un puñado de embalse.)'] }] }),
    arena_embalse: m(['INSP: Arena del embalse. Se parece a lo de sus botas… por encima. Debajo hay otro barro.', 'Será de otro día.', 'INSP: Es del Soto del Molino. No hay otro sitio igual en todo el valle.', '(Se limpia las gafas.) Fui una vez. El tres de octubre. A ver la obra.', 'INSP: Donde no había puesto un pie en su vida.', 'Me dio apuro. Está en el certificado.'], ['roman_estuvo'], { desmiente: 'ro_obra',
      variantes: [{ si: 'roman_estuvo', da: [], respuesta: ['INSP: Un puñado de arena, señor Lacasta. Quién lo iba a decir.', 'Es usted muy minuciosa.', 'INSP: Aprendí de una que habla con un microscopio.'] }] }),
    tique_botas: m(['INSP: ¿Unas botas como material de oficina?', 'Un error de casilla. Lo corrijo hoy mismo.', '(Le preocupa más la casilla que las botas. O eso quiere que crea.)'], [], {
      variantes: [
        { si: 'roman_mentira', da: [], respuesta: ['INSP: Viernes, diecisiete cuarenta.', 'Lo he leído la primera vez, inspectora.'] },
        { si: 'roman_estuvo', da: ['roman_mentira'], desmiente: 'ro_capa', respuesta: ['INSP: Dice que se manchó las botas en el soto el tres de octubre. ¿Me lee la fecha de este recibo?', 'Viernes… diecisiete cuarenta.', 'INSP: El viernes que murió Leandro. El día tres, estas botas estaban en la tienda.', '…', 'Tendría que haber tirado ese recibo.', 'INSP: Usted no podría tirar un recibo ni aunque le fuera la vida.'] }] }),
    tejado: m(['INSP: He estado en el Centro de la Navata. Me he mojado. Por dentro.', '¿Cómo? Pero si el constructor me aseguró… Nos han estafado, inspectora. ¡Hay que denunciarlo!', '(Indignado, sí. Sorprendido, no tanto.)'], [], {
      variantes: [{ si: 'roman_estuvo', da: [], respuesta: ['INSP: Usted estuvo allí el día tres. ¿Qué tal el tejado?', 'No… no me fijé en el tejado.', 'INSP: Fue a visitar un tejado y no se fijó en el tejado.', '(Está entre dos mentiras y no cabe. Falta la fecha de las botas.)'] }] }),
    carpeta_azul: m(['INSP: La carpeta de Leandro. Estaba en el molino.', '(No la toca.) ¿La ha leído?', 'INSP: «Primero le escucho», escribió. Le iba a dar una oportunidad a alguien.', '…', 'Era muy de dar oportunidades. Con fecha límite.']),
    calendario: m(['INSP: Viernes, nueve y media: «Que me enseñe ese tejado». ¿A quién se lo pedía?', 'Al constructor, imagino. Yo de sus citas personales no llevaba registro.', '(Lo lleva de los clips. De esto, no.)'])
  },
  neutras: [
    ['INSP: ¿Le dice algo esto?', 'No consta en mis archivos. Y en mis archivos consta todo.'],
    ['INSP: Échele un vistazo.', 'Muy interesante. ¿Quiere que se lo fotocopie?', 'INSP: No, gracias. Con uno me sobra.'],
    ['INSP: ¿Y de esto qué opina?', 'Yo opino poco, inspectora. Opinar no se puede archivar.']
  ]
},

baltasar: {
  ficha: 'Tiene el tejar, el vozarrón y ninguna paciencia. Quería sacar arcilla de la ribera, y Leandro le dijo que no tres veces.',
  coartada: 'Primero, en casa todo el fin de semana. Después, en el horno desde las 20:00 del viernes hasta la 1:00.',
  saludo: [
    '¡Baltasar Nerín no ha matado a nadie! ¡Apúntelo ahí con letras grandes!',
    'INSP: Buenos días, don Baltasar. Todavía no le he preguntado nada.',
    '¡Pues se lo adelanto! Que en este pueblo me han juzgado, me han condenado y me han retirado el saludo.',
    'INSP: ¿Se lo daban antes?',
    '(Se lo piensa.) …Poco.'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['Me lo han contado. Lo del soto. (Sin gritar, parece otro.) Discutir con él era… era lo mejor de la semana.', 'INSP: Lo siento, don Baltasar.'] },
    { si: 'bal_verdad', lineas: ['¿Me va a denunciar por lo de la arcilla?', 'INSP: Una cosa detrás de otra. Primero, lo gordo.', '¡Yo soy lo gordo!'] },
    ['¡Otra vez! ¿Quiere una teja de recuerdo?', 'INSP: Con las que me caen encima ya voy servida.'],
    ['Baltasar Nerín no se esconde, inspectora.', 'INSP: Ni aunque quisiera. Se le oye desde el puente.']
  ],
  despedida: [
    ['INSP: Eso es todo, de momento.', '¡Baltasar Nerín estará donde siempre!'],
    ['INSP: Y baje un poco la voz.', '¿QUÉ?', 'INSP: Nada. Déjelo.'],
    ['Si ve a los del pueblo, dígales que he tosido. Que estoy enfermo del disgusto.', 'INSP: Les diré que está usted hecho un roble.']
  ],
  preguntas: [
    q('ba_horas', 'Sus horas', '¿Dónde estuvo?', null, ['bal_dice_casa'], [
      'INSP: ¿Dónde pasó usted aquel fin de semana?',
      'En mi casa. El viernes por la noche y el sábado entero. Durmiendo. Es legal.',
      'INSP: ¿Solo?',
      '¡Con mi conciencia, que ronca más que yo! Y luego, al tejar, donde me puede encontrar quien quiera.',
      '(Demasiado volumen para una respuesta tan corta.)'
    ], [
      { si: 'bal_verdad', lineas: ['El viernes, con el horno. El sábado, durmiendo. Esta vez es verdad, palabra de Baltasar Nerín.'] },
      ['¡En casa! ¿Se lo canto?']
    ]),
    q('ba_leandro', 'Leandro', 'Leandro Escuín', null, [], [
      'INSP: ¿Qué problema tenía usted con Leandro?',
      '¡Uno! Que mandaba en el río como si lo hubiera parido él. Mis tejas necesitan arcilla, y la buena está en la orilla.',
      'INSP: Y él decía que no.',
      'Tres veces. La tercera, con rima. (Resopla.) Con rima, inspectora.',
      '(Lo cuenta como un agravio. Y, sin embargo, se le escapa media sonrisa.)'
    ], 'Que decía que no a todo. Y con rima.'),
    q('ba_carta', 'Leandro', 'La carta', 'carta_nerin', [], [
      'INSP: «Un día se lo llevará a usted la corriente.» Es una amenaza.',
      '¡Es una metáfora!',
      'INSP: A los dos meses, se lo llevó la corriente.',
      '…',
      'Ya. Ya lo sé. ¿Usted cree que duermo? Es la única metáfora que he escrito en mi vida, y mire.'
    ], 'Una metáfora. No vuelvo a escribir ninguna.'),
    q('ba_pesca', 'Sus horas', 'El concurso de pesca', 'ficha_concurso', [], [
      'INSP: Usted es socio del club. El sábado había concurso y no fue.',
      'Porque no madrugo para ver peces. Yo pago la cuota por el almuerzo.',
      'INSP: ¿Sabe hacer nudos de pescador?',
      '¿Con estos dedos? (Me enseña unas manos como palas.) Yo ato con alambre, señora.'
    ], 'Con estos dedos no ato ni los zapatos. Llevo mocasines.'),
    q('ba_coche', 'Sus horas', 'Su todoterreno', 'coche_baltasar !bal_verdad', ['bal_verdad'], [
      'INSP: El viernes a las diez vieron su todoterreno subir hacia el tejar. Muy sonámbulo le veo.',
      '¡Úrsula! ¡Esa mujer no pestañea! …Está bien. No estaba en casa. Estaba con el horno.',
      'INSP: ¿Y por qué mentir por un horno?',
      'Porque la arcilla la saqué de la curva de la carretera. Suelo público y sin permiso. Si lo digo, me cierran.',
      'INSP: Prefiere que le acusen de un crimen que de robar barro.',
      '¡Barro BUENO, inspectora! …Dicho así, suena regular.'
    ], 'En el horno. Encendido a las ocho, relevo a la una. Mire la libreta.', { desmiente: 'ba_horas' }),
    q('ba_molino', 'Leandro', 'El Soto del Molino', 'hallazgo', [], [
      'INSP: ¿Conoce el Soto del Molino?',
      'La mejor arcilla del valle. Y Leandro la guardaba para su museo. Decía que ya estaban poniendo el tejado.',
      'INSP: ¿Usted vio ese tejado?',
      '¿Ver? ¡Si quien vende tejas en este valle soy yo! Y a mí nadie me ha comprado ni una.',
      '(Un tejado sin tejas. Eso sí que es un detalle.)'
    ], 'Que a mí nadie me encargó una teja. Y eso me ofendió bastante.')
  ],
  alMostrar: {
    carta_nerin: m(['INSP: Reconocerá la firma. Ocupa media hoja.', 'Es mía. Y la mantengo. Menos lo de la corriente, que la retiro.']),
    registro_horno: m(['INSP: Aquí firma usted cada hora. El viernes, de ocho a una.', '(Baja el volumen de golpe.) Vaya. La libreta. Me mata la burocracia.', 'INSP: Le salva, don Baltasar. Pero me dijo que estaba en casa.', 'Es que la arcilla de esa hornada no tiene papeles. La saqué yo de la curva de la carretera. De noche y sin permiso.'], ['bal_verdad'], { desmiente: 'ba_horas',
      variantes: [{ si: 'bal_verdad', da: [], respuesta: ['INSP: Cinco firmas, una por hora.', 'Un horno no se deja solo. Ni aunque le estén matando a uno el sueño. Perdón. Mala frase.'] }] }),
    botas_baltasar: m(['INSP: En sus botas hay polen de un árbol de hace veinte millones de años.', '¿Y eso es malo?', 'INSP: Es de su arcilla. Pero no hay pícea, ni aliso. No estuvo usted en ese soto.', '¡Se lo dije! ¡Baltasar Nerín no…! (Se sienta.) Gracias. Es la primera que me cree. Y por el barro.']),
    foto_puente: m(['INSP: ¿Podría ser usted?', '¿Yo, ahí dentro? ¡Eso no es una barca para mí, es una bañera!', '(Con él a bordo, el agua habría llegado al borde. En la foto, la barca flota alta como un corcho.)']),
    chaleco: m(['INSP: ¿Le cabe?', '(Se lo pone sobre el pecho. Le queda como un babero.) ¿Contesto o ya está?', 'INSP: Ya está, gracias.']),
    factura_tejado: m(['INSP: ¿Qué le parece este tejado?', '¿Ochenta y cuatro mil? ¿Por un tejadito? ¡Yo le tejo medio valle!', 'INSP: ¿Conoce al constructor?', 'De nada. Y yo conozco a todos los que ponen una teja derecha de aquí a Francia.']),
    tejado: m(['INSP: Esto es el museo por dentro.', '(Mira la foto largo rato.) Me dijeron que habían comprado la teja en otro lado. Llevaba un mes sin dormir del disgusto.'])
  },
  neutras: [
    ['INSP: ¿Le suena?', '¡Baltasar Nerín entiende de tejas! ¿Eso es una teja? Pues eso.'],
    ['INSP: Mire esto.', '¡Ya miro! ¡Y no veo nada!', 'INSP: Ni yo oigo nada, después de ese grito.'],
    ['INSP: ¿Y de esto?', 'Que lo metan al horno. Es lo que hago yo con lo que no entiendo.']
  ]
},

irene: {
  ficha: 'Economista en Zaragoza. Hereda el aserradero y las tierras. No se hablaba mucho con su padre. O eso cuenta ella.',
  coartada: 'Primero, en Zaragoza todo el fin de semana. Después, cenando en el hostal el viernes hasta las 23:45.',
  saludo: [
    'INSP: ¿Irene? Soy la Inspectora De la Peña. Siento mucho lo de su padre.',
    'Todo el mundo lo siente. Me han traído once bizcochos. (Mira los tablones.) Y ninguna respuesta.',
    'INSP: Yo no traigo bizcocho.',
    'Gracias. Es lo más amable que me han dicho en nueve días.'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['Me han llamado del soto. (Se sienta en los tablones.) Por lo menos ya no miro el río.', 'INSP: Voy a saber quién fue, Irene.', 'Dígamelo a mí antes que a nadie.'] },
    { si: 'irene_verdad', lineas: ['Ya no me queda ninguna mentira. Se me han acabado.', 'INSP: Mejor. Pesan mucho.'] },
    ['Ciento doce tablones. Los he contado dos veces.', 'INSP: ¿Y a la segunda?', 'Ciento trece.'],
    ['¿Lo han encontrado?', 'INSP: Todavía no.', 'Ya. Pregunte lo que quiera. Contestar cansa menos que esperar.']
  ],
  despedida: [
    ['INSP: Coma algo, Irene.', 'Bizcocho, seguramente.'],
    ['INSP: Si recuerda algo, llámeme.', 'Recuerdo demasiado. Ese es el problema.'],
    { si: 'irene_verdad', lineas: ['INSP: Volveré.', 'Y yo estaré aquí. Esta vez, de verdad.'] }
  ],
  preguntas: [
    q('ir_finde', 'Aquel fin de semana', 'Aquel fin de semana', null, ['irene_zaragoza'], [
      'INSP: ¿Dónde estaba usted cuando salió la barca?',
      'En Zaragoza. Todo el fin de semana. Me llamaron el sábado por la tarde.',
      'INSP: ¿Y vino enseguida?',
      'En hora y media. Le dirán que tardé poco. Aquí todo se dice.',
      '(Responde a una pregunta que no he hecho. Mal asunto.)'
    ], [{ si: 'irene_verdad', lineas: ['Aquí. Estaba aquí. Ya no hace falta que me lo pregunte.'] }, ['En Zaragoza. Ya se lo he dicho.']], { variantes: [{ si: 'irene_verdad', da: ['irene_zaragoza'], respuesta: ['INSP: ¿Qué declaró usted al principio?', 'Que estaba en Zaragoza. Ya sabe que no. Estaba a trescientos metros de él y no fui a verlo.'] }] }),
    q('ir_padre', 'Su padre', 'Su padre y usted', null, [], [
      'INSP: ¿Cómo se llevaban?',
      'Por teléfono y mal. Yo le hablaba de deudas y él, del agua. Quería regalar media finca para un museo.',
      'INSP: Eso le quitaba a usted media herencia.',
      'Sí. Dígalo. Lo piensa todo el pueblo. (Se encoge de hombros.) Yo también lo pensaría.',
      '(Se acusa sola antes de que la acusen. O es muy honrada o es muy lista.)'
    ], 'Él hablaba del agua y yo de las deudas. No había traductor.'),
    q('ir_venta', 'Aquel fin de semana', '¿Con quién cenó?', 'irene_verdad libro_hostal', ['irene_venta'], [
      'INSP: El viernes cenó acompañada hasta casi medianoche. ¿Con quién?',
      'Con un comprador, de Barcelona. Le vendía mi parte del aserradero. Mi padre no lo sabía.',
      'INSP: ¿Firmó?',
      'No. A los postres sacó un plano y donde está la sierra ponía «spa». Le dije que me lo tenía que pensar.',
      '(Un spa. Leandro habría cruzado el río a pie para impedirlo.)'
    ], 'Con un comprador que quería poner un spa. No firmé nada.'),
    q('ir_sabado', 'Aquel fin de semana', 'El sábado temprano', 'irene_verdad libro_hostal', [], [
      'INSP: Dejó el hostal a las ocho menos veinte. ¿Adónde fue?',
      'Al cementerio, con mi madre. Quería contarle a alguien que no había vendido. Luego me volví a Zaragoza.',
      'INSP: ¿La vio alguien?',
      'Eladio, el guarda. Tardó en abrir. Se disculpó con las tumbas antes que conmigo.'
    ], 'En el cementerio. Pregunte a Eladio.'),
    q('ir_museo', 'Su padre', 'El dinero del museo', 'extracto', [], [
      'INSP: Hay tres cheques con la firma de su padre. Ochenta y cuatro mil euros.',
      '¿Mi padre? Mi padre guardaba las vueltas del pan en un bote que pone «vueltas del pan».',
      'INSP: En el pueblo dicen que se ha fugado.',
      '¿A dónde? ¿Río arriba? (Se le quiebra la voz.) Él no se iría sin despedirse del agua.'
    ], 'Mi padre no se llevó ni un euro. Mire esas firmas. Mírelas bien.'),
    q('ir_cita', 'Su padre', 'La cita del viernes', 'calendario', [], [
      'INSP: El viernes a las nueve y media su padre había quedado: «Que me enseñe ese tejado».',
      'Es el museo. Estaba loco con el museo. Una ruina de la familia que cedió para eso, no sé ni en qué punto del río.',
      'INSP: ¿Y quién se lo iba a enseñar?',
      'Ni idea. Él ponía nombre a los árboles, no a las citas.'
    ], 'Algo del museo. De quién, no lo sé. Ojalá lo hubiera escrito.')
  ],
  alMostrar: {
    tique_gasolina: m(['INSP: Viernes, nueve menos diez. Gasolinera de Riosera. Eso no es Zaragoza.', '…', 'No. Vine a vender mi parte. A escondidas. Mi padre dormía a trescientos metros y no fui capaz de llamar a su puerta.', 'INSP: ¿Por qué no lo dijo?', 'Porque es lo último que hice mientras él vivía. ¿Usted lo diría?'], ['irene_verdad'], { desmiente: 'ir_finde',
      variantes: [{ si: 'irene_verdad', da: [], respuesta: ['INSP: Cuarenta euros de gasolina.', 'Lo justo para volver. Ni para huir me lo organizo bien.'] }] }),
    libro_hostal: m(['INSP: «Irene Escuín, habitación tres.» La letra de Visi no admite discusión.', '(Cierra los ojos.) Vine el viernes. Quería vender mi parte del aserradero sin decírselo.', 'INSP: Cenó hasta las doce menos cuarto. Eso, quién sabe, igual le viene bien.', '¿Bien? Cené a trescientos metros de mi padre y no fui a verlo.'], ['irene_verdad'], { desmiente: 'ir_finde',
      variantes: [{ si: 'irene_verdad', da: [], respuesta: ['INSP: De nueve y diez a doce menos cuarto. Con testigos y con postre.', 'Flan. Visi me obligó.', '(Bendita Visi. Acaba de darle la mejor coartada del valle.)'] }] }),
    botines: m(['INSP: ¿Qué barro es este?', 'Del cementerio. Fui a ver a mi madre. Está debajo de un árbol enorme.', '(Pícea y ciprés. Eso se comprueba con un puñado de tierra.)']),
    tierra_cementerio: m(['INSP: Su barro es del cementerio. Grano a grano.', 'Ya se lo dije.', 'INSP: Ahora también lo dice el barro. Al barro le creen más.']),
    foto_puente: m(['INSP: Es de aquel sábado.', '(Acerca la foto. La aleja.) Esa es su chaqueta. Pero…', 'INSP: ¿Pero?', 'Le queda grande. A mi padre nunca le quedó grande nada.']),
    carpeta_azul: m(['INSP: Era de su padre. Hay una nota.', '«Primero le escucho. El lunes lo cuento.» (Pasa el dedo por la letra.)', 'INSP: Quiso dar una oportunidad a quien le robaba.', 'Se la daba a todo el mundo. Menos a mí, creía yo. Y resulta que no se la pedí.']),
    chaqueta: m(['INSP: La hemos encontrado.', '(No la toca.) Se la regalé yo. Para que lo vieran desde lejos.', '(Y desde lejos lo vieron. Esa era la idea de alguien.)']),
    chaleco: m(['INSP: ¿Su padre ajustaba así las correas?', 'Mi padre no se ponía chaleco. Lo llevaba para que no le riñera Elías.'])
  },
  neutras: [
    ['INSP: ¿Le dice algo?', 'No. Y ojalá me dijera algo algo.'],
    ['INSP: ¿Esto era de su padre?', 'No que yo sepa. Pero de mi padre sé poco. Llego tarde.'],
    ['INSP: Tómese su tiempo.', 'Tiempo es lo único que me sobra. No, no me suena.']
  ]
},

fermin: {
  ficha: 'Bajó el río con Leandro durante cuarenta años. Discutieron en verano: Leandro lo quitó de capitán por beber. Dice ser el último que lo vio.',
  coartada: 'El viernes, jugando a las cartas en el hostal hasta la una.',
  saludo: [
    'INSP: Fermín Abós. Me han dicho que lo busque donde haya vino.',
    'Pues hoy no lo he tocado, señora. Es el mismo vaso desde el desayuno. (Lo gira.) Lo miro, nada más.',
    'INSP: ¿Y qué ve?',
    'A un tonto grande y con barba.'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['En el soto. En nuestro soto. Ahí comíamos los domingos, de zagales.', 'INSP: Lo siento, Fermín.', 'No lo sienta. Encuéntrelo.'] },
    { si: 'fermin_verdad', lineas: ['Desde que se lo conté, duermo. Mal, pero duermo.', 'INSP: Es lo que tiene decir la verdad. Da sueño.'] },
    ['Siéntese, que de pie cansa verla.', 'INSP: Cansada vengo ya de casa.'],
    ['¿Se sabe algo del grande?', 'INSP: Se va sabiendo.', 'El río avisa siempre. Pero hay que estar.']
  ],
  despedida: [
    ['INSP: Cuídese, Fermín.', 'Ya me cuidaba él. Y mire.'],
    ['INSP: Y déjese ese vaso.', 'Si no lo bebo. Le hago compañía.'],
    ['Si baja al agua, mire dos veces. A la primera, el río siempre miente.', 'INSP: Como casi todos.']
  ],
  preguntas: [
    q('fe_vio', 'Aquel sábado', '¿Lo vio salir?', null, ['fermin_vio'], [
      'INSP: Dicen que fue usted el último que vio a Leandro.',
      'Sí. Desde el muelle, a las siete y diez. Le dije adiós con la mano y él me contestó.',
      'INSP: ¿Le dijo algo?',
      '(Bebe un trago del vaso que no bebía.) Que… que hacía buen agua.',
      '(Primer trago del día. Lo acabo de ver.)'
    ], [{ si: 'fermin_verdad', lineas: ['No vi nada, señora. Llegué tarde. Toda la vida llegaré tarde a eso.'] }, ['A las siete y diez, desde el muelle. Me saludó. ¿No me cree?']], { variantes: [{ si: 'fermin_verdad', da: ['fermin_vio'], respuesta: ['INSP: ¿Qué contó usted en el pueblo?', 'Que lo vi salir. Y no vi más que agua. Lo dije tantas veces que casi me lo creí.'] }] }),
    q('fe_capitan', 'Leandro', 'El capitán', null, [], [
      'INSP: En verano, Leandro le quitó a usted de capitán. ¿Por qué?',
      'Por esto. (Levanta el vaso.) Casi estampo la navata contra el puente, con doce turistas y un cura.',
      'INSP: ¿Le guardaba rencor?',
      'Tres meses sin hablarle. Tres meses, inspectora. ¿Sabe lo que daría ahora por uno de aquellos días?'
    ], 'Tuvo razón. Se lo iba a decir ese sábado, en el río.'),
    q('fe_viernes', 'Aquel sábado', 'El viernes por la noche', 'informe_forense', ['fermin_viernes'], [
      'INSP: ¿Dónde estaba el viernes, de nueve y media a once y media?',
      'En esta mesa. Guiñote. Desde las nueve hasta que Visi nos barrió los pies, a la una.',
      'INSP: ¿Alguien que lo confirme?',
      'Los tres que me desplumaron. Y Visi, que cobró.'
    ], 'Aquí, perdiendo a las cartas. Es lo que mejor se me da.'),
    q('fe_remar', 'Leandro', '¿Cómo remaba?', 'foto_puente', ['iba_sentado'], [
      'INSP: Mire la foto. ¿Hay algo raro?',
      '(Se levanta. Tira la silla.) Va sentado.',
      'INSP: ¿Y?',
      'Que un navatero va de pie. Siempre. Leandro, sentado, no iba ni en misa. Ese no es Leandro, señora.',
      '(Se ha hecho un silencio que se oye el caldo.)'
    ], 'Ese iba sentado. Leandro remaba de pie hasta en las bodas.'),
    q('fe_enemigos', 'Leandro', '¿Quién lo quería mal?', 'fermin_verdad', [], [
      'INSP: ¿Quién podía quererle mal?',
      'Baltasar le gritaba, pero los que gritan no me dan miedo. Irene no le hablaba, y eso duele más.',
      'INSP: ¿Y el administrador?',
      '¿Romanico? Ese no levanta la voz ni para pedir la sal. Leandro decía: «No sé qué haría sin él».',
      '(Lo dice sin malicia. Yo, por si acaso, lo apunto sin ella también.)'
    ], 'Mal, mal… nadie. Eso es lo que no me deja dormir.'),
    q('fe_soto', 'Leandro', 'El molino', 'hallazgo', [], [
      'INSP: ¿Quién iba por el Soto del Molino?',
      'Nadie. Leandro lo cedió para el museo. Yo quise ir a ver las obras y Román me dijo que no, que era peligroso.',
      'INSP: ¿Peligroso?',
      'Por los andamios, decía. Que estaba todo lleno de andamios.'
    ], 'Que había andamios, me dijo Román. Y yo, como un cordero, ni me acerqué.')
  ],
  alMostrar: {
    foto_puente: m(['INSP: La cámara de Visi. Las siete y doce. En el muelle no hay nadie, Fermín. ¿Dónde estaba usted?', '…', 'Dormido. (Se tapa la cara.) Le había prometido ir a despedirlo. Llegué a y veinticinco y ya no había barca.', 'INSP: ¿Y por qué dijo que lo vio?', 'Porque me lo preguntaron delante de Irene. ¿Cómo le digo yo a esa criatura que no estuve?'], ['fermin_verdad'], { desmiente: 'fe_vio',
      variantes: [{ si: 'fermin_verdad', da: ['iba_sentado'], respuesta: ['INSP: Mírela otra vez. ¿Qué ve?', 'Niebla. La barca. La chaqueta y… (Se acerca.) ¡Va sentado!', 'INSP: ¿Leandro no se sentaba?', 'Jamás. Un navatero rema de pie. Ese de ahí no ha bajado un río en su vida.'] }] }),
    remos: m(['INSP: ¿Este nudo es de navatero?', '(Se pone las gafas.) Ni borracho. Y se lo digo yo. Esto es de los que ponen anzuelos. De pescador.', 'INSP: ¿Leandro pescaba?', 'Le daban pena los peces. ¿Y quién ata los remos si va dentro? Esto se hizo desde fuera.'], ['nudo_pescador'], {
      variantes: [{ si: 'nudo_pescador', da: [], respuesta: ['INSP: Nudo de pescador, me dijo.', 'Y de los que se aprietan con paciencia. Yo no tengo de eso. Baltasar tampoco.'] }] }),
    tablilla_rio: m(['INSP: Usted escribió la mitad de esta tabla.', 'Cuarenta años de cuentas. Diez minutos a las Gravas. Una hora cuarenta y cinco al soto.', 'INSP: ¿Y una barca sola llega al embalse?', 'Si nadie la para, llega. Y volcada, también. El agua no distingue.']),
    chaleco: m(['INSP: ¿Es el de Leandro?', 'El suyo. Pero esas correas… Ahí cabe media persona. Él no se lo abrochaba nunca, no le daba la cinta.']),
    chaqueta: m(['INSP: Apareció en las Gravas, debajo de unas raíces.', '¿En las Gravas? Ahí hay un camino. Se llega en coche hasta el agua.', '(Así que alguien se bajó allí. Y tenía cómo marcharse.)']),
    calendario: m(['INSP: ¿Sabe qué tejado tenían que enseñarle?', 'El de su museo, sería. Me dijo aquella semana: «Fermín, o me engañan los ojos o me engaña un amigo».', 'INSP: ¿Le dijo cuál?', 'No. Y yo no pregunté. No nos hablábamos casi.']),
    tejado: m(['INSP: Ni andamios ni tejado.', '(Tarda en entenderlo.) Pero si Román me dijo… Que no fuera, que me iba a caer algo encima.', 'INSP: Solo podía caerle la lluvia, Fermín.'])
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'No, señora. Pregúnteme de ríos.'],
    ['INSP: Fíjese bien.', 'Me fijo, me fijo. Pero no.', 'INSP: No pasa nada.'],
    ['INSP: ¿Y esto?', 'De eso entenderá Visi. Ella entiende de todo.']
  ]
},

lola: {
  ficha: 'Lleva ocho meses en Riosera y doscientas once multas. Lo apunta todo dos veces, por si pierde la libreta.',
  coartada: null,
  saludo: [
    '¡Inspectora! Agente Arnal. Nueve días, tres buzos, un dron y dos perros. El dron se cayó. Los perros están bien.',
    'INSP: Buenos días, Lola. Respire.',
    'Respiro. (Respira.) Ya. ¿Por dónde quiere que empiece?',
    'INSP: Por algo que no lleve un número delante.'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['Nueve días mirando el agua, inspectora. Y estaba en tierra.', 'INSP: Miramos donde nos dijeron que miráramos, Lola. Ese era el plan de alguien.'] },
    ['Sin novedad. Doce curiosos, un perro y una señora con bizcocho.', 'INSP: ¿De qué era?', 'De limón. Lo he requisado.'],
    ['¡Inspectora! He repasado la libreta. Me falta una coma, pero ya sé dónde.', 'INSP: Duerma tranquila, entonces.'],
    ['El río ha subido cuatro centímetros.', 'INSP: Y yo he bajado dos de lo que me duelen los pies.']
  ],
  despedida: [
    ['INSP: Siga así, agente.', '¿Así cómo? ¿Lo apunto?', 'INSP: No hace falta.'],
    ['INSP: Que no se acerque nadie al muelle.', 'Al que se acerque, multa. Tengo el talonario seco. Lo llevo en una bolsa.'],
    ['Si necesita algo, silbe.', 'INSP: No sé silbar.', 'Pues grite. Aquí grita todo el mundo.']
  ],
  preguntas: [
    q('lo_caso', 'El caso', '¿Qué tenemos?', null, ['desaparicion'], [
      'INSP: Cuénteme lo de Leandro Escuín.',
      'Sesenta y un años, dueño del aserradero, presidente de los navateros. Cada último sábado de octubre baja el río solo.',
      'INSP: ¿Navateros?',
      'Los que bajaban los troncos por el agua, atados como balsas. Ya no se hace. Él lo hacía por no olvidarlo.',
      'La barca apareció en el embalse. Él, no. Todos dicen que se ahogó.',
      '(Todos. Cuando en un pueblo están todos de acuerdo, me siento a esperar.)'
    ], 'Salió el sábado, la barca llegó vacía y de él no hay rastro. Nueve días.'),
    q('lo_movil', 'El caso', '¿Y su teléfono?', 'desaparicion', ['movil'], [
      'INSP: ¿Han mirado su móvil?',
      'Dejó de dar señal el viernes, a las diez y cinco de la noche. Pero aquí eso no significa nada.',
      'INSP: ¿Por qué no?',
      'Porque en cuanto se aleja uno del pueblo se queda sin cobertura. A mí se me apaga hasta el optimismo.',
      '(El viernes. La barca salió el sábado. Me lo guardo.)'
    ], 'Viernes, diez y cinco de la noche. Lo tengo apuntado dos veces.'),
    q('lo_furgo', 'El caso', 'La furgoneta verde', null, [], [
      'INSP: ¿Esa furgoneta es la suya?',
      'La de Leandro. Estaba aquí el sábado, bien aparcada, con las llaves en la rueda, como siempre.',
      'INSP: ¿Han movido el asiento?',
      'No hemos tocado nada. ¿Por qué?',
      'INSP: Porque medía uno noventa. Y ahí delante no cabe ni usted.',
      '(Lola ha escrito tres líneas. Y ha subrayado cuatro.)'
    ], 'Nadie ha tocado ese asiento, inspectora. Lo juro por la libreta.'),
    q('lo_gente', 'El pueblo', '¿Qué dice la gente?', null, ['rumor_fuga'], [
      'INSP: ¿Qué se cuenta por el pueblo?',
      'Tres teorías. Una: se ahogó. Dos: lo tiró Baltasar Nerín, el del tejar, que está ahora en comisaría dando voces.',
      'INSP: ¿Y la tercera?',
      'Que se ha fugado con el dinero del museo. Que falta mucho. Eso me lo dijeron en la panadería. Bajito.'
    ], 'Ahogado, empujado o fugado. Hay porra en el bar. Yo no he apostado.')
  ],
  alMostrar: {
    tablilla_rio: m(['INSP: ¿Esto lo ha medido alguien?', 'Yo. Con un corcho. Clava los tiempos, inspectora. El corcho está ingresado como prueba.']),
    chaleco: m(['INSP: ¿Se lo prueba, Lola?', '(Se lo abrocha.) Me queda clavado. ¿Soy sospechosa?', 'INSP: Mide usted uno cincuenta y ocho. El dueño, uno noventa. Eso es lo que me quita el sueño.']),
    ramas: m(['INSP: Que acordonen el soto.', 'Ya está. Y he puesto a alguien para que no esté solo.', '(Buena chica.)'])
  },
  neutras: [
    ['INSP: ¿Le suena esto?', 'No, pero lo apunto.'],
    ['INSP: ¿Y esto, Lola?', 'Negativo, inspectora. Se dice así, ¿no? Negativo.'],
    ['INSP: Mire esto.', '¿Con guantes o sin guantes?', 'INSP: Con los ojos, Lola.']
  ]
},

visi: {
  ficha: 'Lleva el hostal, el comedor y buena parte de las conversaciones del valle. Nadie sale de su casa sin cenar.',
  coartada: null,
  saludo: [
    'Pase, pase, que viene calada. ¿Caldo o sopa?',
    'INSP: Inspectora De la Peña. Vengo a hacerle unas preguntas.',
    'Caldo, entonces. Con las preguntas entra mejor.',
    '(No he dicho que sí. Tengo una taza en la mano.)'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['He puesto un cubierto para él. Ya sé que es una tontería.', 'INSP: No lo es, Visi.'] },
    ['Ha adelgazado usted desde esta mañana.', 'INSP: Eso es imposible.', 'Hay croquetas.'],
    ['¿Ya ha resuelto algo o le pongo de comer?', 'INSP: ¿Son incompatibles?'],
    ['Tengo la habitación dos libre. La del ruido, no: la otra.', 'INSP: ¿Qué ruido?', 'Fermín.']
  ],
  despedida: [
    ['INSP: Gracias por el caldo.', 'Llévese un táper.'],
    ['INSP: Me voy.', '¿Sin postre? A mí no me hace eso ni la Guardia Civil.'],
    ['Abríguese la garganta.', 'INSP: Sí, Visi.', 'Y la otra vez que venga, con más hambre.']
  ],
  preguntas: [
    q('vi_vio', 'Aquel fin de semana', '¿Vio pasar la barca?', null, ['camara_visi'], [
      'INSP: Desde esta ventana se ve el puente. ¿Vio la barca?',
      'La vi pasar, con niebla. Chaqueta roja. Pensé: ahí va Leandro. Y seguí con las tostadas.',
      'INSP: ¿Le vio la cara?',
      'La capucha. Pero mire la cámara, mujer. La puso mi sobrino para el tiempo. Saca una foto cada dos minutos.',
      '(Una testigo con copia de seguridad. No me lo puedo creer.)'
    ], 'Chaqueta roja y capucha. Mire la pantallita, que lo guarda todo.'),
    q('vi_leandro', 'La gente', 'Leandro', null, [], [
      'INSP: ¿Cómo era Leandro?',
      'De repetir. Dos platos siempre. Y si alguien del pueblo iba mal, le pagaba el menú y decía que había ganado una rifa.',
      'INSP: ¿Y con el dinero?',
      'Un desastre. Lo del museo se lo llevaba todo Román, que es muy limpio. Come con cuchillo y tenedor el pan.'
    ], 'Un hombre de repetir. No quedan.'),
    q('vi_irene', 'Aquel fin de semana', 'Irene Escuín', 'libro_hostal', [], [
      'INSP: La hija durmió aquí el viernes. ¿Por qué no me lo ha dicho nadie?',
      'Porque me pidió discreción. Y yo soy una tumba. (Baja la voz.) Cenó con un señor de Barcelona. Lubina.',
      'INSP: ¿Salieron en algún momento?',
      'De ese reservado no se sale sin pasar por mi cocina. Hasta las doce menos cuarto, ni al baño.'
    ], 'Hasta las doce menos cuarto, sentada. Dejó medio flan. Eso es que estaba triste.'),
    q('vi_viernes', 'Aquel fin de semana', 'Las cartas del viernes', 'informe_forense', ['fermin_viernes'], [
      'INSP: El viernes por la noche, ¿estuvo aquí Fermín?',
      'De nueve a una, en esa mesa. Perdió catorce euros y la dignidad.',
      'INSP: ¿No se movió?',
      'Le fregué alrededor. Como a un mueble. ¿Y los demás? Baltasar no vino y Román no viene nunca: cena yogur.'
    ], 'De nueve a una. Lo firmo con cucharón.'),
    q('vi_fermin', 'La gente', 'Fermín', null, [], [
      'INSP: El hombre del vaso no se mueve de ahí.',
      'Desde aquello. No bebe, no come, no se va. Quería a Leandro como a un hermano y llevaban meses sin hablarse.',
      'INSP: ¿Miente bien?',
      'Fatal. Cuando miente, bebe. Es la única manera que tengo de venderle un vino.'
    ], 'Si le ve beber, es que acaba de decir una mentira.')
  ],
  alMostrar: {
    foto_puente: m(['INSP: ¿Es esto lo que vio?', 'Eso mismo. Con la capucha. Qué raro, ahora que lo pienso.', 'INSP: ¿El qué?', 'Leandro decía que las capuchas eran para los cocidos.']),
    libro_hostal: m(['INSP: Tiene usted una letra muy clara.', 'Para que luego no me digan que no debían el desayuno.']),
    tique_gasolina: m(['INSP: Irene echó gasolina el viernes antes de llegar aquí.', 'Claro. A las nueve y diez me entró por esa puerta, blanca como la harina.']),
    calendario: m(['INSP: ¿Sabe con quién había quedado Leandro el viernes?', 'No. Me dijo que no le guardara cena: «Hoy ceno disgusto, Visi». Pensé que era un guiso de otro bar.']),
    tique_botas: m(['INSP: ¿Aquí en el pueblo se compran muchas botas de agua?', 'Todos las tenemos desde la primera comunión. El único que va con zapatos es Román.'])
  },
  neutras: [
    ['INSP: ¿Le suena?', 'Eso no se come, así que no.'],
    ['INSP: ¿Y esto?', 'Uy, yo de eso no sé. ¿Un poquito de queso?', 'INSP: …Un poquito.'],
    ['INSP: Mírelo bien.', 'Espere, que me seco las manos. No. Ni idea.']
  ]
},

elias: {
  ficha: 'Dirige el rescate. Lleva nueve días buceando en agua a seis grados y no se ha quejado ni una vez.',
  coartada: null,
  saludo: [
    'INSP: ¿El jefe Buj? Inspectora De la Peña.',
    'Elías. Cuidado con el charco.',
    'INSP: ¿Cómo va la búsqueda?',
    'Mal. Busco bien y no encuentro. Eso es que no está.'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['Nueve días en el agua equivocada.', 'INSP: Si usted no hubiera dicho «no está», yo no habría buscado en otro sitio.', '…Gracias.'] },
    ['¿Café? Es de termo.', 'INSP: De termo me vale todo.'],
    ['Seis grados el agua. Cinco el vestuario.', 'INSP: No me lo venda tan bien.'],
    ['Dígame.', '(Hombre de pocas palabras. Las ahorra para respirar.)']
  ],
  despedida: [
    ['INSP: Gracias, Elías.', 'Nada.'],
    ['INSP: Descanse un poco.', 'Luego.', '(Lo lleva diciendo nueve días.)'],
    ['Cuidado con el charco.', '(Lo he pisado. Las dos veces.)']
  ],
  preguntas: [
    q('el_barca', 'La barca', '¿Dónde estaba la barca?', null, ['barca_hallada'], [
      'INSP: ¿Cómo apareció la barca?',
      'Volcada, en la cola del embalse. Sábado, doce y cuarenta. La vieron los del concurso de pesca.',
      'INSP: ¿Y el chaleco?',
      'Enganchado dentro. Si quiere ver el sitio, coja el todoterreno. El otro. Ese no. …Bueno, ese.'
    ], 'En la cola del embalse. A las doce y cuarenta. Volcada.'),
    q('el_cuerpo', 'La búsqueda', '¿Por qué no aparece?', null, [], [
      'INSP: ¿Es normal que un ahogado no aparezca?',
      'En este río, no. En otoño lleva poca agua. A los cuatro días suben. Este no ha subido.',
      'INSP: ¿Y qué piensa?',
      'Yo no pienso. Yo busco. (Se seca las manos.) Pero si pensara, pensaría que ahí no hay nadie.'
    ], 'A los cuatro días suben. Llevamos nueve. Eche cuentas.'),
    q('el_sola', 'La barca', '¿Pudo bajar sola?', 'tablilla_rio', ['sin_piloto'], [
      'INSP: Si alguien suelta esa barca vacía, ¿llega al embalse?',
      'Llega. Sale del puente a las siete y diez, cinco horas y media… doce y cuarenta. Clavado.',
      'INSP: ¿Sin nadie que reme?',
      'Con los remos atados, seguro que no remaba nadie. Se baja uno donde quiera y el río hace el resto.',
      '(Se baja uno donde quiera. Por ejemplo, donde lo espere un coche.)'
    ], 'Llega sola. Tarda lo mismo.'),
    q('el_gravas', 'La búsqueda', 'La Playa de las Gravas', 'chaqueta', [], [
      'INSP: ¿Se puede llegar en coche a las Gravas?',
      'Hasta el agua. Diez minutos andando desde el puente.',
      'INSP: ¿Y de allí al embalse por carretera?',
      'Treinta y cinco minutos. Si uno sale a las siete y media, a las ocho y poco está allí. Seco, si no se ha caído.'
    ], 'En coche, hasta la orilla. Y al embalse, treinta y cinco minutos.')
  ],
  alMostrar: {
    remos: m(['INSP: ¿Los ató su gente?', 'No. Venían así. Lo puse en el parte. Nadie lee el parte.', 'INSP: Yo sí. Tarde, pero sí.']),
    chaleco: m(['INSP: ¿Han tocado las correas?', 'Nadie. Se las ajustó el último que se lo puso.', '(Alguien que se abrocha el chaleco para diez minutos de río. Alguien con miedo al agua.)']),
    barro_barca: m(['INSP: ¿Qué barro es este?', 'Gris. En el muelle es marrón y en el embalse, arena. De por aquí no es.', '(Tres clases de suelo en una frase. Me lo quedo.)']),
    chaqueta: m(['INSP: ¿Dónde estaba exactamente?', 'Bajo unas raíces, metida a mano. El río no dobla la ropa.', '(Doblada. Alguien huye de un crimen y dobla la chaqueta.)']),
    foto_puente: m(['INSP: ¿Usted diría que ese es Leandro?', 'La barca va alta. Con Leandro iba más hundida. Ese pesa poco.'])
  },
  neutras: [
    ['INSP: ¿Esto?', 'No.', '(Conciso.)'],
    ['INSP: ¿Le dice algo?', 'No es del río.', 'INSP: Con eso me vale.'],
    ['INSP: Mire.', 'Miro. Nada.']
  ]
},

crispin: {
  ficha: 'Preside el club de pesca desde hace veintiséis años. Habla siempre en susurros, aunque no haya peces.',
  coartada: null,
  saludo: [
    '¡Chist! (Susurrando.) Buenos días.',
    'INSP: (Susurrando.) Inspectora De la Peña. ¿Por qué hablamos así?',
    'Por las truchas. Se asustan.',
    'INSP: ¿Hay alguna?',
    'No. Se han asustado.'
  ],
  saludoVuelta: [
    ['¡Chist!', 'INSP: Si no he dicho nada.', 'Respira usted muy fuerte.'],
    ['(Susurrando.) ¿Ha traído caña?', 'INSP: Solo preguntas.', 'Eso pica menos.'],
    ['Hoy ha picado una. La del cubo.', 'INSP: La he visto. Me ha mirado mal.', 'Es que es del club.']
  ],
  despedida: [
    ['INSP: (Susurrando.) Gracias.', '(Susurrando.) De nada. De puntillas, por favor.'],
    ['INSP: Me marcho.', 'Sin portazos.', 'INSP: Estamos en el campo, don Crispín.'],
    ['Si ve una trucha, no le hable de mí.', 'INSP: Soy una tumba.']
  ],
  preguntas: [
    q('cr_roman', 'El concurso', 'Román Lacasta', null, ['roman_ultimo'], [
      'INSP: ¿Vino Román Lacasta al concurso?',
      'Vino. El último, a las ocho y media, cuando ya estábamos todos. Y con los pantalones mojados hasta la rodilla.',
      'INSP: Se metería en el agua.',
      '¿Cuál? Si aún no había bajado a la orilla. Le dije: «Qué, ¿ha pescado por el camino?».',
      'INSP: ¿Y luego?',
      'Se sentó en el catorce y no echó el sedal ni una vez. Un concurso entero, mirando el agua. Como quien espera algo.'
    ], 'El último, mojado hasta la rodilla y sin echar el sedal. En veintiséis años no había visto cosa igual.'),
    q('cr_barca', 'El concurso', 'La barca volcada', null, [], [
      'INSP: ¿Quién vio primero la barca?',
      'Yo la oí. Un golpe contra el tronco. Espantó a todo bicho viviente.',
      'INSP: ¿Y quién dijo que era la de Leandro?',
      'Román. Antes de que se le viera el color. Tendrá buena vista.',
      '(O buena memoria.)'
    ], 'La reconoció Román. Y eso que estaba en el puesto más lejano.'),
    q('cr_baltasar', 'Los socios', 'Baltasar Nerín', null, [], [
      'INSP: ¿Baltasar Nerín también es socio?',
      'Paga y no viene. Una vez vino. (Se estremece.) Estornudó.',
      'INSP: ¿Y?',
      'Tardamos dos temporadas en recuperar la trucha.'
    ], 'No vino. Gracias a Dios.'),
    q('cr_nudos', 'Los socios', 'Nudos y sedal', 'remos', [], [
      'INSP: ¿Reconoce usted un nudo así?',
      'De libro. Es el que enseño en el cursillo de principiantes. Prieto y con las puntas cortadas al ras.',
      'INSP: ¿Quién hizo el último cursillo?',
      'Seis personas. El más aplicado, Román: los hacía todos iguales. Pero hacer nudos no es delito, ¿eh?',
      '(No. Delito es para qué los haces.)'
    ], 'De principiante aplicado. Pero nudos hacemos todos.')
  ],
  alMostrar: {
    ficha_concurso: m(['INSP: Ocho y media, puesto catorce, cero capturas.', 'El puesto catorce no lo quiere nadie. Él lo pidió.', '(Lo pidió. Y a mí me dijo que le tocó.)']),
    remos: m(['INSP: ¿Es sedal?', 'Trenzado verde, de ocho hilos. Aguanta una trucha de cinco kilos. O un remo.']),
    botas_roman: m(['INSP: ¿Llevaba estas botas?', 'Esas. Se las lavó en la orilla, con un cepillito. ¡Un cepillito! Me asustó a los barbos.']),
    arena_embalse: m(['INSP: ¿La arena es igual en toda la orilla?', 'Toda. La trajeron en camiones cuando hicieron la presa. Aquí barro gris no ha habido nunca.'])
  },
  neutras: [
    ['INSP: ¿Le suena?', '¡Chist! …No.'],
    ['INSP: ¿Y esto?', 'Eso no pica.', 'INSP: Depende de a quién se lo enseñe.'],
    ['INSP: (Susurrando.) ¿Esto?', '(Susurrando.) Tampoco.']
  ]
},

nati: {
  ficha: 'Hace el turno de madrugada del horno. Dice que el fuego es buena compañía: calienta y no cuenta su vida.',
  coartada: null,
  saludo: [
    'No se acerque a la boca. Novecientos grados.',
    'INSP: Me quedo donde estoy. Inspectora De la Peña.',
    'Nati. ¿Viene por lo de Leandro o por lo del ruido?',
    'INSP: ¿Qué ruido?',
    '(Señala con el guante a Baltasar.) Ese.'
  ],
  saludoVuelta: [
    ['Novecientos diez.', 'INSP: Buenos días a usted también.'],
    ['Séquese ahí, que gotea.', 'INSP: Es usted la mejor persona que he conocido hoy.'],
    ['Hoy toca hornada de curvas.', 'INSP: ¿Tejas curvas?', 'Las rectas se rompen antes. Como la gente.']
  ],
  despedida: [
    ['INSP: La dejo con su horno.', 'Él no protesta.'],
    ['INSP: Gracias, Nati.', 'Lleve cuidado con la cuesta. Esa arcilla resbala.'],
    ['¿Le guardo una teja?', 'INSP: Tengo el paraguas.', 'La teja dura más.']
  ],
  preguntas: [
    q('na_viernes', 'El horno', 'La noche del viernes', null, ['horno_viernes'], [
      'INSP: ¿Quién encendió el horno aquel viernes?',
      'El jefe. A las ocho. Yo lo relevé a la una.',
      'INSP: ¿Pudo irse un rato y volver?',
      'Si un horno se deja solo una hora, revienta la hornada. Y salieron todas enteras. Está en la libreta.',
      'INSP: ¿Y por qué me dijo él que estaba en casa?',
      'Pregúnteselo a la arcilla.'
    ], 'De ocho a una, él. Si se hubiera ido, no habría tejas.'),
    q('na_arcilla', 'El horno', '¿De dónde sale la arcilla?', null, [], [
      'INSP: ¿Esta arcilla es de aquí?',
      'De ese corte de ahí atrás. La del viernes, de la curva de la carretera. Yo no he dicho nada.',
      'INSP: ¿Es distinta?',
      'Es la misma. Limpia, sin una hoja: ahí arriba no crece nada. La de la orilla del río sí que viene con raíces.'
    ], 'Gris y vieja. Como todo lo bueno.'),
    q('na_jefe', 'El jefe', 'Baltasar', null, [], [
      'INSP: ¿Cómo se llevaba con Leandro?',
      'Se gritaban los martes y los jueves, en el puente. Los demás días se echaban de menos.',
      'INSP: ¿Le cree capaz?',
      '¿De matar? Una vez se cayó un gorrión al horno. Apagó. Perdimos nueve mil tejas.'
    ], 'Nueve mil tejas, por un gorrión. Ahí tiene a su asesino.')
  ],
  alMostrar: {
    registro_horno: m(['INSP: ¿Estas firmas se pudieron hacer todas de golpe?', 'No. La temperatura no se inventa: si miente la libreta, la teja sale mal. Y salió bien.']),
    botas_baltasar: m(['INSP: ¿Siempre están así?', 'Desde el bautizo.', '(Hay quien nace con un pan debajo del brazo.)']),
    factura_tejado: m(['INSP: Un tejado de ochenta y cuatro mil euros. ¿Se lo servisteis vosotros?', 'No. Ni nosotros ni nadie. Un camión de tejas en este valle lo oye hasta el búho.'])
  },
  neutras: [
    ['INSP: ¿Le dice algo?', 'No. ¿Lo quiere cocido?'],
    ['INSP: ¿Y esto?', 'Eso arde. Es lo único que le puedo decir.'],
    ['INSP: Mire.', 'Con estos guantes no toco pruebas. No, no me suena.']
  ]
},

olvido: {
  ficha: 'Estudia el polen de bosques que ya no existen. Lleva cuarenta y cinco años en el mismo despacho y habla de la prehistoria como de su barrio.',
  coartada: null,
  saludo: [
    '¡Usted es la del barro! ¡Qué ilusión! Nunca me traen barro de un crimen. Me traen oposiciones.',
    'INSP: Inspectora De la Peña. Me manda Inés Quiroga.',
    'Siéntese ahí. No, ahí no, que es un helecho. Cuidado: tiene trescientos millones de años.',
    '(Me quedo de pie. Yo también tengo una edad.)'
  ],
  saludoVuelta: [
    ['¡La del barro! ¿Trae más?', 'INSP: Hoy solo traigo dudas.', 'También me sirven.'],
    ['Pase, pase. Estaba con el Mioceno.', 'INSP: Dele recuerdos.'],
    { si: 'hallazgo', lineas: ['Me lo contó Inés. Estaba donde dijo el polen. (Se quita las gafas.) Por una vez, habría preferido equivocarme.', 'INSP: Gracias a usted está en casa, doctora.'] }
  ],
  despedida: [
    ['INSP: Gracias, doctora.', 'Vuelva cuando quiera. Ayer mismo, si puede. Es broma. De geóloga.'],
    ['INSP: La dejo con sus flores.', 'Están muertas, no se preocupe. No molestan.'],
    ['Y no se lave los zapatos sin consultarme.', 'INSP: Tranquila. No me los lavo nunca.']
  ],
  preguntas: [
    q('ol_grano', 'El polen', '¿Qué es ese grano?', null, ['grano_fosil'], [
      'INSP: En el barro hay un cuarto polen que Inés no conoce.',
      '¡Claro que no lo conoce! Es de Carya, un nogal americano. Aquí se extinguió. Hace veinte millones de años había a montones.',
      'INSP: ¿Un grano de polen aguanta veinte millones de años?',
      'La cáscara es casi indestructible. Cayó al fondo de un lago, el lago se hizo arcilla y la arcilla se pegó a una bota. ¡Ayer mismo!',
      '(El testigo más viejo que he tenido nunca. Y no se contradice.)'
    ], 'Nogal americano fósil. Veinte millones de años. Un pipiolo.'),
    q('ol_mezcla', 'El polen', '¿Qué me dice la mezcla?', 'grano_fosil', [], [
      'INSP: Sauce, aliso, pícea y ese nogal fósil. ¿Qué saco de ahí?',
      'Una dirección. Sauce y aliso: orilla de río. El nogal: arcilla del lago antiguo. La pícea: alguien la plantó.',
      'INSP: ¿Y si solo encuentro uno de los cuatro?',
      'No le vale. Tienen que estar los cuatro a la vez. Es como un número de teléfono: con dos cifras no llama usted a nadie.',
      'INSP: ¿Dónde hay píceas?',
      'Eso, a los forestales. Yo, de árboles vivos, ni idea.'
    ], 'Los cuatro a la vez, o nada. Y por las píceas, pregunte en la casa forestal.'),
    q('ol_seguro', 'El polen', '¿Y esto es fiable?', null, [], [
      'INSP: ¿Un juez se va a creer esto?',
      'Más que a un testigo. El polen no tiene primos, ni deudas, ni mala memoria.',
      'INSP: ¿Se puede limpiar?',
      'Uno limpia lo que ve. Y un grano de polen mide la mitad que el grueso de un pelo. Siempre queda alguno en la costura.'
    ], 'Fiabilísimo. No se ve, no se huele y no se va.'),
    q('ol_vivo', 'La doctora', 'Tanto tiempo sola…', null, [], [
      'INSP: ¿No echa de menos hablar con gente viva?',
      'Los martes doy clase. (Señala al alumno dormido.) Ya ve.',
      'INSP: Lo suyo tiene mérito.',
      'Lo suyo también. A usted, además, le mienten.'
    ], 'Hable usted con un fósil una tarde. Descansa mucho.')
  ],
  alMostrar: {
    barro_barca: m(['INSP: Este es el barro de la barca.', '¡Mírelo qué guapo! Redondito, con sus tres poros. Es un nogal americano, y aquí no queda ninguno desde hace millones de años.', 'INSP: Entonces es polen fósil.', 'Fósil y con muy buena cara. Mire el mapa de la pared: las manchas naranjas.'], ['grano_fosil']),
    mapa_geologico: m(['INSP: ¿Lo naranja es ese lago antiguo?', 'Lo poquito que asoma. Tres sitios. Pero le falta la otra mitad del acertijo: las píceas.']),
    botas_baltasar: m(['INSP: Este también tiene su nogal.', 'Sí, pero está solito. ¿Dónde están el aliso y la pícea? Esta bota ha estado en la arcilla, no en ese bosque.']),
    botas_roman: m(['INSP: Las botas de un pescador.', '(Mira. Mira otra vez. Se quita las gafas.) Los cuatro. Están los cuatro, y en la misma proporción.', 'INSP: ¿Puede ser casualidad?', 'En cuarenta y cinco años no he visto una casualidad así. Y he visto extinguirse muchas cosas.']),
    arena_embalse: m(['INSP: ¿Y esta arena?', 'Pino y cuarzo. De ayer. De hace cien años, como mucho. No me interesa nada. Perdón, señora arena.']),
    botines: m(['INSP: Estos botines tienen pícea.', 'Y ciprés. Eso es un sitio triste, inspectora. Donde hay ciprés y nadie poda, suele haber lápidas.'])
  },
  neutras: [
    ['INSP: ¿Esto le sirve?', '¿Tiene más de un millón de años?', 'INSP: No.', 'Entonces es de su departamento.'],
    ['INSP: ¿Y esto?', 'Demasiado moderno para mí, querida.'],
    ['INSP: Mire qué le traigo.', 'Uy. Sin polen no soy nadie.']
  ]
},

ursula: {
  ficha: 'Treinta años cuidando el monte. Conoce cada árbol y a casi todos los que han intentado cortarlos.',
  coartada: null,
  saludo: [
    'INSP: ¿Úrsula Betrán? Inspectora De la Peña.',
    'Límpiese los pies. No por el suelo: por si trae semillas de fuera.',
    'INSP: Traigo de todo. Llevo el día entero hablando de barro.',
    'Entonces nos vamos a entender. Siéntese. El búho no muerde. Ya no.'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['Cortaron ramas de mis píceas para taparlo. (Aprieta la mandíbula.) Treinta años paseando por ahí.', 'INSP: Sin usted no lo habríamos encontrado.', 'Sin los árboles. Yo solo sé dónde viven.'] },
    ['¿Se ha limpiado los pies?', 'INSP: Dos veces.', 'Pase.'],
    ['Hoy hay viento del norte. Los pinos están nerviosos.', 'INSP: Y yo que pensaba que era yo.']
  ],
  despedida: [
    ['INSP: Gracias, Úrsula.', 'No pise los helechos.'],
    ['INSP: Me voy por donde he venido.', 'Mejor por el camino. Por donde ha venido hay orquídeas.'],
    ['Si ve humo, llame. Si ve a Baltasar con una pala, llame también.', 'INSP: Hecho.']
  ],
  preguntas: [
    q('ur_picea', 'Los árboles', '¿Dónde hay píceas?', null, ['piceas'], [
      'INSP: Busco píceas. Y no sé qué cara tienen.',
      'Un abeto oscuro con las piñas colgando. No es de aquí. La trajo un ingeniero en 1956 y la plantó en tres sitios.',
      'INSP: ¿Tres en todo el valle?',
      'Tres. El cementerio, el balneario y el Soto del Molino. Ahí tiene el plano. Lo pintó mi padre.'
    ], 'Cementerio, balneario y Soto del Molino. No hay más.'),
    q('ur_cruce', 'Los árboles', '¿Dónde coincide todo?', 'mapa_geologico plano_forestal', ['soto_senalado'], [
      'INSP: Tengo dos mapas. Arcilla del lago antiguo en tres sitios. Píceas en otros tres.',
      'Pues ponga uno encima del otro. (Los junta contra la ventana.) ¿Qué ve?',
      'INSP: Que solo se tocan en un punto.',
      'El Soto del Molino. Y con alisos y sauces hasta el agua. Por ahí no pasa nadie desde que se hundió el molino.',
      'INSP: ¿Se puede llegar en coche?',
      'Por esa pista. Con cuidado y sin ganas.'
    ], 'El Soto del Molino. Por esa pista, hasta el final.'),
    q('ur_viernes', 'El monte', '¿Vio algo raro?', null, ['coche_baltasar'], [
      'INSP: ¿Vio algo raro la noche antes de lo de la barca? El viernes.',
      'El todoterreno blanco de Baltasar, a las diez, subiendo hacia el tejar. Con los faros apagados, el muy zorro.',
      'INSP: ¿Alguien más?',
      'Más tarde, una furgoneta. Solo la oí. Bajaba de la zona del soto, despacio, rascando las marchas.',
      '(Rascando las marchas. Como quien conduce un coche que no es suyo.)'
    ], 'Baltasar, a las diez, sin luces. Y luego una furgoneta mal conducida.'),
    q('ur_obra', 'El monte', '¿Obras en el soto?', 'soto_senalado', [], [
      'INSP: ¿Sabía que en el soto iban a hacer un museo?',
      'Eso dicen. Yo solo he visto un cartel. Ni un andamio, ni un camión. Di parte dos veces a la asociación.',
      'INSP: ¿Y qué le contestaron?',
      'Una carta muy amable del administrador. Que las obras iban «según lo previsto».',
      '(Seguramente era verdad.)'
    ], 'Un cartel. Eso es todo lo que han construido.')
  ],
  alMostrar: {
    mapa_geologico: m(['INSP: Esta es la arcilla del lago antiguo. ¿Coincide con sus píceas?', 'Traiga. (Lo pone sobre el plano, contra la ventana.) Tejar, no hay píceas. La curva, tampoco. Y aquí… aquí sí.', 'INSP: ¿Qué hay ahí?', 'El Soto del Molino. Alisos, sauces, píceas y ese barro del demonio. Todo junto. Coja la pista de la puerta.'], ['soto_senalado', 'piceas'], {
      variantes: [{ si: 'soto_senalado', da: [], respuesta: ['INSP: No hay otro sitio así, ¿verdad?', 'En mi monte, no. Y mi monte es todo el monte que hay.'] }] }),
    botines: m(['INSP: ¿Estas agujitas son de pícea?', 'Sí. Las del cementerio las tiran así, cortas. Le dije a Eladio que ese árbol tenía sed.']),
    ramas: m(['INSP: ¿Con qué cortaron estas ramas?', 'Con una sierrecita de mano, de camping. Mal. El que corta bien, corta en bisel.', '(Un principiante aplicado. Ya van dos veces que me sale.)']),
    tejado: m(['INSP: ¿Cuánto lleva así?', 'Desde el 52. Antes de las píceas. Las píceas tienen mejor tejado.'])
  },
  neutras: [
    ['INSP: ¿Y esto?', 'No tiene raíces. No es lo mío.'],
    ['INSP: ¿Le suena?', 'Pregúntele al búho. Sabe lo mismo que yo.'],
    ['INSP: Mire esto.', 'Papel. Pobre árbol.']
  ]
},

eladio: {
  ficha: 'Guarda del cementerio. Trata a los difuntos de usted y a los vivos con un poco menos de confianza.',
  coartada: null,
  saludo: [
    'Bienvenida, señora. ¿Viene de visita o a informarse?',
    'INSP: Inspectora De la Peña. De momento, de visita.',
    'No hay prisa. Aquí nadie la tiene. (Se quita la gorra ante una lápida.) Con permiso, don Anselmo.',
    '(Don Anselmo no ha puesto pegas.)'
  ],
  saludoVuelta: [
    { si: 'hallazgo', lineas: ['Le estoy preparando sitio a Leandro. Junto a Teresa. Se oye el río.', 'INSP: Le va a gustar.'] },
    ['Otra vez por aquí. ¿Le gusta?', 'INSP: El silencio, sí. Lo demás, sin prisas.'],
    ['Hoy he barrido dos veces.', 'INSP: ¿Y las hojas?', 'Van ganando.']
  ],
  despedida: [
    ['INSP: Adiós, Eladio.', 'Hasta luego, señora. Es una manera de hablar.'],
    ['INSP: Me vuelvo al pueblo.', 'Despídase de Teresa, mujer, que está al paso.'],
    ['La acompaño hasta la verja.', 'INSP: No se moleste.', 'Es que chirría y les despierta.']
  ],
  preguntas: [
    q('ed_irene', 'Aquel sábado', 'Irene Escuín', null, ['irene_tumba'], [
      'INSP: ¿Vino Irene Escuín aquel sábado?',
      'Estaba ya en la verja cuando subí a abrir, a las ocho. Con frío y con crisantemos.',
      'INSP: ¿Llegó sola?',
      'Sola. Estuvo media hora hablando con su madre. Yo me puse a barrer lejos. Hay conversaciones que no son de uno.',
      '(A las ocho, aquí arriba. Y la barca pasó el puente muy temprano. Justo, pero posible.)'
    ], 'A las ocho, con crisantemos. Media hora. Lloró un poco y se fue.'),
    q('ed_arbol', 'El cementerio', 'El árbol negro', null, [], [
      'INSP: ¿Qué árbol es ese?',
      'Una pícea. La plantó un ingeniero que se equivocó de plano. Quería ponerla en el parque.',
      'INSP: Y se quedó aquí.',
      'Setenta años. Es el vecino más alto que tenemos. Suelta polen como para enterrarnos. Con perdón.'
    ], 'Una pícea. La única del cementerio. Mancha mucho y no paga cuota.'),
    q('ed_leandro', 'El cementerio', 'Leandro', null, [], [
      'INSP: ¿Leandro subía por aquí?',
      'Todos los jueves. Le contaba a Teresa la semana. El último jueves salió muy serio.',
      'INSP: ¿Oyó algo?',
      'Uno no escucha, señora. Pero dijo: «Teresa, me está robando el que menos falta me hacía vigilar».',
      '(El que menos falta hacía vigilar. Eso descarta a los que gritan.)'
    ], '«El que menos falta me hacía vigilar.» Se me quedó grabado. En piedra, como quien dice.')
  ],
  alMostrar: {
    botines: m(['INSP: ¿Este barro es de aquí?', 'Con esa agujita, sí. Compruébelo: llévese un puñado de debajo del árbol. No lo echarán de menos.']),
    foto_puente: m(['INSP: ¿Quién diría usted que es?', 'Alguien vivo, señora. De esos entiendo poco.']),
    carpeta_azul: m(['INSP: Leandro sabía quién le robaba.', 'Por eso salió tan serio. No estaba enfadado, ¿sabe? Estaba triste. Se enfada uno con los extraños.'])
  },
  neutras: [
    ['INSP: ¿Le suena?', 'No, señora. Y aquí nadie ha dicho nada.'],
    ['INSP: ¿Y esto?', 'Espere, que consulto. (Mira las lápidas.) Tampoco.'],
    ['INSP: Fíjese.', 'Muy bonito. Muy terrenal.']
  ]
},

tecnica: {
  ficha: 'Firma los informes y tutea al microscopio. Compañera de la inspectora desde hace diez años.',
  coartada: null,
  saludo: [
    'De la Peña, has traído barro en los zapatos. Gracias. Cualquier otra me traería cruasanes.',
    'INSP: Buenos días, Inés. Tengo un desaparecido, un río y ningún cuerpo.',
    'Entonces trabajamos con lo pequeño. Lo que no se ve no lo limpia nadie.',
    'INSP: Eso ponlo en una taza.'
  ],
  saludoVuelta: [
    { si: 'roman_derrumbe', lineas: ['Me han dicho que ha pedido abogado.', 'INSP: Y que le pusieran recto un papel.', 'Hay gente que ordena hasta las ruinas.'] },
    { si: 'hallazgo', lineas: ['Ya está aquí. Lo estoy tratando con cariño.', 'INSP: Lo sé. Por eso vengo tranquila.'] },
    ['¿Más barro?', 'INSP: Puede.', 'Es la relación más bonita que he tenido.'],
    ['Pasa. Ramón está empañado, pero contento.', 'INSP: Como yo.'],
    ['Alguien ha vuelto a regar la planta.', 'INSP: A mí no me mires.', 'Miro a todo el mundo. Es mi trabajo.']
  ],
  despedida: [
    ['INSP: Me vuelvo a la lluvia.', 'No te limpies los zapatos. Nunca se sabe.'],
    ['INSP: Si sale algo, me llamas.', 'Y si no sale, también. Que esto está muy callado.'],
    ['Come algo, que te conozco.', 'INSP: Llevo encima medio hostal, Inés.']
  ],
  preguntas: [
    q('in_agua', 'La ciencia', '¿Se ahogó?', null, [], [
      'INSP: Todos dicen que se ahogó.',
      'Sin cuerpo no te lo puedo decir. Con cuerpo, sí: por las diatomeas. Son unas algas diminutas con caparazón de cristal.',
      'INSP: ¿Y qué hacen?',
      'Si alguien respira agua del río, le entran. Si ya estaba muerto al llegar al agua, no. Tráemelo y te lo digo.'
    ], 'Diatomeas. Si las tiene dentro, se ahogó. Si no, lo ahogaron los comentarios del pueblo.'),
    q('in_analisis', 'La ciencia', '¿Qué te traigo?', null, [], [
      'INSP: ¿Qué te traigo?',
      'Barro. De la barca, de las suelas, de donde sea. El barro es una fotografía del sitio donde se pisó.',
      'INSP: El barro es barro, Inés.',
      'Díselo a él. Dentro lleva polen, arena, insectos. Cada orilla tiene su receta.'
    ], 'Barro. Y firmas, fibras… pero, sobre todo, barro.'),
    q('in_insectos', 'La ciencia', '¿Cómo sabes la hora?', 'informe_forense', [], [
      'INSP: ¿Cómo puedes decir que fue el viernes y no el sábado?',
      'Por los insectos. Llegan siempre puntuales y crecen a un ritmo conocido, según el frío que haga. Son un reloj.',
      'INSP: ¿Y ese reloj no se adelanta?',
      'Un poco, con el calor. Pero comprobé las temperaturas de esa semana. Viernes por la noche. Te lo firmo.'
    ], 'Viernes por la noche. Los insectos no saben mentir. Ni quieren.'),
    q('in_barros', 'El caso', 'Me lío con tanto barro', 'lab:botas_baltasar', [], [
      'INSP: Todos tienen barro gris o píceas. Me estoy liando.',
      'Pues no mires el color. Haz una lista: sauce, aliso, pícea y nogal fósil. ¿Quién tiene los cuatro?',
      'INSP: ¿Y si alguien tiene dos?',
      'Entonces ha estado en otro sitio. Dos cifras de un teléfono no son un teléfono.'
    ], 'Los cuatro, De la Peña. Con menos, no me vale.'),
    q('in_culpable', 'El caso', 'Creo que ya lo tengo', 'roman_estuvo', [], [
      'INSP: Creo que ya sé quién fue.',
      'No me lo digas a mí, dímelo con pruebas. Cuatro. Y que hablen de esa persona, no solo del crimen.',
      'INSP: El fiscal querrá saber también cómo y por qué.',
      'El cómo está en el viernes. El porqué… mira hacia arriba.'
    ], 'Cuatro pruebas, el cómo y el porqué. Y luego, a dormir.')
  ],
  alMostrar: {
    barro_barca: m(['INSP: ¿Seguro que no se lo llevó el agua?', 'La barca volcó, pero esto estaba aplastado contra la madera, debajo del asiento. Lo pisaron bien.', 'INSP: O sea, que lo dejó quien iba sentado.', 'Quien iba sentado, sí. Y traía ese bosque puesto en los pies ANTES de subirse.']),
    chaqueta: m(['INSP: Entonces la llevó Román.', 'Una hebra suya la tocó. Pero compartían perchero, y yo no pongo la mano en el fuego. Busca algo que no tenga perchero.']),
    extracto: m(['INSP: ¿Quién calca así?', 'Alguien paciente, con buen pulso y con una firma buena que copiar. Leandro firmaba con prisa. Estas las hicieron despacio.']),
    remos: m(['INSP: ¿Sacas algo de este cordel?', 'Trenzado de pesca. Lo venden a kilómetros. Que te mire el nudo alguien del río. Yo solo sé hacer el lazo de los zapatos.']),
    botas_roman: m(['INSP: Dos capas.', 'Es una línea de tiempo. Lo de abajo es lo primero que pisó. Lo de arriba, lo último.', 'INSP: Primero el barro gris y luego la arena clara.', 'Averigua de dónde es esa arena y tendrás el viaje entero.']),
    arena_embalse: m(['INSP: ¿No te pudiste equivocar?', 'La analicé dos veces. Ramón, tres.']),
    informe_forense: m(['INSP: ¿Zapatos de calle, dices?', 'Y camisa planchada. Iba a una cita, no a un río.']),
    tique_botas: m(['INSP: Compradas el viernes a las seis menos veinte.', 'Entonces todo lo que lleven pegado es del viernes por la tarde en adelante. Adoro a la gente que guarda los recibos.'])
  },
  neutras: [
    ['INSP: ¿Y con esto?', 'Con eso no puedo hacer nada. Y eso que hago hablar a las piedras.'],
    ['INSP: ¿Te sirve?', 'A mí, no. A ti, a lo mejor. Enséñaselo a la gente, que se pone nerviosa.'],
    ['INSP: Mira.', 'Mirado. Ramón dice que siguiente.']
  ]
},

leandro: { ficha: 'Sesenta y un años, uno noventa y una chaqueta roja. Presidente de los navateros del Sera. Remaba de pie.', coartada: null, preguntas: [], alMostrar: {}, neutras: [] }
};
PERSONAS.forEach(p => Object.assign(p, DIALOGOS[p.id]));

/* ───────────────────────── AYUDA (Inés, por teléfono) ───────────────────────── */
const A = (si, texto) => ({ si, texto });
const AYUDA = [
  A('!desaparicion', 'Empieza por Lola, la agente del embarcadero. Que te cuente qué ha pasado. Y que respire.'),
  A('!rumor_fuga', 'Pregúntale a Lola qué dice la gente. En los pueblos se sabe todo, y a veces hasta es verdad.'),
  A('!movil', 'Pregúntale a Lola por el teléfono de Leandro. Los móviles saben a qué hora se callan.'),
  A('!tablilla_rio', 'En el embarcadero hay una tabla con los tiempos del río. Mírala: te hará falta.'),
  A('!lugar:nave', 'Quiero saber cómo está esa barca. La tienen en la nave de los bomberos, junto al río.'),
  A('!remos', 'En la nave, mira los remos de la barca. De cerca.'),
  A('!barro_barca', 'Mira dentro de la barca, en el fondo. Si hay barro, es mío.'),
  A('!chaleco', 'En la nave está el chaleco de Leandro. Fíjate en las correas.'),
  A('!lab:barro_barca', 'Ya tengo listo el barro de la barca. Pregúntame por él: es más hablador de lo que parece.'),
  A('!barca_hallada', 'Pregúntale a Elías, el jefe de bomberos, dónde apareció la barca.'),
  A('!sin_piloto', 'Ya tienes los tiempos del río. Pregúntale a Elías si la barca pudo bajar sola.'),
  A('!camara_visi', 'Desde el hostal se ve el puente. Pregúntale a Visi si vio pasar la barca.'),
  A('!foto_puente', 'Visi tiene una cámara en la ventana del comedor. Mira la pantalla.'),
  A('!fermin_vio', 'En el hostal está Fermín, el último que vio a Leandro. Que te lo cuente él.'),
  A('!fermin_verdad', 'Fermín dice que estaba en el muelle. Enséñale la foto de la cámara y espera.'),
  A('!iba_sentado', 'Fermín conocía a Leandro mejor que nadie. Pregúntale por su manera de remar.'),
  A('!nudo_pescador', 'Enséñale a Fermín los remos atados. De nudos sabe más que yo.'),
  A('!calendario', 'Ve al aserradero de Leandro. En la pared hay un calendario de taller.'),
  A('!carta_nerin', 'En el aserradero, junto al calendario, hay papeles pinchados en un clavo.'),
  A('!irene_zaragoza', 'Habla con Irene, la hija, en el aserradero. Pregúntale por aquel fin de semana.'),
  A('!tique_gasolina', 'El coche de Irene está en el patio del aserradero. Mira el salpicadero.'),
  A('!irene_verdad', 'Ese tique no es de Zaragoza. Enséñaselo a Irene. Con tacto.'),
  A('!libro_hostal', 'Comprueba lo de Irene en el hostal: mira el libro de registro.'),
  A('!irene_venta', 'Irene cenó acompañada el viernes. Pregúntale con quién. Está en el aserradero.'),
  A('!roman_concurso', 'Sube a la oficina, encima del aserradero. El administrador, Román, lo tiene todo apuntado. Pregúntale por su sábado.'),
  A('!extracto', 'En la oficina hay una carpeta del banco abierta. Mira los cheques.'),
  A('!factura_tejado', 'En el archivador de la oficina asoma una factura. Sácala.'),
  A('!tique_botas', 'En la oficina hay una caja de recibos. Ya sé que es aburrido. Mírala.'),
  A('!lab:extracto', 'Tengo resultados de las firmas de los cheques. Pregúntame.'),
  A('!roman_nunca', 'Pregúntale a Román por la obra del tejado. Apunta bien lo que diga.'),
  A('!bal_dice_casa', 'Baltasar Nerín está en comisaría, gritando. Coge el coche patrulla y pregúntale dónde estuvo.'),
  A('!lugar:embalse', 'Ve a ver dónde apareció la barca. En la nave de los bomberos hay un todoterreno.'),
  A('!ficha_concurso', 'En el embalse, mira las fichas del concurso de pesca.'),
  A('!roman_ultimo', 'Habla con Crispín, en el embalse. Pregúntale por Román. En voz baja.'),
  A('!lugar:gabinete', 'Tengo un grano de polen que no conozco. En mi tablero está la dirección de la doctora Barrachina. Ve a verla.'),
  A('!grano_fosil', 'Pregúntale a la doctora Barrachina qué es ese grano. Ten paciencia: se emociona.'),
  A('!mapa_geologico', 'En la facultad hay un mapa de colores en la pared. Ahora ya sabes leerlo.'),
  A('!registro_horno', 'Sube al tejar por el camino del embarcadero. Junto al horno hay una libreta.'),
  A('!botas_baltasar', 'En el tejar hay unas botas llenas de barro gris. Tráemelas.'),
  A('!lab:botas_baltasar', 'Ya está el barro de las botas de Baltasar. Pregúntame. Y siéntate.'),
  A('!botines', 'Los botines de Irene se secan junto a la estufa del aserradero. También tienen barro.'),
  A('!lab:botines', 'El barro de los botines de Irene ya está analizado. Pregúntame.'),
  A('!lugar:cementerio', 'Pícea y ciprés. ¿No hay un cementerio subiendo desde el aserradero?'),
  A('!irene_tumba', 'Pregúntale a Eladio, el guarda del cementerio, si vio a Irene.'),
  A('!tierra_cementerio', 'En el cementerio, coge un puñado de tierra de debajo del árbol grande.'),
  A('!lab:tierra_cementerio', 'Ya he comparado la tierra del cementerio con los botines. Pregúntame.'),
  A('!lugar:casa_forestal', 'Nos faltan las píceas. Sube a la casa forestal, por la pista del embarcadero.'),
  A('!plano_forestal', 'En la casa forestal, mira el plano que hay sobre la mesa.'),
  A('!coche_baltasar', 'Pregúntale a Úrsula, la forestal, si vio algo raro aquel viernes.'),
  A('!bal_verdad', 'Baltasar no estaba en su casa. Ve al tejar y pregúntale por el todoterreno.'),
  A('!soto_senalado', 'Tienes dos mapas, el de la arcilla y el de las píceas. Pídele a Úrsula que te ayude a juntarlos.'),
  A('!lugar:soto', 'Ya hay un sitio. Coge la pista que sale de la casa forestal. Y llama a Lola, por si acaso.'),
  A('!hallazgo', 'En el soto, busca algo que no haya puesto ahí la naturaleza. Unas ramas cortadas, por ejemplo.'),
  A('!lugar:molino', 'Junto al soto hay un molino en ruinas. Entra.'),
  A('!tejado', 'Dentro del molino, mira hacia arriba.'),
  A('!carpeta_azul', 'En el muro del molino hay un hueco. Mete la mano. Con guante.'),
  A('!informe_forense', 'Ven al laboratorio. El informe de Leandro está en mi mesa. Cambia muchas cosas.'),
  A('!chaqueta', 'Elías ha encontrado algo río abajo. Está en la bandeja de la nave de bomberos.'),
  A('!lab:chaqueta', 'En la chaqueta roja había una hebra de lana. Pregúntame y la comparamos.'),
  A('!fermin_viernes', 'Ahora lo que importa es el viernes por la noche. Empieza por Fermín, en el hostal.'),
  A('!roman_viernes', 'Pregúntale a Román por su viernes por la noche. Está en su oficina.'),
  A('!botas_roman', 'En la oficina, debajo del perchero, hay unas botas muy limpias. Ya sabes lo que pienso de lo muy limpio.'),
  A('!lab:botas_roman', 'Tengo el barro de las botas de la oficina. Son dos capas. Pregúntame.'),
  A('!roman_excusa', 'Han llevado a Román a comisaría. Pregúntale de dónde sale ese barro.'),
  A('!arena_embalse', 'Dice que es barro del embalse. Pues comprobémoslo: tráeme arena de aquella orilla.'),
  A('!lab:arena_embalse', 'Ya he mirado la arena del embalse. Pregúntame.'),
  A('!roman_estuvo', 'Vuelve a comisaría y pregúntale a Román por las dos capas de barro.'),
  A('!roman_mentira', 'Ahora Román da una fecha. En su propia caja de recibos había otra. Enséñale el recibo de la cooperativa.'),
  A('!roman_derrumbe', 'Solo le queda una salida, y tampoco tiene tejado. Pregúntale por él, en comisaría.'),
  A(null, 'Ya lo tienes todo. Haz la acusación: cuatro pruebas que hablen de esa persona, y piensa bien el cómo y el porqué.')
];

/* ───────────────────────── SOLUCIÓN ───────────────────────── */
const FINAL = [
  { texto: 'Román Lacasta llevaba once años apuntando los sueños de otro. Un día calcó una firma, y luego dos más. Inventó un tejado y se quedó 84.000 euros.' },
  { texto: 'Leandro se dio cuenta. Pero, antes de contarlo, quiso escucharlo. El viernes a las 21:30 fueron juntos, en la furgoneta verde, al Soto del Molino. «Enséñame ese tejado», le dijo. Encima solo había lluvia.', vineta: 'final1' },
  { texto: 'Le dio de plazo hasta el lunes. Román no lo soportó. Bastó un golpe. Después lo cubrió con ramas de pícea y pensó, muy ordenadamente, en cómo se pierde a un hombre en un río.' },
  { texto: 'Esa noche devolvió la furgoneta al embarcadero. Se le olvidó un detalle: había echado el asiento hacia delante. Y se llevó la chaqueta roja.', vineta: 'final2' },
  { texto: 'El sábado, a las 7:12, pasó bajo el puente vestido de Leandro. Sentado, con el chaleco bien apretado. Quería que lo vieran. Lo vio una cámara, y con eso empezó a torcerse todo.', vineta: 'final3' },
  { texto: 'Diez minutos después bajó en las Gravas, donde había dejado su coche. Ató los remos, soltó la barca y dobló la chaqueta. A las 8:30 firmaba en el concurso, a 25 kilómetros, con los pantalones mojados.' },
  { texto: 'Tenía una coartada perfecta para el sábado. Pero los insectos dijeron viernes. Y él había comprado las botas ese mismo viernes. Hasta guardó el recibo.' },
  { texto: 'Las lavó con un cepillito. En la costura quedaron un sauce, un aliso, una pícea y un nogal de hace veinte millones de años. Los cuatro solo coinciden en un sitio del valle. El testigo más antiguo del mundo lo llevaba él en los pies.', vineta: 'final4' }
];
FINAL.forEach(f => { if (f.vineta) f.arte = VINETAS[f.vineta]; });

const CASO = {
  id: 'caso5', titulo: 'La barca vacía',
  sinopsis: 'Una barca baja el río sin nadie dentro. Todo un valle busca en el agua a Leandro Escuín. Pero hay un poco de barro que no debería estar ahí.',
  lugar: 'Riosera, un valle del Pirineo', duracion: '90 min', dificultad: 3,
  intro: [
    'Último sábado de octubre. Como cada año, Leandro Escuín baja el río Sera en su barca, solo. Lo ven pasar bajo el puente, entre la niebla.',
    'A mediodía, la barca aparece volcada en el embalse. De Leandro, ni rastro. Se lo ha llevado el río, dice todo el valle.',
    'Han pasado nueve días y el río no lo devuelve. Alguien ha pensado, por fin, en llamar a la Inspectora De la Peña.'
  ],
  inicio: 'embarcadero',
  lugares: LUGARES, pistas: PISTAS, personas: PERSONAS, hechos: HECHOS, ayuda: AYUDA,
  laboratorio: { persona: 'tecnica', lugar: 'laboratorio' },
  acusacion: { preguntas: [
    { id: 'metodo', texto: '¿Cómo ocurrió?', correcta: 'suplantacion', opciones: [
      { id: 'empujon', texto: 'El sábado subió a la barca con Leandro y lo tiró al río.' },
      { id: 'sabotaje', texto: 'Ató los remos para que la barca volcara con Leandro dentro.' },
      { id: 'suplantacion', texto: 'Lo mató el viernes en el soto. El sábado se hizo pasar por él en la barca.' },
      { id: 'embalse', texto: 'Lo esperó en el embalse, durante el concurso de pesca.' }
    ], fallo: 'El cómo no encaja. Repase qué día murió Leandro, si se ahogó o no, y quién iba de verdad en aquella barca.' },
    { id: 'movil', texto: '¿Por qué lo hizo?', correcta: 'desfalco', opciones: [
      { id: 'herencia', texto: 'Para heredar el aserradero y vender las tierras.' },
      { id: 'arcilla', texto: 'Para poder sacar arcilla de la ribera sin que nadie lo impidiera.' },
      { id: 'capitan', texto: 'Por rencor: Leandro lo había humillado delante de todos.' },
      { id: 'desfalco', texto: 'Para tapar que se había quedado con el dinero de una obra que no existe.' }
    ], fallo: 'El porqué no se sostiene. Piense en qué quería ver Leandro aquel viernes por la noche. Y en lo que encontró.' }
  ] },
  solucion: {
    culpable: 'roman', clavesMinimas: 4,
    fallo: {
      culpable: 'Algo no encaja, inspectora. Esa persona ocultaba algo, pero mire su barro y mire dónde estaba el viernes por la noche.',
      pruebas: 'Va por buen camino, pero esas pruebas no bastan. Algunas cuentan el crimen, no quién lo cometió. Elija las que hablen de su barro, de sus mentiras o del dinero.',
      situa: 'Sabemos por qué pudo hacerlo, pero nada de esto lo coloca allí. Falta algo que {persona} llevara puesto.',
      porPersona: {
        baltasar: 'Baltasar amenazó a Leandro y mintió, sí. Pero el viernes firmó en el horno hora a hora, y en sus botas falta medio bosque: ni pícea, ni aliso.',
        irene: 'Irene mintió y hereda. Pero el viernes cenó en el hostal hasta las 23:45, y el barro de sus botines es del cementerio.',
        fermin: 'Fermín mintió por vergüenza. El viernes estuvo jugando a las cartas delante de medio hostal, hasta la una.'
      },
      porPrueba: {
        remos: '{prueba} demuestra que nadie remaba, pero hay ciento cuarenta pescadores en el club que saben hacer ese nudo.',
        foto_puente: '{prueba} demuestra que alguien se hizo pasar por Leandro. Pero no se le ve la cara.',
        ficha_concurso: '{prueba} es justo su coartada. Al abogado defensor le encantaría.',
        chaleco: '{prueba} habla de alguien delgado. En este valle hay más de uno.'
      }
    },
    final: FINAL,
    epilogo: [
      'Román Lacasta confesó esa misma tarde, con fechas y por orden. Devolvió lo que quedaba del dinero en tres sobres del mismo tamaño.',
      'Irene no vendió el aserradero. Ha contratado a cuatro personas y ha tirado a la estufa el plano del spa.',
      'Baltasar pagó la multa de la arcilla. Luego le puso el tejado al molino, teja a teja y gratis. Los martes y los jueves, sube a gritarle un rato al río.',
      'Fermín vuelve a ser capitán. El último sábado de octubre bajó en la barca verde, de pie, y sin una gota de vino.',
      'La doctora Barrachina ha puesto un cartel en su puerta: «Se admite barro». Tiene cola hasta el segundo piso.',
      'Visi mandó a comisaría un caldo, dos tartas y una factura de cero euros. Lola la archivó por triplicado.',
      'Inés cerró la carpeta y escribió en la tapa: «El río no lo tenía. Lo sabían los árboles».'
    ]
  },
  real: {
    etiqueta: 'Basado en un caso real', titulo: 'El caso real: el polen del Danubio',
    texto: [
      'En 1959, un hombre desapareció cerca de Viena durante un viaje por el Danubio. La policía detuvo a otro hombre que tenía un motivo para matarlo. Pero no había cuerpo ni confesión.',
      'Los investigadores encontraron barro en unas botas del sospechoso y se lo llevaron a Wilhelm Klaus, especialista en polen antiguo de la Universidad de Viena.',
      'Klaus halló polen actual de pícea, sauce y aliso. Y también un grano fósil de nogal americano, de unos veinte millones de años. Esa mezcla solo podía venir de una pequeña zona junto al Danubio, al norte de Viena.',
      'Cuando le dijeron dónde había estado, el sospechoso se vino abajo. Confesó y llevó a la policía hasta el cuerpo, en la zona que había señalado el polen. Se cita como uno de los primeros crímenes resueltos gracias al polen.',
      'En este juego hemos cambiado el país, la época y los personajes. El valle, la barca, el museo y el resto de las pruebas son inventados. El barro de las botas y su nogal de hace veinte millones de años, no.'
    ],
    fuentes: [
      'Mildenhall, artículo sobre palinología forense en «SIAK-Journal», 4/2008 (Ministerio del Interior de Austria)',
      'Universidad Texas A&M, «A Silent Witness: How Analysis of Pollen Can Solve Crimes»',
      'Yale School of the Environment, «The Science of Pollen»',
      'V. Bryant, presentación sobre palinología forense (simposio TRACE, 2009)'
    ]
  }
};
window.CASOS = window.CASOS || {};
window.CASOS.caso5 = CASO;                                                       // la clave que buscan motor.js y catalogo.js
Object.defineProperty(window.CASOS, '5', { value: CASO, configurable: true });   // window.CASOS[5], sin duplicarlo en Object.keys
})();
