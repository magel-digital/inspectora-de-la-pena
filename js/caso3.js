/* CASO 3 — «La memoria del cabello»  (dueño: GUION-3). Basado en un caso real de envenenamiento con talio.
   Formato: CONTRATO.md + cabecera de caso1.js (diálogos v2). Se registra en window.CASOS.caso3 (la clave que lee el motor)
   y también como window.CASOS[3], alias no enumerable para que el caso no salga dos veces en la lista.
   CAMPOS NUEVOS para el motor (todos opcionales):
   · acusacion.preguntas = [{ id, texto, opciones:[{id,texto}], correcta, fallo }] → MÉTODO y MÓVIL. `fallo` = respuesta del fiscal si se yerra.
   · lugares[].figurantes = [{ id, nombre, arte, textos }] → textos listos para copiar en SPRITES.caso3.
   Ya soportados por el motor: solucion.clavesMinimas = 4 · solucion.fallo.porPersona / porPrueba · analisis.correcto / fibra / prendas · personas[].corto.
   Las horas de HECHOS son todas del jueves 31 de octubre. Comprobación: node test/guion3_check.js [-v] */
(function () {
'use strict';

/* ───────────────────────── LUGARES ─────────────────────────
   Cuenca, martes 19 de noviembre. Gabriel murió el lunes 4 y lo enterraron el martes 5. */
const LUGARES = [
{
  id: 'cementerio', nombre: 'Cementerio de San Isidro', edificio: 'Cementerio',
  descripcion: 'Martes, ocho de la mañana. Niebla, llovizna y una tumba abierta. A Gabriel Montero lo enterraron hace dos semanas. Hoy lo molestamos.',
  arte: 'Pequeño cementerio en lo alto de una hoz rocosa de Cuenca, amanecer gris de noviembre con niebla y llovizna, cipreses negros y un farol cálido encendido. CENTRO, segundo plano: carpa policial blanca, cerrada, sobre una zona de tierra removida (no se ve nada dentro). IZQUIERDA, primer plano: banco de piedra con una carpeta de cartón azul encima. DERECHA, primer plano: coche patrulla blanco y azul aparcado junto a la verja. FONDO IZQUIERDA: verja de hierro abierta a un camino que baja a la ciudad. ABAJO DERECHA: carretilla con una pala y un paraguas abierto encima. Personajes de pie: la agente a la izquierda, junto al banco; el sepulturero a la derecha de la carpa, junto a la carretilla.',
  ambiente: ['lluvia', 'niebla', 'panoramica'], visibleSi: null,
  elementos: [
    { id: 'cm_verja', tipo: 'salida', nombre: 'Bajar a la ciudad', destino: 'plaza', si: null },
    { id: 'cm_patrulla', tipo: 'salida', nombre: 'Coche patrulla: ir a comisaría', destino: 'comisaria', si: null },
    { id: 'cm_carpeta', tipo: 'pista', nombre: 'Carpeta azul', pista: 'certificado', si: null },
    { id: 'cm_lola', tipo: 'persona', nombre: 'Agente Lola Prieto', persona: 'lola', si: null },
    { id: 'cm_anselmo', tipo: 'persona', nombre: 'Anselmo, el sepulturero', persona: 'anselmo', si: null },
    { id: 'cm_carpa', tipo: 'decorado', nombre: 'Carpa', texto: 'Los de la funeraria ya han terminado. Inés solo ha pedido un mechón de pelo. Hay quien pide menos y consigue menos.' },
    { id: 'cm_carretilla', tipo: 'decorado', nombre: 'Carretilla', texto: 'Le ha puesto el paraguas a la carretilla. Él, mientras tanto, se moja.' }
  ]
},
{
  id: 'plaza', nombre: 'Plaza Mayor', edificio: 'Casco antiguo',
  descripcion: 'Casas de colores, piedra mojada y olor a pan. Todo en Cuenca está a diez minutos. Cuesta arriba, siempre.',
  arte: 'Plaza mayor de Cuenca, en cuesta, mañana lluviosa de noviembre, adoquines con reflejos dorados y fachadas estrechas de colores (ocre, almagre, azul). FONDO CENTRO: arcos de piedra bajo un edificio barroco, por los que pasa una calle (hacia el hospital). IZQUIERDA, primer plano: portal azul con dos macetas y buzón (casa de Gabriel). DERECHA, primer plano: caserón antiguo de piedra con balcón volado y aldaba en forma de mano (Casa de la Hoz). DERECHA, segundo plano: portal elegante con placa dorada lisa (notaría). FONDO IZQUIERDA: calle que baja con una chimenea de ladrillo al fondo (fábrica). CENTRO-IZQUIERDA: escalinata a un edificio blanco con galería de cristales (residencia). BORDE INFERIOR DERECHO: camino con cipreses en un cartel sin letras (cementerio) y coche patrulla. CENTRO: fuente de piedra pequeña. Nadie de pie; figurante posible junto a la fuente.',
  ambiente: ['lluvia', 'panoramica'], visibleSi: null,
  figurantes: [
    { id: 'fig_panadera', nombre: 'Repartidora de pan', arte: 'Mujer de 35 años con chubasquero amarillo, cesta de barras de pan bajo el brazo y capucha puesta; pose de ir con prisa.', textos: ['Con prisa, señora, que se me moja la mercancía.', 'Que no, que no sé nada. Bueno, sí. Pero voy con prisa.'] },
    { id: 'fig_turista', nombre: 'Turista con mapa', arte: 'Hombre alto y rubio de 60 años, impermeable transparente sobre jersey azul, mapa mojado que se deshace en las manos, expresión perdida.', textos: ['¿Casas colgadas? ¿Por aquí? ¿O por allí?', 'Gracias. Llevo dos horas subiendo. ¿Nunca se baja?'] }
  ],
  elementos: [
    { id: 'pz_casa', tipo: 'salida', nombre: 'Portal azul: casa de Gabriel', destino: 'cocina', si: null },
    { id: 'pz_hoz', tipo: 'salida', nombre: 'Casa de la Hoz', destino: 'salon', si: null },
    { id: 'pz_hospital', tipo: 'salida', nombre: 'Arcos: camino del hospital', destino: 'planta', si: null },
    { id: 'pz_residencia', tipo: 'salida', nombre: 'Residencia Las Angustias', destino: 'residencia', si: null },
    { id: 'pz_fabrica', tipo: 'salida', nombre: 'Fábrica de Óptica', destino: 'fabrica', si: 'analitica', bloqueado: 'La antigua Fábrica de Óptica, donde trabajaba Gabriel. Antes de ir quiero saber qué estoy buscando. En el hospital lo sabrán.' },
    { id: 'pz_notaria', tipo: 'salida', nombre: 'Notaría', destino: 'notaria', si: 'poliza', bloqueado: 'Una notaría. Ahí no se entra sin un papel en la mano. Y todavía no tengo el papel.' },
    { id: 'pz_cementerio', tipo: 'salida', nombre: 'Subir al cementerio', destino: 'cementerio', si: null },
    { id: 'pz_patrulla', tipo: 'salida', nombre: 'Coche patrulla: ir a comisaría', destino: 'comisaria', si: null }
  ]
},
{
  id: 'comisaria', nombre: 'Sala de interrogatorios', edificio: 'Comisaría',
  descripcion: 'La mesa, la lámpara y un señor con fular que mira la máquina de café y le ve «mala energía». En eso acierta.',
  arte: 'REUTILIZAR img/l_comisaria.jpg del caso 1 (sin imagen nueva). El personaje sentado va en la silla del fondo, detrás de la mesa.',
  ambiente: ['lampara', 'panoramica'], visibleSi: null,
  elementos: [
    { id: 'c3co_salida', tipo: 'salida', nombre: 'Volver a la plaza', destino: 'plaza', si: null },
    { id: 'c3co_puerta_lab', tipo: 'salida', nombre: 'Laboratorio', destino: 'laboratorio', si: null },
    { id: 'c3co_celso', tipo: 'persona', nombre: 'Celso Bermejo', persona: 'celso', si: null },
    { id: 'c3co_grabadora', tipo: 'decorado', nombre: 'Grabadora', texto: 'Hoy le va a tocar oír hablar de chakras. Pobrecita, con lo formal que es.' },
    { id: 'c3co_espejo', tipo: 'decorado', nombre: 'Espejo', texto: 'Una noche en vela y se me nota. Al espejo no lo engaña nadie, y a mí tampoco. Vamos empatados.' },
    { id: 'c3co_cafe', tipo: 'decorado', nombre: 'Máquina de café', texto: 'Con un caso de venenos entre manos, este café empieza a parecerme una imprudencia.' }
  ]
},
{
  id: 'laboratorio', nombre: 'Laboratorio', edificio: 'Comisaría',
  descripcion: 'Inés ha despejado la mesa entera para un sobre pequeñito. Cuando Inés despeja la mesa, es que la cosa es seria.',
  arte: 'REUTILIZAR img/l_laboratorio.jpg del caso 1 (sin imagen nueva). Inés, de pie detrás de la mesa, centro-derecha. El mechón va en la mesa, junto al microscopio; la gráfica, en la carpeta crema de la derecha.',
  ambiente: ['neon', 'lampara'], visibleSi: null,
  elementos: [
    { id: 'c3la_salida', tipo: 'salida', nombre: 'Sala de interrogatorios', destino: 'comisaria', si: null },
    { id: 'c3la_sobre', tipo: 'pista', nombre: 'Sobre junto al microscopio', pista: 'cabello', si: null },
    { id: 'c3la_grafica', tipo: 'pista', nombre: 'Carpeta de la gráfica', pista: 'grafica', si: 'lab:cabello', bloqueado: 'Una carpeta con mi nombre y todavía vacía. Primero hay que analizar el mechón.' },
    { id: 'c3la_ines', tipo: 'persona', nombre: 'Inés Quiroga', persona: 'tecnica', si: null },
    { id: 'c3la_tablero', tipo: 'decorado', nombre: 'Tablero', texto: 'Ha dibujado un pelo de dos metros. Con regla. Inés no hace nada a ojo, ni los pelos.' },
    { id: 'c3la_planta', tipo: 'decorado', nombre: 'Planta etiquetada', texto: 'Etiqueta nueva: «NO REGAR. LO DIGO EN SERIO». Está más verde que nunca.' }
  ]
},
{
  id: 'planta', nombre: 'Planta de Neurología', edificio: 'Hospital de Santa Teresa',
  descripcion: 'Cuarta planta. Pasos de goma, luz de sala de espera y una médica que lleva cuatro días sin dormir bien.',
  arte: 'Pasillo de hospital español de los años ochenta bien conservado, azulejo verde claro, tarde lluviosa tras los ventanales, luz blanca suavizada por una lámpara cálida en el control. CENTRO: mostrador de enfermería de madera clara con un libro grande de registro abierto. IZQUIERDA, primer plano: carrito metálico con una bandeja y un sobre de resultados con ventanilla. DERECHA: puerta entreabierta de una habitación, con luz de día (salida). FONDO: puertas batientes hacia los ascensores (salida). ARRIBA CENTRO: reloj de pared redondo. ABAJO DERECHA: fila de sillas de plástico naranja con una revista vieja. De pie: la doctora a la izquierda del mostrador, junto al carrito; la auxiliar a la derecha, con su carro de meriendas.',
  ambiente: ['neon', 'lluvia'], visibleSi: null,
  figurantes: [
    { id: 'fig_paciente', nombre: 'Paciente con gotero', arte: 'Hombre de 75 años en bata de cuadros y zapatillas, apoyado en un portasueros con ruedas, bigote blanco, mirada de aburrimiento infinito.', textos: ['¿Trae usted tabaco? Pues entonces no nos conocemos.', 'Aquí lo mejor es la 412. Tiene vistas. A mí me tocó la del patio.'] }
  ],
  elementos: [
    { id: 'pl_salida', tipo: 'salida', nombre: 'Volver a la plaza', destino: 'plaza', si: null },
    { id: 'pl_412', tipo: 'salida', nombre: 'Habitación 412', destino: 'habitacion', si: null },
    { id: 'pl_sobre', tipo: 'pista', nombre: 'Sobre de resultados', pista: 'analitica', si: null },
    { id: 'pl_registro', tipo: 'pista', nombre: 'Registro de visitas', pista: 'registro_visitas', si: null },
    { id: 'pl_blasco', tipo: 'persona', nombre: 'Doctora Blasco', persona: 'blasco', si: null },
    { id: 'pl_paqui', tipo: 'persona', nombre: 'Paqui, la auxiliar', persona: 'paqui', si: null },
    { id: 'pl_reloj', tipo: 'decorado', nombre: 'Reloj', texto: 'Los relojes de los hospitales van más despacio. Está sin demostrar, pero que se lo digan a quien espera.' },
    { id: 'pl_sillas', tipo: 'decorado', nombre: 'Sillas de espera', texto: 'Una revista de hace seis años. El matrimonio de la portada ya se ha separado dos veces.' }
  ]
},
{
  id: 'habitacion', nombre: 'Habitación 412', edificio: 'Hospital de Santa Teresa',
  descripcion: 'La cama está hecha. Aquí Gabriel pasó sus últimos quince días. Por la ventana se ve la hoz, que es mucho mejor que el techo.',
  arte: 'Habitación individual de hospital, cama vacía recién hecha con colcha blanca, luz gris de lluvia y una lamparita cálida. CENTRO: la cama, vista desde los pies. Colgada a los pies de la cama, en primer plano: tablilla con una hoja. DERECHA: ventana grande con la hoz rocosa y las casas colgadas a lo lejos. IZQUIERDA: mesilla con ruedas, vacía salvo un vaso de cristal boca abajo y un jarrón con flores secas. FONDO IZQUIERDA: puerta al pasillo (salida). ABAJO DERECHA: sillón de acompañante de escay azul con una manta doblada. Sin personajes: la inspectora, sola, en el centro.',
  ambiente: ['lluvia', 'lampara'], visibleSi: null,
  elementos: [
    { id: 'hb_salida', tipo: 'salida', nombre: 'Volver al pasillo', destino: 'planta', si: null },
    { id: 'hb_tablilla', tipo: 'pista', nombre: 'Tablilla de la cama', pista: 'hoja_dieta', si: null },
    { id: 'hb_mesilla', tipo: 'decorado', nombre: 'Mesilla', texto: 'Un vaso boca abajo y unas flores secas. Alguien lo limpió todo. Y muy bien, porque era su trabajo.' },
    { id: 'hb_sillon', tipo: 'decorado', nombre: 'Sillón de acompañante', texto: 'La manta, doblada en cuatro. Aquí durmió alguien muchas noches. O mejor dicho: no durmió.' },
    { id: 'hb_ventana', tipo: 'decorado', nombre: 'Ventana', texto: 'Siglos lleva esa casa asomada al vacío sin caerse. Hay familias que duran menos.' }
  ]
},
{
  id: 'cocina', nombre: 'Cocina de Gabriel y Nuria', edificio: 'Casa de Gabriel',
  descripcion: 'Una cocina con dos tazas en el escurridor. Nuria Salcedo corrige exámenes. Hoy no hay clase, pero algo hay que hacer.',
  arte: 'Cocina pequeña y acogedora en una casa antigua de Cuenca, azulejo blanco y azul, ventana con gotas de lluvia, lámpara colgante cálida sobre la mesa. CENTRO: mesa de madera con montones de exámenes y un bolígrafo rojo. IZQUIERDA: encimera con escurridor donde hay dos tazas y, bien visible, un termo metálico verde botella, desmontado, con la tapa al lado. ARRIBA IZQUIERDA: estante de especias con un frasquito marrón con cuentagotas. DERECHA: nevera con imanes y fotos. CENTRO-DERECHA, sobre una repisa: neceser abierto con un cepillo de pelo de madera. FONDO CENTRO: puerta abierta a un estudio con luz de flexo (salida). BORDE DERECHO: puerta del portal (salida). De pie: la viuda, a la derecha de la mesa.',
  ambiente: ['lampara', 'lluvia'], visibleSi: null,
  elementos: [
    { id: 'ck_salida', tipo: 'salida', nombre: 'Salir a la plaza', destino: 'plaza', si: null },
    { id: 'ck_estudio', tipo: 'salida', nombre: 'Estudio de Gabriel', destino: 'estudio', si: null },
    { id: 'ck_termo', tipo: 'pista', nombre: 'Termo verde', pista: 'termo', si: null },
    { id: 'ck_gotas', tipo: 'pista', nombre: 'Frasquito con cuentagotas', pista: 'gotas', si: null },
    { id: 'ck_cepillo', tipo: 'pista', nombre: 'Cepillo del pelo', pista: 'cepillo', si: 'nuria_pelo', bloqueado: 'El neceser de Nuria. Yo por un neceser no pregunto sin motivo.' },
    { id: 'ck_nuria', tipo: 'persona', nombre: 'Nuria Salcedo', persona: 'nuria', si: null },
    { id: 'ck_nevera', tipo: 'decorado', nombre: 'Nevera', texto: 'Una foto de los dos con cascos de obra, muertos de risa. Y un imán: «Hoy cocina otro».' },
    { id: 'ck_examenes', tipo: 'decorado', nombre: 'Exámenes', texto: '«Problema 3: un tren sale de Cuenca…». Alguien ha contestado: «Lo dudo». Le ha puesto medio punto.' }
  ]
},
{
  id: 'estudio', nombre: 'Estudio de Gabriel', edificio: 'Casa de Gabriel',
  descripcion: 'Engranajes, lupas y planos. Gabriel arreglaba máquinas viejas. Y lo guardaba todo, que para mí es casi un detalle de educación.',
  arte: 'Estudio de un técnico aficionado a las máquinas antiguas, techo bajo con vigas, flexo cálido encendido, ventanuco con lluvia. CENTRO: mesa de trabajo con un proyector antiguo de latón desmontado, lupas y engranajes. IZQUIERDA, media altura: archivador metálico verde con un cajón abierto y una carpeta gris asomando. DERECHA, primer plano: tablón de corcho con unos billetes de tren y una postal prendidos. ABAJO CENTRO, sobre una silla: carpeta azul con gomas, cerrada. ABAJO IZQUIERDA: bandeja de papeles con un documento grapado encima. ARRIBA DERECHA: estantería con cámaras de fotos viejas. BORDE IZQUIERDO: puerta a la cocina (salida). Sin personajes.',
  ambiente: ['lampara', 'polvo'], visibleSi: null,
  elementos: [
    { id: 'es_salida', tipo: 'salida', nombre: 'Volver a la cocina', destino: 'cocina', si: null },
    { id: 'es_archivador', tipo: 'pista', nombre: 'Archivador', pista: 'poliza', si: null },
    { id: 'es_bandeja', tipo: 'pista', nombre: 'Bandeja de papeles', pista: 'denuncia', si: null },
    { id: 'es_corcho', tipo: 'pista', nombre: 'Corcho', pista: 'billetes', si: null },
    { id: 'es_carpeta', tipo: 'pista', nombre: 'Carpeta azul', pista: 'burofax', si: 'amalia_cuentas', bloqueado: 'Una carpeta con gomas y una palabra: «Mamá». Papeles de familia. Si alguien me da un motivo, vuelvo.' },
    { id: 'es_proyector', tipo: 'decorado', nombre: 'Proyector antiguo', texto: 'Cuarenta piezas en fila, cada una con su papelito. Le faltaba una tarde para acabarlo.' },
    { id: 'es_camaras', tipo: 'decorado', nombre: 'Cámaras viejas', texto: 'Doce cámaras y ni una foto suya. Los que hacen las fotos nunca salen.' }
  ]
},
{
  id: 'fabrica', nombre: 'Nave de la Fábrica de Óptica', edificio: 'Fábrica de Óptica',
  descripcion: 'Aquí se hicieron lentes durante ochenta años. Ahora será un museo, si alguien consigue que arranquen las máquinas sin Gabriel.',
  arte: 'Nave industrial de ladrillo de principios del siglo XX, ventanales altos de hierro con lluvia y luz dorada de focos de obra. CENTRO: gran máquina pulidora de lentes de hierro fundido y latón, medio restaurada. IZQUIERDA, primer plano: garita de portero de madera con una radio, un archivador de cartón y papeles sellados sobre la repisa. DERECHA: puerta metálica gris cerrada, con un rombo de aviso amarillo sin letras (salida al almacén). ARRIBA CENTRO: tablón grande con un cuadrante de colores. FONDO IZQUIERDA: portalón abierto a la calle (salida). ABAJO DERECHA: vitrina con lentes enormes de cristal. De pie: el químico a la derecha de la pulidora; el portero, a la izquierda, delante de su garita.',
  ambiente: ['polvo', 'lluvia'], visibleSi: 'analitica',
  elementos: [
    { id: 'fa_salida', tipo: 'salida', nombre: 'Volver a la plaza', destino: 'plaza', si: null },
    { id: 'fa_almacen', tipo: 'salida', nombre: 'Almacén de reactivos', destino: 'almacen', si: 'fermin_llave', bloqueado: 'Cerrado, y con un aviso amarillo que quita las ganas. La llave la tendrá el portero.' },
    { id: 'fa_cuadrante', tipo: 'pista', nombre: 'Cuadrante de la obra', pista: 'cuadrante', si: null },
    { id: 'fa_garita', tipo: 'pista', nombre: 'Papeles de la garita', pista: 'albaran', si: 'libro_reactivos', bloqueado: 'Fermín guarda aquí todo lo que entra y sale, desde 1989. Tendré que saber qué busco.' },
    { id: 'fa_damian', tipo: 'persona', nombre: 'Damián Urrutia', persona: 'damian', si: null },
    { id: 'fa_fermin', tipo: 'persona', nombre: 'Fermín, el portero', persona: 'fermin', si: null },
    { id: 'fa_pulidora', tipo: 'decorado', nombre: 'Pulidora', texto: 'Una pegatina de Gabriel: «NO TOCAR. Yo tampoco sé todavía para qué sirve».' },
    { id: 'fa_vitrina', tipo: 'decorado', nombre: 'Vitrina de lentes', texto: 'Con esta lente se vería la conciencia de cualquiera. Lástima que no quepa en el bolso.' }
  ]
},
{
  id: 'almacen', nombre: 'Almacén de reactivos', edificio: 'Fábrica de Óptica',
  descripcion: 'Frascos de cristal con etiquetas de otro siglo. Aquí se guardaba lo que se usaba para hacer vidrio. No todo era de fiar.',
  arte: 'Almacén pequeño de una fábrica antigua, estanterías de hierro hasta el techo con frascos de vidrio ámbar y tarros de porcelana, bombilla enjaulada cálida y luz fría de un tragaluz. CENTRO, tras una rejilla abierta: un frasco de cristal grueso, sellado con lacre, apartado de los demás. IZQUIERDA: atril con un libro de registro grande abierto. DERECHA, en el suelo, primer plano: caja de cartón con latas y botes antiguos de droguería, de colores apagados, sin letras legibles. Encima de la caja asoma una lata cuadrada amarilla y negra con el dibujo de un farol. FONDO: puerta metálica (salida). ARRIBA DERECHA: extintor y máscara antigua colgada. Sin personajes.',
  ambiente: ['polvo', 'lampara'], visibleSi: 'fermin_llave',
  elementos: [
    { id: 'al_salida', tipo: 'salida', nombre: 'Volver a la nave', destino: 'fabrica', si: 'analitica' },
    { id: 'al_frasco', tipo: 'pista', nombre: 'Frasco tras la rejilla', pista: 'frasco', si: null },
    { id: 'al_libro', tipo: 'pista', nombre: 'Libro de reactivos', pista: 'libro_reactivos', si: null },
    { id: 'al_caja', tipo: 'pista', nombre: 'Caja de cartón', pista: 'caja', si: 'fermin_caja', bloqueado: 'Latas viejas para la futura exposición. Hay veinte cajas iguales. Alguna habrá que mirar, pero no sé cuál.' },
    { id: 'al_lata', tipo: 'pista', nombre: 'Lata amarilla y negra', pista: 'lata', si: 'caja' },
    { id: 'al_mascara', tipo: 'decorado', nombre: 'Máscara antigua', texto: 'De cuando la seguridad en el trabajo consistía en aguantar la respiración.' },
    { id: 'al_tarros', tipo: 'decorado', nombre: 'Tarros de porcelana', texto: '«Arena fina», «Potasa», «Lo del señor Julio». Me quedo con ganas de saber qué era lo del señor Julio.' }
  ]
},
{
  id: 'salon', nombre: 'Salón de la Casa de la Hoz', edificio: 'Casa de la Hoz',
  descripcion: 'Un caserón asomado al barranco, con olor a puchero. Beatriz, la hermana de Gabriel, ha puesto dos platos por costumbre.',
  arte: 'Salón de un caserón antiguo colgado sobre una hoz, vigas oscuras, chimenea encendida, gran ventanal con balcón al barranco y lluvia. CENTRO: mesa camilla con mantel de ganchillo, sopera humeante y dos platos. IZQUIERDA, pared: marco grande con una credencial de peregrino llena de sellos de colores y, debajo, una mochila con una concha de vieira colgada y un bastón. DERECHA: puerta baja de madera con candado, al pie de dos escalones (salida al sótano). FONDO DERECHA: perchero con un poncho de lana granate. ABAJO IZQUIERDA, sobre un escritorio: carta con membrete elegante y foto de un hotel. ARRIBA CENTRO: fotografía antigua de una droguería con sus dueños en la puerta. BORDE IZQUIERDO: puerta a la calle (salida). De pie: la hermana, junto a la mesa, a la derecha del centro.',
  ambiente: ['lampara', 'lluvia', 'vela'], visibleSi: null,
  elementos: [
    { id: 'sa_salida', tipo: 'salida', nombre: 'Salir a la plaza', destino: 'plaza', si: null },
    { id: 'sa_sotano', tipo: 'salida', nombre: 'Puerta baja', destino: 'sotano', si: 'amalia_llave', bloqueado: 'Una puerta baja con candado. No parece que lleve a ningún sitio alegre. Y no tengo la llave.' },
    { id: 'sa_credencial', tipo: 'pista', nombre: 'Marco con sellos', pista: 'credencial', si: null },
    { id: 'sa_beatriz', tipo: 'persona', nombre: 'Beatriz Montero', persona: 'beatriz', si: null },
    { id: 'sa_foto', tipo: 'decorado', nombre: 'Fotografía antigua', texto: '«Droguería Montero, 1958». Un señor muy serio, una señora muy guapa y un escaparate lleno de jabones.' },
    { id: 'sa_carta', tipo: 'decorado', nombre: 'Carta del escritorio', texto: 'Una cadena de hoteles felicita la Navidad en noviembre. Cuánto cariño le tienen a esta casa.' },
    { id: 'sa_sopera', tipo: 'decorado', nombre: 'Sopera', texto: 'Huele de maravilla. Pero hoy he desayunado, he almorzado y pienso cenar en mi casa.' }
  ]
},
{
  id: 'sotano', nombre: 'Droguería del sótano', edificio: 'Casa de la Hoz',
  descripcion: 'Bajo la casa sigue entera la droguería del abuelo: mostrador, estantes y cuarenta años de polvo. Casi todo de polvo.',
  arte: 'Sótano abovedado excavado en la roca, donde se conserva una droguería de los años cincuenta: mostrador de madera con balanza de latón, estanterías con botes y latas cubiertos de polvo gris uniforme. Luz de una bombilla cálida y un ventanuco azulado. CENTRO, a la altura de los ojos: estante con una fila de latas polvorientas y, en medio, un hueco cuadrado limpio de polvo. DERECHA: puerta de un armario de madera astillada, con una hebra de lana granate enganchada. IZQUIERDA, sobre el mostrador: libro de existencias antiguo, grande. ABAJO DERECHA: escobas y cubos de zinc. FONDO: escalera de piedra hacia arriba (salida). Sin personajes.',
  ambiente: ['polvo', 'lampara'], visibleSi: 'amalia_llave',
  elementos: [
    { id: 'so_subir', tipo: 'salida', nombre: 'Subir al salón', destino: 'salon', si: null },
    { id: 'so_hueco', tipo: 'pista', nombre: 'Hueco en el estante', pista: 'hueco', si: null },
    { id: 'so_libro', tipo: 'pista', nombre: 'Libro de existencias', pista: 'libro_drogueria', si: null },
    { id: 'so_armario', tipo: 'pista', nombre: 'Puerta del armario', pista: 'hilo', si: null },
    { id: 'so_balanza', tipo: 'decorado', nombre: 'Balanza', texto: 'Una balanza de latón, en equilibrio perfecto. La última persona justa que quedaba en esta casa.' },
    { id: 'so_jabones', tipo: 'decorado', nombre: 'Jabones', texto: 'Jabón «El Lagarto Feliz». Cuarenta años cerrado y todavía huele a limpio. Más que algunas coartadas.' }
  ]
},
{
  id: 'residencia', nombre: 'Galería de la residencia', edificio: 'Residencia Las Angustias',
  descripcion: 'Una galería de cristales con mantas, geranios y una partida de cartas. Doña Amalia, la madre de Gabriel, va ganando.',
  arte: 'Galería acristalada de una residencia de mayores en un antiguo convento, luz suave de lluvia y lámparas cálidas, geranios, baldosa hidráulica. CENTRO: mesa redonda con tapete verde y baraja española repartida; detrás, un sillón de orejas vacío (ahí va sentada la madre). IZQUIERDA, sobre una mesita: caja redonda metálica de galletas, azul, con la tapa mal puesta. DERECHA: tablón de actividades con dibujos y sin letras legibles. FONDO DERECHA: puerta doble de madera (salida). ABAJO IZQUIERDA: cesta con ovillos y un gato dormido. ARRIBA: jaula con un canario amarillo.',
  ambiente: ['lluvia', 'lampara'], visibleSi: null,
  figurantes: [
    { id: 'fig_jugador', nombre: 'Compañero de cartas', arte: 'Anciano de 85 años, menudo, boina y rebeca verde, sentado con cartas en la mano y cara de estar perdiendo.', textos: ['Chsss. Que me despista. Y me está desplumando.', 'Esta mujer hace trampas. No puedo demostrarlo. ¿Usted es policía? Pues investigue.'] }
  ],
  elementos: [
    { id: 're_salida', tipo: 'salida', nombre: 'Volver a la plaza', destino: 'plaza', si: null },
    { id: 're_galletas', tipo: 'pista', nombre: 'Caja de galletas', pista: 'extractos', si: 'amalia_cuentas', bloqueado: 'Una caja de galletas. En todas las casas de España lleva dentro cualquier cosa menos galletas. Ya preguntaré.' },
    { id: 're_amalia', tipo: 'persona', nombre: 'Doña Amalia Ferrer', persona: 'amalia', si: null },
    { id: 're_tablon', tipo: 'decorado', nombre: 'Tablón de actividades', texto: 'Lunes, gimnasia. Martes, cartas. Jueves, bingo a puerta cerrada: «NO se admiten visitas, que se copian los cartones».' },
    { id: 're_canario', tipo: 'decorado', nombre: 'Canario', texto: 'Se llama Fiscal. Por lo visto, canta cuando le da la gana y siempre a destiempo.' },
    { id: 're_gato', tipo: 'decorado', nombre: 'Gato', texto: 'Ha abierto un ojo, me ha tomado declaración y se ha vuelto a dormir.' }
  ]
},
{
  id: 'notaria', nombre: 'Notaría de don Evaristo', edificio: 'Notaría',
  descripcion: 'Caoba, silencio y un señor que habla como si cada frase llevara timbre del Estado.',
  arte: 'Despacho de notaría clásico y elegante, paneles de caoba, alfombra granate, lámpara de banquero verde y lluvia tras visillos. CENTRO: escritorio enorme con un tintero antiguo y una escritura abierta, cosida con hilo. DERECHA: vitrina de tomos encuadernados; uno, más grueso, asoma con una cinta azul. IZQUIERDA: reloj de sobremesa dorado sobre una chimenea apagada. ABAJO DERECHA: dos butacas de cuero. FONDO IZQUIERDA: puerta de cristal esmerilado (salida). De pie: el notario, detrás del escritorio, a la izquierda.',
  ambiente: ['lampara', 'polvo'], visibleSi: 'poliza',
  elementos: [
    { id: 'no_salida', tipo: 'salida', nombre: 'Volver a la plaza', destino: 'plaza', si: null },
    { id: 'no_escritura', tipo: 'pista', nombre: 'Escritura abierta', pista: 'hipoteca', si: null },
    { id: 'no_tomo', tipo: 'pista', nombre: 'Tomo con cinta azul', pista: 'testamento', si: 'burofax', bloqueado: 'Don Evaristo tapa el tomo con la mano. Los testamentos no se enseñan por curiosidad: tendré que traer un motivo.' },
    { id: 'no_evaristo', tipo: 'persona', nombre: 'Don Evaristo Luna', persona: 'evaristo', si: null },
    { id: 'no_reloj', tipo: 'decorado', nombre: 'Reloj de sobremesa', texto: 'Va cinco minutos adelantado. En una notaría hasta la hora cobra por anticipado.' },
    { id: 'no_butacas', tipo: 'decorado', nombre: 'Butacas', texto: 'Tan hondas que no se levanta una sin firmar algo.' }
  ]
}
];

/* ───────────────────────── PISTAS ───────────────────────── */
const PISTAS = [
{ id: 'certificado', nombre: 'Certificado de defunción', clave: false, da: ['muerte_natural'],
  descripcion: 'Gabriel Montero, 41 años. Causa de la muerte: una enfermedad de los nervios. Muerte natural. Nadie preguntó nada más.',
  arte: 'Certificado oficial con sello azul dentro de una carpeta de cartón azul mojada por la lluvia, sobre un banco de piedra; sin texto legible.',
  analisis: null,
  datos: [['Fallecido', 'Gabriel Montero, 41 años'], ['Fecha', 'Lunes 4 de noviembre, 3:10'], ['Causa', 'Polineuropatía grave'], ['Tipo de muerte', 'Natural'], ['Entierro', 'Martes 5 de noviembre, 17:00']] },
{ id: 'cabello', nombre: 'Mechón de cabello', clave: false,
  descripcion: 'Unos cabellos de Gabriel, cortados al ras y atados con hilo para no confundir la raíz con la punta. Diez centímetros. Diez meses de vida.',
  arte: 'Pequeño mechón de cabello castaño oscuro atado con un hilo blanco, sobre papel de laboratorio, junto a una regla metálica y unas pinzas.',
  analisis: { tipo: 'informe', revela: ['curva'],
    informe: 'El pelo crece un centímetro al mes y guarda todo lo que pasa por la sangre. Es un diario. Lo he cortado en trocitos y los he medido uno a uno.\nA Gabriel no lo envenenaron una vez: fueron muchas. Unos meses hay talio y otros no hay nada. Te he dejado la gráfica en la carpeta. Quien estuviera cerca cuando sube y lejos cuando baja, ese es. — Inés Quiroga' },
  datos: null },
{ id: 'grafica', nombre: 'La gráfica del cabello', clave: true,
  descripcion: 'El calendario del veneno. Los meses en blanco dicen tanto como los otros. ¿Quién tenía a Gabriel cerca en agosto y lejos en julio?',
  arte: 'Hoja de papel milimetrado con una línea roja en picos y valles dibujada bajo la imagen ampliada de un cabello largo, con una lupa encima; sin texto legible.',
  analisis: null,
  datos: [['Enero y febrero', 'Nada'], ['Marzo, 2.ª semana', 'Primera subida'], ['De abril a junio', 'Subidas pequeñas, una por semana'], ['Julio', 'Nada en todo el mes'], ['Agosto', 'Subidas grandes y muy seguidas'], ['Septiembre', 'Subidas pequeñas'], ['Del 1 al 30 de octubre', 'Nada'], ['En la raíz: 31 de octubre', 'La subida más alta de todas']] },
{ id: 'analitica', nombre: 'Análisis de metales', clave: false, da: ['talio'],
  descripcion: 'La doctora pidió esta prueba a un laboratorio de fuera. El resultado llegó diez días después del entierro. Gabriel tenía talio en el cuerpo.',
  arte: 'Hoja de resultados médicos saliendo de un sobre con ventanilla, con una línea rodeada en rojo a bolígrafo, sobre una bandeja metálica; sin texto legible.',
  analisis: null,
  datos: [['Paciente', 'Gabriel Montero'], ['Muestra', 'Viernes 1 de noviembre'], ['Resultado', 'Viernes 15 de noviembre'], ['Plomo y mercurio', 'Normal'], ['Talio', 'MUY ALTO: envenenamiento']] },
{ id: 'registro_visitas', nombre: 'Registro de visitas', clave: true, situa: true, da: ['damian_visita', 'nuria_sale', 'visita_beatriz', 'nuria_vuelve'],
  descripcion: 'Hasta el miércoles 30 de octubre, a la 412 solo podía entrar la esposa. El jueves 31 levantaron el aislamiento y hubo tres visitas.',
  arte: 'Libro de registro de hospital abierto sobre un mostrador de madera clara, con columnas de firmas y un bolígrafo atado con una cadenita; sin texto legible.',
  analisis: null,
  datos: [['Del 21 al 30 de octubre', 'Solo N. Salcedo (aislamiento)'], ['Jueves 31, 9:00 a 18:45', 'N. Salcedo'], ['Jueves 31, 17:05 a 17:20', 'D. Urrutia'], ['Jueves 31, 19:30 a 20:05', 'B. Montero'], ['Jueves 31, 20:40', 'N. Salcedo vuelve']] },
{ id: 'hoja_dieta', nombre: 'Hoja de dieta', clave: false, da: ['dieta'],
  descripcion: 'Todo lo que comía Gabriel salía sellado de la cocina del hospital. El jueves 31, de cena, puré. Volvió entero: «Dice que ya ha cenado».',
  arte: 'Tablilla metálica con pinza colgada a los pies de una cama de hospital, con una hoja de casillas marcadas; sin texto legible.',
  analisis: null,
  datos: [['Dieta', 'Blanda. Bandeja sellada'], ['Comida de fuera', 'NO'], ['Jueves 31, cena (20:30)', 'Devuelta entera'], ['Nota', '«Dice que ya ha cenado»']] },
{ id: 'termo', nombre: 'Termo verde', clave: false,
  descripcion: 'El termo de Gabriel. Iba con él a todas partes y volvió del hospital en la bolsa de sus cosas. Está fregado a conciencia. Menos la goma de la tapa.',
  arte: 'Termo metálico verde botella, algo abollado, desmontado sobre un paño de cocina de cuadros, con la tapa y su junta de goma al lado.',
  analisis: { tipo: 'informe', revela: ['talio_termo'],
    informe: 'Lo han lavado, pero nadie desmonta la goma de la tapa. Debajo había talio y algo de grasa: gallina, zanahoria y apio.\nO sea, que el veneno iba en un caldo. Ahora bien: este termo lo ha tocado media familia. Te dice cómo. No te dice quién. — Inés Quiroga' },
  datos: null },
{ id: 'gotas', nombre: 'Gotas depurativas', clave: false,
  descripcion: '«Elixir Bermejo. Limpia lo que la medicina no ve». Gabriel tomaba diez gotas al día. El frasco no dice qué lleva, y eso nunca es buena señal.',
  arte: 'Frasquito de vidrio marrón con cuentagotas y etiqueta artesanal con el dibujo de un sol, sin letras legibles, en un estante de especias.',
  analisis: { tipo: 'informe', revela: ['gotas_limpias'],
    informe: 'Agua, manzanilla y un chorrito de anís. A treinta euros. Ni talio ni nada que se le parezca.\nEsto no mata a nadie. Tampoco cura a nadie. Como estafa es de manual; como veneno, un fracaso. — Inés Quiroga' },
  datos: [['Etiqueta', 'Elixir Bermejo'], ['Precio', '30 €'], ['Primera compra', '11 de mayo']] },
{ id: 'cepillo', nombre: 'Cepillo de Nuria', clave: false,
  descripcion: 'Demasiado pelo para un solo cepillo. Nuria también lo ha estado perdiendo. Lo achacaba a los disgustos.',
  arte: 'Cepillo de pelo de madera con bastantes cabellos rubios oscuros enredados, dentro de un neceser de tela de flores.',
  analisis: { tipo: 'informe', revela: ['nuria_bebio'],
    informe: 'Aquí también hay talio. Muy poco, y solo algunas semanas sueltas de primavera. Nuria bebió de lo mismo que Gabriel, a sorbitos.\nPuede ser que se descuidara preparándolo. O puede ser que no supiera lo que había en la taza. El pelo cuenta cuándo, no por qué. — Inés Quiroga' },
  datos: null },
{ id: 'poliza', nombre: 'Seguro de vida', clave: false, da: ['seguro'],
  descripcion: 'Un seguro de 250.000 euros por la vida de Gabriel. Firmado en febrero, tres semanas antes de que empezara a encontrarse mal.',
  arte: 'Póliza de seguro grapada, con dos firmas y un sello, asomando de una carpeta gris en un archivador metálico verde; sin texto legible.',
  analisis: null,
  datos: [['Asegurado', 'Gabriel Montero'], ['Firma', '16 de febrero'], ['Cantidad', '250.000 €'], ['Quién cobra', '«Véase la escritura ante don Evaristo Luna»'], ['Firman', 'G. Montero y N. Salcedo']] },
{ id: 'hipoteca', nombre: 'Escritura de la hipoteca', clave: false, da: ['seguro_banco'],
  descripcion: 'El seguro era una condición del préstamo para arreglar el tejado. Si Gabriel moría, cobraba el banco. Nuria, ni un euro.',
  arte: 'Escritura notarial abierta sobre un escritorio de caoba, cosida con hilo rojo y con sellos en relieve; sin texto legible.',
  analisis: null,
  datos: [['Préstamo', '250.000 €: casa y tejado'], ['Condición del banco', 'Seguro de vida obligatorio'], ['Quién cobra el seguro', 'El banco'], ['Qué recibe la viuda', 'Nada. Se cancela la deuda']] },
{ id: 'denuncia', nombre: 'Denuncia de Gabriel', clave: false,
  descripcion: 'Gabriel denunció que en la fábrica se guardaban productos peligrosos sin control. Señala a un responsable: Damián Urrutia. Podía costarle el puesto.',
  arte: 'Copia de una denuncia laboral de varias hojas grapadas, con el sello redondo de una oficina y una foto de unos frascos sujeta con un clip; sin texto legible.',
  analisis: null,
  datos: [['Denunciante', 'Gabriel Montero'], ['Contra', 'Damián Urrutia, químico'], ['Fecha', '3 de febrero'], ['Dice', '«Hay talio en un armario sin candado»'], ['Estado', 'Vista: 12 de noviembre']] },
{ id: 'billetes', nombre: 'Billetes de tren', clave: false, da: ['nuria_agosto'],
  descripcion: 'Los billetes de Nuria. Se pasó tres semanas de agosto en Vigo, cuidando a su madre. Al lado, una postal: «Come bien. Hazle caso a tu hermana».',
  arte: 'Dos billetes de tren prendidos con chinchetas en un corcho junto a una postal de una ría gallega; sin texto legible.',
  analisis: null,
  datos: [['Ida', 'Cuenca–Vigo, 5 de agosto'], ['Vuelta', 'Vigo–Cuenca, 26 de agosto'], ['Viajera', 'Nuria Salcedo'], ['Postal', '«Come bien. Hazle caso a tu hermana»']] },
{ id: 'burofax', nombre: 'Burofax a Beatriz', clave: true, da: ['ultimatum'],
  descripcion: 'Un burofax de hermano a hermana. Frío como un recibo. Una semana después de recibirlo ella, el veneno aparece en el pelo de él.',
  arte: 'Carta formal con acuse de recibo rosa grapado, dentro de una carpeta azul con gomas; sin texto legible.',
  analisis: null,
  datos: [['De', 'Gabriel Montero'], ['A', 'Beatriz Montero'], ['Recibido', '4 de marzo'], ['Dice', '«Falta dinero de mamá. Explícamelo»'], ['Añade', '«Si no, antes de Navidad voy al juez»']] },
{ id: 'cuadrante', nombre: 'Cuadrante de la obra', clave: false, da: ['fabrica_agosto'],
  descripcion: 'Quién trabajó y cuándo. Gabriel no faltó ni un día de julio. En agosto, la fábrica estuvo cerrada a cal y canto.',
  arte: 'Gran cuadrante de turnos con casillas de colores clavado en un tablón de obra, con una columna entera tachada; sin texto legible.',
  analisis: null,
  datos: [['Julio', 'G. Montero: todos los días'], ['Julio', 'D. Urrutia: todos los días'], ['Agosto', 'CERRADO. Nadie entra'], ['Desde el 1 de octubre', 'G. Montero: baja médica']] },
{ id: 'frasco', nombre: 'Frasco de talio', clave: false,
  descripcion: 'Talio. Con él se hacían antes algunas lentes especiales. El frasco lleva un lacre nuevo y está a la mitad.',
  arte: 'Frasco antiguo de vidrio grueso con tapón esmerilado y lacre rojo nuevo, medio lleno de un polvo blanco, tras una rejilla metálica; etiqueta ilegible.',
  analisis: { tipo: 'informe', revela: ['talio_distinto'],
    informe: 'Es talio, sí. Pero no es el de Gabriel. Este es purísimo, de fábrica. El que mató a Gabriel venía mezclado con harina y un tinte azul.\nEsa mezcla la conozco de los libros: es un matarratas antiguo. Se prohibió hace unos cincuenta años y se vendía en las droguerías. Alguien ha guardado uno todo este tiempo. — Inés Quiroga' },
  datos: null },
{ id: 'libro_reactivos', nombre: 'Libro de reactivos', clave: false, da: ['falta_talio'],
  descripcion: 'Todo lo que entra y sale del almacén. En febrero salió medio frasco de talio. Una sola firma: la de Damián Urrutia.',
  arte: 'Libro de registro técnico grande sobre un atril, con columnas y una fila marcada con una flecha a lápiz; sin texto legible.',
  analisis: null,
  datos: [['Producto', 'Talio'], ['12 de febrero', 'Sale medio frasco'], ['Destino', '(en blanco)'], ['Firma', 'D. Urrutia']] },
{ id: 'albaran', nombre: 'Albarán de residuos', clave: false, da: ['damian_residuos'],
  descripcion: 'El medio frasco que falta se lo llevó una empresa autorizada para destruirlo. Pesado, sellado y firmado por tres personas.',
  arte: 'Albarán de papel de calco amarillo con tres firmas y un sello, sobre la repisa de una garita de madera, junto a una radio vieja; sin texto legible.',
  analisis: null,
  datos: [['Fecha', '12 de febrero'], ['Material', 'Talio: medio frasco'], ['Destino', 'Planta de residuos. Destruido'], ['Firman', 'La empresa, D. Urrutia y F. Tejada']] },
{ id: 'caja', nombre: 'Caja de la donación', clave: false, da: ['firma_nuria'],
  descripcion: 'Latas y botes de la vieja droguería, regalados al museo. El recibo es de la mañana del entierro. Quien quiera esconder una hoja, que busque un bosque.',
  arte: 'Caja de cartón abierta con latas y botes antiguos de droguería, de colores apagados, y un recibo sujeto con cinta en la solapa; sin texto legible.',
  analisis: null,
  datos: [['Entrega', 'Martes 5 de noviembre, 10:20'], ['De parte de', 'Familia Montero'], ['Firma', '«N. Salcedo»']] },
{ id: 'lata', nombre: 'Lata de matarratas', clave: true, situa: true,
  descripcion: 'Raticida «El Sereno». Vieja, amarilla y negra. Está casi vacía y la tapa va cerrada con cinta adhesiva. La lata tiene cincuenta años. La cinta, no.',
  arte: 'Lata cuadrada antigua amarilla y negra con el dibujo de un sereno con farol, algo oxidada, con la tapa sujeta por cinta adhesiva transparente nueva; sin letras legibles.',
  analisis: { tipo: 'huella', correcto: 'beatriz', revela: ['huella_beatriz'],
    informe: 'Harina, tinte azul y talio: es exactamente lo que mató a Gabriel. Y en la cinta, por el lado del pegamento, hay una huella de Beatriz Montero.\nLa cinta es de este año. No es una huella de cuando jugaba de niña en la droguería: es de quien cerró la lata la última vez. — Inés Quiroga' },
  datos: null },
{ id: 'credencial', nombre: 'Credencial del peregrino', clave: true, da: ['beatriz_camino'],
  descripcion: 'Beatriz hizo el Camino de Santiago este verano. Un sello por día, sin saltarse ninguno. Le ha puesto marco y todo.',
  arte: 'Credencial de peregrino desplegada y enmarcada, llena de sellos de colores, con una concha de vieira al lado; sin texto legible.',
  analisis: null,
  datos: [['Peregrina', 'Beatriz Montero'], ['Primer sello', 'Roncesvalles, 1 de julio'], ['Último sello', 'Santiago, 30 de julio'], ['Comprado en Santiago', 'Poncho de lana granate']] },
{ id: 'hueco', nombre: 'Hueco en el polvo', clave: false,
  descripcion: 'Una fila de latas con cuarenta años de polvo. Y en medio, un cuadrado limpio. Falta una lata, y no hace tanto que falta.',
  arte: 'Primer plano de un estante con latas antiguas cubiertas de polvo gris y, entre dos de ellas, un cuadrado de madera limpia sin polvo.',
  analisis: null,
  datos: [['Forma', 'Cuadrada, de un palmo'], ['A un lado', 'Insecticida «El Sereno»'], ['Al otro', 'Polillas «El Sereno»']] },
{ id: 'libro_drogueria', nombre: 'Libro de la droguería', clave: false, da: ['matarratas_casa'],
  descripcion: 'Las existencias, con letra de colegio de monjas. La última página dice lo que quedó en los estantes el día que cerraron.',
  arte: 'Libro de cuentas antiguo de tapas negras, abierto sobre un mostrador de madera polvoriento, con caligrafía cuidada a pluma; sin texto legible.',
  analisis: null,
  datos: [['Producto', 'Raticida «El Sereno»'], ['Lleva', 'Talio, harina y tinte azul'], ['Retirado de la venta', '1975'], ['Queda', '1 lata. Estante cuarto']] },
{ id: 'hilo', nombre: 'Hebra de lana granate', clave: true, situa: true,
  descripcion: 'Enganchada en la astilla de un armario, junto al hueco de la lata. Todo aquí tiene polvo menos ella. Lleva poco tiempo.',
  arte: 'Primer plano de una hebra de lana granate enganchada en la astilla de la puerta de un armario viejo y polvoriento.',
  analisis: { tipo: 'fibra', correcto: 'beatriz', fibra: ['lana', 'granate'], revela: ['fibra_beatriz'],
    prendas: { beatriz: ['lana', 'granate', 'Poncho'], nuria: ['lana', 'gris', 'Abrigo'], damian: ['algodon', 'granate', 'Camisa'], celso: ['seda', 'granate', 'Fular'] },
    informe: 'Lana granate, tejida a mano. Es del poncho de Beatriz Montero.\nY no es un poncho cualquiera: es de este verano. Así que esa hebra no puede llevar ahí más que unos meses. — Inés Quiroga' },
  datos: null },
{ id: 'extractos', nombre: 'Extractos del banco', clave: true, da: ['dinero_falta'],
  descripcion: 'Las cuentas de doña Amalia, en una caja de galletas. Alguien sacaba dinero todos los meses. Gabriel lo había ido marcando a lápiz.',
  arte: 'Fajo de extractos bancarios con marcas de lápiz dentro de una caja redonda azul de galletas, junto a un ovillo; sin texto legible.',
  analisis: null,
  datos: [['Titular', 'Amalia Ferrer'], ['Autorizada', 'Beatriz Montero'], ['Retirado en dos años', '86.000 €, en efectivo'], ['Nota a lápiz', '«Bea, ¿esto qué es?»']] },
{ id: 'testamento', nombre: 'Testamento de doña Amalia', clave: true, da: ['heredera'],
  descripcion: 'La casa de la Hoz, a medias para los dos hijos. Pero hay una línea más. Las líneas de más son las que hay que leer.',
  arte: 'Tomo notarial grueso con una cinta azul, abierto por un testamento con firma temblorosa y sello en relieve; sin texto legible.',
  analisis: null,
  datos: [['Herederos', 'Gabriel y Beatriz, a partes iguales'], ['Si uno muere antes, sin hijos', 'Todo para el otro'], ['La casa de la Hoz', 'Un hotel ofrece 1.200.000 €'], ['La nuera', 'No hereda nada']] }
];

/* ───────────────────────── PERSONAS ───────────────────────── */
const PERSONAS = [
{ id: 'nuria', nombre: 'Nuria Salcedo', rol: 'Viuda de Gabriel, maestra', edad: 38, sospechoso: true, retrato: 'nuria',
  arte: 'Mujer de 38 años, cara cansada y sin maquillaje, ojeras marcadas, pelo rubio oscuro recogido en una coleta baja algo clareada en las sienes, jersey de cuello alto color teja y abrigo de lana gris sobre los hombros; mirada seria, directa, sin lágrimas.' },
{ id: 'beatriz', nombre: 'Beatriz Montero', rol: 'Hermana de Gabriel', edad: 46, sospechoso: true, retrato: 'beatriz',
  arte: 'Mujer de 46 años, fuerte y ancha de hombros, pelo castaño con mechas recogido en un moño bajo, pendientes de aro pequeños, poncho de lana granate tejido a mano sobre blusa de cuadros, delantal de cocina atado a la cintura; sonrisa amable de anfitriona y ojos atentos que no sonríen igual.' },
{ id: 'damian', nombre: 'Damián Urrutia', rol: 'Químico de la fábrica', edad: 52, sospechoso: true, retrato: 'damian',
  arte: 'Hombre de 52 años, alto y seco, entradas pronunciadas y pelo negro peinado con raya, gafas de pasta cuadradas, camisa granate de algodón bajo una bata de trabajo azul con bolígrafos en el bolsillo; brazos cruzados, gesto de estar explicando algo obvio.' },
{ id: 'celso', nombre: 'Celso Bermejo', rol: 'Terapeuta de las gotas', edad: 44, sospechoso: true, retrato: 'celso',
  arte: 'Hombre de 44 años, melena castaña a los hombros con canas, perilla cuidada, camisa de lino crudo y fular de seda granate, varios anillos de plata y pulseras de cuentas; sonrisa tranquila, manos abiertas, aire de estar bendiciendo la sala.' },
{ id: 'gabriel', nombre: 'Gabriel Montero', rol: 'La víctima', edad: 41, sospechoso: false, retrato: 'gabriel',
  arte: 'Hombre de 41 años, delgado, pelo castaño muy corto (poco pelo), barba de tres días, camisa de cuadros con bolígrafos en el bolsillo y lupa de relojero colgada al cuello; sonrisa tímida y manos grandes de trabajar. Retrato amable, de foto de familia.' },
{ id: 'amalia', nombre: 'Doña Amalia Ferrer', rol: 'Madre de Gabriel', edad: 79, sospechoso: false, retrato: 'amalia',
  arte: 'Señora de 79 años, pequeña y muy derecha, pelo blanco con permanente, gafas de cerca en la punta de la nariz, rebeca azul marino sobre blusa de lunares, broche de camafeo y una manta de cuadros en las rodillas; cartas españolas en abanico en una mano y media sonrisa de quien va ganando.' },
{ id: 'blasco', nombre: 'Doctora Elena Blasco', rol: 'Neuróloga', edad: 50, sospechoso: false, retrato: 'blasco',
  arte: 'Mujer de 50 años, pelo negro con canas cortado a media melena, gafas finas, bata blanca sobre jersey verde oscuro, fonendoscopio al cuello y una carpeta apretada contra el pecho; cara de cuatro noches sin dormir bien y mandíbula apretada.' },
{ id: 'paqui', nombre: 'Paqui Alarcón', rol: 'Auxiliar de la planta', edad: 57, sospechoso: false, retrato: 'paqui',
  arte: 'Mujer de 57 años, baja y fuerte, pelo teñido de caoba con raíces, pendientes de oro, pijama sanitario verde con una rebeca blanca encima y zuecos; lleva un carro de meriendas y habla con las manos.' },
{ id: 'lola', nombre: 'Agente Lola Prieto', rol: 'Policía judicial', edad: 29, sospechoso: false, retrato: 'lola',
  arte: 'Agente de 29 años, pelo negro recogido en moño muy tirante, cejas marcadas, chubasquero policial azul marino sin insignias legibles y guantes de látex en una mano, libreta mojada en la otra; expresión seria y eficiente.' },
{ id: 'anselmo', nombre: 'Anselmo Ruiz', rol: 'Sepulturero', edad: 68, sospechoso: false, retrato: 'anselmo',
  arte: 'Hombre de 68 años, curtido y de manos enormes, gorra de paño calada, bigote gris, chaquetón de pana marrón y botas de agua embarradas; un cigarro apagado en la comisura y mirada mansa de quien no se asusta de nada.' },
{ id: 'fermin', nombre: 'Fermín Tejada', rol: 'Portero de la fábrica', edad: 61, sospechoso: false, retrato: 'fermin',
  arte: 'Hombre de 61 años, barrigón y afable, gorra de plato azul, gafas de ver de cerca colgando de un cordel, jersey de pico marrón sobre camisa a rayas y un manojo de llaves enorme en el cinturón; gesto de ir a contarte toda su vida.' },
{ id: 'evaristo', nombre: 'Don Evaristo Luna', rol: 'Notario', edad: 70, sospechoso: false, retrato: 'evaristo',
  arte: 'Hombre de 70 años, impecable, pelo blanco repeinado, gafas de media luna, traje gris marengo de tres piezas con cadena de reloj y corbata burdeos; las manos cruzadas sobre un cartapacio y una expresión de infinita paciencia profesional.' },
{ id: 'tecnica', nombre: 'Inés Quiroga', rol: 'Técnica forense', edad: 41, sospechoso: false, retrato: 'tecnica',
  arte: 'Retrato ya hecho (img/r_tecnica.jpg): se reutiliza del caso 1.' }
];

/* ───────────────────────── VIÑETAS DEL FINAL ───────────────────────── */
const VINETAS = {
  final1: 'Sótano de droguería antigua iluminado por una bombilla. Una mujer de poncho granate, de espaldas, alcanza una lata amarilla y negra de un estante polvoriento; al fondo, la escalera de piedra. Sin violencia.',
  final2: 'Cocina cálida de noche. Primer plano de un termo verde abierto sobre la encimera junto a una olla de caldo humeante y un papelito doblado con polvo blanco; al fondo, desenfocada, la silueta de una mujer con poncho granate de espaldas.',
  final3: 'Pasillo de hospital de noche, luz verdosa. Una mujer de poncho granate, de espaldas, entra en una habitación con un termo verde entre las manos y un bolso al hombro; el reloj de pared marca las siete y media.',
  final4: 'Laboratorio forense, luz blanca. Sobre un papel milimetrado, la gráfica de picos rojos del cabello y, al lado, una lata amarilla y negra con cinta adhesiva dentro de una bolsa de pruebas etiquetada. Dos manos con guantes azules señalando un pico.'
};

/* ───────────────────────── HECHOS ─────────────────────────
   Las horas son del jueves 31 de octubre (la última dosis). El resto, sin hora: van al tablero. */
const HECHOS = [
  { id: 'damian_visita', hora: '17:05', texto: 'Damián Urrutia aparece por el hospital. Se va a las 17:20.' },
  { id: 'nuria_sale', hora: '18:45', texto: 'Nuria se va a casa a ducharse: lleva catorce días sin salir del hospital.' },
  { id: 'visita_beatriz', hora: '19:30', texto: 'Beatriz Montero firma en el registro y sube a la 412.' },
  { id: 'termo_caldo', hora: '19:45', texto: 'Paqui ve a Beatriz dándole a Gabriel algo caliente de un termo verde.' },
  { id: 'beatriz_sale', hora: '20:05', texto: 'Beatriz se va. Lleva el termo en el bolso.' },
  { id: 'cena_devuelta', hora: '20:30', texto: 'La cena del hospital vuelve entera: «dice que ya ha cenado».' },
  { id: 'nuria_vuelve', hora: '20:40', texto: 'Nuria vuelve al hospital con ropa limpia.' },
  { id: 'crisis', hora: '02:30', texto: 'De madrugada Gabriel empeora de golpe. Ya no remonta: muere el lunes 4.' },

  { id: 'aviso', hora: null, texto: 'La doctora Blasco avisó a la policía: un análisis pedido en vida llegó diez días después del entierro.' },
  { id: 'muerte_natural', hora: null, texto: 'El certificado dice muerte natural por enfermedad de los nervios. Nadie pidió autopsia.' },
  { id: 'entierro_rapido', hora: null, texto: 'El entierro se hizo al día siguiente, deprisa. De todo se ocupó Beatriz.' },
  { id: 'talio', hora: null, texto: 'El análisis del hospital lo deja claro: Gabriel tenía talio en el cuerpo. A Gabriel lo envenenaron.' },
  { id: 'sintomas', hora: null, texto: 'Dolor en los pies, pérdida del pelo y hormigueo: son los síntomas del talio, no de una enfermedad.' },
  { id: 'curva', hora: null, texto: 'El cabello guarda diez meses: no hubo una dosis, sino muchas, con meses enteros en blanco.' },
  { id: 'aislamiento', hora: null, texto: 'Del 21 al 30 de octubre Gabriel estuvo aislado: solo podía entrar su mujer.' },
  { id: 'dieta', hora: null, texto: 'En el hospital Gabriel solo comía bandejas selladas de la cocina. Nada de fuera.' },
  { id: 'gabriel_desconfia', hora: null, texto: 'Desde octubre Gabriel no aceptaba comida de nadie: decía que algo le sentaba mal.' },
  { id: 'damian_pasillo', hora: null, texto: 'Damián no llegó a entrar en la 412: discutió con Gabriel desde la puerta, delante de Paqui.' },
  { id: 'nuria_pelo', hora: null, texto: 'Nuria también pierde pelo y anda cansada. Lo achaca a los disgustos.' },
  { id: 'nuria_bebio', hora: null, texto: 'En el pelo de Nuria hay talio: poco y solo en primavera. Bebió de lo mismo que su marido.' },
  { id: 'talio_termo', hora: null, texto: 'Bajo la goma del termo hay talio y restos de caldo de gallina.' },
  { id: 'gotas_limpias', hora: null, texto: 'Las gotas del curandero son agua, manzanilla y anís. No tienen nada de talio.' },
  { id: 'nuria_agosto', hora: null, texto: 'Nuria pasó del 5 al 26 de agosto en Vigo, con su madre: justo el mes de las dosis grandes.' },
  { id: 'beatriz_sola_agosto', hora: null, texto: 'En agosto, con Nuria fuera, Beatriz le llevaba a Gabriel la comida hecha todos los días.' },
  { id: 'beatriz_camino', hora: null, texto: 'Beatriz hizo el Camino de Santiago en julio, sellando un día tras otro: el mes en blanco del cabello.' },
  { id: 'fabrica_agosto', hora: null, texto: 'En agosto la fábrica estuvo cerrada: de allí no pudo salir nada ese mes.' },
  { id: 'seguro', hora: null, texto: 'Hay un seguro de vida de 250.000 € sobre Gabriel, firmado en febrero.' },
  { id: 'seguro_banco', hora: null, texto: 'El seguro lo cobra el banco: era condición de la hipoteca. La viuda no ve un euro.' },
  { id: 'damian_motivo', hora: null, texto: 'Gabriel denunció a Damián por guardar talio sin control. La vista era el 12 de noviembre.' },
  { id: 'damian_candado', hora: null, texto: 'Damián admite que el armario del talio estuvo años sin candado: entraba cualquiera.' },
  { id: 'falta_talio', hora: null, texto: 'En febrero salió medio frasco de talio del almacén con la firma de Damián.' },
  { id: 'damian_residuos', hora: null, texto: 'Ese medio frasco se destruyó en una planta de residuos: hay albarán con tres firmas.' },
  { id: 'talio_distinto', hora: null, texto: 'El talio de la fábrica es puro. El de Gabriel iba mezclado con harina y tinte azul: matarratas antiguo.' },
  { id: 'matarratas_casa', hora: null, texto: 'En la droguería del abuelo quedó una lata de raticida con talio, harina y tinte azul.' },
  { id: 'fermin_llave', hora: null, texto: 'Fermín presta la llave del almacén de reactivos.' },
  { id: 'fermin_caja', hora: null, texto: 'Fermín señala la caja que trajo la familia Montero la mañana del entierro.' },
  { id: 'firma_nuria', hora: null, texto: 'El recibo de la caja donada lo firmó «N. Salcedo». Nuria dice que esa mañana no salió de casa.' },
  { id: 'celso_estafa', hora: null, texto: 'Celso vendía sus gotas a treinta euros sin factura ni permiso de nada.' },
  { id: 'celso_beatriz', hora: null, texto: 'Fue Beatriz quien llevó a Gabriel al curandero y quien le pagaba las gotas.' },
  { id: 'amalia_cuentas', hora: null, texto: 'Del dinero de doña Amalia se encarga Beatriz. Gabriel le había preguntado a su madre por ese dinero.' },
  { id: 'amalia_llave', hora: null, texto: 'Doña Amalia guarda la llave del candado del sótano y la presta encantada.' },
  { id: 'dinero_falta', hora: null, texto: 'De la cuenta de doña Amalia faltan 86.000 € en dos años, retirados en efectivo.' },
  { id: 'ultimatum', hora: null, texto: 'El 4 de marzo Beatriz recibió un burofax de su hermano: o le explicaba el dinero, o iba al juez.' },
  { id: 'poder_beatriz', hora: null, texto: 'Beatriz administra el dinero de su madre desde hace tres años, con poderes firmados.' },
  { id: 'oferta_hotel', hora: null, texto: 'Un hotel ofrece 1.200.000 € por la Casa de la Hoz. Hacía falta la firma de los dos hermanos.' },
  { id: 'heredera', hora: null, texto: 'Si un hermano muere sin hijos, el otro hereda todo. Gabriel no tenía hijos.' },
  { id: 'beatriz_dice_pasillo', hora: null, texto: 'Beatriz declara que el 31 solo asomó la cabeza un momento y que Gabriel estaba dormido.' },
  { id: 'beatriz_termo', hora: null, texto: 'Beatriz cambia su versión: estuvo media hora y le dio caldo de su termo.' },
  { id: 'huella_beatriz', hora: null, texto: 'La huella de la cinta de la lata es de Beatriz, y la cinta es de este año.' },
  { id: 'fibra_beatriz', hora: null, texto: 'La hebra del armario de la droguería es del poncho que Beatriz se trajo del Camino.' },
  { id: 'beatriz_derrumbe', hora: null, texto: 'Ante la lata y su huella, Beatriz deja de hablar de caldos y pide un abogado.' }
];

/* ───────────────────────── DIÁLOGOS ───────────────────────── */
const DIALOGOS = {
nuria: {
  ficha: 'Maestra de quinto. Casada con Gabriel ocho años. Durmió quince noches en el sillón de la 412 y firmó el entierro sin enterarse de lo que firmaba.',
  coartada: 'Estuvo en el hospital casi todo el tiempo. El 31 de octubre salió a ducharse de 18:45 a 20:40.',
  saludo: [
    'INSP: ¿Nuria Salcedo? Inspectora De la Peña. Vengo por su marido.',
    '(Deja el bolígrafo rojo.) Ya era hora de que viniera alguien.',
    'INSP: ¿Me esperaba?',
    'Esperaba a cualquiera. Llevo dos semanas contándoselo a quien quiera oírme y todos me miran como si me hubiera vuelto loca de pena.'
  ],
  saludoVuelta: [
    { si: 'beatriz_derrumbe', lineas: ['Me han dicho que ha detenido a Beatriz.', 'INSP: Todavía no. Pero no se va a ir de viaje.', 'Dormía en esa casa. Yo he comido de sus manos.'] },
    { si: 'nuria_bebio', lineas: ['Así que yo también lo tenía dentro.', 'INSP: Muy poquito, y hace meses. Está usted bien.', 'No me da miedo eso. Me da miedo pensar cuántas veces me salvé por no tener hambre.'] },
    ['Pase. Siéntese donde pueda, que esto está lleno de exámenes.', 'INSP: Gracias. ¿Sigue dando clase?', 'Si paro, pienso. Prefiero corregir.'],
    ['Otra vez usted. Eso es que hay algo.', 'INSP: Eso es que trabajo. Ya le contaré cuando haya algo.'],
    ['He hecho café. Del de verdad, no del suyo de comisaría.', 'INSP: Eso ha sido un golpe bajo. Y acertado.']
  ],
  despedida: [
    { si: 'beatriz_termo', lineas: ['INSP: Cierre bien esta noche, Nuria.', '¿A quién le cierro la puerta? Si es que ya ha entrado todo el mundo.'] },
    ['INSP: Descanse un poco, si puede.', 'Lo intento. Ya le digo que lo intento.'],
    ['INSP: Volveré. Y traeré noticias, no preguntas.', 'Con que vuelva, me vale.'],
    ['INSP: Me llevo esto apuntado.', 'Apunte también que él no se cayó solo de la vida. Eso apúntelo entero.']
  ],
  preguntas: [
    { id: 'nu_enfermo', tema: 'Gabriel', texto: '¿Cuándo empezó todo?', si: null, da: ['sintomas'],
      respuesta: [
        'INSP: Cuénteme desde el principio. ¿Cuándo empezó a encontrarse mal?',
        'A primeros de marzo. Un hormigueo en los pies y un cansancio raro. Él decía que era la humedad de la fábrica.',
        'INSP: ¿Y luego?',
        'Luego vinieron las temporadas. Dos semanas fatal, un mes bien, otra vez fatal. En verano se le empezó a caer el pelo a mechones.',
        'INSP: ¿Y los médicos?',
        'Nueve médicos. Cada uno con su nombre para lo mismo. Hasta que llegó la doctora Blasco y pidió los metales.'
      ],
      repetir: 'En marzo, con un hormigueo en los pies. Y por temporadas: bien, mal, bien, mal. Como una broma.' },
    { id: 'nu_31', tema: 'El 31 de octubre', texto: 'La última noche', si: null, da: ['nuria_sale', 'nuria_vuelve'],
      respuesta: [
        'INSP: El jueves 31. ¿Salió usted del hospital?',
        'Dos horas. Las primeras en catorce días. Me fui a casa a ducharme y a lavar ropa.',
        'INSP: ¿A qué hora?',
        'Salí sobre las siete menos cuarto y volví a las nueve menos veinte. Me acuerdo porque me dio apuro llegar tan tarde.',
        '(Dos horas. Justo las dos horas que hacían falta.)'
      ],
      repetir: 'De siete menos cuarto a nueve menos veinte. Dos horas. Las he contado muchas veces, créame.' },
    { id: 'nu_visitas', tema: 'El 31 de octubre', texto: '¿Quién fue esa tarde?', si: 'preg:nuria.nu_31', da: [],
      respuesta: [
        'INSP: ¿Quién pasó por allí ese día?',
        'Por la tarde vino Damián, el de la fábrica, pero se fue enseguida. Discutieron. Y por la noche, su hermana.',
        'INSP: ¿Beatriz estuvo con él?',
        'Eso dijo: que subió un momento y que estaba dormido. A mí me pareció poca visita para subir tres pisos.',
        '(A mí también.)'
      ],
      repetir: 'Damián por la tarde y Beatriz por la noche. Yo, en la ducha. Qué puntería.' },
    { id: 'nu_comida', tema: 'Gabriel', texto: 'Lo que comía', si: 'sintomas', da: ['gabriel_desconfia'],
      respuesta: [
        'INSP: ¿Comía de lo que le llevaban de casa?',
        'Hasta septiembre, sí. Beatriz guisaba para medio barrio y él se lo comía todo.',
        'INSP: ¿Y a partir de octubre?',
        'Ahí se puso raro. Decía que algo le sentaba mal y que solo quería lo precintado del hospital. Ni fruta de fuera quería.',
        'INSP: ¿Y usted qué pensó?',
        'Que estaba harto de vomitar. Ahora pienso otra cosa. Ahora pienso que el pobre lo sabía y no se atrevía a decirlo.'
      ],
      repetir: 'Desde octubre, solo bandeja del hospital. Ni fruta de fuera. Y yo pensando que era manía de enfermo.' },
    { id: 'nu_termo', tema: 'La casa', texto: 'El termo verde', si: 'termo', da: [],
      respuesta: [
        'INSP: Este termo, ¿lo usaba él?',
        'A diario. Se lo llevaba a la fábrica con café, con caldo, con lo que hubiera.',
        'INSP: ¿Quién se lo llenaba?',
        'Yo, su hermana, él mismo. En esta casa el termo era de todos. Lo fregué yo al volver del hospital, con lejía y todo. (Se tapa la boca.) Dios mío.',
        'INSP: Tranquila. A veces la lejía no llega a todas partes.'
      ],
      repetir: 'Lo usaba cada día y lo llenaba cualquiera. Y lo fregué yo. Si he borrado algo, ha sido sin querer.' },
    { id: 'nu_seguro', tema: 'El dinero', texto: 'El seguro de vida', si: 'poliza', da: [],
      respuesta: [
        'INSP: En febrero firmaron un seguro de vida de 250.000 euros.',
        'Firmamos lo que nos puso delante la del banco. Era para el préstamo del tejado.',
        'INSP: ¿Sabe usted quién cobra ese seguro?',
        'Yo no, desde luego. Eso va al banco, para quitar la deuda. Me quedo con una casa pagada y sin nadie dentro. Menudo negocio.',
        '(Lo dice sin rencor, que es lo que más me convence.)'
      ],
      variantes: [{ si: 'seguro_banco', da: [], respuesta: [
        'INSP: He visto la escritura. El seguro lo cobra el banco, no usted.',
        'Ya se lo dije. ¿Ahora me cree?',
        'INSP: La creía antes. Pero prefiero traer el papel.',
        'Eso me gusta. En este pueblo todo el mundo opina y nadie trae papeles.'
      ] }],
      repetir: 'Ese seguro es del banco, inspectora. A mí me deja la casa y la hipoteca pagada, nada más.' },
    { id: 'nu_pelo', tema: 'La casa', texto: '¿Y usted, cómo está?', si: 'curva', da: ['nuria_pelo'],
      respuesta: [
        'INSP: La veo cansada. ¿Usted ha estado mala este año?',
        'Cansada y perdiendo pelo. Mire el cepillo, da pena. Pero eso es del disgusto, digo yo.',
        'INSP: ¿Desde cuándo?',
        'De la primavera. En verano se me pasó. Yo pensaba que era de los nervios de verlo a él así.',
        '(La primavera. Cuando comían los dos en la misma mesa.)'
      ],
      repetir: 'Se me cae el pelo desde la primavera. Y en verano, mejor. Será de los nervios.' },
    { id: 'nu_beatriz', tema: 'La familia', texto: 'Su cuñada', si: 'preg:nuria.nu_comida', da: [],
      respuesta: [
        'INSP: ¿Cómo se lleva con Beatriz?',
        'Bien. Beatriz lo hace todo: la madre, la casa, los papeles, el entierro. Y que se note, eso sí.',
        'INSP: ¿Y ellos dos?',
        'Hasta la primavera, como uña y carne. Luego hubo algo de dinero de la madre y Gabriel se cerró en banda. No me contó nada.',
        'INSP: ¿Nada de nada?',
        'Solo una vez. Dijo: «Si mi madre supiera lo que ha hecho su hija». Y cambió de tema para siempre.'
      ],
      repetir: 'Beatriz lo hace todo y lo dice todo. Y entre ellos, desde la primavera, un silencio raro por el dinero de la madre.' }
  ],
  alMostrar: {
    analitica: { da: [], respuesta: [
      'INSP: El análisis que pidió la doctora. Llegó tarde: talio.',
      '(Lee despacio.) Talio. Once días tarde. Si llega a tiempo, ¿se habría salvado?',
      'INSP: No lo sé, Nuria. Nadie se lo puede decir.',
      'Mejor así. Hay preguntas que no quiero que me contesten.'
    ] },
    grafica: { da: [], respuesta: [
      'INSP: Esto es el pelo de Gabriel, mes a mes. Donde sube, lo envenenaron.',
      '¿Se puede saber eso de un pelo? (Sigue la línea con el dedo.) Marzo. Agosto. Y esto de aquí es el final.',
      'INSP: Y los meses en blanco dicen quién no estaba.',
      'En agosto yo estaba en Vigo, inspectora. Tres semanas. Guardo los billetes en el corcho del estudio.'
    ] },
    cepillo: { da: [], respuesta: [
      'INSP: Me voy a llevar su cepillo, si me deja.',
      '¿Mi cepillo? Lléveselo. ¿Qué va a encontrar ahí, aparte de tristeza?',
      'INSP: Fechas. Es lo único que busco últimamente.'
    ], variantes: [{ si: 'nuria_bebio', da: [], respuesta: [
      'INSP: En su pelo también había talio. Poco, y solo de primavera.',
      'Entonces era la comida. La comida de los dos.',
      'INSP: Eso parece.',
      '(Se queda mirando la mesa.) Yo en primavera casi no cenaba. Llegaba del colegio con el estómago cerrado. Qué cosas.'
    ] }] },
    registro_visitas: { da: [], respuesta: [
      'INSP: El registro de la planta. Mire las horas del 31.',
      'Las siete y media… y se fue a las ocho y cinco. Media hora larga, no «un momento».',
      'INSP: ¿Le dijo ella que fue un momento?',
      'Me lo dijo a mí y se lo dijo a mi suegra. «Entré, estaba dormido y me volví». Media hora de reloj.'
    ] },
    poliza: { da: ['seguro'], respuesta: [
      'INSP: ¿Reconoce esta póliza?',
      'Esa es la del banco. Mi firma y la suya. Nos la trajeron con la hipoteca.',
      'INSP: ¿Nadie más la tocó?',
      'Nadie. Y le voy a decir una cosa: si yo hubiera querido matar a mi marido por dinero, habría leído antes quién cobraba.'
    ] },
    hipoteca: { da: [], respuesta: [
      'INSP: La escritura del préstamo. Confirma lo que usted decía.',
      '(Respira.) Gracias.',
      'INSP: No me las dé. Lo pone el papel, no yo.'
    ] },
    extractos: { da: [], respuesta: [
      'INSP: Las cuentas de su suegra. Faltan ochenta y seis mil euros.',
      '(Se sienta.) Entonces era eso. Eso era lo que no me contaba.',
      'INSP: ¿Nunca vio estos papeles?',
      'Nunca. Gabriel los escondía hasta de mí. Decía que era cosa de hermanos.'
    ] },
    caja: { da: [], respuesta: [
      'INSP: Esta caja la donaron al museo la mañana del entierro. Firmada con su nombre.',
      '¿Mi nombre? Esa mañana yo no salí de casa, inspectora. No podía ni vestirme sola.',
      'INSP: ¿Entonces?',
      'Beatriz llevaba mi bolso, mis llaves y mi nombre en la boca toda la semana. Firmaría ella por mí, como firmó lo demás.'
    ] },
    lata: { da: [], respuesta: [
      'INSP: ¿Ha visto usted esta lata alguna vez?',
      'En esa casa hay mil latas viejas. Yo nunca he bajado al sótano: huele a humedad y a muerto.',
      'INSP: Pues resulta que huele a algo peor.'
    ] },
    gotas: { da: [], respuesta: [
      'INSP: ¿Y estas gotas?',
      'Treinta euros el frasquito. Se las recomendó su hermana, y él las tomaba por no discutir.',
      'INSP: ¿Usted qué opinaba?',
      'Que era agua con cuento. Pero si a él le daba esperanza, yo me callaba.'
    ] },
    termo: { da: [], respuesta: [
      'INSP: Me llevo el termo al laboratorio.',
      'Lléveselo. Y si está limpio, no me lo devuelva: no quiero volver a verlo.'
    ], variantes: [{ si: 'talio_termo', da: [], respuesta: [
      'INSP: Bajo la goma de la tapa había talio. Y caldo de gallina.',
      '(Muy despacio.) Caldo. En esta casa el caldo lo hacía siempre la misma persona.',
      'INSP: No corra, Nuria.',
      'Llevo dos semanas quieta, inspectora. Alguna vez tendré que correr.'
    ] }] }
  },
  neutras: [
    ['INSP: ¿Esto le suena de algo?', 'No. Y mire que he mirado cada papel de esta casa.'],
    ['INSP: Écheme una mano con esto.', 'Ojalá. Pregúntemelo otra vez dentro de un rato, por si me acuerdo.'],
    ['INSP: ¿Y de esto, qué me dice?', 'Nada. (Vuelve a los exámenes.) Perdone. Si no hago algo con las manos, me caigo.']
  ]
},

beatriz: {
  ficha: 'Soltera, vive en el caserón familiar. Cuida de la madre, lleva sus cuentas y su medicación. Cocina para toda la familia desde que murió el padre.',
  coartada: 'Dice que el 31 de octubre asomó la cabeza en la 412, vio a su hermano dormido y se marchó enseguida.',
  saludo: [
    'INSP: ¿Beatriz Montero? Inspectora De la Peña.',
    '¡Ay, por fin! Pase, pase, que se está helando. ¿Ha comido? Tengo puchero.',
    'INSP: Gracias, pero vengo a trabajar.',
    'Pues trabaje sentada, mujer, que es lo mismo y se está mejor. Aquí nadie se va sin un plato.'
  ],
  saludoVuelta: [
    { si: 'beatriz_derrumbe', lineas: ['(No se levanta.) Ya no hay puchero, inspectora.', 'INSP: Ya no hace falta, Beatriz.'] },
    { si: 'beatriz_termo', lineas: ['¿Otra vez el termo? Ya le he dicho lo del caldo. Fue una bondad, no un delito.', 'INSP: De momento hablemos de las horas.'] },
    ['Pase, pase. Estoy con la plancha de mi madre, que sigue sin querer las batas del centro.', 'INSP: Qué paciencia.'],
    ['Inspectora, qué alegría y qué pena, las dos cosas. Siéntese.', 'INSP: Las dos cosas se llevan mucho últimamente.'],
    ['¿Quiere un café? ¿Una sopita? ¿Nada? Qué poquito come usted.', 'INSP: Como lo justo para estar de mal humor.']
  ],
  despedida: [
    { si: 'beatriz_derrumbe', lineas: ['INSP: Siéntese y espere al abogado, Beatriz.', '…'] },
    { si: 'beatriz_termo', lineas: ['INSP: No se vaya de viaje estos días.', '¿Yo? Si no he salido de esta casa en veinte años más que un mes de julio.'] },
    ['INSP: La dejo con su puchero.', 'Llévese un táper, haga el favor. Que la veo muy delgada.'],
    ['INSP: Volveré a molestarla.', 'Usted no molesta: usted trabaja. Que vuelva cuando quiera.'],
    ['INSP: Hasta mañana, Beatriz.', 'Vaya con Dios. Y abríguese, que esta ciudad es muy traicionera.']
  ],
  preguntas: [
    { id: 'be_hermano', tema: 'Gabriel', texto: 'Su hermano', si: null, da: [],
      respuesta: [
        'INSP: Hábleme de Gabriel.',
        'Un santo. Un santo con las manos sucias de grasa, pero un santo. Desde pequeñito arreglaba todo lo que se rompía en esta casa.',
        'INSP: ¿Se llevaban bien?',
        'Como dos gotas de agua. Yo cocinaba y él comía. Esa ha sido nuestra conversación cuarenta años.',
        '(Cuarenta años de conversación y ni una discusión. Qué familia tan rara.)'
      ],
      repetir: 'Mi hermano era un santo. Y yo, su cocinera. Esa era toda nuestra historia.' },
    { id: 'be_31', tema: 'El 31 de octubre', texto: 'Esa noche', si: null, da: ['beatriz_dice_pasillo'],
      respuesta: [
        'INSP: El jueves 31 fue usted al hospital.',
        'Un momentito nada más. Subí, lo vi dormido y me volví para no molestar.',
        'INSP: ¿No llegó a entrar?',
        'Asomé la cabeza. Como mucho dos minutos, inspectora. Con lo que cuesta aparcar ahí, casi no merecía la pena.',
        '(Dos minutos. Y firmó el registro como quien ficha.)'
      ],
      variantes: [{ si: 'beatriz_termo', da: ['beatriz_dice_pasillo'], respuesta: [
        'INSP: Volvamos al 31. ¿Qué me dijo usted la primera vez?',
        'Que asomé la cabeza. Bueno, y que le di un poco de caldo. Las dos cosas pueden ser.',
        'INSP: Las dos cosas no pueden ser, Beatriz. Una es de dos minutos y la otra, de media hora.',
        '(Se le ha endurecido la cara. Por fin se le ve otra, debajo.)'
      ] }],
      repetir: [
        { si: 'beatriz_termo', lineas: ['Subí, le di el caldo y me fui. Ya está. ¿Cuántas veces se lo tengo que contar?'] },
        ['Un momentito. Estaba dormido y me volví. No hay más que contar.']
      ] },
    { id: 'be_madre', tema: 'La familia', texto: 'Su madre', si: null, da: ['poder_beatriz'],
      respuesta: [
        'INSP: ¿Quién se ocupa de doña Amalia?',
        'Yo. Yo y nadie más. Tres años de poderes, de recetas, de pañales y de peleas con el banco.',
        'INSP: ¿Y su hermano?',
        'Mi hermano la quería muchísimo los domingos. De lunes a sábado la quería yo.',
        '(Primera grieta. Y qué bien la tenía tapada.)'
      ],
      repetir: 'De mi madre me ocupo yo. Con poderes y con las manos. Los domingos venía Gabriel a darle un beso.' },
    { id: 'be_casa', tema: 'La familia', texto: 'Esta casa', si: 'preg:beatriz.be_madre', da: [],
      respuesta: [
        'INSP: Es un caserón precioso. Y debe de costar una fortuna mantenerlo.',
        'Se come lo que no tengo. Pero esta casa es mi madre, mi padre y mi abuelo. Yo de aquí no me muevo.',
        'INSP: ¿Nunca han pensado en venderla?',
        'Hablar, se habla. Gabriel decía que esto era una ruina con balcón. Yo le decía que era nuestra ruina.',
        'INSP: ¿Y él quería vender?',
        'Él quería muchas cosas. Pero las casas no se venden solas, y menos cuando hay que firmar entre dos.'
      ],
      repetir: 'De aquí no me muevo, inspectora. Aunque se caiga conmigo dentro.' },
    { id: 'be_enfermedad', tema: 'Gabriel', texto: 'Cómo lo cuidó', si: 'preg:beatriz.be_hermano', da: ['beatriz_sola_agosto'],
      respuesta: [
        'INSP: Durante su enfermedad, ¿quién le llevaba la comida?',
        'Yo, claro. Nuria con el colegio y los nervios no daba abasto. Y en agosto, la pobre se fue a Vigo con su madre.',
        'INSP: ¿Y en agosto quién le daba de comer a Gabriel?',
        'Yo. Puchero y caldo todos los días, tres semanas. Subiendo esa cuesta con la fiambrera. Que nadie me lo ha agradecido, por cierto.',
        '(Agosto. El mes de las subidas grandes. Y ella sola, con la cuchara.)'
      ],
      repetir: 'En agosto le subí la comida todos los días. Sola. Tres semanas de cuesta y fiambrera.' },
    { id: 'be_julio', tema: 'La familia', texto: 'El Camino', si: 'credencial', da: ['beatriz_camino'],
      respuesta: [
        'INSP: El marco del salón. ¿Hizo usted el Camino?',
        'Entero y andando. Del uno al treinta de julio. El único mes de mi vida que he sido libre.',
        'INSP: ¿Y su hermano, mientras tanto?',
        'Estuvo estupendamente. Fíjese si estuvo bien ese mes que yo decía: «Ves, Gabriel, lo que te hacía falta era que te dejara en paz».',
        '(Qué frase. Es casi la verdad dicha del revés.)'
      ],
      repetir: 'Julio entero en el Camino, sellando cada día. Y mi hermano, mientras, tan tranquilo.' },
    { id: 'be_dinero', tema: 'El dinero', texto: 'El dinero de mamá', si: 'dinero_falta', da: [],
      respuesta: [
        'INSP: Beatriz, de la cuenta de su madre faltan ochenta y seis mil euros.',
        '(Se le va la sonrisa.) Faltan, no. Se han gastado. Que no es lo mismo.',
        'INSP: ¿En qué?',
        'En la residencia, en el podólogo, en el tejado, en la caldera, en las batas que no le gustan y en mil cosas que nadie ve.',
        'INSP: Ochenta y seis mil euros en efectivo, sin un papel.',
        'Yo de papeles no entiendo. Yo entiendo de ir y venir. Y he ido y venido mucho, inspectora.'
      ],
      repetir: 'Ese dinero se ha gastado en ella. Y no pienso pedir perdón por cuidar a mi madre.' },
    { id: 'be_burofax', tema: 'El dinero', texto: 'El burofax', si: 'ultimatum', da: [],
      respuesta: [
        'INSP: Su hermano le mandó un burofax. «O me lo explicas, o voy al juez».',
        'Cosas de Gabriel. Se ponía solemne y luego se le pasaba.',
        'INSP: Un burofax no es ponerse solemne. Es dejar constancia.',
        'Se lo mandó en marzo y en abril ya venía a comer los domingos. ¿Le parece eso un pleito?',
        'INSP: Me parece una tregua.',
        '(Dobla una servilleta que ya estaba doblada.) Era mi hermano. Nos peleábamos como se pelean los hermanos.'
      ],
      repetir: 'Ese papel es de marzo. En abril ya comíamos juntos. Las cosas de familia se arreglan en la mesa.' },
    { id: 'be_sotano', tema: 'La casa', texto: 'La droguería', si: 'matarratas_casa', da: [],
      respuesta: [
        'INSP: Abajo está la droguería de su abuelo, tal cual.',
        'Tal cual la dejó. Ahí no baja nadie desde hace años. Solo yo, a por la escalera o los cables.',
        'INSP: ¿Nadie tiene llave?',
        'El candado lo abre mi madre y lo abro yo. Nuria no ha bajado en su vida: le dan asco las arañas.',
        '(Acaba de cerrarse la puerta ella sola. Y encima la ha cerrado con llave.)'
      ],
      repetir: 'Al sótano bajo yo. Mi madre tiene la llave y yo tengo las piernas. Ahí no entra nadie más.' }
  ],
  alMostrar: {
    registro_visitas: { da: ['beatriz_termo'], desmiente: 'be_31',
      respuesta: [
        'INSP: El registro de la planta, Beatriz. Entró a las 19:30 y salió a las 20:05.',
        '(Lo mira mucho rato.) Pues entonces sería media hora. Una no mira el reloj cuando va a ver a su hermano.',
        'INSP: Usted me dijo dos minutos.',
        'Es que… está bien. Estuve con él. Le llevé caldo en el termo, que no cenaba nada, pobre mío. ¿Es eso un crimen?',
        'INSP: Depende mucho del caldo.'
      ],
      variantes: [{ si: 'beatriz_termo', respuesta: [
        'INSP: Media hora larga, según el registro.',
        'Ya se lo he dicho: estuve, le di el caldo y me fui. No lo voy a negar dos veces.',
        '(Negarlo no. Contarlo distinto cada vez, sí.)'
      ], da: [] }] },
    termo: { da: ['beatriz_termo'], desmiente: 'be_31',
      respuesta: [
        'INSP: ¿Conoce este termo?',
        'Claro, es el de mi hermano. Se lo llené mil veces.',
        'INSP: ¿También el 31 por la noche?',
        '(Pausa.) También. Le subí caldo de gallina. Me dijo que era lo único que le entraba. ¿Qué iba a hacer, dejarlo sin cenar?',
        'INSP: Antes me dijo que no llegó a entrar.',
        'Dije un momentito. Darle un caldo es un momentito, inspectora.'
      ],
      variantes: [{ si: 'talio_termo', da: ['beatriz_termo'], desmiente: 'be_31', respuesta: [
        'INSP: En la goma de este termo hay talio y restos de caldo de gallina.',
        '(Se limpia las manos en el delantal, despacio.) Pues alguien le echaría algo. Ese termo lo tocaba todo el mundo.',
        'INSP: Pero el caldo lo hacía una sola persona.',
        'Y la que lo hacía se lo comía también, no se crea. ¿Quiere que me analice a mí?',
        '(Bien jugado. Si se envenena en pequeñas dosis, sale limpia. Pero no se ha ofrecido a dar un pelo.)'
      ] }] },
    grafica: { da: [],
      respuesta: [
        'INSP: Esto es el pelo de su hermano. Cada pico, una vez que lo envenenaron.',
        '(Se santigua.) Jesús. ¿Y eso se ve en un pelo?',
        'INSP: Se ve. Y también se ven los meses en blanco. Julio, por ejemplo.',
        'Pues en julio yo andaba por Navarra. Ahí sí que no me puede usted poner.',
        '(Lo ha dicho demasiado rápido para no haberlo pensado antes.)'
      ],
      variantes: [{ si: 'beatriz_camino', respuesta: [
        'INSP: Fíjese: julio en blanco, agosto arriba del todo. Usted en el Camino y usted con la fiambrera.',
        'Eso es una casualidad de calendario.',
        'INSP: Llevo treinta años de casualidades. Esta tiene mucha letra.',
        '(Por primera vez no me ofrece nada de comer.)'
      ], da: [] }] },
    extractos: { da: [],
      respuesta: [
        'INSP: Las cuentas de su madre, marcadas a lápiz por Gabriel.',
        '¿De dónde ha sacado eso? Eso estaba en mi casa… digo, en casa de mi madre.',
        'INSP: Estaba en una caja de galletas. Su madre me la dio sin que se la pidiera.',
        'Mi madre regala hasta las fotos. No está para administrar nada, ya se lo digo yo.',
        '(Qué curioso: está muy bien para jugar al tute y muy mal para firmar.)'
      ] },
    testamento: { da: [],
      respuesta: [
        'INSP: El testamento de su madre. Si un hermano muere sin hijos, el otro se lleva todo.',
        'Eso lo hizo mi madre hace años. Yo ni estaba delante.',
        'INSP: Con la oferta del hotel sobre la mesa, eso es un millón doscientos mil euros.',
        'Yo no vendo esta casa, inspectora. Se lo he dicho antes.',
        'INSP: Me lo ha dicho. Pero ahora puede venderla usted sola.'
      ] },
    burofax: { da: [],
      respuesta: [
        'INSP: Reconoce esta carta, supongo.',
        '(La aparta con dos dedos.) Un papelucho de abogado para asustar a su hermana. Eso es lo que es.',
        'INSP: ¿Y la asustó?',
        'A mí lo que me dolió fue que no viniera a preguntármelo a la cara. Teníamos una mesa para eso.'
      ] },
    hilo: { da: [],
      respuesta: [
        'INSP: Esta hebra estaba enganchada en el armario del sótano.',
        'Será de alguna manta vieja. Ahí abajo hay lana de tres generaciones.',
        'INSP: Es granate, de lana tejida a mano.',
        'Como medio pueblo, inspectora.'
      ],
      variantes: [{ si: 'fibra_beatriz', respuesta: [
        'INSP: Es de su poncho. El que se compró en Santiago este verano.',
        'Pues bajaría con el poncho puesto. Hace un frío ahí abajo que pela.',
        'INSP: Bajó con el poncho puesto al estante donde faltaba una lata.',
        '(Silencio. Y la mano quieta encima del delantal.)'
      ], da: [] }] },
    hueco: { da: [],
      respuesta: [
        'INSP: Hay un hueco sin polvo en el estante. Falta una lata.',
        'Habrá sido mi madre, que también baja.',
        'INSP: Su madre va en silla de ruedas desde hace dos años.',
        'Pues entonces no sé qué decirle.'
      ] },
    libro_drogueria: { da: [],
      respuesta: [
        'INSP: El libro del abuelo. Dice que quedó una lata de raticida con talio.',
        'Mi abuelo vendía de todo. Entonces se vendían cosas que hoy espantan.',
        'INSP: Y esa lata se quedó en el estante cuarto.',
        'Si usted lo dice. Yo de ese libro solo he leído la letra, que era preciosa.'
      ] },
    lata: { da: ['beatriz_derrumbe'],
      respuesta: [
        'INSP: Esta lata estaba en la caja que donaron al museo la mañana del entierro.',
        '(La mira sin tocarla.) Pues alguien la metió ahí. Yo metí latas a montones, sin mirarlas.',
        'INSP: Esta llevaba cinta adhesiva nueva.',
        'Qué quiere que le diga.'
      ],
      variantes: [{ si: 'huella_beatriz', da: ['beatriz_derrumbe'], respuesta: [
        'INSP: Dentro hay talio con harina y tinte azul: lo mismo que mató a su hermano. Y en la cinta está su huella.',
        '…',
        'INSP: La cinta es de este año, Beatriz. No vale lo de «jugaba ahí de niña».',
        '(Se quita el delantal. Lo dobla. Lo deja en el respaldo.) Yo lo cuidé. Cuarenta años cuidando a todos.',
        'INSP: Y la última noche le llevó caldo.',
        'No voy a decir nada más. Quiero un abogado. Y apague eso, por favor.'
      ] }] },
    credencial: { da: ['beatriz_camino'],
      respuesta: [
        'INSP: Qué bonita, la credencial.',
        'Un sello por día. Ochocientos kilómetros, inspectora. Sola.',
        'INSP: Y volvió con un poncho.',
        'Volví con el poncho, con dos ampollas y con ganas de que alguien me preguntara qué tal. Nadie me preguntó.'
      ] },
    gotas: { da: ['celso_beatriz'],
      respuesta: [
        'INSP: ¿Estas gotas se las dio usted?',
        'Se las llevé yo, sí, y se las pagué yo. A don Celso lo conoce media Cuenca.',
        'INSP: ¿Y funcionaban?',
        'A ratos. Cuando yo le llevaba las gotas y el caldo, el pobre mejoraba unos días. Luego otra vez para abajo.',
        '(Claro que mejoraba. Cuando el veneno para, el cuerpo levanta. Y ella estaba allí para verlo.)'
      ] },
    certificado: { da: [],
      respuesta: [
        'INSP: El certificado de su hermano. Muerte natural.',
        'Eso dijo el médico. Yo firmé lo que me pusieron delante y me fui a encargar las flores.',
        'INSP: Todo muy deprisa.',
        'Es que en esta familia, cuando hay que hacer algo, lo hago yo. Y lo hago rápido.'
      ] },
    poliza: { da: [], respuesta: [
      'INSP: El seguro de vida de su hermano.',
      'Eso es cosa de Nuria y del banco. En mi casa nunca hemos tenido seguros: para qué, si no tenemos nada.',
      'INSP: Doscientos cincuenta mil euros.',
      'Para el banco, me imagino. Los bancos siempre cobran los primeros.'
    ] },
    cepillo: { da: [], respuesta: [
      'INSP: El cepillo de Nuria. Ella también perdía pelo.',
      'La pobre, de los nervios. Yo le decía: «Come algo, hija, que te vas a quedar en nada».',
      'INSP: ¿Y comía?',
      'Conmigo, poco. Siempre andaba con prisa.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'A mí los papeles me dicen poco. Yo soy más de ollas.'],
    ['INSP: Mire esto, por favor.', '(Lo mira por encima.) Ni idea, hija. ¿Seguro que no quiere un café?'],
    ['INSP: ¿Y esto?', 'Nada de nada. Pregúntele a Nuria, que es la que lee.']
  ]
},

damian: {
  ficha: 'Químico de la antigua fábrica de lentes, ahora jefe técnico del futuro museo. Veintiséis años en la casa. Lo sabe todo de los vidrios y nada de la gente.',
  coartada: 'Dice que el 31 fue al hospital a pedirle a Gabriel que retirara la denuncia y que no llegó a entrar en la habitación.',
  saludo: [
    'INSP: Don Damián Urrutia, supongo. Inspectora De la Peña.',
    'Si viene por lo de la denuncia, le adelanto que está todo regularizado y documentado.',
    'INSP: Vengo por un muerto, no por un archivador.',
    '(Se ajusta las gafas.) Ya. Perdone. Es que llevo diez meses contestando por escrito.'
  ],
  saludoVuelta: [
    { si: 'damian_residuos', lineas: ['¿Ha visto ya el albarán? Tres firmas y un pesaje.', 'INSP: Lo he visto. Y me ha dado hasta pena.', 'A mí me ha dado la vida.'] },
    { si: 'falta_talio', lineas: ['Me dicen que ha estado usted en el almacén.', 'INSP: Y en su libro de registro.', 'Pues entonces ya sabrá que firmo todo lo que toco. Eso debería contar a mi favor.'] },
    ['Inspectora. Si me hace el favor, no toque las máquinas: están calibradas.', 'INSP: Descuide. Soy de las que miran con las manos atrás.'],
    ['Otra vez por aquí. ¿Le explico algo del proceso de pulido?', 'INSP: Mejor del proceso de guardar venenos.'],
    ['Estoy a su disposición, con un límite: a las dos paro a comer.', 'INSP: Qué suerte. Yo paré a comer en 1998.']
  ],
  despedida: [
    ['INSP: Ya le llamaré.', 'Por escrito, si puede ser. Me organizo mejor.'],
    ['INSP: No se me vaya de la ciudad.', 'Llevo veintiséis años sin irme. No voy a empezar ahora.'],
    ['INSP: Gracias por el rato.', 'A mandar. Y de verdad que lo de Gabriel lo siento. Era el único que entendía las máquinas.']
  ],
  preguntas: [
    { id: 'da_denuncia', tema: 'La denuncia', texto: 'La denuncia de Gabriel', si: null, da: ['damian_motivo'],
      respuesta: [
        'INSP: Gabriel lo denunció a usted en febrero.',
        'Denunció una situación, no a mí. Que el almacén de reactivos estaba sin candado, y era verdad.',
        'INSP: Usted era el responsable.',
        'Era. Y el expediente seguía abierto: vista el 12 de noviembre. Si me lo preguntan así, parece que yo ganaba algo con su muerte.',
        'INSP: Justo así se lo estoy preguntando.',
        'Pues no: muerto él, el expediente sigue. Los papeles no se mueren, inspectora. Esa es su gracia y su desgracia.'
      ],
      repetir: 'Denunció el almacén sin candado. Y tenía razón. La vista era el 12 de noviembre, y sigue en pie.' },
    { id: 'da_31', tema: 'El 31 de octubre', texto: 'Su visita', si: null, da: ['damian_pasillo'],
      respuesta: [
        'INSP: El 31 estuvo usted en el hospital. Un cuarto de hora.',
        'Quince minutos exactos. Fui a pedirle que retirara la denuncia por las buenas. Reconozco que fue de mal gusto.',
        'INSP: ¿Entró en la habitación?',
        'Ni un paso. Nos pusimos a discutir desde la puerta y vino una auxiliar a mandarnos callar. Me fui con la cara ardiendo.',
        '(Quince minutos y testigo. Es la coartada más fea y más sólida del día.)'
      ],
      repetir: 'Quince minutos, en la puerta, discutiendo, y con una auxiliar echándome la bronca. No es un buen recuerdo.' },
    { id: 'da_talio', tema: 'El talio', texto: '¿Para qué hay talio aquí?', si: 'analitica', da: [],
      respuesta: [
        'INSP: Explíqueme qué pinta el talio en una fábrica de lentes.',
        'Se usaba para vidrios de altísimo índice de refracción, los de los aparatos ópticos buenos. Se dejó de usar en los años setenta.',
        'INSP: ¿Y lo guardaban igual?',
        'Aquí no se tiraba nada. Hay frascos de cosas que hoy no se pueden ni nombrar. Por eso quise inventariarlo todo.',
        'INSP: ¿Antes o después de la denuncia?',
        '(Pausa.) Después. Lo reconozco. A veces hace falta que a uno lo denuncien.'
      ],
      repetir: 'Talio para vidrios ópticos de alto índice. Cosa de los años sesenta. Y aquí nunca se tiró nada.' },
    { id: 'da_armario', tema: 'El talio', texto: 'El armario sin candado', si: 'analitica', da: ['damian_candado'],
      respuesta: [
        'INSP: O sea, que cualquiera podía coger talio de ese armario.',
        'Cualquiera que entrara en la nave. Operarios, de mantenimiento, visitas del ayuntamiento, voluntarios del museo…',
        'INSP: ¿Visitas?',
        'En primavera hicimos jornadas de puertas abiertas para buscar donaciones. Pasaron por aquí ciento y pico personas con sus abuelas.',
        'INSP: ¿Y luego?',
        'Luego puse candado, hice inventario y mandé a destruir lo peligroso. Tarde, pero lo hice.'
      ],
      repetir: 'Estuvo sin candado años. Hasta jornadas de puertas abiertas hicimos. Después puse candado e inventario.' },
    { id: 'da_frasco', tema: 'El talio', texto: 'El medio frasco', si: 'falta_talio', da: [],
      respuesta: [
        'INSP: En el libro falta medio frasco de talio. Sale en febrero, con su firma.',
        'Correcto. Y hay albarán de retirada de residuos con tres firmas: la empresa, el peso y yo.',
        'INSP: ¿Dónde está ese albarán?',
        'En la garita, con todo. Fermín guarda hasta los papeles del carbón de 1989. Dígale que le enseñe el archivador de febrero.',
        '(Si el papel existe, se le cae el móvil. Y lo está deseando.)'
      ],
      variantes: [{ si: 'damian_residuos', da: [], respuesta: [
        'INSP: He visto el albarán. Su medio frasco acabó destruido.',
        'Gracias. Llevo diez meses durmiendo mal por ese medio frasco.',
        'INSP: Duerma usted bien. Pero no se confíe: el talio sigue en esta historia.',
        'Ya. Solo que no es el mío. Qué consuelo más raro.'
      ] }],
      repetir: 'Medio frasco a destruir, con albarán y tres firmas. Está en la garita, con Fermín.' },
    { id: 'da_gabriel', tema: 'Gabriel', texto: 'Cómo lo veía', si: 'preg:damian.da_denuncia', da: [],
      respuesta: [
        'INSP: ¿Qué clase de compañero era Gabriel?',
        'Insoportable y necesario. Lo arreglaba todo y lo contaba todo. Un hombre sin filtro, lo cual en una fábrica vieja es un problema.',
        'INSP: ¿Se llevaban mal?',
        'Nos llevábamos como se lleva el agua con el aceite cuando están en el mismo frasco: ahí, encima el uno del otro.',
        '(Qué manera tan química de decir que se odiaban un poco.)'
      ],
      repetir: 'Insoportable y necesario. Y el mejor par de manos que ha pisado esta nave.' },
    { id: 'da_sintomas', tema: 'Gabriel', texto: 'Su enfermedad', si: 'sintomas', da: [],
      respuesta: [
        'INSP: Usted es químico. Un hombre pierde el pelo, le arden los pies y nadie sabe qué tiene. ¿No se le ocurrió nada?',
        '(Se quita las gafas.) Sí. Se me ocurrió. En junio le dije que se hiciera un análisis de metales pesados.',
        'INSP: ¿Y?',
        'Me dijo que ya le habían mirado de todo. Y yo no insistí, porque estábamos peleados por la denuncia. Eso es lo que no me quito de encima.',
        'INSP: ¿Lo dijo usted a alguien más?',
        'A su hermana, en la puerta de la iglesia. Me dio las gracias y me dijo que no lo marease más con ideas raras.'
      ],
      repetir: 'En junio le dije que se mirara los metales pesados. No insistí. Con eso tengo para una buena temporada.' }
  ],
  alMostrar: {
    denuncia: { da: ['damian_motivo'], respuesta: [
      'INSP: Su denuncia. Con fotos.',
      'Las fotos las hizo él, con esa cámara suya. No se puede negar que tenía buen ojo.',
      'INSP: Y mala letra.',
      'Horrorosa. Pero los hechos eran ciertos, inspectora. Yo nunca he dicho lo contrario.'
    ] },
    libro_reactivos: { da: ['falta_talio'], respuesta: [
      'INSP: Su firma, febrero, medio frasco de talio.',
      'Mi firma, sí. Y el destino en blanco, que es lo que le llama la atención.',
      'INSP: Me llama mucho.',
      'En la casilla del destino se pone el número de albarán, y el albarán no me llegó hasta tres días después. Por eso está vacía.'
    ] },
    albaran: { da: [], respuesta: [
      'INSP: Aquí está su albarán.',
      '(Lo coge con las dos manos.) Gracias a Dios. ¿Ve el pesaje? Cuadra al gramo con lo que falta del frasco.',
      'INSP: Lo veo.',
      'Pues entonces, inspectora, el talio de Gabriel no salió de aquí. Y eso lo dice el papel, no yo.'
    ] },
    frasco: { da: [], respuesta: [
      'INSP: Este frasco lo he precintado yo.',
      'Hace bien. Es el resto del lote. Lacrado desde febrero y con el peso anotado.',
      'INSP: Lo va a pesar mi compañera.',
      'Que lo pese. Y si falta un gramo, me lo pone usted en la cara y yo me callo.'
    ], variantes: [{ si: 'talio_distinto', da: [], respuesta: [
      'INSP: Su talio es purísimo. El de Gabriel venía con harina y tinte azul.',
      '(Levanta las cejas.) ¿Harina y tinte? Eso es un matarratas de los antiguos. De los de droguería de pueblo.',
      'INSP: Eso dice mi compañera.',
      'Pues su compañera y yo coincidimos: eso no se fabrica desde los años setenta. Búsquelo en una casa, no en una fábrica.'
    ] }] },
    grafica: { da: [], respuesta: [
      'INSP: El pelo de Gabriel, mes a mes.',
      'Qué maravilla. Perdone: es que es una técnica preciosa. Esto es un registro, como el de un sismógrafo.',
      'INSP: Fíjese en agosto.',
      'En agosto esta fábrica estaba cerrada con cadena. Mírelo en el cuadrante del tablón: no entró nadie en todo el mes.'
    ] },
    cuadrante: { da: ['fabrica_agosto'], respuesta: [
      'INSP: El cuadrante. Agosto, cerrado.',
      'Cerrado y precintado por el ayuntamiento, que no se fía ni de su sombra.',
      'INSP: Y en julio, usted y Gabriel, todos los días.',
      'Todos. Y en julio el hombre estuvo estupendamente, mire usted qué cosas.'
    ] },
    registro_visitas: { da: ['damian_visita'], respuesta: [
      'INSP: Aquí está su firma: 17:05 a 17:20.',
      'Quince minutos. Los peores quince minutos de mi carrera.',
      'INSP: ¿Se arrepiente?',
      'Me arrepiento de haber ido a pedirle un favor a un hombre que se estaba muriendo. Lo demás ya lo juzgará quien tenga que juzgarlo.'
    ] },
    lata: { da: [], respuesta: [
      'INSP: ¿Había visto esta lata?',
      '«El Sereno». Dios santo, de eso había en todas las casas. Talio con harina y colorante, para que se viera si alguien lo mezclaba con comida.',
      'INSP: ¿Se veía?',
      'En un puré claro, sí. En un caldo oscuro con fideos, ni Dios lo nota.'
    ] },
    termo: { da: [], respuesta: [
      'INSP: ¿Conoce este termo?',
      'Como si fuera mío. Se lo traía lleno cada mañana y lo dejaba encima de la pulidora. Se lo tenía prohibido y le daba igual.',
      'INSP: ¿Alguna vez bebió usted de él?',
      'Una vez. Café con sal, de broma. Me lo tomé entero por no darle el gusto.'
    ] },
    gotas: { da: [], respuesta: [
      'INSP: Esto se lo daban para curarse.',
      '(Lee la etiqueta.) «Limpia lo que la medicina no ve». Qué frase más bien elegida para no decir nada.',
      'INSP: ¿Le dijo usted algo?',
      'Le dije que se lo diera al geranio. Y él me contestó que el geranio ya estaba mejor.'
    ] },
    analitica: { da: ['talio'], respuesta: [
      'INSP: Talio. Esto es lo que tenía Gabriel.',
      '(Se queda callado un buen rato.) Talio. En junio se lo dije. Se lo dije, inspectora.',
      'INSP: Lo sé. Y no fue usted el que no insistió lo suficiente: fuimos todos.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le suena?', 'No me consta. Y si no me consta, no opino.'],
    ['INSP: Écheme una mano.', 'Si me dice qué compuesto busca, se la echo. De personas no entiendo.'],
    ['INSP: ¿Y esto?', 'Ni idea. Yo trabajo con lo que se puede pesar.']
  ]
},

celso: {
  ficha: 'Vende «Elixir Bermejo» en una consulta sin placa. Sin formación sanitaria, sin facturas y con mucha clientela. Hace diez años vendía colchones.',
  coartada: 'Dice que el 31 estuvo en su consulta hasta las nueve. No tiene quien lo confirme, salvo su libro de citas, escrito por él.',
  saludo: [
    'INSP: Siéntese, señor Bermejo. Soy la inspectora De la Peña.',
    'Celso, por favor. Los apellidos pesan mucho. (Mira alrededor.) Esta sala tiene una energía muy densa, ¿lo nota?',
    'INSP: Lo noto todos los días de ocho a tres.',
    'Pues debería usted ventilar más. Lo digo con cariño.'
  ],
  saludoVuelta: [
    { si: 'gotas_limpias', lineas: ['¿Ya le han dicho que mis gotas son puras?', 'INSP: Me han dicho que son agua, manzanilla y anís.', 'Pureza, inspectora. Eso es lo que le estoy diciendo.'] },
    ['Inspectora. Hoy la veo con mejor color.', 'INSP: Hoy he dormido cuatro horas. Será eso.'],
    ['Aquí sigo, a su disposición. ¿Un poco de agua? Traigo la mía.', 'INSP: No, gracias. Ya bebo del grifo, como los mortales.'],
    ['¿Seguimos? Es que a las seis tengo una limpieza de aura.', 'INSP: Pues llegará con el aura tal cual.']
  ],
  despedida: [
    ['INSP: Puede irse. De momento.', 'Gracias. Le dejo mi tarjeta por si cambia de opinión sobre el agua.'],
    ['INSP: Hemos terminado.', 'Qué alivio. Me quedo preocupado por usted, eso sí.'],
    ['INSP: No se aleje mucho, Celso.', 'Yo nunca me alejo. Yo fluyo cerca.']
  ],
  preguntas: [
    { id: 'ce_gotas', tema: 'Las gotas', texto: '¿Qué llevan sus gotas?', si: null, da: ['celso_estafa'],
      respuesta: [
        'INSP: ¿Qué lleva exactamente el Elixir Bermejo?',
        'Agua madre, esencia de plantas y una intención. La intención es lo que más cuesta.',
        'INSP: Treinta euros el frasco. ¿Con factura?',
        'Es una aportación voluntaria. Yo no vendo: yo acompaño.',
        'INSP: Acompaña usted a treinta euros la media hora. Y sin un solo papel.',
        '(Se le ha ido el aura al suelo.)'
      ],
      repetir: 'Agua madre, plantas e intención. Y una aportación voluntaria de treinta euros, que no es lo mismo que vender.' },
    { id: 'ce_gabriel', tema: 'Gabriel', texto: 'Su cliente', si: null, da: ['celso_beatriz'],
      respuesta: [
        'INSP: ¿Cómo llegó Gabriel Montero a su consulta?',
        'Lo trajo su hermana. Una mujer con una energía arrolladora, por cierto. Ella pagaba y ella pedía las citas.',
        'INSP: ¿Él quería venir?',
        'Él venía por no discutir. Se sentaba ahí con cara de ingeniero y me preguntaba la composición. Yo le hablaba de equilibrio.',
        'INSP: Y él de química.',
        'Y él de química. Nos llevábamos regular, se lo confieso.'
      ],
      repetir: 'Lo traía su hermana, que pagaba y pedía las citas. Él venía por no discutir con ella.' },
    { id: 'ce_31', tema: 'El 31 de octubre', texto: 'Dónde estuvo', si: 'preg:celso.ce_gabriel', da: [],
      respuesta: [
        'INSP: ¿Dónde estaba usted el 31 por la tarde?',
        'En mi consulta, con pacientes hasta las nueve. Lo tengo en mi libro de citas.',
        'INSP: Un libro que escribe usted.',
        'Como todos los libros, inspectora.',
        'INSP: ¿Entró usted en el hospital esos días?',
        'Jamás. A mí los hospitales me bloquean el plexo. Y además no me dejan pasar, que es más práctico.'
      ],
      repetir: 'En mi consulta hasta las nueve. Lo pone mi libro de citas, que es lo único que tengo.' },
    { id: 'ce_mejoria', tema: 'Gabriel', texto: 'Las mejorías', si: 'curva', da: [],
      respuesta: [
        'INSP: Usted lo vio durante meses. ¿Mejoraba?',
        'A rachas. Y eso me daba a mí mucha fuerza, no se lo voy a negar. Venía amarillo y a los diez días estaba rosado.',
        'INSP: ¿Y luego volvía a caer?',
        'Siempre. Yo lo achacaba a que no era constante con las gotas.',
        'INSP: ¿Y si no era por las gotas?',
        '(Se queda quieto por primera vez.) Entonces alguien se lo hacía por tandas. Y yo me llevaba el mérito de los descansos. Qué horror.'
      ],
      repetir: 'Mejoraba a rachas y volvía a caer. Yo creía que era mérito mío. Ahora me suena a otra cosa.' },
    { id: 'ce_beatriz', tema: 'La familia', texto: 'La hermana', si: 'preg:celso.ce_gabriel', da: [],
      respuesta: [
        'INSP: Hábleme de Beatriz.',
        'Una santa agotada. De esas que se sacrifican tanto que acaban pasando factura, y no en papel.',
        'INSP: ¿Le contaba cosas?',
        'Todo. Que si nadie la ayuda, que si la cuñada no vale, que si su hermano solo aparece a firmar papeles.',
        'INSP: ¿Habló alguna vez de dinero?',
        'Una vez me dijo: «Yo he dado por esta familia hasta la vida, y encima me piden cuentas». Lo apunté porque me pareció muy intenso.'
      ],
      repetir: 'Una santa agotada que me contaba sus penas. Y decía que encima le pedían cuentas.' },
    { id: 'ce_licencia', tema: 'Las gotas', texto: 'Su titulación', si: 'preg:celso.ce_gotas', da: [],
      respuesta: [
        'INSP: ¿Qué ha estudiado usted, Celso?',
        'La vida, inspectora.',
        'INSP: La vida no da título.',
        'Hice un curso de biorritmos en Alicante. Y antes vendía colchones, que también es cuidar el descanso.',
        '(Lo de los colchones lo ha dicho él solo. Hay gente que se detiene sola.)'
      ],
      repetir: 'Un curso de biorritmos en Alicante. Y mucha escuela de la vida, que no la dan en ningún sitio.' }
  ],
  alMostrar: {
    gotas: { da: ['celso_estafa'], respuesta: [
      'INSP: Su elixir.',
      'Lote de primavera. Un gran lote, ese.',
      'INSP: Me lo voy a llevar al laboratorio.',
      'Llévenselo. Lo único que van a encontrar es amor y un poquito de manzanilla.'
    ], variantes: [{ si: 'gotas_limpias', da: [], respuesta: [
      'INSP: Agua, manzanilla y un chorro de anís. Treinta euros.',
      '¿Lo ve? Inofensivo.',
      'INSP: Inofensivo y carísimo. Eso tiene otro nombre y lo vamos a escribir con todas sus letras.',
      '(Por fin se le ocurre algo que no es un chakra: un abogado.)'
    ] }] },
    analitica: { da: [], respuesta: [
      'INSP: A Gabriel lo envenenaron con talio.',
      '(Se pone blanco.) ¿Talio? ¿Eso es un metal?',
      'INSP: Eso es un metal.',
      'Yo con metales no trabajo. Yo trabajo con plantas y con energía. ¡Y con agua del grifo filtrada!'
    ] },
    grafica: { da: [], respuesta: [
      'INSP: Mire: cada pico es una dosis.',
      'Qué barbaridad. Parece el gráfico de mis ingresos, pero al revés.',
      'INSP: Fíjese en los meses buenos. Los que usted se apuntaba.',
      'Ya. (Mira al suelo.) Ya lo veo.'
    ] },
    lata: { da: [], respuesta: [
      'INSP: ¿Esto le suena?',
      'Mi abuela tenía una igual encima del horno. Daba mucho respeto.',
      'INSP: Pues ya ve de qué servía el respeto.'
    ] },
    termo: { da: [], respuesta: [
      'INSP: ¿Vio alguna vez este termo?',
      'Mil veces. Venía con el termo a la consulta y bebía mientras hablábamos. Yo le decía que tomara las cosas frías, que el calor altera.',
      'INSP: Por una vez, casi acierta.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'A mí me dice mucho, pero no de lo que usted quiere.'],
    ['INSP: Mírelo bien.', 'Lo miro. Y le digo con el corazón que no sé qué es.'],
    ['INSP: ¿Y esto?', 'Nada. Energéticamente, nada.']
  ]
},

gabriel: {
  ficha: 'Técnico de mantenimiento de la Fábrica de Óptica y restaurador de máquinas antiguas. Casado con Nuria, sin hijos. Enfermó en marzo y murió el 4 de noviembre, a los 41 años.',
  coartada: null, preguntas: [], alMostrar: {}, neutras: []
},

lola: {
  ficha: 'Policía judicial, tres años en la comisaría de Cuenca. Ha instruido ella sola el papeleo de la exhumación en cuarenta y ocho horas.',
  coartada: null,
  saludo: [
    'INSP: Buenos días, Prieto. Qué hora tan fea para un cementerio.',
    'Todas lo son, inspectora. Tiene el café en el coche y el certificado en el banco de piedra.',
    'INSP: Empezamos bien.',
    'Empezamos tarde. Dos semanas tarde, para ser exactos.'
  ],
  saludoVuelta: [
    { si: 'beatriz_derrumbe', lineas: ['¿Pido el coche, inspectora?', 'INSP: Pídalo. Y que venga el juez sin prisa, que hoy no se escapa nadie.'] },
    ['Inspectora. Todo en orden por aquí.', 'INSP: Pues aproveche y descanse, que esto va para largo.'],
    ['¿Necesita algo del juzgado? Voy y vengo.', 'INSP: Necesito que no llueva. A ver qué puede hacer.'],
    ['Dígame.', 'INSP: Qué gusto da la gente que dice «dígame» y se calla.']
  ],
  despedida: [
    ['INSP: Siga con los papeles, Prieto.', 'A la orden.'],
    ['INSP: Gracias por el café.', 'Estaba frío. No me dé las gracias por eso.'],
    ['INSP: Nos vemos en comisaría.', 'Allí estaré. Antes que usted, seguramente.']
  ],
  preguntas: [
    { id: 'lo_que', tema: 'El caso', texto: '¿Qué tenemos?', si: null, da: ['aviso'],
      respuesta: [
        'INSP: Cuénteme por qué estamos desenterrando a un hombre con esta lluvia.',
        'Gabriel Montero, 41 años, murió el 4 de noviembre tras ocho meses de enfermedad. Lo enterraron al día siguiente.',
        'INSP: ¿Y el problema?',
        'La doctora Blasco le pidió en vida un análisis de metales. El resultado llegó diez días después del entierro. Nos llamó ella misma.',
        'INSP: ¿Qué decía el resultado?',
        'Lo está esperando usted en el hospital, inspectora. Yo solo sé que la doctora vino andando bajo la lluvia a traerlo.'
      ],
      repetir: 'Gabriel Montero, 41 años. La doctora Blasco pidió metales en vida y el resultado llegó diez días después del entierro.' },
    { id: 'lo_quien', tema: 'La gente', texto: '¿Quién hay en la familia?', si: null, da: [],
      respuesta: [
        'INSP: ¿Con quién me voy a encontrar?',
        'La viuda, Nuria Salcedo, maestra. La hermana, Beatriz Montero, que vive en el caserón de la plaza con la madre en una residencia.',
        'INSP: ¿Alguien más?',
        'El químico de la fábrica, Damián Urrutia, al que el muerto había denunciado. Y un curandero que le vendía gotas: ese está citado en comisaría.',
        'INSP: Vaya ramillete.',
        'Y todos viven a cinco minutos andando. Esto es Cuenca, inspectora: aquí nadie está lejos de nada.'
      ],
      repetir: 'La viuda, la hermana, la madre en la residencia, el químico denunciado y un curandero citado en comisaría.' },
    { id: 'lo_exhumacion', tema: 'El caso', texto: '¿Qué se llevan?', si: 'preg:lola.lo_que', da: [],
      respuesta: [
        'INSP: ¿Qué han pedido del cuerpo?',
        'Lo que dijo la técnica Quiroga: cabello, uñas y poco más. Dice que con el pelo le basta y le sobra.',
        'INSP: ¿Con el pelo?',
        'Eso ha dicho. Yo no he querido preguntar más, no fuera a explicármelo.'
      ],
      repetir: 'Cabello y uñas. La técnica Quiroga dice que con el pelo le basta.' },
    { id: 'lo_animo', tema: 'La gente', texto: '¿Cómo lo lleva?', si: null, da: [], unaVez: true,
      respuesta: [
        'INSP: ¿Primera exhumación, Prieto?',
        'Primera. Y he desayunado, que no se diga.',
        'INSP: Eso la honra.',
        'He desayunado dos veces, inspectora. Una se me ha quedado por el camino.'
      ] }
  ],
  alMostrar: {
    certificado: { da: ['muerte_natural'], respuesta: [
      'INSP: Muerte natural. Firmado y enterrado.',
      'Firmado por un médico de guardia que lo vio por primera vez esa noche, inspectora. Lo he comprobado.',
      'INSP: Buen trabajo.',
      'Es lo que hay que comprobar: quién firma y si conocía al muerto.'
    ] },
    analitica: { da: ['talio'], respuesta: [
      'INSP: Talio, Prieto.',
      '(Lee dos veces.) Entonces la doctora tenía razón y nosotros llegamos tarde.',
      'INSP: Llegamos. Que ya es más de lo que suele pasar con estas cosas.'
    ] },
    grafica: { da: [], respuesta: [
      'INSP: Esto es el calendario del veneno.',
      'Madre mía. ¿Y esto vale en un juicio?',
      'INSP: Vale si lo explicamos despacio y con dibujos. Como en la tele.'
    ] },
    lata: { da: [], respuesta: [
      'INSP: Anote esta lata, Prieto. Cadena de custodia impecable.',
      'Bolsa, etiqueta, hora y firma. Ya está.',
      'INSP: Como a mí me gusta.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le suena?', 'No me consta, inspectora. Lo averiguo si quiere.'],
    ['INSP: Mire esto.', 'Lo apunto. Si sale algo, se lo digo.'],
    ['INSP: ¿Y esto?', 'Nada. Pero déjemelo anotado en el atestado, por si acaso.']
  ]
},

anselmo: {
  ficha: 'Cuarenta y dos años en el cementerio de San Isidro. Se sabe de memoria quién vino a cada entierro y quién volvió después.',
  coartada: null,
  saludo: [
    'INSP: Buenos días. ¿Es usted el que lleva esto?',
    'Yo lo llevo y yo lo barro. Anselmo, para servirla. Tenga, un paraguas de los buenos.',
    'INSP: ¿Y usted?',
    'Yo ya estoy mojado desde 1983. No merece la pena empezar a secarme ahora.'
  ],
  saludoVuelta: [
    ['Otra vez por aquí arriba. Suba despacio, que la cuesta engaña.', 'INSP: Ya me ha engañado.'],
    ['¿Quiere sentarse? El banco está mojado, pero el frío es sano.', 'INSP: Eso lo dicen los que no tienen mi rodilla.'],
    ['Aquí la esperaba. Es la única que sube a hablar conmigo.', 'INSP: Será que es usted el único que me cuenta cosas sin que se las pida.']
  ],
  despedida: [
    ['INSP: Gracias, Anselmo.', 'A mandar. Y cuide esa rodilla.'],
    ['INSP: Me vuelvo abajo.', 'Baje con cuidado. Que aquí arriba sobra sitio.'],
    ['INSP: Hasta luego.', 'Hasta cuando usted quiera. Yo no me muevo.']
  ],
  preguntas: [
    { id: 'an_entierro', tema: 'El entierro', texto: 'Cómo fue el entierro', si: null, da: ['entierro_rapido'],
      respuesta: [
        'INSP: ¿Se acuerda del entierro de Gabriel Montero?',
        'Como si fuera ayer. A las veinticuatro horas justas, el martes a las cinco. Con la lluvia que caía.',
        'INSP: ¿Tan rápido?',
        'Aquí la gente suele esperar a los de fuera. Esta vez no. La hermana lo organizó todo en una mañana: caja, flores, cura y hora.',
        'INSP: ¿Y nadie dijo nada?',
        'La viuda estaba como ausente, pobre. Y a los demás les pareció un detalle que la hermana se ocupara de todo.'
      ],
      repetir: 'A las veinticuatro horas, el martes a las cinco. Lo organizó todo la hermana en una mañana.' },
    { id: 'an_gente', tema: 'El entierro', texto: 'Quién vino', si: null, da: [],
      respuesta: [
        'INSP: ¿Quién vino?',
        'Medio barrio. La viuda del brazo de la cuñada, el químico de la fábrica detrás del todo y un señor con fular que repartía tarjetas.',
        'INSP: ¿Tarjetas en un entierro?',
        'Tarjetas. Y a la salida le dio una al cura.',
        '(El tal Celso. Qué sentido de la oportunidad.)'
      ],
      repetir: 'La viuda con la cuñada, el químico al fondo y el del fular repartiendo tarjetas. Hasta al cura le dio una.' },
    { id: 'an_despues', tema: 'Después', texto: '¿Volvió alguien?', si: 'preg:anselmo.an_entierro', da: [],
      respuesta: [
        'INSP: ¿Ha vuelto alguien a la tumba estas dos semanas?',
        'La viuda, tres veces. Siempre sola y sin flores: se queda de pie y se va.',
        'INSP: ¿Y la hermana?',
        'La hermana no ha vuelto. Pero mandó quitar la corona de la fábrica antes de que se pudriera. Por el orden, dijo.',
        '(Qué sentido del orden tiene esta familia.)'
      ],
      repetir: 'La viuda, tres veces y sin flores. La hermana no ha vuelto, pero mandó retirar la corona de la fábrica.' },
    { id: 'an_oficio', tema: 'Después', texto: 'Cuarenta y dos años', si: null, da: [], unaVez: true,
      respuesta: [
        'INSP: Cuarenta y dos años aquí. ¿Se acostumbra una?',
        'A esto, sí. A los vivos, nunca.',
        'INSP: Eso mismo digo yo de mi oficio.',
        'Pues entonces somos del mismo gremio, señora. Usted los trae y yo los tapo.'
      ] }
  ],
  alMostrar: {
    certificado: { da: [], respuesta: [
      'INSP: ¿Vio usted este papel?',
      'Yo veo todos. Sin papel no se entierra a nadie, ni aunque venga el obispo.',
      'INSP: ¿Y le llamó algo la atención?',
      'Que ponía «natural». Con ocho meses de agonía y cuarenta y un años. Natural, dice.'
    ] },
    cabello: { da: [], respuesta: [
      'INSP: De ahí dentro solo nos llevamos esto.',
      'Un mechón de pelo. Si con eso se hace justicia, bendito sea.',
      'INSP: Se va a sorprender usted.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'A mí, poco. Yo de papeles sé lo justo.'],
    ['INSP: Écheme una mano.', 'Si es para cavar, cuente conmigo. Para lo otro, no valgo.'],
    ['INSP: ¿Y esto?', 'Ni idea, señora. Yo trato con gente muy callada.']
  ]
},

blasco: {
  ficha: 'Neuróloga. Llevaba a Gabriel desde julio. Fue la única que pidió metales pesados, y la que llamó a la policía cuando llegó el resultado.',
  coartada: null,
  saludo: [
    'INSP: ¿Doctora Blasco? Inspectora De la Peña.',
    'Por fin. Pase al control, que aquí hay demasiadas orejas.',
    'INSP: Gracias por llamarnos.',
    'No me dé las gracias. Llevo once días repasando a quién se lo pedí y por qué tardó tanto en volver.'
  ],
  saludoVuelta: [
    { si: 'curva', lineas: ['¿Es verdad lo del cabello? ¿Se puede datar?', 'INSP: Mes a mes.', '(Se sienta.) Entonces podría haberlo sabido en junio. Con un pelo.'] },
    ['Inspectora. Tengo doce minutos entre consultas.', 'INSP: Con ocho me vale.'],
    ['Pase. ¿Quiere un café de máquina horroroso?', 'INSP: Me he criado en uno.'],
    ['¿Alguna novedad que pueda contarme?', 'INSP: Cuando pueda, será usted la primera.']
  ],
  despedida: [
    ['INSP: La dejo con sus pacientes.', 'Gracias. Y si necesita que lo explique delante de un juez, lo explico.'],
    ['INSP: Volveré.', 'Aquí estoy siempre. Por desgracia para mi familia.'],
    ['INSP: Cuídese, doctora.', 'Cuídese usted, que trabaja con gente peor.']
  ],
  preguntas: [
    { id: 'bl_enfermedad', tema: 'La enfermedad', texto: '¿Qué tenía Gabriel?', si: null, da: [],
      respuesta: [
        'INSP: ¿Qué le pusieron en el papel?',
        'Polineuropatía grave de origen desconocido. Que en román paladino quiere decir: los nervios se le estaban apagando y no sabíamos por qué.',
        'INSP: ¿Y el talio hace eso?',
        'El talio hace exactamente eso. Primero duelen los pies como si ardieran, luego el pelo se cae a mechones y al final fallan los nervios de respirar.',
        'INSP: Se parece mucho a lo que le pasó.',
        'Es que es lo que le pasó. Solo que un envenenamiento lento no entra por la puerta diciendo que es un envenenamiento.'
      ],
      repetir: 'Polineuropatía: los nervios apagándose. Pies ardiendo, pelo que se cae y luego lo demás. Es el retrato del talio.' },
    { id: 'bl_analisis', tema: 'El análisis', texto: 'Por qué pidió metales', si: null, da: [],
      respuesta: [
        'INSP: ¿Por qué se le ocurrió pedir metales pesados?',
        'Por el pelo. Un hombre de cuarenta y un años no se queda calvo en tres semanas por los nervios.',
        'INSP: ¿Y por qué tardó tanto?',
        'Porque el talio no se mide aquí. La muestra se manda fuera y vuelve cuando vuelve. La pedí el 1 de noviembre. Llegó el 15.',
        'INSP: Él murió el 4.',
        'Él murió el 4. Y yo llevo once días haciendo la misma cuenta que acaba de hacer usted.'
      ],
      repetir: 'Lo pedí el 1 de noviembre porque se estaba quedando calvo. El resultado llegó el 15. Él murió el 4.' },
    { id: 'bl_aislamiento', tema: 'El ingreso', texto: 'El aislamiento', si: null, da: ['aislamiento'],
      respuesta: [
        'INSP: Me dicen que estuvo aislado.',
        'Del 21 al 30 de octubre. Tenía las defensas por los suelos y cogió una infección. Solo entraba su mujer, con bata y mascarilla.',
        'INSP: ¿Nadie más? ¿Seguro?',
        'Segurísimo. Esa puerta la vigilo yo. El 31 por la mañana levanté el aislamiento porque había mejorado.',
        'INSP: Mejoró.',
        'Mucho. Ese día hasta bromeó conmigo. Por eso lo de la madrugada siguiente nos dejó a todos helados.'
      ],
      repetir: 'Aislado del 21 al 30: solo su mujer. El 31 por la mañana levanté el aislamiento porque había mejorado.' },
    { id: 'bl_ultima', tema: 'El ingreso', texto: 'La madrugada', si: 'aislamiento', da: ['crisis'],
      respuesta: [
        'INSP: Cuénteme lo de esa madrugada.',
        'A las dos y media se desplomó: taquicardia, dolor abdominal y vómitos. Como el primer día, pero multiplicado.',
        'INSP: ¿Como si hubiera empezado otra vez?',
        'Exacto. Yo lo escribí así en la historia: «recaída brusca sin causa aparente». Y ya no levantó cabeza: murió el lunes de madrugada.',
        'INSP: Doctora, ¿esa recaída puede ser una dosis nueva?',
        'Puede ser. Si alguien le dio talio la noche del 31, esto es exactamente lo que yo habría visto. Y lo vi.'
      ],
      repetir: 'A las dos y media de la madrugada, recaída brusca sin causa aparente. Y ya no remontó.' },
    { id: 'bl_comida', tema: 'El ingreso', texto: 'Lo que comía', si: null, da: [],
      respuesta: [
        'INSP: ¿Qué comía aquí dentro?',
        'Dieta blanda, bandeja sellada de cocina. Y en su caso, con una nota: nada de fuera.',
        'INSP: ¿Por qué esa nota?',
        'La puso él. Vino un día de octubre y me dijo: «Doctora, que no me traigan nada de casa». No me dio más explicación.',
        '(Lo sabía. Sin pruebas y sin nombre, pero lo sabía.)'
      ],
      repetir: 'Bandeja sellada y nada de fuera. Esa nota la pidió él mismo en octubre.' }
  ],
  alMostrar: {
    analitica: { da: ['talio'], respuesta: [
      'INSP: Este es el resultado que llegó tarde.',
      'Ese papel lo he leído cuarenta veces. «Talio: muy elevado». Y debajo, la fecha.',
      'INSP: Hizo usted lo que había que hacer.',
      'Lo hice tarde. Las dos cosas son verdad a la vez, inspectora.'
    ] },
    grafica: { da: [], respuesta: [
      'INSP: Mire lo que ha hecho mi compañera con un mechón de pelo.',
      '(Se queda de pie mirándola.) Esto es una historia clínica mejor que la mía.',
      'INSP: Explíquemela usted, que yo solo veo picos.',
      'Cada pico es una dosis. Y los valles no son descansos: son las veces que estuvo a punto de salvarse.'
    ] },
    hoja_dieta: { da: ['dieta'], respuesta: [
      'INSP: La hoja de dieta del 31. Devolvió la cena entera.',
      '«Dice que ya ha cenado». Y aquí no había cenado, porque la bandeja volvió llena.',
      'INSP: Entonces cenó otra cosa.',
      'Y no fue de esta cocina. En esta planta nadie cena a las ocho de la tarde.'
    ] },
    registro_visitas: { da: [], respuesta: [
      'INSP: ¿Esto es fiable?',
      'Mientras hubo aislamiento, mucho: firmaba la enfermera de la puerta. Después, lo firma cada uno al entrar.',
      'INSP: O sea, que las horas del 31 las pusieron ellos mismos.',
      'Las pusieron ellos. Y ninguno se molestó en mentir, que ya es significativo.'
    ] },
    cabello: { da: [], respuesta: [
      'INSP: De la exhumación solo nos llevamos esto.',
      'Pelo. Claro. El pelo guarda lo que la sangre ya ha olvidado.',
      'INSP: Eso mismo me ha dicho mi compañera.',
      'Pues háganle caso a su compañera.'
    ] },
    gotas: { da: [], respuesta: [
      'INSP: ¿Sabía que tomaba esto?',
      'Lo sabía. Se lo prohibí tres veces y las tres me dijo que era agua con hierbas.',
      'INSP: Lo era.',
      'Pues entonces solo le robaron el dinero. Visto lo visto, casi fue un alivio.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo, doctora?', 'Médicamente, nada. Y de lo otro no opino sin datos.'],
    ['INSP: Écheme una mano con esto.', 'No es mi terreno. Prefiero callarme antes que inventar.'],
    ['INSP: ¿Y esto?', 'Nada. (Mira el reloj.) Y se me acaban los doce minutos.']
  ]
},

paqui: {
  ficha: 'Veintinueve años de auxiliar en la cuarta planta. Reparte meriendas, cambia sábanas y se entera absolutamente de todo.',
  coartada: null,
  saludo: [
    'INSP: ¿Paqui? Me han dicho que usted estaba de turno el 31.',
    '¡Y el 30, y el 1, y el 2! Aquí la que no libra soy yo, que tengo la nómina partida.',
    'INSP: Pues me viene usted de maravilla.',
    'Eso me dicen todos y luego nadie me sube el sueldo. Pregunte, mujer, pregunte.'
  ],
  saludoVuelta: [
    { si: 'talio_termo', lineas: ['¿Era el caldo? ¡Si yo lo vi con el termo!', 'INSP: Por eso he vuelto, Paqui.', 'Ay, Dios mío. Y yo pensando «qué hermana más maja».'] },
    ['Otra vez usted. ¿Le guardo un flan de la merienda?', 'INSP: No se juegue el puesto por mí.'],
    ['Venga, que le cuento mientras reparto. Camine conmigo.', 'INSP: Si usted puede, yo también.'],
    ['¿Sabe que las de la mañana ya saben quién es usted?', 'INSP: En esta ciudad lo sabe hasta el canario de la residencia.']
  ],
  despedida: [
    ['INSP: Gracias, Paqui. Me ha ayudado mucho.', 'Pues vaya usted y hágalo bien, que ese hombre era un cielo.'],
    ['INSP: Sigo, que tengo faena.', 'Ande, ande. Y coma algo, que está usted en los huesos.'],
    ['INSP: Volveré a preguntarle.', 'Cuando quiera. Yo siempre estoy aquí, para lo bueno y para lo malo.']
  ],
  preguntas: [
    { id: 'pa_noche', tema: 'La noche del 31', texto: 'La visita de la noche', si: null, da: ['termo_caldo', 'visita_beatriz'],
      respuesta: [
        'INSP: El jueves 31 por la noche vino la hermana. ¿Usted la vio?',
        'La vi entrar sobre las siete y media, con el bolso y un termo verde. De esos antiguos, de los buenos.',
        'INSP: ¿Un termo?',
        'Yo pasé a las ocho menos cuarto a por la jarra y estaba dándole de ese termo, cucharadita a cucharadita. Caldo, olía a caldo de gallina.',
        'INSP: ¿Y él?',
        'Se lo tomaba todo, el pobre. Y ella le decía: «Come, Gabrielín, que esto es de casa».'
      ],
      repetir: 'Entró a las siete y media con un termo verde y le daba caldo a cucharaditas. Olía a gallina, se lo digo yo.' },
    { id: 'pa_hora', tema: 'La noche del 31', texto: '¿Cuánto estuvo?', si: null, da: ['beatriz_sale'],
      respuesta: [
        'INSP: ¿Cuánto tiempo estuvo con él?',
        'Media hora larga. Se fue pasadas las ocho, porque cuando salió yo estaba sacando los carros de la cena.',
        'INSP: ¿Se llevó el termo?',
        'En el bolso. Lo fregó antes en el lavabo de la habitación, que me acuerdo del ruido del grifo.',
        '(Lo fregó allí mismo. Con prisa y con jabón de hospital.)'
      ],
      repetir: 'Media hora larga. Se fue pasadas las ocho y lavó el termo en el lavabo antes de meterlo en el bolso.' },
    { id: 'pa_damian', tema: 'La noche del 31', texto: 'El señor de la tarde', si: 'damian_visita', da: ['damian_pasillo'],
      respuesta: [
        'INSP: Por la tarde vino un hombre con gafas. ¿Entró en la habitación?',
        '¡Ni un paso! Se quedaron a gritos en la puerta, los dos. Tuve que ir yo a mandarlos callar, que esto es una planta de enfermos.',
        'INSP: ¿Cuánto duró?',
        'Un cuarto de hora de reloj y se fue colorado como un pimiento. Yo me quedé allí plantada hasta que se metió en el ascensor.',
        'INSP: Así que usted lo vio todo el rato.',
        'Todo el rato. Y le voy a decir una cosa: ese hombre no le dio nada ni le tocó la mesilla.'
      ],
      repetir: 'No entró. Se gritaron desde la puerta un cuarto de hora y yo lo acompañé con la mirada hasta el ascensor.' },
    { id: 'pa_cena', tema: 'La cena', texto: 'La bandeja de la cena', si: 'preg:paqui.pa_noche', da: ['cena_devuelta'],
      respuesta: [
        'INSP: ¿Qué pasó con la cena de esa noche?',
        'Que la devolvió entera. Me dijo: «Paqui, guapa, que ya he cenado». Y yo lo anoté, como mandan.',
        'INSP: ¿Era normal en él?',
        'Qué va. Ese comía poco pero comía. Esa noche la bandeja se fue como vino.',
        'INSP: ¿Y usted qué pensó?',
        'Que la hermana le había traído algo de casa, que es lo que hacen todas las familias. Nunca pensé mal, Dios me perdone.'
      ],
      repetir: 'La cena volvió entera. «Ya he cenado», me dijo. Lo anoté en la hoja.' },
    { id: 'pa_octubre', tema: 'La cena', texto: '¿Comía de casa?', si: 'preg:paqui.pa_cena', da: ['gabriel_desconfia'],
      respuesta: [
        'INSP: ¿Le traían comida de casa a menudo?',
        'Al principio, todos los días. Luego, en octubre, se acabó de golpe.',
        'INSP: ¿Por qué?',
        'Porque él lo pidió. Me dijo a mí misma: «Paqui, de la cocina de aquí y nada más». Y a la mujer se lo hizo jurar.',
        'INSP: ¿No le preguntó usted?',
        'Le pregunté. Y me contestó una cosa muy rara: «Es que fuera de aquí no sé quién me quiere bien».'
      ],
      repetir: 'En octubre pidió que no le trajeran nada de casa. Y me dijo que fuera de allí no sabía quién lo quería bien.' }
  ],
  alMostrar: {
    termo: { da: ['termo_caldo'], respuesta: [
      'INSP: ¿Es este el termo?',
      '¡Ese mismo! Verde, con la abolladura esa de abajo. No hay dos iguales.',
      'INSP: ¿Está segura?',
      'Como que me llamo Paqui. Lo tuve delante de las narices mientras le daba las cucharadas.'
    ] },
    registro_visitas: { da: ['beatriz_sale'], respuesta: [
      'INSP: Mire las horas del 31.',
      'Pues ahí lo tiene: siete y media y ocho y cinco. Lo que yo le digo, media hora larga.',
      'INSP: La hermana me dijo que fueron dos minutos.',
      '(Se ríe sin ganas.) Dos minutos. Con lo que tardaba ese hombre en tragar.'
    ] },
    hoja_dieta: { da: [], respuesta: [
      'INSP: Esta es su letra, ¿verdad?',
      'Mía. «Devuelta entera. Dice que ya ha cenado». Lo escribí yo a las ocho y media.',
      'INSP: Gracias por escribirlo.',
      'Es que si no se escribe, no ha pasado. Eso lo aprendí el primer año.'
    ] },
    grafica: { da: [], respuesta: [
      'INSP: Mire: este pico de aquí es la noche del 31.',
      'Ay, madre. ¿Eso es el caldo?',
      'INSP: Eso es alguien que vino a despedirse de la peor manera.'
    ] },
    gotas: { da: [], respuesta: [
      'INSP: ¿Vio usted estas gotas por aquí?',
      'En el cajón las tenía. Yo se lo dije a la doctora y la doctora se puso como una moto.',
      'INSP: Me lo imagino.'
    ] },
    lata: { da: [], respuesta: [
      'INSP: ¿Ha visto algo así en la habitación?',
      'Jesús, qué cosa más vieja. No, mujer, aquí eso no entra ni de broma.',
      'INSP: Entró en un termo, Paqui.',
      '(Se sienta en el carro.) Ay.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le suena?', 'Ni fu ni fa. Y mire que yo me entero de todo.'],
    ['INSP: Écheme una mano.', 'Si no es de la planta, no sé. Pregúnteme de la planta y verá.'],
    ['INSP: ¿Y esto?', 'Nada de nada, hija. (Sigue repartiendo.) ¡Merienda!']
  ]
},

amalia: {
  ficha: 'Viuda del droguero. Lleva dos años en la residencia, en silla de ruedas y con la cabeza intacta. Gana al tute todos los martes.',
  coartada: null,
  saludo: [
    'INSP: Doña Amalia, soy la inspectora De la Peña. ¿Le molesto?',
    'Según. Si viene a decirme que mi hijo se murió solo, sí me molesta.',
    'INSP: Vengo a averiguar justo lo contrario.',
    'Entonces siéntese aquí, bonita, y deme usted las cartas mientras hablamos.'
  ],
  saludoVuelta: [
    { si: 'beatriz_derrumbe', lineas: ['Dígame la verdad. Ya tengo setenta y nueve años para que me engañen.', 'INSP: Fue su hija, doña Amalia.', '(Mira la baraja.) Dios mío. Los dos. He perdido a los dos.'] },
    { si: 'dinero_falta', lineas: ['¿Ha mirado usted mis papeles?', 'INSP: Los he mirado.', 'Y falta dinero. Lo sé desde el verano. Lo que no sabía es que mi hijo lo supiera también.'] },
    ['Siéntese, que hoy voy ganando y me da buena suerte.', 'INSP: Pues no me levanto.'],
    ['Usted otra vez. Aquí la única visita que no trae flores.', 'INSP: Traigo preguntas, que duran más.'],
    ['¿Ha desayunado? Aquí dan unas magdalenas que saben a cartón.', 'INSP: Entonces paso.']
  ],
  despedida: [
    ['INSP: La dejo con su partida.', 'Vaya con Dios, hija. Y tráigame la verdad aunque sea fea.'],
    ['INSP: Volveré a verla.', 'Más le vale. Que a mi edad las visitas se cuentan.'],
    ['INSP: Cuídese.', 'Me cuidan demasiado. Eso es lo que pasa en esta casa.']
  ],
  preguntas: [
    { id: 'am_hijo', tema: 'Su hijo', texto: 'Gabriel', si: null, da: [],
      respuesta: [
        'INSP: Hábleme de su hijo.',
        'Mi Gabriel venía todos los domingos y me arreglaba el reloj de la pared aunque no estuviera roto, para tener algo que hacer conmigo.',
        'INSP: ¿Y estos últimos meses?',
        'Estos meses venía peor cada vez. Pero seguía viniendo. La última vez no podía ni con el destornillador.',
        'INSP: ¿Le dijo algo?',
        'Me dijo: «Madre, no firme usted nada sin mí». Y a los dos meses se murió. Ahí tiene usted mi testamento de hijo.'
      ],
      repetir: 'Mi Gabriel venía los domingos. Y lo último que me dijo fue: «Madre, no firme usted nada sin mí».' },
    { id: 'am_dinero', tema: 'El dinero', texto: 'Su dinero', si: null, da: ['amalia_cuentas'],
      respuesta: [
        'INSP: ¿Quién lleva sus cuentas, doña Amalia?',
        'Mi hija. Ella saca, ella paga y ella firma. Yo ya no entro ni en el banco.',
        'INSP: ¿Y le cuadran las cuentas?',
        'Yo de números voy floja, pero de cantidades no. Y aquí falta dinero, inspectora. Mucho.',
        'INSP: ¿Se lo dijo a alguien?',
        'A Gabriel, en junio. Le di los papeles del banco para que los mirara. Los tengo guardados en la caja de las galletas, ¿quiere verlos?'
      ],
      repetir: 'De mi dinero se encarga mi hija. Y falta. Se lo dije a Gabriel en junio y le di los papeles del banco.' },
    { id: 'am_llave', tema: 'La casa', texto: 'La llave del sótano', si: null, da: ['amalia_llave'],
      respuesta: [
        'INSP: ¿Hay algo en el sótano de la casa?',
        'La droguería de mi marido, tal y como la cerramos en el setenta y cinco. Ahí abajo hay de todo.',
        'INSP: Me gustaría bajar.',
        'Pues baje. Llévese mi llave, que la tengo en el neceser desde que no puedo con las escaleras.',
        'INSP: ¿Nadie más la tiene?',
        'Mi hija tiene la suya. Y baja, ¿eh? Baja a por cables y a por escaleras y a por lo que haga falta. Es muy apañada.'
      ],
      repetir: 'La droguería de mi marido está igual que en el setenta y cinco. Tenga mi llave, que yo ya no bajo.' },
    { id: 'am_verano', tema: 'Su hijo', texto: 'El verano', si: null, da: ['beatriz_sola_agosto', 'nuria_agosto'],
      respuesta: [
        'INSP: ¿Cómo fue el verano?',
        'Julio, fatal: mi hija se fue a andar por esos caminos de Dios y aquí no vino nadie más que la del pueblo.',
        'INSP: ¿Y Gabriel en julio?',
        'Mejor que nunca, el pobre. Hasta se compró unas sandalias. Yo pensé: «Ya está, ya remonta».',
        'INSP: ¿Y en agosto?',
        'En agosto volvió mi hija y volvió a caer. Y eso que Beatriz le llevaba el puchero todos los días, con la mujer en Galicia.'
      ],
      repetir: 'En julio mi hija estuvo de camino y mi hijo mejoró. En agosto volvió ella con el puchero y él se puso malísimo.' },
    { id: 'am_cartas', tema: 'La casa', texto: '¿Cómo se encuentra?', si: 'preg:amalia.am_hijo', da: [], unaVez: true,
      respuesta: [
        'INSP: ¿Y usted cómo está, doña Amalia?',
        'Enterrando hijos. Eso no se hace a mi edad, ni a ninguna.',
        'INSP: Lo siento muchísimo.',
        'Usted haga su trabajo y no me tenga lástima, que la lástima no me cabe ya. Y eche una carta, que la estoy esperando.'
      ] }
  ],
  alMostrar: {
    extractos: { da: ['dinero_falta'], respuesta: [
      'INSP: He visto estos extractos.',
      'Ahí están los números. Y las rayitas se las hizo mi hijo con un lápiz del dos.',
      'INSP: Ochenta y seis mil euros en dos años.',
      '(Se queda con las cartas en la mano.) ¿Tanto? Jesús. Si con eso vivo yo diez años en esta casa.'
    ] },
    testamento: { da: [], respuesta: [
      'INSP: ¿Se acuerda de su testamento?',
      'Lo hice con don Evaristo cuando murió mi marido. Mitad y mitad, como Dios manda.',
      'INSP: Y si uno de los dos muere sin hijos, el otro se lo queda todo.',
      '(Silencio largo.) Eso lo puso el notario, no yo. Y ahora resulta que esa línea valía un millón.'
    ] },
    burofax: { da: ['ultimatum'], respuesta: [
      'INSP: Su hijo le mandó esto a su hija en marzo.',
      '(Lo lee con las gafas en la punta de la nariz.) Qué frío, Gabriel. Hijo, con lo bien que hablabas.',
      'INSP: ¿Sabía usted que existía?',
      'No. A mí me dijeron que se habían enfadado por el tejado. El tejado, dijeron. Y era por mi dinero.'
    ] },
    credencial: { da: [], respuesta: [
      'INSP: ¿El Camino de su hija?',
      'Un mes entero andando. Volvió delgada, morena y con un poncho que no se quita ni para dormir.',
      'INSP: ¿Se lo trajo de allí?',
      'De Santiago. Lo tejieron unas monjas, dice. Le costó un dineral. Mío, me imagino.'
    ] },
    gotas: { da: [], respuesta: [
      'INSP: ¿Conoce usted estas gotas?',
      'El agua del señor ese del pelo largo. Mi hija me trajo un frasco a mí también.',
      'INSP: ¿Y las tomó?',
      'Dos días. Luego se las eché a los geranios, que estaban más necesitados.'
    ] },
    lata: { da: ['matarratas_casa'], respuesta: [
      'INSP: Doña Amalia, ¿reconoce esta lata?',
      '«El Sereno». Eso lo vendía mi marido a espuertas. Veneno para las ratas de las bodegas.',
      'INSP: ¿Quedaba alguna en la casa?',
      'Quedaba una, en el estante cuarto. Mi marido la subió a lo alto cuando lo prohibieron: «Esto, ni tirarlo», decía.'
    ] },
    libro_drogueria: { da: [], respuesta: [
      'INSP: El libro de existencias de su marido.',
      'Esa letra es mía, hija. Yo llevaba el libro y él despachaba.',
      'INSP: Pues escribía usted precioso.',
      'En mi época se aprendía a escribir y a callar. Yo solo aprendí lo primero.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'A mis años, pocas cosas nuevas. Y esa no es ninguna.'],
    ['INSP: Mírelo, por favor.', '(Se pone las gafas.) Ni idea, hija. Y mira que me fijo.'],
    ['INSP: ¿Y esto?', 'Nada. Eche una carta, anda, que se nos enfría la partida.']
  ]
},

fermin: {
  ficha: 'Portero de la fábrica desde 1989. Guarda copia de todo lo que entra y sale, incluido lo que nadie le ha pedido que guarde.',
  coartada: null,
  saludo: [
    'INSP: Buenas. ¿Es usted quien tiene las llaves de esto?',
    'Las llaves, los papeles y la historia entera, señora. Fermín Tejada, treinta y seis años aquí.',
    'INSP: Entonces es usted a quien venía a ver.',
    'Pues póngase cómoda, que cuando empiezo no paro. Pregúnteme lo que quiera, pero de uno en uno.'
  ],
  saludoVuelta: [
    { si: 'fermin_caja', lineas: ['¿Era la caja de los Montero, al final?', 'INSP: Era.', 'Lo sabía yo. Por eso la aparté.'] },
    ['Otra vez por aquí. ¿Le abro el almacén?', 'INSP: Todavía no. Primero usted.'],
    ['Pase a la garita, que hay estufa y galletas.', 'INSP: Esto es mejor que mi despacho.'],
    ['¿Le cuento lo de la pulidora del 92?', 'INSP: Guárdemelo para el juicio.']
  ],
  despedida: [
    ['INSP: Gracias, Fermín.', 'A mandar. Y lo que necesite, aquí está todo guardado.'],
    ['INSP: Me llevo esto.', 'Fírmeme el recibo, haga el favor. Que yo sin recibo no duermo.'],
    ['INSP: Sigo con lo mío.', 'Ande con Dios. Y no toque la pulidora, que me lo tiene dicho don Damián.']
  ],
  preguntas: [
    { id: 'fe_llave', tema: 'La fábrica', texto: 'El almacén cerrado', si: null, da: ['fermin_llave'],
      respuesta: [
        'INSP: Quiero ver el almacén de los reactivos.',
        '(Descuelga el llavero.) Tenga. Pero póngase a favor del aire y no abra nada sin don Damián.',
        'INSP: ¿Desde cuándo está cerrado con llave?',
        'Desde febrero. Antes estaba abierto como una iglesia. Yo ya avisé en su día, pero yo soy el portero, no el obispo.'
      ],
      repetir: 'Tenga la llave. Pero ojo con lo que abre ahí dentro: hay frascos de cuando mi padre.' },
    { id: 'fe_gabriel', tema: 'Gabriel', texto: 'Gabriel y el termo', si: null, da: [],
      respuesta: [
        'INSP: ¿Cómo era Gabriel por aquí?',
        'El alma de esto. Entraba a las siete con su termo verde y me daba los buenos días con el pulgar así, levantado.',
        'INSP: ¿Lo veía beber del termo?',
        'Todo el día. Y a media mañana lo dejaba encima de la pulidora, que está en mitad de la nave y lo ve Dios y todo el mundo.',
        '(Encima de la pulidora. A la vista de cualquiera que pasara por aquí.)'
      ],
      repetir: 'Entraba a las siete con el termo verde. Y lo dejaba a la vista, encima de la pulidora, todas las mañanas.' },
    { id: 'fe_papeles', tema: 'La fábrica', texto: 'Los papeles de febrero', si: 'falta_talio', da: [],
      respuesta: [
        'INSP: Necesito los papeles de febrero. Residuos, retiradas, lo que haya.',
        'Febrero del año pasado o de este. Que aquí hay de los dos, ¿eh.',
        'INSP: De este.',
        '(Saca un archivador de cartón.) Mire: entrada de pintura, salida de chatarra… y aquí, retirada de residuos peligrosos. Tres firmas: la empresa, don Damián y yo.',
        'INSP: ¿Firmó usted?',
        'Firmé el pesaje. Yo no entiendo de química, pero de básculas sí. Y aquello se fue entero en el camión.'
      ],
      repetir: 'En el archivador de febrero está la retirada de residuos, con tres firmas. Una es la mía: el pesaje.' },
    { id: 'fe_caja', tema: 'El museo', texto: 'Las donaciones', si: 'lugar:almacen', da: ['fermin_caja'],
      respuesta: [
        'INSP: ¿De dónde salen esas cajas de latas viejas del almacén?',
        'De las donaciones para la exposición. La gente vacía las casas y nos trae lo que no quiere, que es mucho.',
        'INSP: ¿Lleva usted recibo de todo?',
        'De todo. ¿Busca alguna en concreto?',
        'INSP: La de la familia Montero.',
        'Esa me acuerdo: la trajeron la mañana del entierro, a las diez y pico. Con el muerto sin enterrar. Está la segunda por la derecha, con su recibo.'
      ],
      repetir: 'La caja de los Montero la trajeron la mañana del entierro. Segunda por la derecha, con su recibo pegado.' },
    { id: 'fe_quien', tema: 'El museo', texto: '¿Quién trajo la caja?', si: 'preg:fermin.fe_caja', da: [],
      respuesta: [
        'INSP: ¿Quién le trajo esa caja?',
        'Una señora con poncho granate. Fuerte, de buen ver, muy habladora.',
        'INSP: ¿Y el recibo lo firmó ella?',
        'Lo firmó ella delante de mí. Puso un nombre y yo ni lo miré, para qué le voy a mentir.',
        '(Puso un nombre. El de su cuñada.)'
      ],
      repetir: 'Una señora con poncho granate, muy habladora. Firmó el recibo delante de mí y yo ni lo leí.' }
  ],
  alMostrar: {
    albaran: { da: ['damian_residuos'], respuesta: [
      'INSP: Este albarán lleva su firma.',
      'La del pesaje, sí señora. Dieciocho kilos de porquería, contados delante de mí.',
      'INSP: ¿Incluido el medio frasco de talio?',
      'Incluido. Lo metieron en un bidón, lo precintaron y se lo llevaron. Yo lo vi subir al camión.'
    ] },
    caja: { da: ['firma_nuria'], respuesta: [
      'INSP: El recibo de esta caja está firmado por «N. Salcedo».',
      '(Se pone las gafas.) Pues eso es lo que puso. Pero la que vino era la del poncho, se lo juro por mis nietos.',
      'INSP: ¿Está seguro?',
      'Segurísimo. La otra, la maestra, la conozco de verla en la fábrica. Y esa mañana no apareció por aquí.'
    ] },
    lata: { da: [], respuesta: [
      'INSP: Esta lata salió de esa caja.',
      'Qué cosas. Para el museo venía: íbamos a poner una vitrina de «droguerías de antes».',
      'INSP: Pues de momento va a ir a otra vitrina.'
    ] },
    frasco: { da: [], respuesta: [
      'INSP: ¿Sabía lo que había en ese frasco?',
      'Yo sabía que ahí había cosas malas. Por eso siempre quise candado.',
      'INSP: Lo pidió usted.',
      'Tres veces por escrito, señora. Y las tres por escrito me contestaron que sí, que ya se vería.'
    ] },
    cuadrante: { da: ['fabrica_agosto'], respuesta: [
      'INSP: El cuadrante de agosto está tachado.',
      'Cerrado y precintado. Un mes entero sin un alma: yo también libré, por primera vez en años.',
      'INSP: ¿Nadie entró?',
      'Nadie. Para entrar hay que quitar el precinto del ayuntamiento, y eso se nota desde la calle.'
    ] },
    termo: { da: [], respuesta: [
      'INSP: ¿Es este su termo?',
      'El mismo. Mire la abolladura: se le cayó por la escalera de la nave en abril. Yo estaba delante.',
      'INSP: Qué memoria.',
      'Es que aquí no pasa nada, señora. Y cuando pasa, se recuerda todo.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le suena?', 'Ni idea. Y mire que aquí guardo de todo.'],
    ['INSP: Écheme una mano con esto.', 'Si tiene número de registro, se lo busco. Si no, no soy yo.'],
    ['INSP: ¿Y esto?', 'Nada. Pero si quiere lo guardo, por si acaso.']
  ]
},

evaristo: {
  ficha: 'Notario de la plaza desde hace treinta años. Dio fe del testamento de doña Amalia, del préstamo de Gabriel y de los poderes de Beatriz.',
  coartada: null,
  saludo: [
    'INSP: Don Evaristo, soy la inspectora De la Peña.',
    'Lo sé. Me lo ha dicho medio Cuenca antes de que usted llamara a mi puerta. Siéntese.',
    'INSP: Necesito ver unos papeles.',
    'Todo el mundo necesita ver unos papeles. La diferencia está en si tiene usted derecho a verlos. Vamos a averiguarlo juntos.'
  ],
  saludoVuelta: [
    { si: 'heredera', lineas: ['¿Ha leído ya la cláusula?', 'INSP: La he leído.', 'Pues entonces ya sabe usted más de esa familia que su propio párroco.'] },
    ['Inspectora. ¿Trae papel o trae preguntas?', 'INSP: Traigo las dos cosas, que es lo que más le gusta.'],
    ['Pase. No se siente en esa butaca, que es muy honda.', 'INSP: Gracias. Ya me avisaron.'],
    ['¿En qué puedo serle útil dentro de la ley?', 'INSP: Dentro de la ley me apaño yo sola. Dentro de la familia, no.']
  ],
  despedida: [
    ['INSP: Gracias, don Evaristo.', 'A su disposición. Dentro de lo que el oficio permite, que es menos de lo que la gente cree.'],
    ['INSP: Me marcho.', 'Vaya con Dios. Y si necesita una copia autorizada, tráigame el oficio del juzgado.'],
    ['INSP: Hasta pronto.', 'Eso me temo.']
  ],
  preguntas: [
    { id: 'ev_hipoteca', tema: 'El seguro', texto: 'El préstamo de Gabriel', si: null, da: [],
      respuesta: [
        'INSP: Gabriel pidió un préstamo este año.',
        'Doscientos cincuenta mil euros para rehabilitar la casa. Firmado en febrero ante mí.',
        'INSP: Con un seguro de vida.',
        'Obligatorio, como todos. El beneficiario es la entidad, no la viuda. Es una garantía del banco, no una herencia.',
        'INSP: O sea, que con la muerte de Gabriel su mujer no gana nada.',
        'Nada. Le cancelan la deuda y se queda una casa con el tejado a medio arreglar. Llámelo usted ganancia si quiere.'
      ],
      repetir: 'El seguro del préstamo lo cobra el banco. La viuda solo ve cancelada la deuda. Ni un euro en el bolsillo.' },
    { id: 'ev_hotel', tema: 'La casa', texto: 'La Casa de la Hoz', si: null, da: ['oferta_hotel'],
      respuesta: [
        'INSP: ¿Qué sabe usted de la Casa de la Hoz?',
        'Que es de doña Amalia y que una cadena hotelera lleva dos años detrás de ella.',
        'INSP: ¿Por cuánto?',
        'Su última oferta, por escrito, es de un millón doscientos mil euros. Está en mi despacho desde septiembre.',
        'INSP: ¿Y por qué no se ha vendido?',
        'Porque la madre no quiere disgustos y los dos hijos tenían que firmar. Uno quería vender y la otra, ni oír hablar del asunto.'
      ],
      repetir: 'Un hotel ofrece un millón doscientos mil por la Casa de la Hoz. Hacía falta la firma de los dos hermanos.' },
    { id: 'ev_poderes', tema: 'El dinero', texto: 'Los poderes de Beatriz', si: 'preg:evaristo.ev_hotel', da: [],
      respuesta: [
        'INSP: Beatriz administra el dinero de su madre, tengo entendido.',
        'Con poderes generales otorgados hace tres años. Yo mismo los autoricé, y se lo advertí a doña Amalia.',
        'INSP: ¿Qué le advirtió?',
        'Que un poder general es una llave de su casa: hay que dársela a quien se va a portar bien el día que nadie mire.',
        'INSP: ¿Y ella qué dijo?',
        'Que era su hija. En esta profesión oigo esa frase todas las semanas, inspectora. Y nunca significa lo mismo dos veces.'
      ],
      repetir: 'Poderes generales desde hace tres años. Se lo advertí a su madre y me contestó que era su hija.' },
    { id: 'ev_testamento', tema: 'La casa', texto: 'El testamento', si: 'testamento', da: ['heredera'],
      respuesta: [
        'INSP: Explíqueme esa cláusula del testamento.',
        'Es una cláusula de sustitución, habitual en familias con una sola finca. Si un hijo fallece sin descendencia, su parte acrece al otro.',
        'INSP: Traducido.',
        'Traducido: muerto Gabriel sin hijos, Beatriz hereda la casa entera. Y puede venderla sin pedirle permiso a nadie.',
        'INSP: Un millón doscientos mil euros y una firma sola.',
        'Yo no he dicho eso. Yo he leído la cláusula. Lo que usted sume es cosa suya.'
      ],
      repetir: 'Sustitución: muerto un hijo sin descendencia, el otro hereda su parte. Y puede vender sin más firmas.' }
  ],
  alMostrar: {
    poliza: { da: ['seguro'], respuesta: [
      'INSP: Esta póliza, ¿la recuerda?',
      'La del préstamo. Está unida a la escritura, en el tomo de febrero.',
      'INSP: ¿Me la enseña?',
      'Se la enseño. Que conste que lo hago porque la ley me obliga y no porque me apetezca.'
    ] },
    hipoteca: { da: ['seguro_banco'], respuesta: [
      'INSP: Aquí lo pone: beneficiario, la entidad.',
      'Negro sobre blanco. Por eso me sorprende que en la plaza se diga que la viuda se ha hecho rica.',
      'INSP: ¿Eso se dice?',
      'Se dice desde el mismo día del entierro. Y yo me pregunto siempre lo mismo: quién empieza a decir esas cosas.'
    ] },
    extractos: { da: [], respuesta: [
      'INSP: Ochenta y seis mil euros de la cuenta de doña Amalia.',
      '(Deja las gafas sobre la mesa.) Eso, con poderes generales, es perfectamente posible. Y perfectamente delito, según en qué se gastara.',
      'INSP: No hay un solo papel.',
      'Entonces ya tenemos el adjetivo. Ponga usted el sustantivo.'
    ] },
    burofax: { da: [], respuesta: [
      'INSP: ¿Sabía de este burofax?',
      'Gabriel vino a verme en marzo, con esto redactado. Me preguntó cómo se pedía cuentas a un apoderado.',
      'INSP: ¿Y usted qué le dijo?',
      'Que primero hablara con su hermana y luego con un abogado. Hizo lo primero y nunca llegó a lo segundo.'
    ] },
    testamento: { da: ['heredera'], respuesta: [
      'INSP: El testamento.',
      'Aquí lo tiene. Firma de 1998, hecho tres meses después de enviudar.',
      'INSP: Y esta cláusula vale hoy un millón doscientos mil euros.',
      'Hoy. En 1998 valía una casa con goteras y una madre tranquila. El tiempo es el peor notario.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'Nada que conste en mi protocolo. Y de lo que no consta, no hablo.'],
    ['INSP: Échele un vistazo.', 'Lo he visto. Y no es documento público, así que no es cosa mía.'],
    ['INSP: ¿Y esto?', 'Nada. Tráigame un papel con sello y hablamos.']
  ]
},

tecnica: {
  ficha: 'La misma de siempre. Ha pedido ella la exhumación, ha cortado el mechón con sus manos y lleva tres días midiendo pelo milímetro a milímetro.',
  coartada: null,
  saludo: [
    'De la Peña, no toques nada. Hoy menos que nunca.',
    'INSP: Buenos días, Inés. ¿Qué tienes ahí?',
    'Diez meses de la vida de un hombre, en diez centímetros. Siéntate, que esto te va a gustar y te va a doler.'
  ],
  saludoVuelta: [
    { si: 'beatriz_derrumbe', lineas: ['¿Ha pedido abogado?', 'INSP: Ha doblado el delantal y ha pedido abogado.', 'Pues ya está. Al final siempre los pilla un pelo o una cinta adhesiva.'] },
    { si: 'curva', lineas: ['¿Has mirado bien los meses en blanco?', 'INSP: Los miro todas las noches.', 'Pues sigue mirándolos. Los huecos hablan más que los picos.'] },
    ['¿Vienes a trabajar o a que te consuele?', 'INSP: A las dos cosas, si cabe.', 'Cabe. Pero primero lo primero.'],
    ['Pasa. Y no te apoyes ahí, que está la balanza calibrada.', 'INSP: Diez años y sigues sin fiarte.'],
    ['Te he dejado café. Está malo, pero es caliente.', 'INSP: Eres la mejor compañera de España.']
  ],
  despedida: [
    ['INSP: Me vuelvo a la calle.', 'Tráeme cosas pequeñas. Las pequeñas son las que hablan.'],
    ['INSP: Si sale algo, llámame.', 'Y si te atascas, llámame tú. Que ya nos conocemos.'],
    ['INSP: Gracias, Inés.', 'Dámelas cuando esté firmado. Antes, no.']
  ],
  preguntas: [
    { id: 'in_pelo', tema: 'El cabello', texto: '¿Qué dice un pelo?', si: null, da: [],
      respuesta: [
        'INSP: Explícame lo del pelo como si yo fuera la jueza. Que lo seré el martes.',
        'El pelo crece un centímetro al mes y va guardando en cada tramo lo que llevaba la sangre ese día. Es un diario que no se puede borrar.',
        'INSP: ¿Y tú lo lees?',
        'Lo corto en trocitos desde la raíz y mido el talio de cada uno. La raíz es el final de su vida; la punta, diez meses antes.',
        'INSP: Un calendario.',
        'Un calendario escrito por la víctima. En este oficio no hay testigo mejor: ese no se contradice ni se asusta.'
      ],
      repetir: 'El pelo crece un centímetro al mes y guarda lo que pasó por la sangre. Lo corto en trozos y mido cada uno.' },
    { id: 'in_talio', tema: 'El talio', texto: '¿Qué es el talio?', si: null, da: [],
      respuesta: [
        'INSP: ¿Por qué el talio y no otra cosa?',
        'Porque no tiene color, ni olor, ni sabor, y mata despacio imitando una enfermedad de los nervios. Lo llamaban «el veneno del heredero».',
        'INSP: Bonito apodo.',
        'Mucho. Se vendía en matarratas hasta los años setenta y medio mundo lo tenía en casa sin saberlo.',
        'INSP: ¿Y los análisis normales no lo ven?',
        'No lo ven si no lo buscas. Hay que pedirlo aparte, en un laboratorio especial. Por eso los envenenadores lentos duraban tanto.'
      ],
      repetir: 'Sin color, sin olor, sin sabor y con síntomas de enfermedad. Y hay que pedirlo aparte para encontrarlo.' },
    { id: 'in_analisis', tema: 'El laboratorio', texto: '¿Qué puedo traerte?', si: null, da: [],
      respuesta: [
        'INSP: ¿Qué te sirve de todo lo que hay por ahí?',
        'Todo lo que haya tocado comida o bebida: termos, tazas, botes. Y pelo, el de quien sea. También huellas y fibras.',
        'INSP: ¿Y mis corazonadas?',
        'Tráemelas cuando pesen más de un gramo.'
      ],
      repetir: 'Termos, tazas, frascos, pelo, huellas y fibras. Con eso te monto yo una acusación.' },
    { id: 'in_quien', tema: 'El laboratorio', texto: 'Creo que ya lo tengo', si: 'huella_beatriz', da: [],
      respuesta: [
        'INSP: Creo que ya sé quién fue, Inés.',
        'Yo también. Pero lo que tú y yo creamos no vale: elige cuatro pruebas y que cada una tape un agujero.',
        'INSP: ¿Cuáles?',
        'Una que diga cuándo. Otra que la ponga a ella allí. Otra que explique con qué. Y otra que cuente por qué. Lo demás es literatura.',
        'INSP: Y el fiscal querrá además el método y el móvil.',
        'Pues dáselos con nombre y apellido. Y no te líes con el seguro, que ese es del banco.'
      ],
      repetir: 'Cuatro pruebas: cuándo, dónde, con qué y por qué. Y al fiscal, el método y el móvil claritos.' }
  ],
  alMostrar: {
    cabello: { da: [], respuesta: [
      'INSP: Aquí tienes el mechón.',
      'Dámelo. Y no respires encima. Esto me va a llevar tres días y me va a decir diez meses.'
    ], variantes: [{ si: 'lab:cabello', da: [], respuesta: [
      'INSP: ¿Entonces el pelo ya habló?',
      'Como una cotorra. Muchas dosis, en tandas, y meses enteros limpios. Esto no es un accidente de fábrica.',
      'INSP: ¿Por qué no?',
      'Porque un accidente no se toma vacaciones en julio y vuelve con ganas en agosto.'
    ] }] },
    grafica: { da: [], respuesta: [
      'INSP: Vamos a leerla otra vez, que me pierdo.',
      'Mira: marzo, primera subida. Primavera, picos pequeños y seguidos. Julio, nada. Agosto, el escándalo. Octubre, nada. Y el 31, el pico más alto.',
      'INSP: La última, en el hospital.',
      'En el hospital, con él aislado hasta el día anterior. Esa es la que me quita el sueño a mí.'
    ] },
    termo: { da: [], respuesta: [
      'INSP: Te traigo un termo fregado con lejía.',
      'Lo que tú me traes es la goma de la tapa. Nadie desmonta la goma. Dame dos horas.'
    ], variantes: [{ si: 'talio_termo', da: [], respuesta: [
      'INSP: Talio y caldo de gallina.',
      'Talio, caldo, zanahoria y apio. Te lo digo con receta y todo.',
      'INSP: Entonces ya sé cómo se lo daban.',
      'Sabes cómo. No sabes quién: por ese termo han pasado tres manos por lo menos.'
    ] }] },
    gotas: { da: [], respuesta: [
      'INSP: Las gotas milagrosas.',
      'Trae. Si esto cura algo, me hago yo curandera y me compro un chalé.'
    ], variantes: [{ si: 'gotas_limpias', da: [], respuesta: [
      'INSP: Agua y manzanilla, dices.',
      'Y anís, que es lo que le daba el calorcito de «ay, me está haciendo efecto».',
      'INSP: Entonces el curandero no lo mató.',
      'El curandero le robó treinta euros cada quince días. Que es otro delito, pero de otro cajón.'
    ] }] },
    cepillo: { da: [], respuesta: [
      'INSP: Pelo de la viuda.',
      '¿Con permiso?',
      'INSP: Con permiso y con ganas: me lo ha dado ella.',
      'Entonces dámelo. Y vete haciéndote a la idea de que a lo mejor no te gusta el resultado.'
    ], variantes: [{ si: 'nuria_bebio', da: [], respuesta: [
      'INSP: Nuria también tenía talio.',
      'Poquísimo, y solo en primavera. Eso no es una envenenadora: eso es alguien que comió del mismo puchero.',
      'INSP: ¿Seguro?',
      'Mira la cantidad. Quien lo echa, no se lo toma. Y quien se lo toma sin saberlo, aparece así: a sorbitos y por temporadas.'
    ] }] },
    frasco: { da: [], respuesta: [
      'INSP: Talio de la fábrica, lacrado desde febrero.',
      'Pésalo tú misma si quieres. Pero déjame mirarlo por dentro, que lo importante no es cuánto hay: es qué lleva.'
    ], variantes: [{ si: 'talio_distinto', da: [], respuesta: [
      'INSP: O sea, que el de la fábrica no es el nuestro.',
      'Ni de lejos. El tuyo lleva harina y un tinte azul: eso es matarratas antiguo, de droguería.',
      'INSP: ¿Y dónde encuentro yo hoy una lata de esas?',
      'En una casa donde no se tire nada. ¿Conoces tú alguna?'
    ] }] },
    lata: { da: [], respuesta: [
      'INSP: Mira lo que había en una caja de donaciones.',
      '(Se pone los guantes muy despacio.) Dámela. Y reza, que si esto es lo que parece, se acabó el caso.'
    ], variantes: [{ si: 'huella_beatriz', da: [], respuesta: [
      'INSP: La huella de la cinta.',
      'De Beatriz Montero, y en el lado del pegamento. Para dejarla ahí hay que estar cerrando la lata, no abriéndola de niña.',
      'INSP: ¿Eso lo mantienes delante de un juez?',
      'Lo mantengo delante de un juez, de un obispo y de mi madre.'
    ] }] },
    hilo: { da: [], respuesta: [
      'INSP: Lana granate, de un armario con cuarenta años de polvo.',
      'Y la lana sin polvo, claro. Trae: te digo de qué prenda es antes de comer.'
    ], variantes: [{ si: 'fibra_beatriz', da: [], respuesta: [
      'INSP: El poncho.',
      'Tejido a mano, lana gruesa, tinte granate de los nuevos. Es de este año, De la Peña.',
      'INSP: Y el polvo de ese estante es de hace cuarenta.',
      'Pues ya tienes a alguien con poncho nuevo metiendo la mano donde no debía.'
    ] }] },
    analitica: { da: ['talio'], respuesta: [
      'INSP: El análisis del hospital.',
      'Talio altísimo. Esto no es ambiental, ni laboral, ni mala suerte: a este hombre lo envenenaron.',
      'INSP: ¿Y podemos saber cuándo?',
      'Para eso he pedido el pelo. Lo demás son suposiciones, y de esas ya tenemos bastantes en el pasillo.'
    ] },
    registro_visitas: { da: [], respuesta: [
      'INSP: El registro de la planta.',
      'Pon esto al lado de mi gráfica y mira la fecha del pico más alto.',
      'INSP: El 31 de octubre.',
      'Pues ahí tienes la lista de quién pudo darle algo ese día. Es cortita, y eso en mi oficio es una bendición.'
    ] },
    hoja_dieta: { da: [], respuesta: [
      'INSP: Esa noche devolvió la cena entera.',
      '«Ya he cenado». Dos palabras y una hora: eso en el juicio vale más que mi microscopio.',
      'INSP: Lo dudo.',
      'Yo también, pero queda muy bien dicho.'
    ] },
    extractos: { da: [], respuesta: [
      'INSP: ¿Y esto te dice algo?',
      'A mí, que alguien iba sacando dinero a manos llenas. Pero yo de números solo sé los míos y están fatal.',
      'INSP: El móvil no se mide con microscopio.',
      'No. El móvil lo pones tú. Yo solo pongo el cuándo y el con qué.'
    ] }
  },
  neutras: [
    ['INSP: ¿Esto te sirve?', 'Ahora mismo, no. Guárdalo, que a veces las piezas encajan al final.'],
    ['INSP: ¿Y con esto qué hago?', 'Mirarlo otra vez dentro de dos días. Tú y yo somos muy de segundas miradas.'],
    ['INSP: ¿Te lo dejo?', 'Déjamelo, pero no me lo apuntes como urgente, que ya tengo nueve urgencias.']
  ]
}
};
PERSONAS.forEach(p => Object.assign(p, DIALOGOS[p.id]));

/* ───────────────────────── AYUDA (Inés, por teléfono) ─────────────────────────
   Se da la primera cuya condición se cumple: cada consejo desaparece en cuanto se da ese paso. */
const AYUDA = [
  { si: '!aviso', texto: 'Empieza por la agente Prieto, que está ahí contigo en el cementerio. Que te cuente por qué hemos desenterrado a este hombre.' },
  { si: '!certificado', texto: 'En el banco de piedra hay una carpeta azul con el certificado de defunción. Léelo entero, sobre todo la causa.' },
  { si: '!entierro_rapido', texto: 'Habla con Anselmo, el sepulturero. Lleva cuarenta y dos años ahí y se acuerda de todos los entierros.' },
  { si: '!cabello', texto: 'Vente al laboratorio: coche patrulla y en comisaría cruzas la puerta del fondo. Te he dejado un sobre junto al microscopio.' },
  { si: '!lab:cabello', texto: 'Ese mechón hay que analizarlo. Diez centímetros son diez meses de su vida: déjame medirlo trocito a trocito.' },
  { si: '!grafica', texto: 'Ya está el pelo medido. Coge la carpeta de mi mesa: ahí tienes la gráfica, mes por mes.' },
  { si: '!sintomas', texto: 'Ve a casa de Gabriel, en el portal azul de la plaza, y que su mujer te cuente desde cuándo estaba malo y cómo.' },
  { si: '!analitica', texto: 'Sube al hospital, planta cuarta. En el carrito del control hay un sobre de resultados. Eso es lo que llegó tarde.' },
  { si: '!aislamiento', texto: 'Pregúntale a la doctora Blasco por el ingreso. Quiero saber quién podía entrar en esa habitación y quién no.' },
  { si: '!registro_visitas', texto: 'En el mostrador de la planta hay un libro de visitas. Mira las firmas del jueves 31 y apunta las horas.' },
  { si: '!hoja_dieta', texto: 'Entra en la 412. A los pies de la cama cuelga la tablilla de la dieta. Quiero saber qué cenó esa noche.' },
  { si: '!crisis', texto: 'Vuelve con la doctora y pregúntale por la madrugada siguiente. Quiero saber cómo empeoró y a qué hora.' },
  { si: '!termo_caldo', texto: 'Paqui, la auxiliar del carro, estaba de turno el 31. Pregúntale por la visita de esa noche. Esa mujer lo ve todo.' },
  { si: '!beatriz_sale', texto: 'Sigue con Paqui: pregúntale cuánto rato estuvo la hermana en la habitación.' },
  { si: '!gabriel_desconfia', texto: 'Vuelve con la viuda y pregúntale qué comía Gabriel. Sobre todo a partir de octubre.' },
  { si: '!termo', texto: 'En la encimera de esa cocina hay un termo verde desmontado. Tráemelo, que los termos me caen muy bien.' },
  { si: '!lab:termo', texto: 'Analíza ese termo en el laboratorio. Nadie friega la goma de la tapa, y ahí es donde se queda todo.' },
  { si: '!gotas', texto: 'En el estante de las especias hay un frasquito con cuentagotas. Milagros a treinta euros. Cógelo.' },
  { si: '!lab:gotas', texto: 'Tráeme esas gotas y salimos de dudas con el curandero. No tardo nada.' },
  { si: '!celso_estafa', texto: 'El curandero está citado en comisaría. Pregúntale qué lleva su elixir, a ver qué se inventa.' },
  { si: '!celso_beatriz', texto: 'Sigue con él: pregúntale cómo llegó Gabriel a su consulta y quién pagaba las gotas.' },
  { si: '!nuria_pelo', texto: 'Ahora que sabes lo del pelo, pregúntale a la viuda si ella ha estado mala este año. Fíjate en su pelo.' },
  { si: '!cepillo', texto: 'Pídele el cepillo del neceser. Si ella también tiene talio, eso cambia las cosas; si no, también.' },
  { si: '!lab:cepillo', texto: 'Tráeme ese cepillo. Un pelo de más en el laboratorio nunca ha hecho daño a nadie.' },
  { si: '!poliza', texto: 'Entra en el estudio de Gabriel, al fondo de la cocina, y abre el archivador verde. Ahí guardaba los papeles serios.' },
  { si: '!denuncia', texto: 'En la bandeja de papeles del estudio hay un documento grapado. Léelo: va de la fábrica y de un químico.' },
  { si: '!billetes', texto: 'En el corcho del estudio hay unos billetes de tren prendidos. Mira las fechas, que las fechas lo son todo en este caso.' },
  { si: '!hipoteca', texto: 'Ya puedes ir a la notaría de la plaza: lleva la póliza y pide la escritura del préstamo. A ver quién cobra ese seguro.' },
  { si: '!oferta_hotel', texto: 'Pregúntale a don Evaristo por la Casa de la Hoz. Esa casa vale mucho dinero y en esta historia todavía no la ha nombrado nadie.' },
  { si: '!damian_pasillo', texto: 'La fábrica está abierta: en la plaza, calle abajo, la chimenea de ladrillo. Pregúntale al químico qué hizo el 31 en el hospital.' },
  { si: '!damian_candado', texto: 'Aprieta un poco a Damián: pregúntale cuánto tiempo estuvo el armario del talio sin candado y quién pasaba por allí.' },
  { si: '!cuadrante', texto: 'En el tablón de la nave hay un cuadrante de turnos. Mira quién trabajó en julio y qué pasó en agosto.' },
  { si: '!fermin_llave', texto: 'Habla con Fermín, el portero. Pídele la llave del almacén de reactivos, que la tiene en el cinturón.' },
  { si: '!frasco', texto: 'Entra en el almacén. Detrás de la rejilla hay un frasco apartado de los demás, con lacre. Ese es el talio.' },
  { si: '!lab:frasco', texto: 'Tráeme el frasco. No me interesa cuánto queda: me interesa qué lleva mezclado.' },
  { si: '!libro_reactivos', texto: 'En el atril del almacén hay un libro de registro. Busca el talio y mira quién firmó la salida.' },
  { si: '!albaran', texto: 'Ya sabes qué buscar: vuelve a la garita de Fermín y pídele los papeles de febrero. Si ese medio frasco se destruyó, estará ahí.' },
  { si: '!fermin_caja', texto: 'Pregúntale a Fermín por las cajas de donaciones del almacén. Quiero saber cuál trajo la familia Montero.' },
  { si: '!caja', texto: 'Abre esa caja del almacén y mira el recibo pegado en la solapa: la fecha y la firma.' },
  { si: '!lata', texto: 'Dentro de la caja asoma una lata amarilla y negra, con cinta adhesiva nueva. Esa. Cógela con cuidado.' },
  { si: '!amalia_cuentas', texto: 'Ve a la residencia de la plaza, con doña Amalia. Pregúntale quién le lleva el dinero. Y escúchala hasta el final.' },
  { si: '!extractos', texto: 'Te ha hablado de una caja de galletas: está en la mesita de la galería. Ábrela, que te la ha ofrecido ella.' },
  { si: '!burofax', texto: 'Con lo del dinero en la mano, vuelve al estudio y abre la carpeta azul que pone «Mamá». Ahora sí tienes motivo.' },
  { si: '!testamento', texto: 'Lleva el burofax a don Evaristo y pídele el testamento de doña Amalia. Léete la cláusula pequeña.' },
  { si: '!beatriz_dice_pasillo', texto: 'Ve a la Casa de la Hoz, en la plaza, y que la hermana te cuente qué hizo el 31 en el hospital. Déjala hablar.' },
  { si: '!credencial', texto: 'En el salón de esa casa hay un marco con la credencial del Camino. Fíjate en las fechas y en lo que se trajo de Santiago.' },
  { si: '!beatriz_termo', texto: 'Beatriz te ha dicho dos minutos y el registro dice media hora. Enséñaselo y verás cómo aparece un termo.' },
  { si: '!amalia_llave', texto: 'Pregúntale a doña Amalia por el sótano de la casa. Y pídele la llave, que te la va a dar encantada.' },
  { si: '!lugar:sotano', texto: 'Ya tienes la llave: en el salón, la puerta baja de los dos escalones. Abajo está la droguería del abuelo.' },
  { si: '!hueco', texto: 'Mira el estante que te queda a la altura de los ojos. Donde el polvo está roto es donde falta algo.' },
  { si: '!libro_drogueria', texto: 'Encima del mostrador del sótano hay un libro de existencias. Busca el raticida y lee de qué estaba hecho.' },
  { si: '!hilo', texto: 'Al lado del hueco, la puerta del armario está astillada. Hay una hebra enganchada y no tiene polvo. Cógela.' },
  { si: '!lab:hilo', texto: 'Tráeme esa hebra. La lana es muy habladora, ya lo sabes.' },
  { si: '!lab:lata', texto: 'Ahora sí: analízame la lata. Quiero saber qué lleva dentro y quién pegó esa cinta.' },
  { si: '!beatriz_derrumbe', texto: 'Ve a la Casa de la Hoz y enséñale la lata a Beatriz. Con su huella en la cinta. Y luego respira, De la Peña.' },
  { si: null, texto: 'Ya lo tienes todo. Cuatro pruebas: cuándo, dónde, con qué y por qué. Y al fiscal, el método y el móvil bien claros.' }
];

/* ───────────────────────── SOLUCIÓN ───────────────────────── */
const FINAL = [
  { texto: 'Beatriz Montero llevaba veinte años siendo la hija que se queda. Cuidaba de su madre, llevaba su dinero y, de ese dinero, fue tomando lo que le pareció justo: ochenta y seis mil euros en dos años.' },
  { texto: 'En junio del año anterior su madre le enseñó los extractos a Gabriel. El 4 de marzo, Beatriz recibió un burofax de su hermano: o le explicaba el dinero, o iba al juez.' },
  { texto: 'Bajó al sótano, a la droguería cerrada del abuelo, y cogió del estante cuarto una lata de raticida «El Sereno»: talio con harina y tinte azul, prohibido desde 1975 y nunca tirado.', vineta: 'final1' },
  { texto: 'Desde entonces, le dio de comer. Caldo, puchero y tápers, una dosis pequeña cada semana. Gabriel enfermaba, mejoraba y volvía a caer. Nueve médicos buscaron un nombre que no existía.', vineta: 'final2' },
  { texto: 'El pelo lo apuntó todo. En julio, mientras ella sellaba su credencial camino de Santiago, no hubo ni una dosis. En agosto, con la mujer de Gabriel en Vigo y la fiambrera subiendo la cuesta, llegó lo peor.' },
  { texto: 'En octubre, Gabriel dejó de aceptar comida de casa. No lo denunció, no lo dijo: solo dejó de comer de lo que le traían. Y mejoró. Por eso el 31 le levantaron el aislamiento.' },
  { texto: 'Esa noche ella entró a las 19:30 con un termo verde y le dio caldo a cucharadas delante de una auxiliar. A las 20:05 se fue con el termo en el bolso, fregado en el lavabo.', vineta: 'final3' },
  { texto: 'La mañana del entierro llevó al museo de la fábrica una caja de latas viejas de la droguería, firmando con el nombre de su cuñada. En el fondo iba la lata, cerrada con cinta adhesiva nueva.' },
  { texto: 'Y ahí dejó su huella, por el lado del pegamento. Lo demás lo contaron diez centímetros de cabello: el único testigo de esta historia que no se contradijo ni una vez.', vineta: 'final4' }
];
FINAL.forEach(f => { if (f.vineta) f.arte = VINETAS[f.vineta]; });

window.CASOS = window.CASOS || {};
window.CASOS.caso3 = {
  id: 'caso3', titulo: 'La memoria del cabello',
  sinopsis: 'Un hombre de 41 años muere tras ocho meses de una enfermedad que nadie supo nombrar. Lo enterraron deprisa. Once días después llega al hospital un análisis que lo cambia todo.',
  lugar: 'Cuenca', duracion: '70 min', dificultad: 3,
  real: {
    etiqueta: 'Basado en un caso real',
    titulo: 'El caso real: el diario escrito en un cabello',
    texto: [
      'Este caso está inspirado en la muerte de un electricista de 32 años de Pensilvania (Estados Unidos), que enfermó en 1991 y murió aquel septiembre tras meses de dolores, parálisis y caída del cabello. Los análisis detectaron talio, y la primera hipótesis fue un accidente: había estado trabajando en un laboratorio universitario donde se guardaba ese metal.',
      'El caso se reabrió en 1994, cuando el cuerpo fue exhumado. El toxicólogo Fredric Rieders aplicó el análisis segmental del cabello: como el pelo crece aproximadamente un centímetro al mes y va fijando en cada tramo lo que circula por la sangre, cortarlo en segmentos y medirlos uno a uno permite reconstruir un calendario de exposición. Según se expuso en el procedimiento, los cabellos más largos cubrían unos 329 días y mostraban muchas dosis, con subidas y meses casi limpios, además de un fuerte aumento final durante el ingreso hospitalario: no era una exposición accidental única, sino un envenenamiento repetido, y la última dosis se administró estando el enfermo en el hospital.',
      'Ese calendario se comparó con quién había estado cerca en cada tramo. La única persona presente en todas las subidas era su esposa, que en 1997 admitió los hechos en un acuerdo con la fiscalía y fue condenada. El móvil que se le atribuyó fue económico: un seguro de vida.',
      'Para este caso hemos cambiado todo lo demás. La acción se traslada a Cuenca, y son inventados los nombres, las fechas, los lugares, la familia, el motivo, el origen del veneno y la culpable: aquí el móvil no es un seguro —esa es precisamente una de las pistas falsas— sino el dinero sustraído a una madre y la herencia de una casa. Lo único que se ha respetado del caso real es el mecanismo forense: el talio imita una enfermedad de los nervios, no se encuentra si no se busca a propósito, y el cabello conserva, milímetro a milímetro, el calendario de lo que entró en el cuerpo.',
      'El talio llegó a llamarse «el veneno del heredero» porque no tiene color, olor ni sabor. Se usó en raticidas hasta los años setenta, y por eso en Europa se mezclaba con harina y colorante: para que se notara. En España su venta libre quedó prohibida en esa misma época.'
    ],
    fuentes: [
      'Times Leader (Wilkes-Barre), crónicas del caso',
      'The Seattle Times, 5 de enero de 1997: «With the iced tea came a painful death»',
      'Crime Library, sección de toxicología forense y casos de Cyril Wecht',
      'Forensic Files, episodio sobre este caso (serie documental)',
      'Wikipedia: Fredric Rieders (National Medical Services)'
    ]
  },
  intro: [
    'Martes, ocho de la mañana. En Cuenca llueve de lado y el cementerio está en lo más alto, porque aquí hasta los muertos suben cuesta arriba.',
    'Gabriel Montero, 41 años, murió hace dos semanas tras ocho meses de una enfermedad que nueve médicos no supieron nombrar. Lo enterraron al día siguiente.',
    'Ayer llegó al hospital un análisis que él se hizo en vida. Llegó once días tarde. Y por eso hoy estamos aquí, con una carpa, una pala y una pregunta.'
  ],
  inicio: 'cementerio',
  lugares: LUGARES, pistas: PISTAS, personas: PERSONAS, hechos: HECHOS, ayuda: AYUDA,
  laboratorio: { persona: 'tecnica', lugar: 'laboratorio' },
  acusacion: {
    preguntas: [
      { id: 'metodo', texto: '¿Cómo lo envenenaron?',
        opciones: [
          { id: 'frasco_fabrica', texto: 'Con talio puro robado del almacén de la fábrica' },
          { id: 'caldo', texto: 'Con matarratas antiguo de la droguería, en el caldo del termo' },
          { id: 'elixir', texto: 'Con las gotas depurativas del curandero' },
          { id: 'gotero', texto: 'Con una inyección en el gotero del hospital' }
        ], correcta: 'caldo',
        fallo: 'El talio de la fábrica era puro y se destruyó con albarán; las gotas eran agua con manzanilla, y en el gotero no habría dejado restos de caldo de gallina bajo la goma del termo.' },
      { id: 'movil', texto: '¿Por qué lo mató?',
        opciones: [
          { id: 'seguro', texto: 'Para cobrar el seguro de vida de 250.000 €' },
          { id: 'denuncia', texto: 'Para evitar la vista de la denuncia de la fábrica' },
          { id: 'dinero', texto: 'Para tapar el dinero de su madre y quedarse con la casa' },
          { id: 'celos', texto: 'Por celos de la mujer de Gabriel' }
        ], correcta: 'dinero',
        fallo: 'El seguro lo cobraba el banco, no la familia. Y la denuncia de la fábrica seguía adelante con Gabriel muerto: los expedientes no se mueren.' }
    ]
  },
  solucion: {
    culpable: 'beatriz', clavesMinimas: 4,
    fallo: {
      culpable: 'Algo no encaja, inspectora. Esa persona tiene secretos, pero mire la gráfica del cabello: ¿quién estaba cerca en los meses de las subidas y lejos en los meses limpios? Y sobre todo, ¿quién pudo darle algo la noche del 31?',
      pruebas: 'Va por buen camino, pero con estas pruebas no basta. Algunas demuestran que hubo un envenenamiento, no quién lo hizo. Necesito cuándo, quién estaba allí, con qué y por qué.',
      situa: 'Estas pruebas explican el veneno y el motivo, pero ninguna coloca a {persona} con las manos en la comida ni en el estante del raticida.',
      porPersona: {
        nuria: 'La viuda no gana nada con esa muerte: el seguro lo cobra el banco. Y en su propio cabello hay talio de primavera, en cantidades de quien bebe sin saberlo. En agosto, el mes de las dosis grandes, estaba en Vigo, con billetes de tren y una madre de testigo.',
        damian: 'El químico tenía motivo y tenía talio, pero su medio frasco se destruyó con albarán y tres firmas, el de Gabriel venía mezclado con harina y tinte, en agosto la fábrica estuvo precintada y el 31 no pasó de la puerta: una auxiliar lo tuvo delante los quince minutos.',
        celso: 'El curandero es un estafador de manual: treinta euros por agua con manzanilla y anís. Pero en sus gotas no hay talio, nunca entró en el hospital y las mejorías de las que presumía eran los meses en que el veneno descansaba.'
      },
      porPrueba: {
        poliza: 'El seguro de vida no demuestra nada: lo cobra el banco. Esa póliza acusa a quien no fue.',
        libro_reactivos: 'La salida de talio del almacén está explicada: hay albarán de destrucción firmado por tres personas. Ese frasco no mató a nadie.',
        frasco: 'El talio de la fábrica es puro y el de Gabriel venía con harina y tinte azul. No es el mismo veneno.',
        gotas: 'Las gotas del curandero son agua, manzanilla y anís. Eso es una estafa, no un homicidio.'
      }
    },
    final: FINAL,
    epilogo: [
      'Beatriz Montero declaró con abogado al día siguiente. Lo reconoció todo menos lo del 31: sigue diciendo que aquella noche solo le llevó un caldo.',
      'En su habitación aparecieron el poncho granate, doblado, y una libreta con las cuentas de su madre al céntimo. Cuadraban todas. Era la única contabilidad honrada de la casa.',
      'Doña Amalia revocó los poderes y revocó el testamento. Luego pidió que la bajaran al cementerio, por primera vez en dos años, y estuvo un rato largo sin decir nada. Dice que ya ha llorado bastante delante de testigos.',
      'Nuria Salcedo ha vuelto a quinto. En la mesa del fondo de su clase hay un proyector de latón del que faltaba una pieza. Entre todos le han puesto una de cartón, y funciona.',
      'Damián Urrutia perdió la vista del 12 de noviembre: el expediente siguió adelante sin Gabriel, igual que él había dicho. Ha puesto su nombre a la sala de las pulidoras del museo.',
      'A Celso Bermejo le han abierto tres expedientes y le han cerrado la consulta. Sigue diciendo que su elixir funcionaba. En eso tiene razón: funcionaba exactamente los meses en que nadie echaba talio en el puchero.',
      'Paqui apuntó en la hoja del día, con su letra: «Me ha dado las gracias una inspectora». Y Fermín pidió una copia del albarán «para el archivo», que ya tiene treinta y seis años de antigüedad.',
      'Inés archivó el caso con una nota en la tapa: «El cuerpo se entierra, el pelo se queda. Que nadie vuelva a decirme que una muestra es poca cosa».'
    ]
  }
};
/* Alias por número, sin que el catálogo lo cuente dos veces */
try { Object.defineProperty(window.CASOS, '3', { value: window.CASOS.caso3, enumerable: false, configurable: true }); } catch (e) { }
})();
