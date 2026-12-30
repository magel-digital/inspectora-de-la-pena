/* CASO 6 — «La noche del balneario»  (dueño: GUION-6). Basado en un caso real. El más difícil: dos crímenes separados por veinte años.
   Formato: CONTRATO.md + cabecera de caso1.js (diálogos v2). Se registra en window.CASOS.caso6 y en window.CASOS[6] (alias no enumerable).
   Usa además (ya lo lee el motor): personas[].corto / sospechosoSi · hechos[].orden · pistas[].situa · analisis.correcto / fibra / prendas · solucion.fallo.porPersona / porPrueba / situa
     · acusacion.preguntas (tres) · lugares[].figurantes · lugares[].exterior.
   Nuevo y OPCIONAL para el motor:
   · ayuda[].parca  → versión más corta del mismo consejo.   · ayudaModo = { parcaTras: 3, sinGuia: true } → tras 3 ayudas seguidas usar `parca`;
     sinGuia: no ofrecer «Llévame» ni «Dímelo más claro» (el contrato pide que en este caso Inés nunca dé el paso exacto).
   Comprobación: node test/guion6_check.js [-v]

   LA VERDAD (para no perderse)
   2006 · lun 6 nov: Dani lleva al laboratorio dos cajas de agua. · vie 10: discute a voces con Aurora por el agua. · vie 17: 13:05 llega el resultado por fax; 17:12 Leonor cita a Dani
   desde la extensión 9; 20:40 Víctor sale con Silvia en el coche; 21:34-21:52 los dos, parados en el paso a nivel; hacia las 21:30 Leonor mata a Aurora y dispara a Dani al entrar;
   21:50 Nino hace tres instantáneas y baja a pie a dar aviso; 22:05 Víctor llega y encuentra a Leonor; 22:12 Víctor llama al 112; 22:16 Rogelio recibe el aviso; 22:25 Leonor «llega»; 22:41 llega Rogelio.
   2026 · jue 5 nov: Nino llama a Consuelo. · vie 6: anónimo de Rogelio. · sáb 7: 18:20 Nino llama a «la nueve»; 22:38-23:04 proyección a oscuras; 22:41 Jimena baja a por hielo y se cruza con Nino
   (22:45); 22:50 atropello; 22:58 Jimena lo encuentra; 22:59 llama a Silvia; 23:06 llega Leonor a pie. · lun 9: empieza el juego. · mar 17: prescribe. */
(function () {
'use strict';
const sal = (id, nombre, destino, si, bloqueado) => ({ id, tipo: 'salida', nombre, destino, si: si || null, ...(bloqueado ? { bloqueado } : {}) });
const pis = (id, nombre, pista, si, bloqueado) => ({ id, tipo: 'pista', nombre, pista, si: si || null, ...(bloqueado ? { bloqueado } : {}) });
const per = (id, nombre, persona, si) => ({ id, tipo: 'persona', nombre, persona, si: si || null });
const dec = (id, nombre, texto) => ({ id, tipo: 'decorado', nombre, texto });

/* ───────────────────────── LUGARES ───────────────────────── */
const LUGARES = [
{
  id: 'carretera', nombre: 'Carretera del balneario', edificio: 'Carretera', exterior: true,
  descripcion: 'Lunes 9 de noviembre, nueve de la mañana. Plátanos, lluvia y una curva. El sábado, aquí, alguien no frenó.',
  arte: 'Carretera estrecha de montaña bordeada de plátanos de sombra con hojas ocres, mañana de lluvia fina y niebla. FONDO CENTRO: al final de la carretera, un gran balneario de 1900 con galería acristalada y luces cálidas (salida). PRIMER PLANO CENTRO: asfalto mojado, liso, SIN marcas de frenada, con una marca de tiza circular. PRIMER PLANO IZQUIERDA: cuneta con hierba y, sobre una hoja, una escamita de pintura clara, con un brillo. IZQUIERDA, segundo plano: camino que baja a un pueblo de tejados de pizarra (salida al estudio). DERECHA, segundo plano: desvío con señal azul sin texto (salida al hospital). PRIMER PLANO DERECHA: coche patrulla aparcado (salida). FONDO DERECHA: carretera que se aleja junto a una vía de tren (salida). Dejar libre el CENTRO-DERECHA (ahí va Jimena).',
  ambiente: ['lluvia', 'niebla', 'panoramica'], visibleSi: null,
  elementos: [
    sal('ca_balneario', 'Balneario de Fuentearcos', 'vestibulo'),
    sal('ca_pueblo', 'Bajar al pueblo: estudio de Nino', 'estudio'),
    sal('ca_hospital', 'Desvío al hospital', 'hospital'),
    sal('ca_patrulla', 'Coche patrulla: ir a comisaría', 'comisaria'),
    sal('ca_via', 'Carretera de la estación', 'paso_nivel', 'victor_salida', 'La carretera de la estación. Nueve kilómetros de curvas. No voy a marearme sin saber para qué.'),
    pis('ca_escama', 'Algo claro en la cuneta', 'escama'),
    pis('ca_asfalto', 'Asfalto de la curva', 'asfalto'),
    per('ca_jimena', 'Jimena Ansorena', 'jimena', '!lugar:vestibulo')
  ],
  figurantes: [{ id: 'fig_ciclista', nombre: 'Ciclista empapado', arte: 'Hombre de unos 50 años con maillot y chubasquero transparente, parado junto a su bicicleta, chorreando y con cara de arrepentimiento.', textos: ['No, no vi nada. Llevo una hora sin ver nada. Es la lluvia.', 'Mi mujer me regaló la bici. Empiezo a sospechar de ella.', '¿Hay cafetería en el balneario? Dígame que sí.'] }]
},
{
  id: 'vestibulo', nombre: 'Vestíbulo', edificio: 'Balneario de Fuentearcos',
  descripcion: 'Mármol, palmeras y una centralita con clavijas. Todo brilla. Reabren en doce días y ya huele a miedo de estreno.',
  arte: 'Gran vestíbulo de balneario de 1900 restaurado: suelo de mármol en damero, columnas de hierro, palmeras en macetas, lámpara de cristal encendida, lluvia tras los ventanales. IZQUIERDA: mostrador de recepción de madera con una centralita telefónica antigua de clavijas y, al lado, una moderna con un cartoncito de extensiones; detrás, un tablero con llaves. PRIMER PLANO IZQUIERDA, bajo el mostrador: cajón abierto con carpetas de facturas viejas. FONDO CENTRO: arco hacia una galería acristalada con luz verdosa (salida). FONDO DERECHA: puerta blanca con una cruz verde (salida a la consulta). DERECHA: puerta de roble oscura cerrada, con restos de un precinto viejo (salida al gabinete). BORDE DERECHO: puerta giratoria a la calle (salida). ARRIBA CENTRO: retrato al óleo de una mujer morena de unos 40 años. Remedios, sentada tras el mostrador; Jimena, de pie, CENTRO-DERECHA.',
  ambiente: ['lampara', 'panoramica'], visibleSi: null,
  elementos: [
    sal('ve_calle', 'Salir a la carretera', 'carretera'),
    sal('ve_galeria', 'Galería de baños', 'galeria'),
    sal('ve_consulta', 'Consulta médica', 'consulta'),
    sal('ve_gabinete', 'Puerta de roble', 'gabinete', 'llave_gabinete', 'Una puerta de roble con restos de precinto. Todos la rodean sin mirarla. Nadie ha entrado en veinte años.'),
    pis('ve_centralita', 'Cartón de extensiones', 'centralita_hoy'),
    pis('ve_cajon', 'Cajón de facturas', 'factura_telefono', 'rem_guarda', 'Un cajón con facturas desde que existe el papel. Sin saber qué año busco, me jubilo aquí dentro.'),
    per('ve_remedios', 'Remedios Olmo, la telefonista', 'remedios'),
    per('ve_jimena', 'Jimena Ansorena', 'jimena'),
    dec('ve_retrato', 'Retrato de Aurora', 'Aurora Medrano. Mira la puerta de roble. O el pintor tenía mala idea o la tuvo quien colgó el cuadro.')
  ]
},
{
  id: 'galeria', nombre: 'Galería de baños', edificio: 'Balneario de Fuentearcos',
  descripcion: 'Cristales, azulejos y un vapor que empaña hasta las intenciones. Aquí cenaron el sábado ciento diez personas.',
  arte: 'Larga galería acristalada de balneario, azulejos verdes y blancos, piscina termal humeante a la IZQUIERDA, lluvia en los cristales y farolas de globo encendidas. CENTRO y FONDO: mesas redondas de banquete a medio recoger, manteles blancos; una mesa principal con varias sillas. PRIMER PLANO DERECHA: trípode con una cámara de vídeo y un proyector sobre un carrito. FONDO CENTRO: pantalla blanca de proyección. DERECHA: puerta de servicio verde (salida a la cochera). BORDE IZQUIERDO: arco al vestíbulo (salida). IZQUIERDA, junto al agua: pila de toallas blancas. Silvia, junto a las toallas; Víctor, CENTRO-DERECHA, junto a la mesa principal.',
  ambiente: ['niebla', 'lampara'], visibleSi: null,
  elementos: [
    sal('ga_vestibulo', 'Volver al vestíbulo', 'vestibulo'),
    sal('ga_cochera', 'Puerta de servicio: cochera', 'cochera', 'coche_balneario', 'La puerta de servicio. Da a la cochera, a los contenedores y al frío. Hoy no tengo recado en ninguno de los tres.'),
    pis('ga_camara', 'Cámara de vídeo', 'video_cena'),
    per('ga_victor', 'Víctor Ansorena', 'victor', '!victor_no_fue'),
    per('ga_victor2', 'Víctor Ansorena', 'victor', 'lab:bata'),
    per('ga_silvia', 'Silvia Tejedor', 'silvia'),
    dec('ga_piscina', 'Piscina termal', 'Treinta y siete grados todo el año. La única del balneario que no se ha enfriado con mi llegada.'),
    dec('ga_mesas', 'Mesas de la cena', 'Ciento diez cubiertos y nadie ha recogido. Cuando ocurre algo así, lo primero que se para son los lavavajillas.')
  ],
  figurantes: [{ id: 'fig_camarero', nombre: 'Camarero agotado', arte: 'Camarero de unos 25 años, chaleco negro, pajarita suelta, una torre de platos en los brazos y ojeras.', textos: ['Se apagó la luz y me senté. Es lo único que recuerdo. Fue precioso.', 'El alcalde pidió dos postres. Eso sí lo puedo declarar.', 'Si detiene a alguien, que sea a quien inventó las servilletas en forma de cisne.'] }]
},
{
  id: 'consulta', nombre: 'Consulta médica', edificio: 'Balneario de Fuentearcos',
  descripcion: 'Una consulta de las de antes: báscula de pesas, camilla de cuero y olor a tomillo. Dan ganas de estar un poco enferma.',
  arte: 'Consulta médica elegante y antigua dentro de un balneario, luz cálida de una lámpara verde, lluvia en la ventana que da al jardín. CENTRO: escritorio de nogal con una tetera de porcelana humeante y dos tazas. IZQUIERDA: camilla de cuero marrón y báscula de pesas. DERECHA, pared: varios diplomas y certificados enmarcados, uno con un sello verde. FONDO IZQUIERDA: perchero con una bata blanca impecable y un chal de seda azul. FONDO DERECHA: puerta interior estrecha, cerrada, que da a un pasillo de servicio. PRIMER PLANO DERECHA: maletín de médico de cuero negro. BORDE IZQUIERDO: puerta al vestíbulo (salida). La doctora, de pie detrás del escritorio, CENTRO-DERECHA.',
  ambiente: ['lampara', 'lluvia'], visibleSi: null,
  elementos: [
    sal('cs_vestibulo', 'Volver al vestíbulo', 'vestibulo'),
    pis('cs_marco', 'Marco con sello verde', 'certificado_agua', 'agua_mala', 'Diplomas, títulos y un certificado del agua, de 2006, con un sello verde. Muy bonito el marco.'),
    per('cs_leonor', 'Doctora Leonor Baena', 'leonor', '!lab:bata'),
    dec('cs_bascula', 'Báscula de pesas', 'No, gracias. Tengo derecho a guardar silencio.'),
    dec('cs_tetera', 'Tetera', 'Tomillo con miel. Lleva aquí la receta contra todo. Contra las preguntas, todavía no.'),
    dec('cs_puerta', 'Puerta estrecha', 'Una puerta al pasillo de servicio. En estos edificios, los huéspedes iban por delante y la verdad iba por detrás.')
  ]
},
{
  id: 'gabinete', nombre: 'Gabinete de Aurora', edificio: 'Balneario de Fuentearcos',
  descripcion: 'Veinte años de polvo y una sola noche. Jimena me da la llave y se queda fuera. Yo también me lo he pensado.',
  arte: 'Despacho elegante de 1900 cerrado durante veinte años, polvo y telarañas, luz gris que entra por una puerta acristalada al jardín (DERECHA) y una linterna cálida. FONDO CENTRO: gran espejo dorado sobre la chimenea, empañado de polvo, en el que se refleja un reloj de pared redondo de esfera blanca SIN NÚMEROS, solo con rayas, parado. PRIMER PLANO ARRIBA IZQUIERDA: el reloj de verdad, en la pared de enfrente. CENTRO: escritorio de caoba con un teléfono negro antiguo; bajo el teléfono asoma un cartoncito amarillento. FONDO IZQUIERDA: puerta interior estrecha entornada a un pasillo oscuro. DERECHA, junto a la puerta del jardín: felpudo y un espacio de suelo de madera vacío y largo hasta el escritorio. BORDE IZQUIERDO: puerta de roble al vestíbulo (salida). Sin manchas ni señales de violencia. Sin personajes (solo la inspectora).',
  ambiente: ['polvo', 'lampara'], visibleSi: 'llave_gabinete',
  elementos: [
    sal('gb_vestibulo', 'Salir al vestíbulo', 'vestibulo'),
    pis('gb_espejo', 'Espejo de la chimenea', 'espejo'),
    pis('gb_telefono', 'Cartón bajo el teléfono', 'listin_viejo'),
    pis('gb_puerta', 'Puerta interior', 'puerta_interior'),
    dec('gb_felpudo', 'Puerta del jardín', 'De la puerta del jardín al escritorio hay seis metros largos. Los he contado. Dos veces.'),
    dec('gb_mesa', 'Escritorio', 'Un calendario por noviembre de 2006 y una taza. Hay sitios donde el tiempo no pasa. Se queda a vivir.')
  ]
},
{
  id: 'cochera', nombre: 'Cochera', edificio: 'Balneario de Fuentearcos',
  descripcion: 'Huele a gasolina, a abrillantador y a prisa. Bajo una lona hay un coche con más años que yo. Y peor fin de semana.',
  arte: 'Cochera de piedra con portón de madera entreabierto a la lluvia, bombilla cálida. CENTRO: automóvil familiar español de los años setenta recién pintado de BLANCO, con la lona medio retirada; faro delantero DERECHO roto y un desconchón en la aleta donde se ven capas de color VERDE y CREMA. Por la ventanilla del conductor se ve el cinturón con un hilo azul enganchado. IZQUIERDA: banco de trabajo con botes de cera y trapos. FONDO DERECHA: portón (hacia la carretera). BORDE IZQUIERDO: puerta verde a la galería (salida). PRIMER PLANO DERECHA: cubo con agua sucia y una esponja. Sin personajes (solo la inspectora).',
  ambiente: ['lampara', 'polvo'], visibleSi: 'coche_balneario',
  elementos: [
    sal('cc_galeria', 'Volver a la galería', 'galeria'),
    pis('cc_coche', 'Coche bajo la lona', 'coche_viejo'),
    pis('cc_cinturon', 'Cinturón del conductor', 'cinturon', 'lab:coche_viejo lab:bata', 'Hay un hilo enganchado en el cierre. En este coche se ha sentado medio balneario. Aún no sé con quién compararlo.'),
    dec('cc_cubo', 'Cubo y esponja', 'Agua sucia de dos días. Alguien lavó un coche el sábado por la noche. Con lo bien que se está en casa.'),
    dec('cc_banco', 'Banco de trabajo', 'Cera, trapos y una radio sin pilas. El rincón más feliz del edificio.')
  ]
},
{
  id: 'estudio', nombre: 'Estudio Alcázar', edificio: 'Estudio de Nino',
  descripcion: 'Novios, comuniones y reclutas miran desde las paredes. Medio valle ha posado aquí. El dueño, hoy, no está para nadie.',
  arte: 'Pequeño estudio fotográfico de pueblo con solera, luz cálida, lluvia en el escaparate. PAREDES: decenas de retratos enmarcados de bodas y comuniones. CENTRO: cámara de fuelle sobre trípode y un fondo pintado de jardín con una silla. IZQUIERDA: mostrador con correo sin abrir; encima, una carta abierta, escrita a máquina. DERECHA, sobre un caballete: foto grande enmarcada de una fiesta junto a una piscina termal. FONDO DERECHA: cortina negra gruesa (salida al cuarto oscuro). BORDE IZQUIERDO: puerta a la calle, por la que se ven una casita con geranios (salida) y, más lejos, una casa con huerto (salida). PRIMER PLANO DERECHA: vitrina con cámaras instantáneas antiguas. Dejar libre el centro para una figurante.',
  ambiente: ['lampara', 'lluvia'], visibleSi: null,
  elementos: [
    sal('es_calle', 'Volver a la carretera', 'carretera'),
    sal('es_cortina', 'Cortina negra', 'cuarto_oscuro'),
    sal('es_consuelo', 'Casa de los geranios', 'casa_consuelo', 'caso_viejo', 'Una casita con geranios y las persianas a medio bajar. Todavía no tengo motivo para llamar.'),
    sal('es_rogelio', 'Casa del huerto', 'casa_rogelio', 'maquina_rogelio', 'Una casa con huerto y lechugas en formación militar. Me suena esa disciplina. Todavía no sé de qué.'),
    pis('es_carta', 'Carta a máquina', 'anonimo'),
    pis('es_fiesta', 'Foto de una fiesta', 'foto_fiesta'),
    dec('es_bodas', 'Pared de bodas', 'Cuarenta años de novios. Todos sonríen. El fotógrafo no volvía a los diez años a comprobarlo.'),
    dec('es_vitrina', 'Vitrina de cámaras', 'Cámaras instantáneas. La foto salía sola y había que esperar un minuto. Aquel minuto era lo mejor.')
  ],
  figurantes: [{ id: 'fig_vecina', nombre: 'Vecina con foto', arte: 'Mujer de unos 70 años con abrigo de paño y pañuelo en la cabeza, un marco de foto envuelto en papel bajo el brazo, mirando el mostrador vacío.', textos: ['Venía a que me quitara al cuñado de la foto. Nino hace milagros.', 'Subía al balneario a pie todas las tardes. «Para las rodillas», decía. Ya ve usted.', 'Aquí le dejo la foto. Para cuando vuelva. Porque vuelve.'] }]
},
{
  id: 'cuarto_oscuro', nombre: 'Cuarto oscuro', edificio: 'Estudio de Nino',
  descripcion: 'Luz roja, cubetas y pinzas. Un fotógrafo de los que todavía revelan a mano. Hay secretos que piden justo eso.',
  arte: 'Cuarto oscuro de fotógrafo iluminado con luz ROJA, acogedor y algo inquietante. CENTRO: ampliadora antigua y tres cubetas de líquido en fila. ARRIBA: cuerda con pinzas; de una cuelga una tira de prueba estrecha en grises. IZQUIERDA: archivador de cajoncitos, uno abierto, con un sobre de papel cristal que asoma, vacío. DERECHA: reloj de laboratorio luminoso y lupa sobre una mesa de luz. BORDE DERECHO: cortina negra (salida). Sin personajes (solo la inspectora).',
  ambiente: ['lampara'], visibleSi: null,
  elementos: [
    sal('cu_estudio', 'Salir al estudio', 'estudio'),
    pis('cu_tira', 'Tira colgada', 'tira_prueba'),
    pis('cu_sobre', 'Sobre en el archivador', 'sobre_negativos'),
    dec('cu_cubetas', 'Cubetas', 'Revelador, baño de paro y fijador. En mi oficio falta el tercero: nada se queda fijo.'),
    dec('cu_reloj', 'Reloj de laboratorio', 'Cuenta segundos hacia atrás. Como el juzgado: me quedan ocho días.')
  ]
},
{
  id: 'hospital', nombre: 'Planta tercera', edificio: 'Hospital comarcal',
  descripcion: 'Nino Alcázar duerme y las máquinas cuentan por él. Los médicos dicen «estable», que es como no decir nada con corbata.',
  arte: 'Pasillo de hospital comarcal por la mañana, tonos verdes suaves, luz cálida de una lámpara de control. CENTRO: mostrador de enfermería con un libro de registro de acompañantes abierto. IZQUIERDA: puerta entornada de una habitación, con la esquina de una cama y un gotero; no se ve al paciente. PRIMER PLANO DERECHA: silla con una bolsa transparente que contiene una cartera de cuero marrón y ropa mojada; encima, un papelito doblado en otra bolsita. FONDO CENTRO: ventana con lluvia. FONDO DERECHA: ascensor (salida). BORDE IZQUIERDO: cartel de salida de emergencia hacia un polígono (salida al taller). Rocío, detrás del mostrador.',
  ambiente: ['neon', 'lluvia'], visibleSi: null,
  elementos: [
    sal('ho_salida', 'Volver a la carretera', 'carretera'),
    sal('ho_poligono', 'Calle del polígono: taller', 'taller', 'hugo_coche', 'La calle del polígono. Talleres, naves y un perro. Sin un coche que mirar, solo me queda el perro.'),
    pis('ho_cartera', 'Cartera de cuero', 'cartera_nino'),
    pis('ho_nota', 'Papel doblado', 'nota_bolsillo'),
    pis('ho_registro', 'Registro de acompañantes', 'registro_hospital'),
    per('ho_rocio', 'Rocío Santos, enfermera', 'rocio'),
    dec('ho_puerta', 'Habitación 312', 'Respira tranquilo. Tiene la mano derecha cerrada, como si todavía sujetara algo.')
  ],
  figurantes: [{ id: 'fig_bata', nombre: 'Paciente paseando', arte: 'Hombre de unos 80 años en bata de cuadros y zapatillas, paseando el gotero como si fuera un perro.', textos: ['Este es Gotelio. Lo saco dos veces al día.', 'Aquí por la noche se oye todo. Lástima que yo no oiga nada.', '¿Policía? Pues que alguien investigue el puré.'] }]
},
{
  id: 'comisaria', nombre: 'Sala de interrogatorios', edificio: 'Comisaría',
  descripcion: 'La mesa, la grabadora y dos sillas. He visto llorar aquí a culpables y a inocentes. Los inocentes piden pañuelos.',
  arte: 'IMAGEN YA HECHA (img/l_comisaria.jpg, la del caso 1). Sentado tras la mesa: primero Hugo; después, Víctor; al final, Leonor.',
  ambiente: ['lampara', 'panoramica'], visibleSi: null,
  elementos: [
    sal('co_salida', 'Volver a la carretera', 'carretera'),
    sal('co_puerta_lab', 'Laboratorio', 'laboratorio'),
    per('co_hugo', 'Hugo Medrano', 'hugo', '!victor_no_fue'),
    per('co_victor', 'Víctor Ansorena', 'victor', 'victor_no_fue !lab:bata'),
    per('co_leonor', 'Doctora Leonor Baena', 'leonor', 'lab:bata'),
    dec('co_grabadora', 'Grabadora', 'Graba lo que se dice. Para lo que se calla hacen falta otros aparatos.'),
    dec('co_espejo', 'Espejo', 'Mi cara al revés. Me sienta mejor así. Debería ir de espaldas por la vida.'),
    dec('co_cafe', 'Máquina de café', 'Ha vuelto a funcionar. Era más segura averiada.')
  ]
},
{
  id: 'laboratorio', nombre: 'Laboratorio', edificio: 'Comisaría',
  descripcion: 'Inés Quiroga tiene dos mesas preparadas: una para el sábado y otra para hace veinte años. No sabe aún cuál le gusta más.',
  arte: 'IMAGEN YA HECHA (img/l_laboratorio.jpg, la del caso 1). La carpeta crema de la mesa es el informe de pólvora de 2006; el tablero de fotos hace de salida al archivo.',
  ambiente: ['neon', 'lampara'], visibleSi: null,
  elementos: [
    sal('la_salida', 'Sala de interrogatorios', 'comisaria'),
    sal('la_tablero', 'Tablero: escalera al archivo', 'archivo', 'caso_viejo', 'Junto al tablero está la escalera del archivo. Baja mucho. Para bajar ahí hay que saber qué año se busca.'),
    pis('la_informe', 'Carpeta: pólvora, 2006', 'informe_polvora', 'expediente', 'Una carpeta vieja que Inés ha pedido al archivo. «Sin leer antes el expediente, ni la mires», me dice.'),
    per('la_ines', 'Inés Quiroga', 'tecnica'),
    dec('la_microscopio', 'Microscopio', 'Ramón, el microscopio. Hoy le toca mirar veinte años atrás. Le he pedido que no juzgue la moda.'),
    dec('la_planta', 'Planta etiquetada', 'La etiqueta nueva dice: «TESTIGO PROTEGIDO». Tiene tres hojas más.')
  ]
},
{
  id: 'archivo', nombre: 'Archivo del sótano', edificio: 'Comisaría',
  descripcion: 'Cuarenta y un escalones. Aquí abajo guardan los casos cerrados. Cerrados, que no es lo mismo que resueltos.',
  arte: 'Archivo policial en un sótano abovedado de ladrillo, estanterías metálicas infinitas con cajas de cartón, lámparas de pantalla cálidas, polvo en el aire. CENTRO: mesa larga con una caja de pruebas abierta: un expediente grueso atado con cinta, una pistola de tiro deportivo en bolsa y una bolsa de papel grande con una prenda blanca doblada. PRIMER PLANO IZQUIERDA: sobre con dos fotos instantáneas de marco blanco. DERECHA: magnetófono con una hoja de transcripción al lado. IZQUIERDA: escalera de caracol que sube (salida). FONDO DERECHA: mesita con flexo, termo y un canario en una jaula. Cipriano, detrás de la mesa, CENTRO-DERECHA.',
  ambiente: ['polvo', 'lampara'], visibleSi: 'caso_viejo',
  elementos: [
    sal('ar_escalera', 'Subir al laboratorio', 'laboratorio'),
    pis('ar_expediente', 'Expediente 212/2006', 'expediente'),
    pis('ar_fotos', 'Sobre con fotos', 'fotos_uno_dos'),
    pis('ar_llamada', 'Transcripción del 112', 'llamada_112'),
    pis('ar_pistola', 'Pistola en su bolsa', 'pistola'),
    pis('ar_bata', 'Bolsa de papel', 'bata', 'hora_real victor_no_fue leonor_version', 'Una bata blanca con manchas. La etiqueta: «Dra. Baena. Atendió a las víctimas». Lo raro sería que estuviera limpia.'),
    per('ar_cipriano', 'Cipriano Vela, el archivero', 'cipriano'),
    dec('ar_canario', 'Canario', 'Se llama Sumario. Cipriano dice que es secreto hasta que canta.')
  ]
},
{
  id: 'casa_consuelo', nombre: 'Casa de Consuelo', edificio: 'Casa de los geranios',
  descripcion: 'Un sillón, una radio y la foto de un chico con gorra. Consuelo ha puesto dos tazas. Dice que las pone siempre.',
  arte: 'Salita humilde y muy limpia de casa de pueblo, luz cálida, lluvia en la ventana con geranios. CENTRO: mesa camilla con mantel de ganchillo y dos tazas. IZQUIERDA: aparador con la foto enmarcada de un chico sonriente de 27 años con gorra azul de conductor y una vela; al lado, una libreta pequeña de tapas azules con goma. DERECHA: sillón con labor de punto y, en el suelo, un costurero de mimbre cerrado. FONDO CENTRO: puerta abierta al cuarto del chico, con la cama hecha y pósteres descoloridos. PARED: decenas de cartas con membrete en un clavo. BORDE DERECHO: puerta de la calle (salida). Consuelo, de pie junto a la mesa.',
  ambiente: ['lampara', 'lluvia'], visibleSi: 'caso_viejo',
  elementos: [
    sal('cn_salida', 'Volver al estudio', 'estudio'),
    pis('cn_libreta', 'Libreta azul', 'libreta_dani'),
    pis('cn_costurero', 'Costurero de mimbre', 'resguardo_agua', 'lab:libreta_dani', 'Un costurero. No voy a hurgar en el costurero de una madre sin un buen motivo. Con él, tampoco me gustará.'),
    per('cn_consuelo', 'Consuelo Vega', 'consuelo'),
    dec('cn_cuarto', 'Cuarto de Dani', 'La cama hecha. Veinte años haciéndola cada mañana. No digo nada. No hay nada que decir.'),
    dec('cn_cartas', 'Cartas del juzgado', 'Treinta y cuatro cartas pidiendo que lo miren otra vez. Treinta y cuatro respuestas con el mismo sello.')
  ]
},
{
  id: 'casa_rogelio', nombre: 'Casa del huerto', edificio: 'Casa del huerto',
  descripcion: 'Lechugas en fila, botas en fila y un hombre que me enseñó a escribir informes. Hoy vengo a corregirle uno.',
  arte: 'Cocina-despacho de una casa de pueblo de un jubilado metódico, luz cálida de flexo, ventana a un huerto con lechugas en hileras perfectas bajo la lluvia. CENTRO: mesa de formica con una máquina de escribir portátil verde y un folio puesto. IZQUIERDA: estantería con libros de derecho y una placa de homenaje sin texto legible. DERECHA: aparador con un cajón cerrado con llave. FONDO CENTRO: silla con una bolsa de viaje y un camisón doblado, preparados para llevar. BORDE IZQUIERDO: puerta a la calle (salida). Rogelio, de pie junto a la mesa, CENTRO-DERECHA.',
  ambiente: ['lampara', 'lluvia'], visibleSi: 'maquina_rogelio',
  elementos: [
    sal('cr_salida', 'Volver al estudio', 'estudio'),
    pis('cr_maquina', 'Máquina de escribir', 'olivetti'),
    pis('cr_cajon', 'Cajón del aparador', 'foto_tres', 'rogelio_verdad', 'Un cajón cerrado con llave. Ha visto adónde miro y se ha puesto delante. Me enseñó él ese truco.'),
    per('cr_rogelio', 'Rogelio Maroto', 'rogelio'),
    dec('cr_bolsa', 'Bolsa de viaje', 'Un camisón, unas zapatillas y una revista de pasatiempos. Esto no es para huir. Es para el hospital.'),
    dec('cr_libros', 'Libros de derecho', 'El Código Penal, subrayado. Entre las páginas, una hoja de lechuga. Seca. Muy seca.')
  ]
},
{
  id: 'paso_nivel', nombre: 'Paso a nivel', edificio: 'Paso a nivel', exterior: true,
  descripcion: 'Una caseta, una barrera y una vía por la que ya casi no pasa nada. Hilario sigue barriendo el andén. Por si acaso.',
  arte: 'Paso a nivel rural en desuso bajo la lluvia, niebla en la vía. CENTRO: barrera roja y blanca levantada junto a la carretera. IZQUIERDA: caseta de guardabarrera de ladrillo con ventana iluminada, geranios y un banco; en el alféizar, un libro de partes grande de tapas negras. DERECHA: la vía que se pierde entre chopos y un farol ferroviario encendido. FONDO CENTRO: estación pequeña cerrada con un bar. PRIMER PLANO DERECHA: carretilla de andén con macetas. BORDE IZQUIERDO: carretera de vuelta (salida). Hilario, de pie junto a la caseta, con gorra y farol.',
  ambiente: ['lluvia', 'niebla'], visibleSi: 'victor_salida',
  elementos: [
    sal('pn_carretera', 'Volver al balneario', 'carretera'),
    pis('pn_partes', 'Libro de partes', 'parte_barrera'),
    per('pn_hilario', 'Hilario Cobo, el guardabarrera', 'hilario'),
    dec('pn_barrera', 'Barrera', 'Levantada desde 2011. Treinta años bajándola a mano, y al final la paró un papel.'),
    dec('pn_vias', 'Vías', 'Hierba entre las traviesas. Un tren tarda mucho en irse del todo.')
  ]
},
{
  id: 'taller', nombre: 'Taller Haro', edificio: 'Taller Haro',
  descripcion: 'Un arcoíris de puertas colgadas en la pared. Merche Haro pinta coches como otros pintan santos. Con la misma fe.',
  arte: 'Taller de chapa y pintura ordenado y colorido, luz cálida de fluorescentes, lluvia tras el portón. PARED: puertas de coche colgadas pintadas de muchos colores, como un muestrario. CENTRO: coche moderno BLANCO con el parachoques delantero hundido, un faro roto y unos pelos oscuros gruesos enganchados en la rejilla. DERECHA: mesa con hojas de trabajo y tarjetas de color. PRIMER PLANO IZQUIERDA: la puerta del coche abierta, con la guantera abierta de la que asoma un papel doblado. FONDO DERECHA: cabina de pintura. BORDE IZQUIERDO: portón a la calle (salida). Merche, junto a la mesa, DERECHA; Hugo, más tarde, junto a su coche, CENTRO-IZQUIERDA.',
  ambiente: ['neon', 'polvo'], visibleSi: 'hugo_coche',
  elementos: [
    sal('ta_salida', 'Volver al hospital', 'hospital'),
    pis('ta_coche', 'Parachoques hundido', 'coche_hugo'),
    pis('ta_guantera', 'Guantera abierta', 'casino'),
    pis('ta_hojas', 'Hojas de trabajo', 'hoja_taller', 'coche_balneario', 'Hojas de trabajo con muestras de color. Cientos. Sin saber qué coche busco, es solo un catálogo de disgustos.'),
    per('ta_merche', 'Merche Haro, la chapista', 'merche'),
    per('ta_hugo', 'Hugo Medrano', 'hugo', 'victor_no_fue'),
    dec('ta_puertas', 'Puertas de colores', 'Cuarenta puertas y ninguna lleva a ningún sitio. He tenido semanas así.')
  ]
}
];

/* ───────────────────────── PISTAS ───────────────────────── */
const PISTAS = [
/* — 2026: el atropello — */
{ id: 'escama', nombre: 'Escama de pintura', clave: false,
  descripcion: 'Una lasca del tamaño de una lenteja. Por fuera es blanca. De canto se ven rayitas de otros colores.',
  arte: 'Lasca diminuta de pintura de coche sobre una hoja mojada, vista muy de cerca y de canto: capas finas blanca, verde y crema, y una base gris.',
  analisis: { tipo: 'informe', revela: ['capas_pintura'], informe: 'La pintura de un coche se lee como los anillos de un árbol. Aquí hay cuatro capas: imprimación gris, crema de los años setenta, verde y un blanco de hace nada. Ningún coche sale así de fábrica: a este lo han repintado dos veces. Busca a quien lo pintó. — Inés Quiroga' }, datos: null },
{ id: 'asfalto', nombre: 'Asfalto sin frenada', clave: false, da: ['atropello'],
  descripcion: 'La curva es suave y se ve de lejos. No hay marcas de frenada. Ni antes ni después. Quien conducía no quiso parar.',
  arte: 'Curva de carretera mojada y lisa, con un círculo de tiza y ninguna marca de neumático, hojas de plátano pegadas al suelo.',
  analisis: null, datos: [['Dónde', 'A 500 metros del balneario'], ['Marcas de frenada', 'Ninguna'], ['Al pueblo', '1,5 kilómetros'], ['Luces', 'Ningún testigo vio faros']] },
{ id: 'cartera_nino', nombre: 'Cartera de Nino', clave: false, da: ['cartera_vacia'],
  descripcion: 'La llevaba colgada. Dentro hay un cartón duro, de los de proteger fotos, y ninguna foto. El broche está abierto, no roto.',
  arte: 'Cartera de cuero marrón de fotógrafo, mojada, abierta, con un cartón protector vacío y unas gafas.',
  analisis: null, datos: [['Dentro', 'Gafas, pañuelo, cartón protector'], ['Falta', 'Lo que protegía el cartón'], ['Dinero y móvil', 'No los tocaron']] },
{ id: 'nota_bolsillo', nombre: 'Nota del bolsillo', clave: false, da: ['cita_cenador'],
  descripcion: 'La letra de Nino, a lápiz. Se citó con alguien del balneario. No escribió un nombre: escribió un número.',
  arte: 'Papelito cuadriculado doblado en cuatro, húmedo, con una nota breve a lápiz, en una bolsita de pruebas; texto ilegible.',
  analisis: null, datos: [['Dice', '«Sáb. 23:00, cenador del jardín»'], ['Debajo', '«Hablado con la 9»'], ['Y al final', '«Llevar la tercera»']] },
{ id: 'registro_hospital', nombre: 'Registro de acompañantes', clave: false, da: ['rogelio_noche'],
  descripcion: 'Quien se queda a dormir con un enfermo firma al entrar y al salir. En la 308, once noches seguidas, la misma firma: R. Maroto.',
  arte: 'Libro de registro de hospital abierto con columnas y una misma firma repetida once veces, junto a un bolígrafo con cordel; texto ilegible.',
  analisis: null, datos: [['Habitación 308', 'Ángela Ruiz, operada de cadera'], ['Acompañante', 'R. Maroto, su marido'], ['Sábado 7', 'Entra 21:10. Sale domingo, 8:05'], ['Enfermera de noche', 'Lo ve a las 22:45 y a la 1:00']] },
{ id: 'anonimo', nombre: 'Carta anónima', clave: false, da: ['anonimo_viernes'],
  descripcion: 'Sin firma. Llegó el viernes, por debajo de la puerta. La letra «e» sale siempre un poco más alta que las demás.',
  arte: 'Cuartilla escrita a máquina con dos líneas ilegibles, doblada, junto a un sobre sin sello; se nota que una letra sobresale de la línea.',
  analisis: { tipo: 'informe', revela: ['e_saltada'], informe: 'Está escrita con una máquina portátil de los años sesenta. Cada máquina se desgasta a su manera: a esta le salta la «e» y tiene mellada la «t». Es tan suya como una huella dactilar. Si aparece otro papel con esos dos defectos, salió de la misma máquina. — Inés Quiroga' },
  datos: [['Dice', '«DEJE A LOS MUERTOS EN PAZ»'], ['Y debajo', '«ESA FOTO NO VALE NADA»'], ['Fecha', 'Viernes 6 de noviembre']] },
{ id: 'foto_fiesta', nombre: 'Foto de la fiesta', clave: false, da: ['fiesta_2006'],
  descripcion: 'Fiesta de fin de temporada, octubre de 2006. Todos miran a la cámara. En el agua, el reflejo de dos manos cogidas.',
  arte: 'Foto en color enmarcada de una fiesta junto a una piscina termal, gente elegante que brinda; en el reflejo del agua, dos manos entrelazadas detrás de una silla.',
  analisis: null, datos: [['Fecha', '28 de octubre de 2006'], ['De pie', 'Aurora, Víctor, la doctora Baena, Hugo'], ['Detrás', 'Silvia Tejedor, masajista, de blanco'], ['Reflejo', 'La mano de Víctor y una manga blanca']] },
{ id: 'tira_prueba', nombre: 'Tira de prueba', clave: false, da: ['nino_amplio'],
  descripcion: 'Una tira para probar el tiempo de luz. Nino estaba ampliando un trozo muy pequeño de una foto: el marco dorado de un espejo.',
  arte: 'Tira estrecha de papel fotográfico en blanco y negro con franjas de distinto gris; se adivina la esquina de un marco de espejo ornamentado.',
  analisis: null, datos: [['Fecha a lápiz', '4 de noviembre'], ['Ampliación', 'Doce veces'], ['Al dorso', '«¡¡No está parado!!»']] },
{ id: 'sobre_negativos', nombre: 'Sobre de negativos', clave: false, da: ['caso_viejo'],
  descripcion: 'Un sobre con una fecha. Nino copiaba sus instantáneas antes de entregarlas. Los negativos no están. Alguien se los llevó, o los llevaba él.',
  arte: 'Sobre de papel cristal para negativos, vacío, con una etiqueta manuscrita ilegible, sobre una mesa de luz.',
  analisis: null, datos: [['Etiqueta', '«Balneario, 17 nov. 2006»'], ['Contenido', '«Copia de las 3 instantáneas»'], ['Nota', '«Originales, a la policía»'], ['Ahora', 'Vacío']] },
{ id: 'video_cena', nombre: 'Vídeo de la cena', clave: true, da: ['sala_oscuras'],
  descripcion: 'Veintiséis minutos a oscuras con fotos antiguas. A las 22:46 sale la gran nevada, toda blanca, y la sala se ve como de día.',
  arte: 'Pantallita de una cámara de vídeo con la imagen de una sala de banquetes en penumbra iluminada por una diapositiva blanca de un paisaje nevado; varias sillas vacías en la mesa principal.',
  analisis: null, datos: [['22:38 a 23:04', 'Luces apagadas'], ['Voz en directo', 'Víctor, sin parar'], ['Junto al proyector', 'Silvia, hasta las 22:59'], ['22:46, sillas vacías', 'Jimena, el alcalde y la doctora']] },
{ id: 'centralita_hoy', nombre: 'Extensiones de hoy', clave: false, da: ['nueve_direccion'],
  descripcion: 'El cartón de la centralita, para no equivocarse. Diez números y diez despachos. La nueve es la de dirección.',
  arte: 'Cartoncito plastificado pegado a una centralita telefónica moderna, con una lista de diez líneas ilegibles.',
  analisis: null, datos: [['Extensión 1', 'Recepción'], ['Extensión 4', 'Consulta médica'], ['Extensión 6', 'Masajes'], ['Extensión 9', 'Dirección (Víctor Ansorena)']] },
{ id: 'coche_hugo', nombre: 'Coche de Hugo', clave: false,
  descripcion: 'Blanco, con el morro hundido y un faro roto. Hugo dice que fue un jabalí. Los jabalíes, qué casualidad, nunca declaran.',
  arte: 'Parachoques delantero hundido de un coche moderno blanco, con un faro roto y unos pelos gruesos y oscuros en la rejilla.',
  analisis: { tipo: 'informe', revela: ['pintura_hugo'], informe: 'Blanco, sí. Pero blanco de fábrica: imprimación, color y barniz. Ni rastro del verde ni del crema de la escama. Y los pelos de la rejilla son cerdas de jabalí. Este coche atropelló a alguien, pero ese alguien tenía colmillos. No es el nuestro. — Inés Quiroga' }, datos: null },
{ id: 'casino', nombre: 'Lista del casino', clave: false, da: ['casino_lista'],
  descripcion: 'En un casino hay que dar el carné en la puerta, y queda apuntado. Ayer Hugo pidió su lista entera para que no lo dejen volver a entrar.',
  arte: 'Hoja impresa doblada con el membrete de un casino y muchas líneas ilegibles, dentro de una guantera, junto a una ficha de ruleta.',
  analisis: null, datos: [['Visitas en veinte años', '412'], ['17 nov. 2006', 'Entra 21:14. Sale 1:50'], ['7 nov. 2026', 'Entra 21:40. Sale 0:55'], ['Distancia', 'A 40 km de Fuentearcos'], ['Solicita', 'Que se le prohíba la entrada']] },
{ id: 'hoja_taller', nombre: 'Hoja del taller', clave: false, da: ['rubia_repintada'],
  descripcion: 'El encargo de Jimena para la reapertura: pintar de blanco el coche antiguo del balneario. Con la muestra de cada capa que había debajo.',
  arte: 'Hoja de trabajo de taller con cuatro cuadraditos de color pegados: gris, crema, verde y blanco; texto ilegible.',
  analisis: null, datos: [['Coche', 'Familiar de 1974, del balneario'], ['1974', 'Crema. Lo llamaban «la Rubia»'], ['1998', 'Verde'], ['19 oct. 2026', 'Blanco. M. Haro'], ['Llave', 'Devuelta en recepción']] },
{ id: 'coche_viejo', nombre: 'La Rubia', clave: false,
  descripcion: 'El coche de paseo del balneario. Un faro roto y un desconchón en la aleta. Lo han lavado, pero la lona está mojada por dentro.',
  arte: 'Aleta delantera de un coche familiar antiguo blanco, con un faro roto y un desconchón que deja ver capas verde y crema; lona mojada medio retirada.',
  analisis: { tipo: 'informe', revela: ['coche_seguro'], informe: 'Gris, crema, verde y blanco, con el mismo grosor y en el mismo orden. Y la escama encaja en el desconchón como la última pieza de un puzle. A Nino Alcázar lo atropelló este coche. Ahora falta lo difícil: quién iba sentado dentro. — Inés Quiroga' }, datos: null },
{ id: 'cinturon', nombre: 'Hilo del cinturón', clave: true,
  descripcion: 'En el cierre del cinturón del conductor, un hilo azul, muy fino, con brillo. El coche se pintó y se aspiró a fondo hace tres semanas.',
  arte: 'Cierre metálico de un cinturón de seguridad antiguo con un hilo azul brillante enganchado, visto muy de cerca.',
  analisis: { tipo: 'fibra', correcto: 'leonor', fibra: ['seda', 'azul'], revela: ['hilo_leonor'],
    prendas: { leonor: ['seda', 'azul', 'Chal'], victor: ['seda', 'granate', 'Corbata'], silvia: ['algodon', 'azul', 'Uniforme'], hugo: ['lana', 'azul', 'Jersey'], rogelio: ['lana', 'gris', 'Chaleco'] },
    informe: 'Es seda azul, del chal de la doctora Baena. Merche aspiró ese coche el 19 de octubre y desde entonces estaba bajo la lona. La doctora dice que no se ha subido en años. El chal no opina lo mismo. — Inés Quiroga' }, datos: null },
/* — 2006: el expediente — */
{ id: 'expediente', nombre: 'Expediente 212/2006', clave: false, da: ['caso_2006'],
  descripcion: 'Dos muertos y un héroe. Un conductor ataca a la directora, el marido llega y dispara. Cerrado en diecinueve días. Yo tardo más en un sudoku.',
  arte: 'Expediente policial grueso atado con cinta roja, tapas marrones, hojas escritas a máquina con sellos; texto ilegible.',
  analisis: null, datos: [['Aurora Medrano, 41', 'Un golpe, con un grifo de bronce'], ['Daniel Robledo, 27', 'Un disparo'], ['Dispara', 'Víctor Ansorena, 22:05'], ['La Dra. Baena', 'Llega 22:25, avisada por teléfono'], ['El inspector', 'Avisado 22:16. Llega 22:41'], ['Anexos', '3 instantáneas, de N. Alcázar'], ['Firma', 'Insp. R. Maroto, 6 de diciembre']] },
{ id: 'fotos_uno_dos', nombre: 'Instantáneas 1 y 2', clave: false, da: ['fotos_dos'],
  descripcion: 'Las hizo Nino antes que nadie. Junto a la puerta del jardín: una gorra, unas llaves y dos pisadas mojadas. Dos. Luego, suelo seco.',
  arte: 'Dos fotos instantáneas de marco blanco: en una, un suelo de madera con dos pisadas mojadas, una gorra azul y unas llaves junto a una puerta de jardín; en la otra, un escritorio lejano con una lámpara caída. Sin personas ni sangre.',
  analisis: null, datos: [['Foto 1', 'Puerta del jardín, gorra, llaves'], ['Foto 2', 'Escritorio, a seis metros'], ['Dorso', '«17-XI-06, 21:50. Nino»'], ['Aquella noche', 'Lluvia desde las siete']] },
{ id: 'llamada_112', nombre: 'Llamada al 112', clave: false, da: ['llamada_doce'],
  descripcion: 'La voz de Víctor Ansorena, pasada a papel. Habla despacio, como quien lee. O como quien repite.',
  arte: 'Hoja de transcripción mecanografiada junto a un magnetófono de bobinas, con anotaciones al margen; texto ilegible.',
  analisis: null, datos: [['Hora', '22:12, desde el gabinete'], ['Víctor', '«He disparado a un hombre. Ha matado a mi mujer»'], ['Operadora', '«¿Respira alguno de los dos?»'], ['Víctor', '«Dice que no. Que ninguno»'], ['Al margen', '«Está alterado. R. M.»']] },
{ id: 'pistola', nombre: 'Pistola de tiro', clave: false,
  descripcion: 'De competición, de Víctor. Se guardaba en el cajón del gabinete, cargada y sin llave. Eso lo sabía toda la casa.',
  arte: 'Pistola de tiro deportivo antigua con cachas de madera dentro de una bolsa de pruebas transparente, sobre papel.',
  analisis: { tipo: 'huella', correcto: 'victor', revela: ['huella_victor'], titulo: 'La pistola',
    previo: 'En la culata se ven huellas buenas, tomadas en 2006. Solo hay un juego. Compáralas con las que tengo.',
    informe: 'Son de Víctor Ansorena. Lo raro es que solo haya un juego, limpio y reciente, en un arma con diez años de uso. Ni una huella vieja debajo. Como si alguien la hubiera limpiado antes de que él la cogiera. — Inés Quiroga' }, datos: null },
{ id: 'informe_polvora', nombre: 'Prueba de la pólvora', clave: false,
  descripcion: 'En 2006 buscaron restos de disparo en las manos de Víctor. Resultado: positivo. Con eso y su confesión, nadie miró más.',
  arte: 'Informe antiguo con el dibujo esquemático de dos manos, palma y dorso, con puntitos marcados en las palmas; texto ilegible.',
  analisis: { tipo: 'informe', revela: ['polvora_palmas'], informe: 'Leyeron «positivo» y cerraron la carpeta. Pero mira DÓNDE. Quien dispara se mancha sobre todo el dorso de la mano. Aquí hay restos en las palmas y nada en los dorsos. Así se mancha quien coge un arma recién disparada. Ojo: es un indicio. Sola, no basta. — Inés Quiroga' }, datos: null },
{ id: 'bata', nombre: 'Bata de la doctora', clave: true, situa: true,
  descripcion: 'La entregó ella misma, en 2006. Manchada, claro: atendió a las víctimas. Nadie la analizó. Nadie miró CÓMO estaba manchada.',
  arte: 'Bata blanca de médico doblada en una bolsa de papel abierta, con unas motas oscuras muy pequeñas en el puño derecho; el resto, limpio. Nada gráfico.',
  analisis: { tipo: 'informe', revela: ['bata_salpicada'], informe: 'Quien se arrodilla junto a un herido se mancha por contacto: rodillas, bajos, manchas anchas. Aquí no hay ni una. Solo gotas finísimas en el puño y la manga derecha, y restos de pólvora. Esas gotas vuelan cuando ocurre, no media hora después. Quien llevaba esta bata estaba allí. — Inés Quiroga' }, datos: null },
{ id: 'factura_telefono', nombre: 'Factura del teléfono', clave: true, da: ['llamadas_noche'],
  descripcion: 'Remedios lo guarda todo. La factura de noviembre de 2006, con cada llamada y su extensión. Aquella noche solo salió una.',
  arte: 'Factura telefónica antigua amarillenta con una lista larga de llamadas ilegibles y dos líneas rodeadas a lápiz.',
  analisis: null, datos: [['17 nov., 17:12', 'A casa de Robledo. Desde la ext. 9'], ['17 nov., 22:12', 'Al 112. Desde el gabinete'], ['Entre las 17:12 y las 22:12', 'Ninguna'], ['Después de las 22:12', 'Ninguna'], ['Móviles en el valle', 'Sin cobertura hasta 2011']] },
{ id: 'libreta_dani', nombre: 'Libreta de Dani', clave: true, da: ['hoja_arrancada'],
  descripcion: 'Dani apuntaba sus viajes. La última hoja escrita es del jueves 16. La del viernes 17 está arrancada. La siguiente parece en blanco.',
  arte: 'Libreta pequeña de tapas azules abierta, con el borde de una hoja arrancada y una página en blanco en la que, a la luz rasante, se adivinan surcos.',
  analisis: { tipo: 'informe', revela: ['surcos_nueve'], informe: 'Al escribir, el bolígrafo deja surcos en la hoja de debajo. Con electricidad estática y un polvo muy fino se pueden leer, aunque pasen los años. En la página «vacía» pone: «Viernes 17, 21:30, gabinete. Llaman de la 9. Llevar el resguardo del agua». No fue a atacar a nadie. Lo citaron. — Inés Quiroga' },
  datos: [['Lunes 6', '«2 cajas de agua al laboratorio. Encargo de A. M.»'], ['Jueves 16', '«Estación, 2 maletas»'], ['Viernes 17', 'Hoja arrancada'], ['La devolvió', 'La policía, en 2007, con la furgoneta']] },
{ id: 'resguardo_agua', nombre: 'Resguardo del laboratorio', clave: true, da: ['muestras_agua'],
  descripcion: 'Dani lo dejó en el costurero para que no se perdiera. Dos cajas de agua del balneario, entregadas once días antes de morir.',
  arte: 'Resguardo rosa de papel de calco, doblado, sobre un costurero de mimbre con hilos de colores; texto ilegible.',
  analisis: { tipo: 'informe', revela: ['agua_mala'], informe: 'Ese laboratorio guarda copia de todo. He conseguido el resultado: legionela en las dos muestras. Es una bacteria que se respira con el vapor y puede matar. Se lo mandaron a Aurora por fax el viernes 17, a las 13:05. Ocho horas después estaba muerta. — Inés Quiroga' },
  datos: [['Fecha', 'Lunes 6 de noviembre de 2006'], ['Entrega', 'D. Robledo'], ['Encarga', 'A. Medrano, directora'], ['Resultado', 'En once días']] },
{ id: 'olivetti', nombre: 'Máquina verde', clave: false, da: ['maquina_hallada'],
  descripcion: 'Rogelio nunca se fio de los ordenadores. En el folio puesto hay una lista de la compra. A «leche» le saltan las dos «e».',
  arte: 'Máquina de escribir portátil verde de los años sesenta sobre una mesa de formica, con un folio puesto y unas líneas ilegibles.',
  analisis: null, datos: [['La «e»', 'Salta en cada palabra'], ['La «t»', 'Mellada por abajo'], ['Comprada', 'En 1978, con su primera paga']] },
{ id: 'foto_tres', nombre: 'La tercera foto', clave: true, da: ['foto_recuperada'],
  descripcion: 'La que faltaba. La chimenea del gabinete, con su espejo. En el espejo se ve un reloj: marca las dos y diez. Por eso la descartaron.',
  arte: 'Foto instantánea de marco blanco: una chimenea con un gran espejo dorado; en el espejo, un reloj redondo de esfera blanca con rayas y sin números, con las agujas en 2:10, y, al fondo, muy pequeña y borrosa, una silueta blanca y alta junto a una puerta entornada.',
  analisis: { tipo: 'informe', revela: ['figura_blanca'], informe: 'La he ampliado doce veces, como hizo Nino. Al fondo del espejo, junto a la puerta interior, hay alguien de pie. Va de blanco y está quieto, escondido. La cara no se ve. En cuanto al reloj, necesito que vayas a esa habitación y te pongas donde se puso él. — Inés Quiroga' },
  datos: [['Dorso, letra de Nino', '«17-XI-06, 21:50»'], ['Al lado, letra de R. M.', '«El reloj marca 2:10. Es de otro día»'], ['Decisión', 'No se une al expediente']] },
{ id: 'espejo', nombre: 'El reloj del espejo', clave: true, da: ['hora_real'],
  descripcion: 'Me pongo donde Nino. El reloj está detrás de mí y lo veo en el espejo. Del revés. Las dos y diez de un espejo son las diez menos diez.',
  arte: 'Vista doble: a la izquierda, un reloj redondo sin números con las agujas en 9:50; a la derecha, el mismo reloj reflejado en un espejo dorado, que parece marcar 2:10.',
  analisis: null, datos: [['En el espejo', 'Parece las 2:10'], ['En la pared', 'Son las 21:50'], ['La esfera', 'Sin números, solo rayas'], ['Entonces', 'A las 21:50 ya habían muerto los dos'], ['Disparo de Víctor', '22:05, según él']] },
{ id: 'listin_viejo', nombre: 'Extensiones de 2006', clave: true, da: ['nueve_consulta'],
  descripcion: 'Pegado bajo el teléfono de Aurora, el cartón de entonces. Los mismos diez números. Pero no los mismos despachos.',
  arte: 'Cartoncito amarillento escrito a mano con diez líneas ilegibles, bajo un teléfono negro antiguo cubierto de polvo.',
  analisis: null, datos: [['Extensión 1', 'Gabinete de dirección'], ['Extensión 4', 'Cocina'], ['Extensión 6', 'Masajes'], ['Extensión 9', 'Consulta médica'], ['Fecha', 'Mayo de 2006']] },
{ id: 'puerta_interior', nombre: 'Puerta interior', clave: false, da: ['pasillo_servicio'],
  descripcion: 'Es la puerta del espejo. Da al pasillo de servicio. Desde aquí se llega a la consulta, a los masajes y a la cochera sin que te vea nadie.',
  arte: 'Puerta estrecha de madera entornada en un despacho polvoriento, que da a un pasillo de servicio largo y oscuro con varias puertas.',
  analisis: null, datos: [['Primera puerta', 'Consulta médica'], ['Segunda', 'Cabinas de masaje'], ['Al fondo', 'Cochera y jardín'], ['De blanco, en 2006', 'Médica, masajistas y cocina']] },
{ id: 'parte_barrera', nombre: 'Parte del paso a nivel', clave: false, da: ['barrera'],
  descripcion: 'Hilario apuntaba cada tren y cada queja. Aquella noche, un mercancías se retrasó y un señor con prisa se pegó al claxon.',
  arte: 'Libro de partes ferroviario abierto con letra pulcra ilegible, un silbato y un farol encendido al lado.',
  analisis: null, datos: [['Fecha', 'Viernes 17 de noviembre de 2006'], ['21:34', 'Bajo la barrera. Mercancías con retraso'], ['21:40', 'Turismo gris del Sr. Ansorena. Pita. Van dos'], ['21:52', 'Subo la barrera'], ['Al balneario', '9 km, 13 minutos']] },
{ id: 'certificado_agua', nombre: 'Certificado del agua', clave: true, da: ['certificado_falso'],
  descripcion: 'Enmarcado, como un título. «Agua analizada y apta.» Lleva fecha de octubre de 2006 y una firma muy elegante.',
  arte: 'Certificado enmarcado con un sello verde y una firma elegante con rúbrica, colgado entre diplomas médicos; texto ilegible.',
  analisis: null, datos: [['Fecha', '30 de octubre de 2006'], ['Resultado', '«Apta. Sin legionela»'], ['Laboratorio', 'No consta ninguno'], ['Firma', 'Dra. L. Baena, dirección médica'], ['Una semana después', 'Las muestras de Aurora dieron positivo']] }
];

/* ───────────────────────── PERSONAS ───────────────────────── */
/* Leonor va la última de los sospechosos: hasta «lab:bata» no aparece en la lista de acusables */
const PERSONAS = [
{ id: 'victor', nombre: 'Víctor Ansorena', rol: 'Viudo de Aurora, dueño del balneario', edad: 65, sospechoso: true, retrato: 'victor',
  arte: 'Hombre de 65 años, alto y algo encorvado, pelo blanco abundante peinado hacia atrás, ojos claros y cansados, traje gris oscuro con corbata de seda granate; manos en los bolsillos, gesto amable y ausente.' },
{ id: 'silvia', nombre: 'Silvia Tejedor', rol: 'Gobernanta. En 2006, masajista', edad: 51, sospechoso: true, retrato: 'silvia',
  arte: 'Mujer de 51 años, fuerte y erguida, pelo castaño en un moño bajo muy firme, uniforme de algodón azul con botones blancos, antebrazos de masajista, una toalla blanca al hombro; mirada directa y mandíbula apretada.' },
{ id: 'hugo', nombre: 'Hugo Medrano', rol: 'Hermano de Aurora', edad: 53, sospechoso: true, retrato: 'hugo',
  arte: 'Hombre de 53 años, guapo venido a menos, bronceado de otra época, pelo negro teñido, barba recortada, americana clara arrugada sobre un jersey de lana azul; sonrisa rápida, ojeras, hace girar una moneda entre los dedos.' },
{ id: 'rogelio', nombre: 'Rogelio Maroto', rol: 'Inspector jubilado', edad: 72, sospechoso: true, sospechosoSi: 'maquina_rogelio', retrato: 'rogelio',
  arte: 'Hombre de 72 años, cuadrado, pelo gris a cepillo, bigote gris espeso, chaleco de lana gris sobre camisa de cuadros, botas de huerto muy limpias; ceño de jefe y ojos avergonzados.' },
{ id: 'leonor', nombre: 'Doctora Leonor Baena', corto: 'Leonor', rol: 'Médica del balneario', edad: 57, sospechoso: true, sospechosoSi: 'lab:bata', retrato: 'leonor',
  arte: 'Mujer de 57 años, elegante y serena, melena corta plateada, ojos oscuros inteligentes, bata blanca impecable sobre vestido gris y chal de seda azul brillante en los hombros, pendientes de perla; una taza humeante en la mano y sonrisa cálida.' },
{ id: 'nino', nombre: 'Nino Alcázar', rol: 'Fotógrafo, atropellado el sábado', edad: 77, sospechoso: false, retrato: 'nino',
  arte: 'Hombre de 77 años, delgado, boina, barba blanca corta, ojos risueños, chaqueta de pana con una cartera de cuero marrón en bandolera y una cámara antigua al cuello.' },
{ id: 'aurora', nombre: 'Aurora Medrano', rol: 'Directora del balneario. Murió en 2006', edad: 41, sospechoso: false, retrato: 'aurora',
  arte: 'Mujer de 41 años (retrato de 2006), morena, melena ondulada, traje de chaqueta burdeos, mirada decidida y media sonrisa; aire de retrato al óleo.' },
{ id: 'dani', nombre: 'Daniel Robledo', corto: 'Dani', rol: 'Conductor. Murió en 2006', edad: 27, sospechoso: false, retrato: 'dani',
  arte: 'Chico de 27 años (foto de 2006), pelo castaño revuelto bajo una gorra azul de conductor, cazadora vaquera, sonrisa enorme y un poco torcida.' },
{ id: 'jimena', nombre: 'Jimena Ansorena', rol: 'Hija de Aurora y Víctor', edad: 29, sospechoso: false, retrato: 'jimena',
  arte: 'Mujer de 29 años, morena como su madre, melena recogida con un lápiz, gabardina beige mojada sobre peto de trabajo con manchas de pintura, carpeta de obra bajo el brazo; sonrisa nerviosa y ojos de no haber dormido.' },
{ id: 'remedios', nombre: 'Remedios Olmo', rol: 'Telefonista del balneario', edad: 82, sospechoso: false, retrato: 'remedios',
  arte: 'Mujer de 82 años, pequeñita, pelo blanco cardado, gafas con cadena, rebeca lila, auriculares antiguos de telefonista al cuello; muy tiesa, con una clavija en la mano.' },
{ id: 'consuelo', nombre: 'Consuelo Vega', rol: 'Madre de Daniel Robledo', edad: 75, sospechoso: false, retrato: 'consuelo',
  arte: 'Mujer de 75 años, delgada, pelo gris en una trenza enrollada, vestido azul oscuro sencillo y toquilla de punto gris, manos trabajadas; mirada muy limpia y espalda recta.' },
{ id: 'cipriano', nombre: 'Cipriano Vela', rol: 'Archivero de la policía', edad: 62, sospechoso: false, retrato: 'cipriano',
  arte: 'Hombre de 62 años, calvo con dos mechones grises, gafas gruesas, manguitos de oficina sobre jersey granate, pálido de sótano, un lápiz detrás de cada oreja; sonrisa feliz.' },
{ id: 'rocio', nombre: 'Rocío Santos', rol: 'Enfermera del turno de noche', edad: 34, sospechoso: false, retrato: 'rocio',
  arte: 'Mujer de 34 años, pelo rizado pelirrojo recogido con una pinza, uniforme blanco con zuecos de colores, ojeras y un termo de café en la mano; expresión cómplice.' },
{ id: 'hilario', nombre: 'Hilario Cobo', rol: 'Guardabarrera jubilado', edad: 80, sospechoso: false, retrato: 'hilario',
  arte: 'Hombre de 80 años, bajito, cara arrugada y sonrosada, gorra ferroviaria sin insignias legibles, abrigo azul marino largo con botones dorados y un farol en la mano; muy digno.' },
{ id: 'merche', nombre: 'Merche Haro', rol: 'Chapista y pintora de coches', edad: 45, sospechoso: false, retrato: 'merche',
  arte: 'Mujer de 45 años, alta, pelo corto teñido de azul oscuro, mono blanco salpicado de todos los colores, mascarilla al cuello y una pistola de pintar en la mano; mirada de pintora.' },
{ id: 'tecnica', nombre: 'Inés Quiroga', rol: 'Técnica forense', edad: 41, sospechoso: false, retrato: 'tecnica',
  arte: 'RETRATO YA HECHO (img/r_tecnica.jpg).' }
];

/* ───────────────────────── VIÑETAS DEL FINAL ───────────────────────── */
const VINETAS = {
  final1: 'Noche de 2006 en un despacho elegante con chimenea y espejo dorado. Una mujer morena de traje burdeos, de pie tras el escritorio, muestra un papel de fax; frente a ella, una mujer de 37 años con bata blanca y pelo castaño corto, inmóvil, con una mano apoyada en la mesa. Lluvia en la puerta del jardín. Tensión, sin violencia.',
  final2: 'Noche de lluvia. Un chico con gorra azul y cazadora vaquera empuja una puerta acristalada desde el jardín; deja dos pisadas mojadas en el suelo de madera. En primer plano, de espaldas y en sombra, la manga de una bata blanca. Nada más.',
  final3: 'El mismo despacho visto en un gran espejo dorado: un hombre de 45 años, desolado, sentado en el suelo con las manos abiertas; de pie a su lado, una mujer con bata blanca le pone la mano en el hombro y le habla al oído. En la pared, el reloj sin números. Luz de una lámpara caída.',
  final4: 'Noche actual, carretera de plátanos bajo la lluvia. Un coche familiar antiguo blanco, con las luces apagadas, se aleja; en primer plano, sobre las hojas mojadas, una foto instantánea boca arriba en la que solo se distingue un espejo. Al fondo, el balneario iluminado.'
};

/* ───────────────────────── HECHOS ───────────────────────── */
/* `orden`: 2006 = minutos desde el 1 de noviembre de 2006 a las 0:00; 2026 = igual + 1.000.000. Las dos noches quedan una detrás de otra. */
const min = h => +h.split(':')[0] * 60 + +h.split(':')[1];
const V = (dia, h, id, texto) => ({ id, hora: (dia === 17 ? '2006, ' : dia + ' nov. 2006, ') + h, orden: (dia - 1) * 1440 + min(h), texto });
const D = (dia, h, id, texto) => ({ id, hora: ({ 6: 'Vie ', 7: 'Sáb ' })[dia] + h, orden: 1e6 + (dia - 1) * 1440 + min(h), texto });
const N = (id, texto) => ({ id, hora: null, texto });
const HECHOS = [
  { id: 'muestras_agua', hora: '6 nov. 2006', orden: 5 * 1440, texto: 'Dani lleva al laboratorio dos cajas de agua del balneario, por encargo de Aurora.' },
  { id: 'bronca_dani', hora: '10 nov. 2006', orden: 9 * 1440, texto: 'Dani y Aurora discuten a voces en el vestíbulo. «¡Esto no se queda así!», grita él.' },
  V(17, '17:12', 'llamada_tarde', 'Alguien del balneario llama a Dani a su casa y lo cita a las 21:30. Él contesta: «Sí, señora».'),
  V(17, '20:40', 'victor_salida', 'Víctor sale en coche. Según él, a por tabaco, al bar de la estación.'),
  V(17, '21:00', 'remedios_sale', 'Remedios cierra la centralita y se va a casa. Que ella sepa, en el balneario solo queda Aurora.'),
  V(17, '21:14', 'casino_lista', 'Hugo entra en el casino, a 40 km. No sale hasta la 1:50.'),
  V(17, '21:34', 'barrera', 'El coche de Víctor espera en el paso a nivel hasta las 21:52, a trece minutos del balneario. Van dos personas.'),
  V(17, '21:50', 'hora_real', 'Nino hace sus tres fotos. Aurora y Dani ya están muertos.'),
  V(17, '22:05', 'victor_version', 'Según Víctor, a esta hora sorprende a Dani atacando a Aurora y dispara.'),
  V(17, '22:12', 'llamada_doce', 'Víctor llama al 112 desde el gabinete y dice que ha disparado.'),
  V(17, '22:25', 'leonor_version', 'Según la doctora, llega de su casa a esta hora porque Víctor la ha llamado por teléfono.'),
  D(6, '20:00', 'anonimo_viernes', 'A Nino le meten una carta anónima por debajo de la puerta. Habla de una foto.'),
  D(7, '18:20', 'nino_nueve', 'Nino llama al balneario y pide que le pasen con «la nueve».'),
  D(7, '21:10', 'rogelio_noche', 'Rogelio entra en el hospital para dormir con su mujer. No sale hasta el domingo a las 8:05.'),
  D(7, '22:38', 'sala_oscuras', 'Se apagan las luces en la cena para proyectar fotos antiguas. Se encienden a las 23:04.'),
  D(7, '22:45', 'jimena_cruce', 'Jimena baja al pueblo a por hielo y se cruza con Nino, que sube andando.'),
  D(7, '22:50', 'atropello', 'Un coche sin luces atropella a Nino en la curva, sin frenar. Fue entre las 22:45 y las 22:58.'),
  D(7, '22:58', 'hallazgo_nino', 'Jimena encuentra a Nino en la cuneta y llama a Silvia. La doctora baja a atenderlo.'),
  D(7, '23:00', 'cita_cenador', 'Hora a la que Nino había quedado en el cenador del jardín. «Hablado con la 9.»'),

  N('muerte_2006', 'La madre de Jimena murió en 2006. Un conductor la atacó y su marido le disparó. Eso dice el expediente.'),
  N('reapertura', 'El balneario reabre el 21 de noviembre. El crimen de 2006 prescribe el 17.'),
  N('cartera_vacia', 'A Nino le quitaron unas fotos. No le tocaron ni el dinero ni el móvil.'),
  N('nino_amplio', 'Nino había ampliado un detalle de una foto antigua: un espejo.'),
  N('caso_viejo', 'Nino investigaba la noche del 17 de noviembre de 2006 en el balneario.'),
  N('nino_estado', 'Nino sigue dormido, pero estable. Los médicos esperan que despierte.'),
  N('nino_aviso', 'El jueves, Nino llamó a Consuelo: «Tu hijo no fue. Te lo voy a enseñar en una foto».'),
  N('rogelio_ronda', 'El domingo, Rogelio Maroto se quedó un buen rato mirando a Nino desde la puerta.'),
  N('capas_pintura', 'La escama tiene cuatro capas: gris, crema, verde y blanco reciente. Es de un coche repintado dos veces.'),
  N('hugo_coche', 'Hugo tiene el coche en el Taller Haro, con el morro hundido. Dice que fue un jabalí.'),
  N('hugo_casa', 'Hugo dice que el sábado se quedó en casa toda la noche.'),
  N('hugo_2006', 'Hugo dice que la noche del crimen, en 2006, también estaba solo en casa.'),
  N('hugo_casino', 'Hugo admite que mintió: las dos noches estaba en el casino. Le daba vergüenza que lo supiera Jimena.'),
  N('pintura_hugo', 'La pintura del coche de Hugo no coincide con la escama. Los pelos son de jabalí.'),
  N('coche_balneario', 'Crema, verde y blanco: es «la Rubia», el coche antiguo del balneario. Está en la cochera.'),
  N('rubia_repintada', 'Merche pintó la Rubia el 19 de octubre, la aspiró a fondo y devolvió la llave en recepción.'),
  N('coche_seguro', 'La Rubia es el coche que atropelló a Nino.'),
  N('llave_a_mano', 'La llave de la Rubia cuelga en recepción. Pudo cogerla cualquiera de la casa.'),
  N('hilo_leonor', 'En el cinturón de la Rubia hay seda del chal de la doctora Baena.'),
  N('victor_proyeccion', 'Durante la proyección, Víctor estuvo al micrófono. Se le oye en el vídeo sin un solo corte.'),
  N('silvia_proyector', 'Durante la proyección, Silvia manejó el proyector.'),
  N('nueve_direccion', 'La extensión 9 es hoy la de dirección, el despacho de Víctor.'),
  N('fiesta_2006', 'En una foto de octubre de 2006, el agua refleja a Víctor cogido de la mano de alguien de blanco.'),
  N('silvia_version', 'Silvia dice que la noche del crimen estaba en su casa desde las ocho.'),
  N('silvia_nino', 'Silvia dice que hacía semanas que no veía a Nino.'),
  N('silvia_affair', 'Silvia admite que en 2006 tenía una relación con Víctor. Le pidió a Nino que no expusiera aquella foto.'),
  N('silvia_barrera', 'Silvia admite que era ella quien iba con Víctor en el paso a nivel. Lleva veinte años callándolo.'),
  N('silvia_descartada', 'Hilario reconoció a Silvia en el coche de Víctor. A las 21:50 estaba a nueve kilómetros del crimen.'),
  N('caso_2006', 'Versión oficial: Dani mató a Aurora y Víctor le disparó. El caso se cerró en diecinueve días.'),
  N('fotos_dos', 'En las fotos de Nino, las pisadas mojadas de Dani se acaban a dos pasos de la puerta.'),
  N('dani_inocente', 'Dani no llegó al escritorio: se quedó a dos pasos de la puerta. Él no atacó a Aurora.'),
  N('falta_una', 'El expediente anuncia tres instantáneas. En el sobre solo hay dos.'),
  N('alguien_mas', 'En la llamada, Víctor dijo «Dice que no». Había alguien con él a las 22:12.'),
  N('huella_victor', 'En la pistola solo hay huellas de Víctor. Alguien la limpió antes de que él la cogiera.'),
  N('polvora_palmas', 'Víctor tenía pólvora en las palmas y no en los dorsos. Cogió la pistola ya disparada.'),
  N('e_saltada', 'El anónimo salió de una máquina con la «e» saltada y la «t» mellada.'),
  N('maquina_rogelio', 'El expediente de 2006 tiene los mismos defectos que el anónimo. Los escribió la máquina de Rogelio Maroto.'),
  N('maquina_hallada', 'Rogelio todavía usa la máquina del anónimo.'),
  N('rogelio_sabado', 'Rogelio dice que el sábado por la noche estaba con su mujer, en el hospital.'),
  N('rogelio_nino', 'Rogelio dice que lleva años sin hablar con Nino.'),
  N('rogelio_anonimo', 'Rogelio admite que escribió el anónimo. Quería que nadie revisara su expediente.'),
  N('rogelio_verdad', 'Rogelio apartó la tercera foto y no apuntó que Nino hablaba de las diez menos diez. Lo creyó borracho.'),
  N('foto_recuperada', 'La tercera foto aparece: llevaba veinte años en un cajón de Rogelio.'),
  N('figura_blanca', 'En la tercera foto hay alguien vestido de blanco, escondido junto a la puerta interior.'),
  N('llave_gabinete', 'Jimena me da la llave del gabinete, cerrado desde 2006.'),
  N('pasillo_servicio', 'Por la puerta interior se llega a la consulta, a los masajes y a la cochera sin pasar por el vestíbulo.'),
  N('victor_no_fue', 'Víctor confiesa que no disparó. Llegó cuando ya estaban muertos y se echó la culpa.'),
  N('victor_calla', 'Víctor no quiere decir quién disparó. Dice que le debe demasiado a esa persona.'),
  N('victor_nombra', 'Víctor lo cuenta: Leonor estaba allí, le dijo que había disparado para salvar a Aurora y le puso la pistola en la mano.'),
  N('rem_guarda', 'Remedios guarda en un cajón todas las facturas del teléfono, también las de 2006.'),
  N('llamadas_noche', 'Aquella noche solo salió una llamada del balneario: la del 112. Nadie telefoneó a la doctora.'),
  N('hoja_arrancada', 'Falta la hoja del viernes 17 en la libreta de Dani. La arrancaron.'),
  N('surcos_nueve', 'En los surcos de la libreta se lee: «21:30, gabinete. Llaman de la 9. Llevar el resguardo del agua».'),
  N('nueve_consulta', 'En 2006, la extensión 9 era la de la consulta médica.'),
  N('nueve_aclarada', 'Remedios y Nino siguen usando los números antiguos. El sábado, «la nueve» era la consulta.'),
  N('agua_mala', 'El agua del balneario tenía legionela en 2006. Aurora lo supo el mismo día de su muerte.'),
  N('certificado_falso', 'La doctora había firmado en 2006 que el agua estaba bien, sin que la analizara ningún laboratorio.'),
  N('bata_salpicada', 'La bata de la doctora no tiene manchas de atender a nadie. Tiene gotas y pólvora: estaba allí.'),
  N('leonor_sabado', 'La doctora dice que el sábado estaba en su mesa hasta que Silvia fue a avisarla.'),
  N('nadie_aviso', 'Silvia no llegó a avisar a la doctora. Cuando la encontró, ya bajaba por la carretera con el maletín.'),
  N('leonor_cambia', 'La doctora cambia su versión: dice que en 2006 pasó por allí por casualidad.'),
  N('leonor_bata', 'La doctora dice que se manchó la bata al arrodillarse junto a las víctimas.'),
  N('leonor_silla', 'La doctora admite que no estaba en su mesa a las 22:46. Dice que salió a tomar el aire.'),
  N('leonor_agua', 'La doctora admite que firmaba los certificados sin analizar el agua.'),
  N('leonor_derrumbe', 'La doctora Baena deja la taza en la mesa, se quita el chal y pide una abogada.')
];

/* ───────────────────────── DIÁLOGOS ───────────────────────── */
/* q(id, tema, texto, si, da, respuesta, repetir, extra) */
const q = (id, tema, texto, si, da, respuesta, repetir, extra) => ({ id, tema, texto, si, da, respuesta, ...(repetir ? { repetir } : {}), ...extra });
const m = (respuesta, da, extra) => ({ respuesta, da: da || [], ...extra });
const DIALOGOS = {
victor: {
  ficha: 'Hace veinte años mató a un hombre para defender a su mujer. Eso dice todo el mundo, menos él, que no lo dice nunca.',
  coartada: 'En 2006: sale a las 20:40 y vuelve a las 22:05. El sábado: al micrófono, delante de ciento diez personas.',
  saludo: [
    'INSP: ¿Don Víctor Ansorena? Inspectora De la Peña.',
    'Víctor. El «don» se me cayó por el camino. (Dobla una servilleta que ya estaba doblada.)',
    'INSP: Me han dicho que en el pueblo le llaman héroe.',
    'En el pueblo también llaman catedral a la iglesia. No haga caso.'
  ],
  saludoVuelta: [
    { si: 'victor_nombra', lineas: ['Veinte años dándole las gracias, inspectora. Cada Navidad.', 'INSP: No lo sabía usted.', 'No lo quise saber. Es peor.'] },
    { si: 'victor_no_fue !lab:bata', lineas: ['Aquí no hay servilletas que doblar.', 'INSP: Puede usar las manos para contarme cosas.'] },
    ['¿Se sabe algo de Nino?', 'INSP: Duerme.', 'Qué suerte. Yo no he aprendido.'],
    ['Pregunte, inspectora. Tengo práctica en contestar.', 'INSP: Eso es lo que me preocupa.'],
    ['Está usted empapada. ¿Una toalla?', 'INSP: Una verdad. Y luego la toalla.']
  ],
  despedida: [
    { si: 'victor_no_fue', lineas: ['Dígaselo a la madre del chico. Dígale que…', 'INSP: Eso se lo dirá usted, Víctor.'] },
    ['INSP: Descanse un poco.', 'Eso me recetan. Desde 2006.'],
    ['INSP: Volveré a hablar con usted.', 'Todo el mundo vuelve. Es un balneario.']
  ],
  preguntas: [
    q('vi_2006', '2006', 'Aquella noche', null, ['victor_version'], [
      'INSP: Cuénteme lo del 17 de noviembre de 2006.',
      'Salí a por tabaco. Volví a las diez y cinco. Oí ruido en el gabinete. Aquel chico estaba encima de Aurora.',
      'INSP: ¿Y usted?',
      'La pistola estaba en el cajón. Disparé. Llamé al 112. Lo he contado tantas veces que ya no me duele.',
      '(Lo ha dicho sin respirar, como la tabla del siete. Quien recuerda algo se equivoca un poco.)'
    ], [
      { si: 'victor_no_fue', lineas: ['Nada de aquello era verdad, inspectora. Salvo que volví a las diez y cinco. Tarde.'] },
      ['Volví a las diez y cinco, lo vi y disparé. No hay más, inspectora. Ojalá.']
    ], { variantes: [{ si: 'victor_no_fue', da: ['victor_version'], respuesta: ['INSP: ¿Qué declaró usted en 2006?', 'Que volví a las diez y cinco, lo sorprendí y disparé. Ya sabe que solo la hora era verdad.'] }] }),
    q('vi_horas', '2006', 'Una hora y media', null, ['victor_salida'], [
      'INSP: Salió a las nueve menos veinte y volvió a las diez y cinco. Para un paquete de tabaco.',
      'Fui hasta el bar de la estación. Es el que cierra más tarde. Hay que cruzar el paso a nivel.',
      'INSP: ¿Alguien le vio?',
      'No lo sé. Era una noche de perros. Nadie me lo preguntó entonces.',
      '(Nadie se lo preguntó. A un héroe no se le pide el tique del tabaco.)'
    ], 'Al bar de la estación, por el paso a nivel. A por tabaco. Ya no fumo.'),
    q('vi_sabado', 'El sábado', 'La proyección', null, ['victor_proyeccion'], [
      'INSP: ¿Dónde estaba el sábado, hacia las once menos diez de la noche?',
      'De pie, con un micrófono, explicando fotos antiguas a oscuras. Mi hija se empeñó.',
      'INSP: ¿No se movió?',
      'Ni para beber agua. Está grabado. Me oirá decir «y aquí, la gran nevada» con la voz de un muerto.',
      '(Lo dice y se arrepiente. Pero ya está dicho.)'
    ], 'Hablando, inspectora. Veintiséis minutos seguidos. Hay una cámara que lo sufrió entero.'),
    q('vi_nueve', 'El sábado', 'La extensión 9', 'centralita_hoy nino_nueve', [], [
      'INSP: El sábado, Nino pidió hablar con la extensión nueve. Es la de su despacho.',
      'Pues no habló conmigo. A esa hora estaba colocando sillas con Jimena. Ciento diez sillas.',
      'INSP: ¿Alguien pudo cogerlo allí?',
      'La puerta no se cierra. Pero le digo una cosa: Nino a mí me llamaba al móvil.',
      '(Entonces, ¿por qué pidió la nueve?)'
    ], 'No hablé con él. Y ojalá me hubiera llamado a mí.'),
    q('vi_silvia', '2006', 'Silvia', 'silvia_affair', [], [
      'INSP: En 2006, usted y Silvia Tejedor…',
      'Sí. (Mira el agua.) Aurora y yo dormíamos separados desde el verano. No es excusa. Es solo el orden de las cosas.',
      'INSP: ¿Aurora lo sabía?',
      'Creo que sí. Nunca dijo nada. Yo lo tomé por paciencia. A lo mejor era pena.'
    ], 'Se acabó aquella misma noche. No hemos vuelto a cogernos de la mano ni para bajar una escalera.'),
    q('vi_barrera', '2006', 'El paso a nivel', 'parte_barrera hora_real !victor_no_fue', ['victor_no_fue'], [
      'INSP: A las 21:50, Nino fotografió el gabinete. Ya estaban muertos los dos. ¿Dónde estaba usted a las 21:50?',
      'Ya se lo he dicho. De camino.',
      'INSP: Parado en el paso a nivel, a nueve kilómetros, tocando el claxon. Está apuntado.',
      '…',
      'Llegué y ya no respiraban. (Se sienta.) Yo no disparé, inspectora. No he disparado a nadie en mi vida.',
      'INSP: Entonces dijo que sí para tapar a alguien. Acompáñeme a comisaría, Víctor.'
    ], 'No disparé. Llegué tarde. Es la primera vez que lo digo en voz alta.', { desmiente: 'vi_2006' }),
    q('vi_quien', '2006', '¿A quién encubre?', 'victor_no_fue', ['victor_calla'], [
      'INSP: ¿Quién disparó aquella noche?',
      'No me lo pida. Esa persona hizo lo que yo no llegué a hacer. Le debo todo lo que vino después.',
      'INSP: ¿Está seguro de que hizo lo que usted cree?',
      '…',
      'Llevo veinte años sin hacerme esa pregunta. No me la haga usted.',
      '(No protege a un asesino. Protege a alguien a quien cree en deuda. Tendré que traerle una prueba, no una pregunta.)'
    ], [
      { si: 'victor_nombra', lineas: ['A Leonor. Ya lo sabe. Me lo creí todo.'] },
      ['No voy a dar un nombre. Enciérreme a mí, que es lo que toca.']
    ]),
    q('vi_polvora', '2006', 'La pistola', 'victor_no_fue lab:informe_polvora', [], [
      'INSP: Tenía pólvora en las palmas. ¿Cómo llegó ahí?',
      'La cogí. Me la pusieron en la mano. Todavía estaba tibia.',
      'INSP: Y sin una sola huella de quien se la dio.',
      'Eso no lo sabía. (Se mira las manos.) Pensé que era un gesto de confianza.'
    ], 'Me la pusieron en la mano y yo cerré los dedos. Eso es todo lo que hice.'),
    q('vi_doctora', '2006', 'La bata de la doctora', 'victor_calla lab:bata !victor_nombra', ['victor_nombra'], [
      'INSP: La doctora Baena no llegó a las diez y veinticinco. Estaba en el gabinete cuando ocurrió. Con esa bata.',
      '(Tarda mucho.) Me dijo que el chico había matado a Aurora. Que ella llegó tarde para salvarla y le disparó.',
      'INSP: ¿Y por qué no lo contó ella?',
      'No tenía licencia. Y la pistola era mía, sin llave, con una niña en casa. «Di que fuiste tú. A un marido no le preguntan.»',
      'INSP: Y tenía razón. Nadie preguntó.',
      'Curó a mi hija de una pulmonía aquel invierno, inspectora. ¿Cómo iba yo a pensar…?'
    ], 'Me dijo: «Di que fuiste tú». Y yo se lo agradecí. Se lo agradecí, inspectora.')
  ],
  alMostrar: {
    parte_barrera: m(['INSP: El parte del paso a nivel. Esa noche, a las 21:40. Su coche.', 'Puede ser. Había un tren con retraso. Por eso tardé tanto.', 'INSP: Van dos personas, dice aquí.', 'Se equivocaría. Llovía mucho.', '(Llovía, sí. Pero Hilario parece de los que cuentan bien.)'], [], {
      variantes: [
        { si: 'victor_no_fue', da: [], respuesta: ['INSP: Dieciocho minutos parado.', 'Los he contado muchas veces. Si no llega a venir aquel tren… No siga, por favor.'] },
        { si: 'hora_real', da: ['victor_no_fue'], desmiente: 'vi_2006', respuesta: ['INSP: A las 21:50 ya habían muerto. Y usted estaba aquí, parado ante una barrera.', '…', 'Dieciocho minutos. Pitando como un idiota. (Se sienta.) Cuando llegué ya no respiraba ninguno.', 'INSP: Usted no disparó.', 'No. Yo dije que sí. Es distinto y es lo mismo.', 'INSP: Eso me lo va a explicar en comisaría.'] }] }),
    foto_fiesta: m(['INSP: Fíjese en el agua. El reflejo.', '(Cierra los ojos un momento.) Nino lo veía todo. Esa mano es la mía. La otra no se la voy a decir yo.', '(La otra lleva manga blanca. Y de blanco, en esa foto, solo hay una.)']),
    llamada_112: m(['INSP: «Dice que no. Que ninguno.» ¿Quién lo decía, Víctor?', 'Nadie. Yo. Estaba fuera de mí.', 'INSP: Aquí pone «dice». No pone «digo».', 'Estaba fuera de mí, inspectora.', '(Se sabe el resto de memoria. Esa frase no la había ensayado.)'], ['alguien_mas'], {
      variantes: [{ si: 'victor_no_fue', da: ['alguien_mas'], respuesta: ['INSP: Había alguien a su lado mientras llamaba.', 'Sí. Yo repetía. Me decía qué tenía que decir, y yo repetía.'] }] }),
    pistola: m(['INSP: Su pistola. Con sus huellas.', 'Claro que son mías. La disparé yo.', 'INSP: Solo hay las suyas. Ni una más vieja. ¿La limpiaba mucho?', 'Nunca. Era Aurora la que… No. Nunca.', '(Nunca la limpiaba. Y estaba limpísima.)']),
    informe_polvora: m(['INSP: En 2006 dio usted positivo en pólvora.', 'Entonces ya está todo dicho.', '(Lo dice con alivio. Es la primera vez que veo a alguien aliviado por dar positivo.)']),
    video_cena: m(['INSP: Se le oye los veintiséis minutos.', 'Mi mejor coartada y mi peor discurso.']),
    escama: m(['INSP: Pintura del coche que atropelló a Nino.', '¿Blanca? Medio valle lleva un coche blanco. Hugo, sin ir más lejos. Perdón. No debería haber dicho eso.']),
    coche_viejo: m(['INSP: A Nino lo atropelló la Rubia.', 'No puede ser. Está bajo la lona. La estrenábamos el día de la reapertura… ¿La Rubia?', '(Se ha puesto del color del coche.)']),
    bata: m(['INSP: Mire esta bata. No tiene manchas de atender a nadie. Tiene pólvora.', '(Tarda mucho.) Ella me dijo que había disparado al chico. Para salvar a Aurora.', 'INSP: ¿La doctora Baena?', 'Leonor. «Di que fuiste tú. A un marido no le preguntan.» Y le hice caso, y le di las gracias.', 'INSP: No salvó a nadie, Víctor.'], ['victor_nombra'], {
      variantes: [{ si: 'victor_nombra', da: [], respuesta: ['INSP: Ya hemos hablado de esto.', 'Guárdela, por favor. No quiero verla más.'] }] })
  },
  neutras: [
    ['INSP: ¿Le dice algo?', 'No, inspectora. Lo siento. Digo mucho «lo siento», ya lo sé.'],
    ['INSP: ¿Y esto?', 'Pregúntele a Jimena. Ella sabe dónde está todo. Yo solo sé dónde estaba.'],
    ['INSP: Mírelo bien.', 'Lo miro. Pero veo otra cosa. Llevo así veinte años.']
  ]
},

silvia: {
  ficha: 'Entró de masajista a los veintidós y ahora lleva la casa entera. Sabe dónde le duele a cada uno. Y se lo calla.',
  coartada: 'En 2006: en su casa desde las ocho, dice. El sábado: junto al proyector, hasta que la llamó Jimena, a las 22:59.',
  saludo: [
    'INSP: ¿Silvia Tejedor?',
    'Usted carga el hombro izquierdo. ¿El bolso o los disgustos?',
    'INSP: El bolso. Los disgustos los llevo repartidos.',
    'Cuando acabe con las preguntas, se tumba ahí y se lo arreglo. No es un favor, es que me pone nerviosa verla.'
  ],
  saludoVuelta: [
    { si: 'silvia_barrera', lineas: ['Hoy no me duele el cuello. Es la primera vez en veinte años.', 'INSP: Los secretos cargan mucho las cervicales.'] },
    ['Ese hombro sigue mal.', 'INSP: Y este caso también.', 'Pues los dos quieren lo mismo: que los aprieten donde duele.'],
    ['Diga. Pero deprisa, que las toallas no se doblan solas.', 'INSP: Ojalá los testigos sí.'],
    ['¿Han recogido ya mis mesas?', 'INSP: Todavía no.', 'Veintidós manteles. Que lo sepa el juzgado.']
  ],
  despedida: [
    ['INSP: Gracias, Silvia.', 'Estírese. Y no cruce las piernas.'],
    ['INSP: Si recuerda algo más…', 'Yo recuerdo con las manos. Si me acuerdo, se me nota.'],
    { si: 'silvia_affair', lineas: ['A Jimena no se lo diga, por favor.', 'INSP: Se lo tendrá que decir usted.'] }
  ],
  preguntas: [
    q('si_2006', '2006', 'La noche del crimen', null, ['silvia_version'], [
      'INSP: ¿Dónde estaba el 17 de noviembre de 2006?',
      'En mi casa, desde las ocho. No había huéspedes. Me enteré al día siguiente, como todos.',
      'INSP: ¿Estaba sola?',
      'Sola. (Dobla una toalla en tres. La desdobla. La dobla en dos.)',
      '(Le ha salido una respuesta lisa y una toalla torcida.)'
    ], [
      { si: 'silvia_barrera', lineas: ['En un coche, parada delante de una barrera. Ya lo sabe.'] },
      ['En mi casa. Desde las ocho. Sola.']
    ], { variantes: [{ si: 'silvia_barrera', da: ['silvia_version'], respuesta: ['INSP: ¿Qué contó en 2006, cuando le preguntaron?', 'Que estaba en mi casa desde las ocho, sola. Nadie me lo discutió. Fue facilísimo. Eso es lo que más rabia me da.'] }] }),
    q('si_sabado', 'El sábado', 'La cena del sábado', null, ['silvia_proyector'], [
      'INSP: ¿Qué hizo usted durante la proyección?',
      'Pasar fotos. Cada vez que Víctor decía «siguiente», yo le daba al botón. Ciento cuatro veces.',
      'INSP: ¿Vio salir a alguien?',
      'Con esa luz en la cara no veía ni el botón. Preste atención al vídeo, que ese sí mira.',
      'INSP: ¿Y después?',
      'A las once menos un minuto me llamó Jimena, llorando. Que buscara a la doctora.'
    ], 'Pegada al proyector. Pregunte a cualquiera. O mire la grabación.'),
    q('si_nino', 'El sábado', 'Nino Alcázar', null, ['silvia_nino'], [
      'INSP: ¿Cuándo vio a Nino por última vez?',
      'Hace semanas. En el mercado. Le miré la rodilla.',
      '(Una rodilla. Todo lo recuerda por piezas. Pero esta vez ha contestado a la pared.)'
    ], [
      { si: 'silvia_affair', lineas: ['El sábado a mediodía, en su estudio. Fui a pedirle un favor.'] },
      ['Hace semanas, le digo. En el mercado.']
    ], { variantes: [{ si: 'silvia_affair', da: ['silvia_nino'], respuesta: ['INSP: ¿Qué pensaba decirme si le preguntaba por Nino?', 'Que hacía semanas que no lo veía. Lo tenía preparado. Pero estuve en su estudio el sábado a mediodía.'] }] }),
    q('si_foto', '2006', 'Víctor y usted', 'silvia_affair', [], [
      'INSP: ¿Cuánto duró lo suyo con Víctor?',
      'De mayo a noviembre. Seis meses. Llevo veinte años pagándolos a plazos.',
      'INSP: ¿Sabía Nino lo de ustedes?',
      'Lo supo su cámara. Me dijo: «Tranquila, mujer, esa no la cuelgo. Tengo otra más importante».',
      '(Otra más importante. Y se la llevaba puesta el sábado.)'
    ], 'De mayo a noviembre. Se acabó con ella. Todo se acabó con ella.'),
    q('si_blanco', '2006', '¿Quién iba de blanco?', 'lab:foto_tres', [], [
      'INSP: En 2006, ¿quién vestía de blanco en esta casa?',
      'Medio balneario. Las masajistas, la cocina, la doctora, el chico de las piscinas… Parecíamos una comunión.',
      'INSP: ¿Usted también?',
      'Claro que yo también. (Se para en seco.) ¿Por qué lo pregunta?',
      '(Porque alguien de blanco se escondió en ese cuarto. Y acaba de ponerse usted en la lista.)'
    ], 'Todos los que tocábamos a alguien. Y los que tocaban la comida.'),
    q('si_veinte', '2006', 'Veinte años callada', 'silvia_barrera', [], [
      'INSP: Usted sabía que Víctor no pudo llegar a tiempo de disparar.',
      'Sabía la hora a la que me dejó en la puerta. Las diez y un minuto. Lo demás no quise calcularlo.',
      'INSP: ¿Se lo preguntó a él?',
      'Una vez. Me dijo: «Déjalo, Silvia, que ya está pagado». Desde entonces hablamos de toallas.',
      'INSP: Hay una madre a la que nadie le ha pagado nada.',
      '…'
    ], 'Tenía que haber hablado. No hay postura para dormir con eso.'),
    q('si_doctora', 'El sábado', '¿Avisó a la doctora?', 'lab:bata leonor_sabado', ['nadie_aviso'], [
      'INSP: La doctora dice que usted fue a su mesa a avisarla del atropello.',
      'Fui a su mesa, sí. Con una linterna. No estaba. Ni ella, ni el chal, ni el bolso.',
      'INSP: ¿Entonces quién se lo dijo?',
      'No sé. Cuando salí a la puerta ya bajaba por la carretera, con el maletín. Pensé: «Qué rápida».',
      'INSP: Bajó a atender a un herido antes de que nadie le dijera que había un herido.',
      '(Lo piensa. Se sienta encima de las toallas limpias.) Madre mía.'
    ], 'Yo no la avisé. No me dio tiempo. Ya iba de camino.')
  ],
  alMostrar: {
    foto_fiesta: m(['INSP: Manga blanca, reflejo en el agua. ¿Es usted?', '(Se seca las manos, que ya tenía secas.) Sí. Tuve algo con Víctor. Seis meses.', 'INSP: Y el sábado fue a ver a Nino.', 'A mediodía. Le pedí que no la colgara en la exposición. Jimena no lo sabe. No quiero que se entere por un marco.'], ['silvia_affair'], { desmiente: 'si_nino',
      variantes: [{ si: 'silvia_affair', da: [], respuesta: ['INSP: Una buena foto, a pesar de todo.', 'Es la única que tengo con él. Y no es mía.'] }] }),
    parte_barrera: m(['INSP: Víctor, en el paso a nivel, a las 21:40. «Van dos.» ¿Quién era la otra persona?', '…', 'Yo. (Lo suelta como quien suelta un saco.) Volvíamos de la estación. Me dejó en casa a las diez y un minuto.', 'INSP: Usted sabía que él no estaba allí cuando dispararon.', 'Lo he sabido cada noche. Él decía que llegó justo a tiempo. Yo quise creer en su reloj.'], ['silvia_barrera'], { desmiente: 'si_2006',
      variantes: [{ si: 'silvia_barrera', da: [], respuesta: ['INSP: Dieciocho minutos ante una barrera.', 'Reñimos. Yo quería que la dejara. Y a esa hora ella ya… No me lo recuerde.'] }] }),
    video_cena: m(['INSP: Ahí está usted, junto al proyector.', 'Con cara de acelga. Y sin moverme hasta que me llamó Jimena. Apúntelo.']),
    llamada_112: m(['INSP: ¿Le suena normal esta voz? «Dice que no. Que ninguno.»', 'Víctor, cuando está nervioso, habla menos. Aquí habla demasiado. Como si se lo dictaran.']),
    coche_viejo: m(['INSP: ¿Quién coge este coche?', 'Nadie. Desde que lo pintaron está ahí, de adorno. La llave cuelga en recepción, a la vista de todos.']),
    cinturon: m(['INSP: Seda azul, en el cinturón.', '(Se mira el uniforme.) Lo mío es algodón. Y lava a noventa grados. La seda no la lavo yo, la mandan fuera.'])
  },
  neutras: [
    ['INSP: ¿Qué me dice de esto?', 'Que no tiene espalda. Si no tiene espalda, no entiendo.'],
    ['INSP: ¿Le suena?', 'No. ¿Y a usted le suena la palabra «descanso»?', 'INSP: Vagamente.'],
    ['INSP: Fíjese bien.', 'Me fijo. No es nada mío.']
  ]
},

hugo: {
  ficha: 'Heredó un tercio del balneario y lo quiere vender a una cadena. Encantador, sin blanca y con un golpe en el coche.',
  coartada: 'Primero, en casa las dos noches. Después, en el casino: el 17 de noviembre de 2006 y el sábado.',
  saludo: [
    'Inspectora, qué gusto. Hugo Medrano. ¿Apostamos a que en diez minutos estoy en la calle?',
    'INSP: Buenos días. Su coche tiene un golpe delante.',
    'Y yo uno detrás, de la silla esta. ¿Estamos en paz?',
    'INSP: Hay un hombre en el hospital, señor Medrano.',
    '(Deja de sonreír. Tarda un segundo de más.) Ya. Perdone.'
  ],
  saludoVuelta: [
    { si: 'hugo_casino', lineas: ['Ya no me queda farol, inspectora. Pregunte.', 'INSP: Sin farol gana usted mucho.'] },
    ['Doble o nada a que hoy tampoco me cree.', 'INSP: No juego con gente que pierde.'],
    ['¿Tiene un cigarro? ¿Un café? ¿Una coartada?', 'INSP: Lo tercero debería traerlo usted de casa.'],
    ['¿Cómo está el fotógrafo?', 'INSP: Igual.', 'Me hizo la foto de la comunión. Salgo bizco. Le tengo cariño.']
  ],
  despedida: [
    ['INSP: No se vaya lejos.', '¿Con qué coche?'],
    ['INSP: Piense en lo que me ha dicho.', 'Eso hago siempre. Después de decirlo.'],
    ['Suerte, inspectora.', 'INSP: No creo en la suerte.', 'Yo tampoco. Pero ella insiste.']
  ],
  preguntas: [
    q('hu_sabado', 'El sábado', '¿Dónde estaba?', null, ['hugo_casa'], [
      'INSP: ¿Dónde estaba el sábado por la noche?',
      'En casa. Viendo un documental de pingüinos. No me invitaron a la cena.',
      'INSP: ¿Alguien puede confirmarlo?',
      'Los pingüinos.',
      '(Hace girar una moneda. Se le ha caído justo al decir «en casa».)'
    ], [
      { si: 'hugo_casino', lineas: ['En el casino. Hasta la una menos cinco. Perdí lo que no tengo.'] },
      ['En casa, con los pingüinos. ¿Quiere que se los describa?']
    ], { variantes: [{ si: 'hugo_casino', da: ['hugo_casa'], respuesta: ['INSP: ¿Qué coartada pensaba darme para el sábado?', 'Que estaba en casa, con un documental de pingüinos. Me gustaba. Era una mentira con clima.'] }] }),
    q('hu_coche', 'El sábado', 'El golpe del coche', null, ['hugo_coche'], [
      'INSP: ¿Cómo se hizo el golpe?',
      'Un jabalí. En la carretera, de noche. Apareció, me miró, y ya no pude apostar por ninguno de los dos.',
      'INSP: ¿No estaba usted en casa?',
      '…Fue el viernes. Creo. El coche está en el Taller Haro. Merche me ha dado cita para dentro de un disgusto.',
      '(El viernes, «creo». Los jabalíes se recuerdan mejor.)'
    ], 'Un jabalí, inspectora. Pregunte en el taller, que todavía le están quitando pelos.'),
    q('hu_2006', '2006', 'La noche de su hermana', null, ['hugo_2006'], [
      'INSP: ¿Y el 17 de noviembre de 2006? ¿Dónde estaba?',
      'También en casa. (La moneda se para.) Me llamó Remedios a la mañana siguiente.',
      'INSP: ¿Se lo preguntó alguien entonces?',
      'Nadie. Ya tenían a un culpable y a un héroe. ¿Para qué querían a un hermano?',
      '(Tiene razón. Y ha vuelto a mentirme. Se pueden hacer las dos cosas a la vez.)'
    ], [
      { si: 'hugo_casino', lineas: ['En una ruleta. Mientras mataban a mi hermana, yo pedía cambio.'] },
      ['En casa. Solo. Lo mío es estar siempre en casa cuando pasa algo.']
    ], { variantes: [{ si: 'hugo_casino', da: ['hugo_2006'], respuesta: ['INSP: ¿Y de 2006, qué ha contado siempre?', 'Que estaba solo en casa. Lo he dicho en cada aniversario. Estaba en una ruleta, pidiendo cambio.'] }] }),
    q('hu_aurora', '2006', 'Aurora y usted', null, [], [
      'INSP: ¿Cómo se llevaba con su hermana?',
      'Me pagó tres veces las deudas. La cuarta me dijo que no. Fue el jueves. La mataron el viernes.',
      'INSP: Entonces la última vez que hablaron…',
      'Le dije que era una tacaña. Le dije eso, inspectora. Apunte ese golpe también.'
    ], 'La cuarta vez me dijo que no. Fue lo mejor que hizo por mí y tardé veinte años en entenderlo.'),
    q('hu_venta', 'El balneario', 'Vender el balneario', null, [], [
      'INSP: Quiere usted vender. ¿Le molestaba la reapertura?',
      'Me molesta deber dinero. Una cadena me da cuatrocientos mil por mi tercio. Víctor dice que no. Jimena, que ni hablar.',
      'INSP: ¿Y si se reabre el caso de Aurora?',
      'Se hunde la venta. Nadie compra un spa con fantasmas. Lo sé, lo sé. Es un motivo. Si parezco culpable, es por práctica.'
    ], 'Cuatrocientos mil. Me los habría jugado en una semana, si le consuela.'),
    q('hu_casino', 'El sábado', 'El casino', 'hugo_casino', [], [
      'INSP: ¿Cuándo volvió a jugar?',
      'No había dejado de hacerlo. Le juré a Jimena que sí. Me hizo una tarta: «Un año sin jugar». Me la comí entera.',
      'INSP: Ayer pidió que no le dejaran entrar más.',
      'Es la primera mano buena que juego en mi vida. No se lo diga. Quiero decírselo yo.'
    ], 'Cuatrocientas doce veces. No sabía que las contaban.'),
    q('hu_dani', '2006', 'El conductor', 'expediente', [], [
      'INSP: ¿Conocía a Daniel Robledo?',
      'Me subía gratis cuando yo no tenía ni para el autobús. Nunca me cuadró, ¿sabe? Era incapaz de pisar una hormiga.',
      'INSP: ¿Se lo dijo a alguien?',
      'Se lo dije a Leonor, a Silvia, a Víctor… Todos lo mismo: «Hugo, déjalo estar». Y yo soy muy obediente cuando me conviene.'
    ], 'Un buen chico. Lo pensé siempre y no lo dije nunca. Bueno, lo dije bajito.')
  ],
  alMostrar: {
    casino: m(['INSP: Lista de entradas al casino. El sábado, de 21:40 a 0:55. Y el 17 de noviembre de 2006, de 21:14 a 1:50.', '(Atrapa la moneda y se la guarda.) Vaya. Ahí va mi último farol.', 'INSP: Prefiere que le acusen de atropello antes que decir que estaba jugando.', 'Se lo juré a Jimena. Es la única persona que todavía me cree. ¿Usted qué habría hecho?'], ['hugo_casino'], { desmiente: ['hu_sabado', 'hu_2006'],
      variantes: [{ si: 'hugo_casino', da: [], respuesta: ['INSP: Cuatrocientas doce visitas.', 'Y ni una con premio. Esta lista es lo primero que me sale bien.'] }] }),
    coche_hugo: m(['INSP: La pintura no coincide. Y los pelos son de jabalí.', '¡Se lo dije! ¿Ha hablado con el jabalí?', 'INSP: Con su peluquero. ¿A qué hora fue?', 'De vuelta a casa, pasada la una… El sábado. Y no me pregunte de vuelta de dónde.', '(Se lo voy a preguntar. En cuanto encuentre un papel que me lo diga.)']),
    foto_fiesta: m(['INSP: Está usted el segundo por la derecha.', 'Con la copa llena y los bolsillos vacíos. Aurora está preciosa. (Se queda mirándola.) Quédesela usted un rato, ande.']),
    pistola: m(['INSP: ¿Sabía dónde se guardaba?', 'En el cajón. Lo sabíamos todos. Hasta la niña sabía que aquel cajón no se tocaba.']),
    expediente: m(['INSP: ¿Lo ha leído alguna vez?', 'Una página. En la segunda me hablaban de mi hermana como de un mueble.']),
    escama: m(['INSP: Pintura blanca, de la curva.', 'Y mi coche es blanco. Si esto fuera una partida, yo me retiraba. Pero no fui yo.'])
  },
  neutras: [
    ['INSP: ¿Le suena esto?', 'Ni idea. Y mire que yo reconozco una carta marcada.'],
    ['INSP: ¿Y esto qué es?', '¿Vale algo?', 'INSP: Para usted, no.', 'Entonces paso.'],
    ['INSP: Mírelo.', 'Paso. No llevo juego.']
  ]
},

rogelio: {
  ficha: 'Fue el primer jefe de la inspectora. Le enseñó a escribir informes, a no fiarse y a llevar siempre pañuelo.',
  coartada: 'El sábado, en el hospital con su mujer, de 21:10 a 8:05. En 2006, de guardia en comisaría: tomó él el aviso, a las 22:16.',
  saludo: [
    'INSP: Buenas tardes, jefe.',
    'Peña. (Me mira los zapatos.) Barro de tres sitios distintos. Llevas un caso gordo.',
    'INSP: Llevo el suyo.',
    '…',
    'Pasa. Límpiate los pies.'
  ],
  saludoVuelta: [
    { si: 'rogelio_verdad', lineas: ['¿Vienes a detenerme?', 'INSP: Vengo a que me ayude a corregirlo.', 'Ya era hora de que alguien lo corrigiera.'] },
    ['Peña. Otra vez.', 'INSP: Usted me enseñó a volver.', 'Te enseñé demasiado.'],
    ['Tengo que irme al hospital a las ocho.', 'INSP: ¿Cómo está Ángela?', 'De mal humor. O sea, bien.'],
    ['Coge una lechuga, anda.', 'INSP: Es un soborno muy pequeño, jefe.', 'Es una lechuga muy grande.']
  ],
  despedida: [
    ['INSP: Hasta luego, jefe.', 'Jubilado. Que no es lo mismo que retirado de la circulación.'],
    ['INSP: Dé recuerdos a Ángela.', 'Le diré que has venido a cenar. No le diré a qué.'],
    { si: 'rogelio_verdad', lineas: ['Peña. Escríbelo bien. Todo. Lo mío también.', 'INSP: Con puntos y comas, jefe.'] }
  ],
  preguntas: [
    q('ro_caso', 'El caso de 2006', 'El 212 de 2006', null, [], [
      'INSP: El caso del balneario. Diecinueve días y cerrado.',
      'Dos muertos, un arma, una confesión y pólvora en las manos. ¿Qué más querías? ¿Un lazo?',
      'INSP: Lo firmó el seis de diciembre. Era festivo.',
      'Quería quitármelo de encima. (Se da cuenta de lo que ha dicho.) Quería dejar descansar a esa familia.',
      '(Mi jefe nunca escribía la primera frase que se le ocurría. Hoy la ha dicho.)'
    ], 'Confesión, arma y pólvora. Con eso condenan a cualquiera. Y a él lo absolvieron.'),
    q('ro_sabado', 'Ahora', 'Su sábado', null, ['rogelio_sabado'], [
      'INSP: Se lo tengo que preguntar, jefe. ¿Dónde estaba el sábado, hacia las once?',
      'Bien preguntado. En el hospital, con Ángela. Cadera nueva. Duermo en un sillón que es una falta de respeto.',
      'INSP: ¿Toda la noche?',
      'De nueve y pico a ocho. Me firman al entrar, como a los presos. Compruébalo. No te fíes de mí.',
      '(Es lo primero que me enseñó. «No te fíes ni de mí.»)'
    ], 'En el hospital. Mira el registro. Haz tu trabajo.'),
    q('ro_nino', 'Ahora', 'Nino Alcázar', null, ['rogelio_nino'], [
      'INSP: ¿Y Nino? ¿Tenía trato con él?',
      'Hace años que no hablamos.',
      'INSP: El domingo lo vieron delante de su habitación.',
      'Pasaba por allí. El pasillo es de todos.',
      '(«Pasaba por allí.» Me hizo repetir un informe entero por esa frase.)'
    ], [
      { si: 'rogelio_anonimo', lineas: ['Me llamó el viernes por la mañana. Me pidió la foto. Y por la noche le metí esa carta.'] },
      ['No hablamos desde hace años. Punto.']
    ], { variantes: [{ si: 'rogelio_anonimo', da: ['rogelio_nino'], respuesta: ['INSP: ¿Qué me iba a decir si le preguntaba por Nino?', 'Que hace años que no hablamos. Y no es verdad. Me llamó el viernes.'] }] }),
    q('ro_carta', 'Ahora', 'El porqué del anónimo', 'rogelio_anonimo', [], [
      'INSP: Un anónimo, jefe. Usted.',
      'Nino me llamó el viernes. «Rogelio, la tercera foto. La necesito. El chico era inocente.» Y me temblaron las piernas.',
      'INSP: Le entró miedo.',
      'Miedo no. Vergüenza. Que es peor, porque no te deja correr.',
      'INSP: ¿Y el domingo, en el hospital?',
      'Fui a pedirle perdón. A un hombre dormido. Hasta para eso soy un cobarde, Peña.'
    ], 'Por vergüenza. No busques otra cosa. Yo la he buscado y no hay.'),
    q('ro_tercera', 'El caso de 2006', 'Falta una foto', 'rogelio_anonimo fotos_uno_dos !rogelio_verdad', ['rogelio_verdad'], [
      'INSP: El expediente dice tres instantáneas. En el sobre hay dos.',
      'La otra no servía. Se ve un reloj, en un espejo, que marca las dos y diez. Era de otro día.',
      'INSP: ¿Y Nino qué decía?',
      'Que las hizo las tres seguidas, a las diez menos diez. Que ya estaban muertos. Pero había cenado con vino. No lo escribí.',
      'INSP: ¿No lo escribió?',
      'Me descuadraba la confesión de un hombre destrozado. (Saca una llavecita.) Está en ese cajón. No la tiré. Algo es algo.'
    ], 'En el cajón. Nunca la tiré. Nunca la miré, tampoco.'),
    q('ro_porque', 'El caso de 2006', '¿Por qué tanta prisa?', 'rogelio_verdad', [], [
      'INSP: ¿Le pagó alguien por cerrarlo?',
      'Ojalá. Sería más fácil de explicar. (Mira la bolsa del hospital.) Ángela estuvo muy mala aquel otoño.',
      'INSP: ¿Y el balneario?',
      'Le dieron las aguas gratis. A los dos meses andaba. Todos se portaron tan bien… Yo solo quería no molestar.',
      '(Nadie lo compró. Bastó con que fueran amables.)'
    ], 'Fueron amables con nosotros. Cuesta mucho sospechar de quien te cura.'),
    q('ro_madre', 'El caso de 2006', 'Consuelo Vega', 'rogelio_verdad', [], [
      'INSP: La madre del chico escribió treinta y cuatro cartas.',
      'Las leí todas. Contestaba el juzgado, pero las leía yo. Vive a cien metros, Peña. Compra en la misma panadería.',
      'INSP: ¿Qué le dice cuando la ve?',
      '«Buenos días.» Veinte años diciéndole «buenos días».'
    ], 'La próxima vez que la vea le diré algo más que «buenos días».')
  ],
  alMostrar: {
    anonimo: m(['INSP: «Deje a los muertos en paz.» Le salta la «e», jefe.', 'Hay muchas máquinas viejas.', 'INSP: Con esa «e» y esa «t», una. Aprendí a leer informes en ella.', '…', 'Lo escribí yo. Pero no lo toqué, Peña. A Nino no lo toqué. Eso lo sabes.', 'INSP: Lo sabré cuando lo compruebe. Me enseñó usted.'], ['rogelio_anonimo'], { desmiente: 'ro_nino',
      variantes: [{ si: 'rogelio_anonimo', da: [], respuesta: ['INSP: Ni siquiera cambió de máquina.', 'Me quedé mirando el folio y salió solo. Será que quería que me pillaras.'] }] }),
    olivetti: m(['INSP: La lista de la compra tiene la misma «e» que el anónimo.', '(Mira la máquina como a una vieja amiga que acaba de traicionarlo.) Tenía que haberla llevado a arreglar en el noventa y dos.', 'INSP: ¿Lo escribió usted?', 'Sí. Yo. Un anónimo. Con lo que me he reído yo de los anónimos.'], ['rogelio_anonimo'], { desmiente: 'ro_nino',
      variantes: [{ si: 'rogelio_anonimo', da: [], respuesta: ['INSP: Buena máquina.', 'La mejor. Escribía exactamente lo que yo le decía. Ese fue el problema.'] }] }),
    registro_hospital: m(['INSP: Once noches. Con su firma.', '¿Lo has comprobado antes de venir?', 'INSP: Antes.', 'Bien. (Casi sonríe.) Muy bien, Peña.']),
    llamada_112: m(['INSP: «Dice que no. Que ninguno.» Y usted anotó: «Está alterado».', '…', 'Lo leí treinta veces. No lo vi. No lo quise ver.', 'INSP: Había alguien con él.', 'Entonces también está mal la primera página. Sigue. Sigue leyéndome.']),
    fotos_uno_dos: m(['INSP: Las pisadas mojadas. Dos.', '¿Y qué?', 'INSP: Que el escritorio está a seis metros.', '(Se quita las gafas. Tarda en ponérselas.) Entró y no llegó. Santo Dios.', 'INSP: ¿Qué hacía Nino allí?', 'Subió a llevarle a Aurora las copias de la fiesta. Y se encontró eso.']),
    foto_tres: m(['INSP: ¿Vio que hay alguien al fondo?', '¿Al fondo? (La acerca al flexo.) Pensé que era una cortina.', 'INSP: En ese cuarto no hay cortinas.']),
    espejo: m(['INSP: El reloj estaba en un espejo, jefe. Del revés. No eran las dos y diez. Eran las diez menos diez.', '(Se queda mirando su propio reloj. Un rato largo.)', 'Un espejo. Veinte años por un espejo.', 'INSP: ¿Por qué no llamó Nino desde allí?', 'Tuvo miedo y salió corriendo. Llegó al pueblo a pie, cuando ya nos había llamado Víctor. Y yo le repetí que se equivocaba de hora. Hasta que se lo creyó.']),
    bata: m(['INSP: La bata de la doctora. No la analizó nadie.', 'Me la dio ella misma, tan amable. «Por si les hace falta.» Le di las gracias.', '(Todo el mundo le dio las gracias.)'])
  },
  neutras: [
    ['INSP: ¿Qué me dice de esto?', 'Que me lo preguntes mejor. Hecho, lugar y hora.'],
    ['INSP: ¿Le suena, jefe?', 'No. Y si digo que no, compruébalo.'],
    ['INSP: ¿Y esto?', 'De eso no sé, Peña. Yo ya solo entiendo de pulgón.']
  ]
},

leonor: {
  ficha: 'Treinta años cuidando la salud de medio valle. Crio a Jimena casi tanto como su padre. Todos le deben un favor.',
  coartada: 'En 2006: en su casa hasta que Víctor la llamó, a las 22:15. El sábado: en su mesa, hasta que la avisó Silvia.',
  saludo: [
    'INSP: ¿Doctora Baena? Inspectora De la Peña.',
    'Leonor, por favor. Siéntese, está tiritando. Tomillo con miel. No me discuta, soy médico.',
    'INSP: Me han dicho que le salvó la vida a Nino.',
    'Lo mantuve caliente hasta que llegó la ambulancia. Lo demás lo ha puesto él, que es terco.',
    '(Tiene las manos templadas y la voz también. Se entiende que todo el mundo le cuente lo suyo.)'
  ],
  saludoVuelta: [
    { si: 'leonor_derrumbe', lineas: ['INSP: Su abogada está de camino.', 'Gracias. ¿Han avisado a Jimena?', 'INSP: Sí.', '(Es lo único que le ha hecho cerrar los ojos.)'] },
    { si: 'lab:bata', lineas: ['Qué sitio tan mal ventilado. Se va a poner usted mala.', 'INSP: Llevo aquí veinte años, doctora. Me he inmunizado.'] },
    ['¿Ha comido algo?', 'INSP: Un caramelo del hospital.', 'Eso no es comer. Eso es un síntoma.'],
    ['Pase. Todavía está caliente la tetera.', 'INSP: A este paso voy a declarar yo.'],
    ['He llamado al hospital. Nino sigue estable.', 'INSP: Está usted muy pendiente.', 'Es mi paciente. Y mi amigo.']
  ],
  despedida: [
    { si: 'leonor_derrumbe', lineas: ['INSP: Hasta mañana, doctora.', '…'] },
    { si: 'lab:bata', lineas: ['¿Puedo irme a casa?', 'INSP: No, doctora.', 'Tenía que preguntarlo.'] },
    ['Abríguese el cuello.', 'INSP: A la orden.'],
    ['INSP: Gracias por la infusión.', 'Dos al día. Y duerma ocho horas.', 'INSP: Las sumo de toda la semana.']
  ],
  silencio: { si: 'leonor_derrumbe', lineas: [
    ['Con mi abogada, si no le importa.'],
    ['INSP: ¿Quiere añadir algo?', '…', '(Se alisa un chal que ya no lleva.)']
  ] },
  preguntas: [
    q('le_2006', '2006', 'Aquella noche', null, ['leonor_version'], [
      'INSP: Usted fue la primera en llegar aquella noche, ¿verdad?',
      'La primera médica, sí. Víctor me llamó a casa a las diez y cuarto. A y veinticinco estaba aquí. No se podía hacer nada.',
      'INSP: ¿Cómo lo encontró?',
      'En el suelo, con la pistola todavía en la mano. Se la tuve que quitar yo. Hay cosas que una no olvida.',
      '(Lo cuenta bajito, como en una habitación de enfermo.)'
    ], [
      { si: 'leonor_cambia', lineas: ['Ya se lo he corregido: pasaba por allí. No sé por qué insiste.'] },
      ['Víctor me llamó, vine y no pude hacer nada. Es la noche más larga de mi vida.']
    ]),
    q('le_sabado', 'El sábado', 'La cena del sábado', null, ['leonor_sabado'], [
      'INSP: ¿Dónde estaba el sábado cuando atropellaron a Nino?',
      'En mi mesa, a oscuras, viendo fotos de cuando yo era guapa. Vino Silvia a avisarme y bajé con el maletín.',
      'INSP: ¿A pie?',
      'Son quinientos metros. Llegué sin aliento. Le puse mi chal por encima, para que no se enfriara.',
      '(Una buena persona haciendo lo que haría una buena persona.)'
    ], [
      { si: 'leonor_silla', lineas: ['Tomando el aire. Ya se lo he dicho.'] },
      ['En mi mesa, hasta que vino Silvia. Y luego, con él, en la cuneta.']
    ]),
    q('le_nino', 'El sábado', 'Nino, su paciente', '!leonor_derrumbe', [], [
      'INSP: ¿Nino le comentó en qué andaba?',
      'En su exposición. Veinte fotos para la reapertura. Tiene los bronquios fatal y no me hace caso con los líquidos del revelado.',
      'INSP: ¿Le habló de 2006?',
      'Nadie habla de 2006 en esta casa, inspectora. Es una cortesía. Quizá una mala cortesía.'
    ], 'Un encanto y un desastre. Prométame que me avisará cuando despierte.'),
    q('le_familia', '2006', 'Víctor y Aurora', '!leonor_derrumbe', [], [
      'INSP: ¿Eran un matrimonio feliz?',
      'No me gusta hablar de mis pacientes. (Sirve más tomillo.) Dormían en habitaciones distintas. Víctor tenía… compañía.',
      'INSP: ¿Lo contó usted en 2006?',
      'Nadie me lo preguntó. Y no quise hacer daño a la niña. No me obligue a decir un nombre, se lo ruego.',
      '(No me ha dicho nada. Y me voy con media historia puesta.)'
    ], 'Ya he dicho más de lo que debía. Será el tomillo.'),
    q('le_llamada', '2006', '¿Quién la llamó?', 'factura_telefono leonor_version lab:bata !leonor_derrumbe', ['leonor_cambia'], [
      'INSP: Dijo que Víctor la llamó a casa a las 22:15. Aquí están todas las llamadas de aquella noche. No hay ninguna.',
      'Me llamaría desde el móvil.',
      'INSP: En este valle no hubo cobertura hasta 2011.',
      '(Se arregla el chal.) Han pasado veinte años. Quizá pasé por delante, vi luz y entré.',
      'INSP: Pasaba por allí. Con bata, de noche y lloviendo.',
      'Los médicos somos así, inspectora.'
    ], 'Pasaba por allí. La memoria es un órgano muy poco fiable.', { desmiente: 'le_2006' }),
    q('le_bata', '2006', 'Las manchas de la bata', 'leonor_cambia lab:bata !leonor_derrumbe', ['leonor_bata'], [
      'INSP: Esta es su bata. ¿Cómo se manchó?',
      'Atendiéndolos. Me arrodillé junto a los dos. Usted habría hecho lo mismo.',
      'INSP: Yo me habría manchado las rodillas.',
      '…',
      'INSP: Las rodillas están limpias. El puño derecho, no. Y tiene pólvora.',
      '(Por primera vez no me ha ofrecido nada.)'
    ], 'Me arrodillé. No tengo nada más que decir de esa bata.'),
    q('le_silla', 'El sábado', 'Una silla vacía', 'nadie_aviso video_cena lab:bata !leonor_derrumbe', ['leonor_silla'], [
      'INSP: A las 22:46, la gran nevada iluminó la sala. Su silla estaba vacía.',
      'Salí a tomar el aire. El vapor me marea.',
      'INSP: Y Silvia no la avisó. Usted ya bajaba por la carretera.',
      'Oí… un golpe. Una intuye esas cosas.',
      'INSP: Las dos veces, doctora. En 2006 y el sábado. Las dos veces llegó antes de que la llamaran.'
    ], 'Tomaba el aire. No es un delito respirar.', { desmiente: 'le_sabado' }),
    q('le_agua', '2006', 'El agua', 'certificado_agua lab:bata !leonor_derrumbe', ['leonor_agua'], [
      'INSP: Treinta de octubre de 2006: «Agua apta, sin legionela». ¿Quién la analizó?',
      'Era un trámite. Se firmaba todos los años. Nunca pasaba nada.',
      'INSP: Aquel otoño, a los huéspedes les daba por toser. Aurora mandó analizar el agua sin decírselo a usted.',
      '(Deja la taza.) Un huésped tenía ochenta y seis años y los pulmones de papel. No fue el agua. No se puede saber.',
      '(Yo no he hablado de ningún muerto. Lo ha puesto ella encima de la mesa.)'
    ], 'Trámites, inspectora. Papeles. No se arruina una vida por un papel.'),
    q('le_final', '2006', 'Dos noches, una puerta', 'leonor_bata leonor_silla leonor_agua victor_nombra lab:libreta_dani nueve_consulta espejo lab:cinturon !leonor_derrumbe', ['leonor_derrumbe'], [
      'INSP: Desde su extensión, la nueve, citó a Dani con el resguardo. Aparte de Aurora, solo él podía probar lo del agua.',
      'Eso no lo puede demostrar.',
      'INSP: Lo escribió apretando mucho. Y Nino la fotografió en el espejo. Y su chal estaba en el cinturón de la Rubia.',
      'Le salvé la vida, a Nino. Pude no hacerlo.',
      'INSP: Jimena estaba delante, doctora. No pudo no hacerlo.',
      '(Deja la taza. Se quita el chal y lo dobla.) Ocho días. Faltaban ocho días. Quiero una abogada.'
    ], 'Ocho días, inspectora.')
  ],
  alMostrar: {
    foto_fiesta: m(['INSP: Bonita fiesta.', 'La última. Mire a Aurora, qué viva está. (Me devuelve la foto por los bordes, sin tocar la imagen.)']),
    escama: m(['INSP: Pintura del coche del atropello.', 'Tan pequeña y dice tanto. Hugo tiene el coche abollado, ¿no? Pobre. Ojalá sea lo del jabalí.', '(Lo defiende tan bien que me voy pensando en él.)']),
    video_cena: m(['INSP: El vídeo de la cena.', 'Qué tarde se hizo. ¿Salgo muy vieja?', '(Sonríe. No pregunta en qué minuto lo he parado.)'], [], {
      variantes: [{ si: 'lab:bata', da: [], respuesta: ['INSP: Las 22:46. La mesa principal.', 'Hay tres sillas vacías, por lo que veo.', 'INSP: Las otras dos ya me han dicho dónde estaban.'] }] }),
    certificado_agua: m(['INSP: Esta firma es suya.', 'Y a mucha honra. Treinta años firmando papeles.', 'INSP: ¿Y el laboratorio?', 'Se perdería la hoja. Hace veinte años de eso.']),
    factura_telefono: m(['INSP: Remedios guarda las facturas.', 'Remedios guarda hasta los sobres. Una bendita.', '(Ha mirado el papel un segundo de más.)'], [], {
      variantes: [{ si: 'lab:bata leonor_version', da: ['leonor_cambia'], desmiente: 'le_2006', respuesta: ['INSP: Aquí está cada llamada de aquella noche. ¿Me señala la suya?', '…', 'Quizá no fue una llamada. Pasaría por delante y vería luz.', 'INSP: Hace un minuto recordaba la hora exacta.', 'La memoria rellena, inspectora. Es un mecanismo muy humano.'] }] }),
    bata: m(['INSP: La reconoce, ¿verdad?', 'Es mía. La entregué yo misma. ¿Haría eso un culpable?', 'INSP: Uno muy listo, sí. Todo el mundo la había visto manchada. Lo raro habría sido no entregarla.']),
    cinturon: m(['INSP: Seda azul en el cinturón de la Rubia. Usted dice que no se ha subido en años.', 'Es un chal muy viejo. Lo habré apoyado alguna vez.', 'INSP: El coche se aspiró hace tres semanas.', '(Se toca el chal. Falta un hilito, justo en el borde.)']),
    foto_tres: m(['INSP: Al fondo del espejo hay alguien de blanco.', 'Pobre Nino. (No la coge.) Tanta lupa para una mancha.', 'INSP: No he dicho que lo viera con lupa.']),
    libreta_dani: m(['INSP: «Llaman de la 9.»', 'La nueve es dirección. El despacho de Víctor.', 'INSP: Hoy, sí. En 2006, no.', '(Silencio de los largos. En la consulta habría puesto agua a hervir.)']),
    listin_viejo: m(['INSP: El cartón de extensiones de 2006.', 'Qué cosas guarda el polvo.', 'INSP: La nueve era la suya.', 'Y cualquiera podía entrar en mi consulta y usar el teléfono. Siempre la dejo abierta.', '(Es verdad. Sola, esta prueba no basta. Menos mal que no está sola.)'])
  },
  neutras: [
    ['INSP: ¿Qué opina de esto?', 'Que debería usted dormir más. Lo otro no lo sé.'],
    ['INSP: ¿Le dice algo?', 'Nada, lo siento. ¿Quiere que se lo enseñe a alguien por usted?', 'INSP: No, gracias.'],
    ['INSP: ¿Y esto?', 'No es de mi especialidad.']
  ]
},

jimena: {
  ficha: 'Tenía nueve años cuando murió su madre. Ha puesto todo lo que tiene en reabrir el balneario. Encontró a Nino en la cuneta.',
  coartada: null,
  saludo: [
    'INSP: ¿Jimena Ansorena? Inspectora De la Peña.',
    'Sí. Perdone. Llevo dos días contestando «sí, perdone» a todo el mundo.',
    'INSP: Fue usted quien lo encontró.',
    'Lo vi vivo a las once menos cuarto y casi muerto a las once menos dos. Trece minutos. No me los quito de encima.'
  ],
  saludoVuelta: [
    { si: 'victor_nombra', lineas: ['Leonor me enseñó a montar en bici, inspectora.', 'INSP: Lo siento mucho, Jimena.', 'No sé en qué cajón se guarda eso.'] },
    { si: 'victor_no_fue', lineas: ['Mi padre está en comisaría. ¿Se ha vuelto loco?', 'INSP: Se ha vuelto sincero. Al principio se parecen.'] },
    ['Han cancelado catorce reservas.', 'INSP: ¿Y las demás?', 'Las demás preguntan si pueden dormir en el gabinete. La gente está fatal.'],
    ['¿Ha dicho algo Nino?', 'INSP: Aún no.', 'Le he puesto su silla en el jardín. Por si acaso.']
  ],
  despedida: [
    ['INSP: Duerma un rato.', 'Sí, perdone. Digo, no puedo.'],
    ['INSP: No toque nada de la galería.', 'Está todo como el sábado. Hasta el cisne de la servilleta del alcalde.'],
    ['Si necesita algo, grite. Aquí hay mucho eco.', 'INSP: Ya lo he notado.']
  ],
  preguntas: [
    q('ji_noche', 'El sábado', 'El sábado por la noche', null, ['jimena_cruce', 'hallazgo_nino'], [
      'INSP: Cuénteme el sábado.',
      'Cena para los vecinos, antes de abrir. A media proyección se acabó el hielo y bajé al pueblo. Me crucé con Nino, a pie.',
      'INSP: ¿Le dijo algo?',
      'Bajé la ventanilla: «Ahora te recojo». Me contestó: «Si llego antes, mejor». Y a la vuelta… estaba en la cuneta.',
      'INSP: ¿Y entonces?',
      'Llamé a Silvia. Leonor bajó corriendo y lo tuvo vivo hasta que llegó la ambulancia.'
    ], 'Me crucé con él al bajar, a las once menos cuarto. Al subir, a las once menos dos, ya…'),
    q('ji_madre', 'La familia', 'Su madre', null, ['muerte_2006'], [
      'INSP: ¿Su madre dirigía el balneario?',
      'Y lo salvó. Murió en 2006, en su gabinete. Un conductor la atacó y mi padre… Bueno. Mi padre llegó.',
      'INSP: ¿Qué recuerda usted?',
      'Que al día siguiente nadie me dejaba entrar en la cocina. Leonor me peinó. Me hizo daño y no lloré.',
      '(Señala la puerta de roble sin mirarla.) Desde entonces está cerrada.'
    ], 'Yo tenía nueve años. Me acuerdo de los peines y de los susurros.'),
    q('ji_apertura', 'La familia', 'La reapertura', null, ['reapertura'], [
      'INSP: ¿Cuándo abren?',
      'El veintiuno. Papá quería hacerlo «cuando pase el diecisiete». No me quiso decir por qué.',
      'INSP: El día diecisiete hace veinte años. Prescribe el caso.',
      '¿Prescribe el qué? Si está resuelto.',
      '(Eso digo yo. Si está resuelto, ¿a quién le importa la fecha?)'
    ], 'El veintiuno, si queda alguien que quiera venir.'),
    q('ji_nino', 'El sábado', 'La exposición de Nino', null, [], [
      'INSP: ¿En qué trabajaba Nino?',
      'En «Veinte años, veinte fotos». La última era una sorpresa. Me dijo: «Te va a doler y te va a hacer bien».',
      'INSP: ¿Le preguntó cuál era?',
      'Le dije: «Como las vacunas». Y se rio. No le pregunté más. Ojalá le hubiera preguntado más.'
    ], 'Una sorpresa. «Te va a doler y te va a hacer bien.»'),
    q('ji_llave', 'La familia', 'La puerta de roble', 'lab:foto_tres', ['llave_gabinete'], [
      'INSP: Necesito entrar en el gabinete de su madre.',
      '…',
      'La llave la lleva papá en el llavero. Pero hay otra. (Se quita una cadena del cuello.) No la he usado nunca.',
      'INSP: ¿Quiere entrar conmigo?',
      'No. Cuénteme solo si huele a su colonia.'
    ], 'Ahí tiene la llave. Yo la espero aquí. Aquí siempre se me ha dado bien esperar.'),
    q('ji_padre', 'La familia', 'Su padre no disparó', 'victor_no_fue', [], [
      'INSP: Su padre no mató a nadie, Jimena.',
      '(Tarda.) ¿Sabe que nunca me dejó llamarle valiente? Me decía: «Eso, no».',
      'INSP: Estaba tapando a alguien.',
      'Pues dígale que lo suelte ya. Que lo de héroe le quedaba fatal.'
    ], 'Prefiero un padre que miente a uno que mata. Aunque los dos me tengan sin dormir.')
  ],
  alMostrar: {
    foto_fiesta: m(['INSP: ¿Quién es la persona de blanco, detrás de su padre?', 'Silvia. Lleva aquí toda la vida. (Mira el reflejo y no dice nada. Un rato largo.)', '(Lo ha visto. Y ha decidido no haberlo visto.)']),
    nota_bolsillo: m(['INSP: «Cenador del jardín, 23:00.» ¿Sabe con quién había quedado?', 'Conmigo, no. El cenador está al fondo del jardín. Por la noche no va nadie. No hay ni luz.']),
    video_cena: m(['INSP: Hay tres sillas vacías en su mesa.', 'La mía, por el hielo. La del alcalde, que se duerme en el ropero. Y la de Leonor, que a oscuras se marea.', '(Tres sillas y tres explicaciones. Las apunto todas.)']),
    coche_viejo: m(['INSP: El coche era la Rubia.', 'Pero si la pinté yo. Bueno, la pagué yo. Iba a llevar a Consuelo el día de la inauguración… (Se le corta la voz.)']),
    escama: m(['INSP: ¿De quién hay coches blancos por aquí?', 'De medio mundo. Mi tío tiene uno. Pero mi tío es un desastre, no un… Mi tío, no.'])
  },
  neutras: [
    ['INSP: ¿Le suena esto?', 'No. Sí. No. Perdone, no.'],
    ['INSP: ¿Y esto?', '¿Está en el inventario? Si no está en el inventario, no es mío.'],
    ['INSP: Eche un vistazo.', 'Se lo preguntaría a papá. O a Remedios, que tiene memoria de elefante.']
  ]
},

remedios: {
  ficha: 'Lleva la centralita desde 1962. Se jubiló hace diecisiete años, pero nadie se ha atrevido a quitarle los auriculares.',
  coartada: null,
  saludo: [
    'Balneario de Fuentearcos, dígame.',
    'INSP: Inspectora De la Peña. Estoy aquí delante, señora.',
    'Ya la veo, hija. Pero si no lo digo, no arranco. ¿Con quién le paso?',
    'INSP: Con usted.',
    '(Se quita un auricular. Solo uno.) Conmigo no quiere hablar nunca nadie. Siéntese.'
  ],
  saludoVuelta: [
    ['Balneario de Fuentearcos, dígame.', 'INSP: Soy yo otra vez.', 'No cuelgue.'],
    ['Ha llamado su comisaría.', 'INSP: ¿Qué querían?', 'Que coma. Una tal Inés. Muy educada.'],
    ['Le guardo tres recados y un caramelo.', 'INSP: Primero el caramelo.']
  ],
  despedida: [
    ['INSP: Gracias, Remedios.', 'Le mantengo la línea.'],
    ['INSP: Ha sido de mucha ayuda.', 'Son sesenta y cuatro años, hija. Algo se me habrá quedado.'],
    ['Cuelgo.', 'INSP: Si no estamos al teléfono.', 'Cuelgo igual.']
  ],
  preguntas: [
    q('re_llamada', 'El sábado', '¿Llamó Nino?', null, ['nino_nueve'], [
      'INSP: ¿Llamó Nino Alcázar el sábado?',
      'A las seis y veinte. «Remedios, guapa, ponme con la nueve.» Y le puse con la nueve.',
      'INSP: ¿Oyó la conversación?',
      'Eso está muy feo. (Se coloca la rebeca.) Y además colgaron pronto. Cuatro minutos.',
      '(Lo de feo lo ha dicho con mucha pena.)'
    ], '«Ponme con la nueve.» A las seis y veinte. Cuatro minutos.'),
    q('re_2006', '2006', 'Aquel 17 de noviembre', null, ['remedios_sale'], [
      'INSP: ¿Estaba usted aquí la noche de 2006?',
      'Hasta las nueve. Cerré la centralita y me fui. No quedaba más que doña Aurora, con la luz encendida.',
      'INSP: ¿Nadie más?',
      'Que yo viera, nadie. Pero esta casa tiene más puertas que un belén. Por detrás entra y sale quien quiere.'
    ], 'A las nueve cerré. Si me llego a quedar media hora más… Eso lo pienso cada noche, a las nueve y media.'),
    q('re_dani', '2006', 'El conductor', null, ['bronca_dani'], [
      'INSP: ¿Conocía a Daniel Robledo?',
      'Un cielo. Pero una semana antes tuvo una bronca con doña Aurora, ahí mismo. A voces.',
      'INSP: ¿Qué decían?',
      'Él gritó: «¡Esto no se queda así!». Ella cerró la puerta. Se lo conté al inspector, y puso una cara…',
      'INSP: ¿Oyó algo más?',
      'Él dijo no sé qué de la gente que tosía. Pero eso al inspector no le interesó.'
    ], '«¡Esto no se queda así!», gritó. Y algo de la gente que tosía.'),
    q('re_papeles', '2006', '¿Guarda papeles?', 'expediente', ['rem_guarda'], [
      'INSP: ¿No tendrá por casualidad las facturas del teléfono de 2006?',
      '¿Por casualidad? Por orden de fecha. (Abre un cajón con el pie.) Aquí no se tira nada.',
      'INSP: En 2006 nadie se las pidió.',
      'Me preguntaron si estaba nerviosa. Papeles, no.'
    ], 'En el cajón de abajo. Año, mes y disgusto.'),
    q('re_nueve', '2006', 'Los números cambiaron', 'listin_viejo', ['nueve_aclarada'], [
      'INSP: En 2006, la nueve era la consulta. ¿El sábado, Nino pidió la nueve de ahora o la de antes?',
      '¿Qué nueve va a ser? La nueve. La consulta.',
      'INSP: En su cartón pone que la nueve es dirección.',
      'Eso lo cambiaron en 2009. Pero Nino y yo decimos «la nueve» desde los años ochenta. Yo le entiendo y le paso.',
      'INSP: Entonces habló con la consulta.',
      'Claro, hija. ¿No se lo había dicho? Es que nadie me lo pregunta bien.'
    ], 'La nueve de siempre. La consulta. El cartón es para los nuevos.')
  ],
  alMostrar: {
    centralita_hoy: m(['INSP: ¿Usa usted este cartón?', 'Ni falta que me hace. Eso es para los nuevos. Yo me los sé de memoria.', '(Se los sabe de memoria. ¿Desde cuándo?)']),
    factura_telefono: m(['INSP: 17:12, a casa de Robledo, desde la nueve.', 'La puse yo. Marcaron desde dentro y me pidieron línea con un golpecito. Ni una palabra.', 'INSP: Y a las 22:12, el 112.', 'Esa ya no pasó por mí. Ni ninguna otra, por lo que veo.']),
    listin_viejo: m(['INSP: ¿Reconoce este cartón?', '¡Mi letra! Mayo de 2006. Lo pegué yo debajo de cada teléfono. (Pasa el dedo.) La nueve, la consulta. Como tiene que ser.', 'INSP: Y el sábado pasó a Nino…', 'Con la consulta. ¿Con quién si no?'], ['nueve_aclarada'], {
      variantes: [{ si: 'nueve_aclarada', da: [], respuesta: ['INSP: Tenía usted buena letra.', 'La tengo. Lo que no tengo es a quién escribir.'] }] }),
    nota_bolsillo: m(['INSP: «Hablado con la 9.»', 'Ya se lo digo yo: seis y veinte, cuatro minutos. Contento estaba, el pobre.']),
    foto_fiesta: m(['INSP: ¿Sale usted?', 'Yo nunca salgo. Alguien tiene que coger el teléfono.'])
  },
  neutras: [
    ['INSP: ¿Le suena?', 'No me consta. ¿Quiere dejar recado?'],
    ['INSP: ¿Y esto?', 'Le paso con otro departamento.'],
    ['INSP: Mire bien.', 'Con estas gafas veo hasta el martes. Pero eso, no.']
  ]
},

consuelo: {
  ficha: 'Su hijo lleva veinte años siendo un asesino en los papeles. Ha escrito treinta y cuatro cartas. No ha levantado la voz ni una vez.',
  coartada: null,
  saludo: [
    'Pase. El café está hecho.',
    'INSP: ¿Me esperaba?',
    'Espero a la policía desde 2006, señora. Alguna vez tenían que venir a preguntar.',
    '(Ha puesto dos tazas. La mía tenía ya el azúcar.)'
  ],
  saludoVuelta: [
    { si: 'dani_inocente', lineas: ['INSP: Consuelo, su hijo no le hizo nada a nadie.', 'Ya lo sé. (Me coge la mano.) Pero dígalo otra vez.', 'INSP: Su hijo no le hizo nada a nadie.'] },
    ['Siéntese ahí. Es la silla de las visitas. Está nueva.', 'INSP: Lo siento.', 'No lo sienta. Estrénela.'],
    ['¿Cómo sigue Nino?', 'INSP: Durmiendo.', 'Le estoy haciendo un jersey. Cuando lo acabe, que se despierte.']
  ],
  despedida: [
    ['INSP: Volveré, Consuelo.', 'Eso me lo dijeron también en 2006. Pero a usted la creo.'],
    ['INSP: Gracias por el café.', 'Llévese el bizcocho. A mi hijo le gustaba y yo sola no puedo.'],
    ['Abróchese, que hace frío.', 'INSP: Sí, señora.']
  ],
  preguntas: [
    q('cn_dani', 'Dani', 'Su hijo', null, [], [
      'INSP: ¿Cómo era Daniel?',
      'Puntual. Cantaba fatal. Llevaba en la furgoneta una manta por si alguien tenía frío. ¿Sabe usted de muchos asesinos con manta?',
      'INSP: Dicen que discutió con la directora.',
      'Por el agua, me dijo. «Mamá, hay gente que se está poniendo mala y ella no quiere dar la alarma hasta estar segura.»',
      '(«Esto no se queda así.» Depende mucho de lo que sea «esto».)'
    ], 'Puntual y con manta. Escríbalo así, si puede ser.'),
    q('cn_llamada', 'Dani', 'Aquella tarde', null, ['llamada_tarde'], [
      'INSP: ¿Qué pasó la tarde del 17?',
      'Sonó el teléfono. Lo cogió él. «Sí, señora. A las nueve y media, sí, señora.» Y lo apuntó en su libreta.',
      'INSP: Lo llamaron. ¿Se lo contó a la policía?',
      'Tres veces. Me dijeron que una madre oye lo que quiere oír.',
      '(«Señora.» Puede que Aurora. O puede que no.)'
    ], '«Sí, señora. A las nueve y media.» Son las últimas palabras que le oí. Como para olvidarlas.'),
    q('cn_nino', 'Nino', 'La llamada de Nino', null, ['nino_aviso', 'caso_viejo'], [
      'INSP: ¿Habló con Nino estos días?',
      'El jueves. Lloraba. «Consuelo, tu hijo no fue. He sido un burro. Te lo voy a enseñar en una foto.»',
      'INSP: ¿Le dijo qué había en la foto?',
      '«Un reloj y una persona.» Me pidió hasta el domingo. Que antes quería preguntar una cosa a alguien que estuvo allí.',
      '(Preguntó a quien no debía. Con toda su buena fe.)'
    ], 'Un reloj y una persona. Hasta el domingo, me pidió. Y ya ve qué domingo.'),
    q('cn_agua', 'Dani', 'El resguardo del agua', 'lab:libreta_dani', [], [
      'INSP: En la libreta pone que llevara «el resguardo del agua». ¿Sabe qué es?',
      'Un papelito rosa. Me lo dio para que se lo guardara. «Que no se pierda, mamá.» Está en el costurero.',
      'INSP: ¿Aquella noche no se lo llevó?',
      'Se lo olvidó. Le grité por la ventana y no me oyó. (Mira el costurero.) Siempre pensé que aquello no servía para nada.'
    ], 'En el costurero, debajo de los hilos. Cójalo. Usted sí puede.'),
    q('cn_cartas', 'Dani', 'Treinta y cuatro cartas', null, [], [
      'INSP: ¿Nunca pensó en irse del pueblo?',
      'Eso esperaban. Pero si me voy yo, aquí no queda nadie que lo llame Dani. Solo quedan los que lo llaman «aquel».',
      'INSP: ¿Alguien la trató bien?',
      'Nino. Y la doctora, que me tomaba la tensión y no me cobraba. Nunca me miraba a los ojos, eso sí.'
    ], 'La treinta y cinco ya la tenía empezada. A lo mejor no hace falta.')
  ],
  alMostrar: {
    fotos_uno_dos: m(['INSP: No tiene que mirarla si no quiere. Es una gorra y unas llaves.', '(La mira.) Es su gorra. Y sus pisadas. Calzaba un cuarenta y cuatro. ¿Por qué se paran?', 'INSP: Porque él se paró ahí, Consuelo.']),
    libreta_dani: m(['INSP: Hay palabras en la hoja que parecía vacía.', '(Pasa la yema del dedo.) Apretaba mucho. Yo le decía: «Vas a romper la mesa». Menos mal. Menos mal que apretaba.']),
    resguardo_agua: m(['INSP: El agua estaba enferma. Su hijo tenía razón.', 'Entonces no murió por nada.', 'INSP: Murió por saber algo que otros no querían que se supiera.', 'Eso no me consuela. Pero me lo quedo.']),
    foto_tres: m(['INSP: Esta es la foto que Nino le quería enseñar.', '(La mira de cerca y de lejos.) Un reloj y una persona. ¿Quién es?', 'INSP: Estoy en ello.']),
    tira_prueba: m(['INSP: Nino estaba ampliando esto.', 'Qué oscuro. Parece un marco. Él sabrá.'])
  },
  neutras: [
    ['INSP: ¿Le dice algo?', 'No, señora. Y lo siento, porque me gustaría ayudar.'],
    ['INSP: ¿Esto lo ha visto antes?', 'No. ¿Más café?'],
    ['INSP: Tómese su tiempo.', 'Tiempo he tenido. Pero no, eso no lo conozco.']
  ]
},

cipriano: {
  ficha: 'Lleva veintiséis años en el sótano. Conoce cada caja por su número y a cada número por su nombre.',
  coartada: null,
  saludo: [
    '¡Una visita! ¡Sumario, saluda! (El canario no saluda.)',
    'INSP: Inspectora De la Peña. Busco un caso de 2006.',
    'Pasillo doce, estante cuatro. El 212. No me diga más. Lo tenía ya en la mesa.',
    'INSP: ¿Cómo lo sabía?',
    'El viernes lo pidió por teléfono un fotógrafo. No se lo pude dar. Me quedé con la espina y con la caja fuera.'
  ],
  saludoVuelta: [
    ['Ha vuelto. Aquí la gente solo vuelve si se pierde.', 'INSP: Un poco perdida estoy.'],
    ['Pise por la derecha, que por la izquierda duerme 1984.', 'INSP: Procuraré no despertarlo.'],
    ['¿Sabe que el 212 estaba archivado al revés?', 'INSP: Eso empiezo a pensar yo también.']
  ],
  despedida: [
    ['INSP: Gracias, Cipriano.', 'Traiga la caja derecha. Y vuelva antes de otros veinte años.'],
    ['INSP: Me subo.', 'Salude al sol de mi parte. No nos tratamos.'],
    ['Cuidado con el escalón treinta y dos.', 'INSP: ¿Qué le pasa?', 'Que se cree el treinta y tres.']
  ],
  preguntas: [
    q('ci_caso', 'El caso 212', 'El caso, en dos líneas', null, ['caso_2006'], [
      'INSP: Cuéntemelo como si no supiera nada.',
      'Noviembre de 2006. Un conductor, resentido con la directora, la ataca en su despacho. Llega el marido y le dispara.',
      'INSP: ¿Hubo juicio?',
      'Archivado. Legítima defensa. Es el expediente más delgado de su estante para tener dos muertos.',
      '(Los casos con prisa adelgazan mucho.)'
    ], 'Un malo, un héroe y diecinueve días. Muy redondo. Aquí lo redondo rueda y se pierde.'),
    q('ci_fotos', 'El caso 212', 'Las instantáneas', 'fotos_uno_dos expediente', ['falta_una'], [
      'INSP: El índice habla de tres instantáneas. Yo cuento dos.',
      '(Cuenta. Recuenta. Se le cae un lápiz de la oreja.) ¡Falta un papel en mi archivo!',
      'INSP: ¿Pudo perderse aquí?',
      'Aquí no se pierde nada, señora. Aquí llegó así. Quien cerró el sobre ya sabía que faltaba.'
    ], 'Dos. El índice dice tres. Esta noche no duermo.'),
    q('ci_llamada', 'El caso 212', 'La llamada al 112', 'llamada_112', ['alguien_mas'], [
      'INSP: Léame lo que contesta Víctor cuando le preguntan si respiran.',
      '«Dice que no. Que ninguno.»',
      'INSP: ¿Quién dice?',
      '… Ay. (Se sienta.) Lo he leído cien veces. Si estaba solo, ¿quién se lo decía?',
      '(Alguien se lo decía. Al oído, seguramente.)'
    ], '«Dice que no.» Ahora no puedo leer otra cosa.'),
    q('ci_plazo', 'El caso 212', 'La prescripción', null, ['reapertura'], [
      'INSP: ¿Cuándo prescribe?',
      'A los veinte años. El martes que viene, día 17, a medianoche. Después, aunque confiese un santo, nada.',
      'INSP: ¿Alguien ha preguntado por esa fecha?',
      'En septiembre llamó alguien. Que era para una tesis. No le puedo decir ni si era hombre o mujer: Sumario estaba cantando.',
      '(Una tesis. En este valle.)'
    ], 'El martes 17. Lo tengo en rojo en el calendario. Bueno, en rojo y con un canario.')
  ],
  alMostrar: {
    anonimo: m(['INSP: Mire esta «e». Y esta «t».', '(Pone el anónimo al lado del expediente. Se le caen los dos lápices.) Es la misma. ¡Es la misma máquina!', 'INSP: ¿Quién escribió este expediente?', 'El inspector Maroto. Nunca usó un ordenador. Se traía de casa su Olivetti y se la volvía a llevar.', '(Mi primer jefe. Vive en el pueblo. En una casa con huerto.)'], ['maquina_rogelio'], {
      variantes: [{ si: 'maquina_rogelio', da: [], respuesta: ['INSP: ¿Seguro que es la misma?', 'Conozco esa «e» como si la hubiera criado.'] }] }),
    pistola: m(['INSP: ¿Alguien ha tocado esto en veinte años?', 'Ni yo. Precinto original. Mire, si hasta tiene polvo de 2006. El de ahora es más fino.']),
    bata: m(['INSP: Esta bolsa nunca se abrió.', 'Nunca. En la etiqueta pone que es normal que esté manchada. ¿Para qué iba nadie a abrir algo normal?']),
    foto_tres: m(['INSP: La que faltaba.', '(La coge con pinzas, como a un gorrión.) Bienvenida a casa, guapa.']),
    espejo: m(['INSP: El reloj estaba del revés.', '¿Lo ve? Archivado al revés. Se lo dije.'])
  },
  neutras: [
    ['INSP: ¿Esto le suena?', 'No tiene número. Si no tiene número, no existe.'],
    ['INSP: ¿Y esto?', 'Le abro una caja si quiere.', 'INSP: Todavía no.'],
    ['INSP: Mire esto.', 'Es de este siglo. No es mi especialidad.']
  ]
},

rocio: {
  ficha: 'Lleva las noches de la planta tercera. Habla bajito hasta de día. No se le escapa un paso en el pasillo.',
  coartada: null,
  saludo: [
    'Shhh. ¿Familia?',
    'INSP: Policía.',
    'Entonces más bajito todavía. (Me sirve café de un termo.) Rocío. Llevo catorce horas de pie. Si me siento, no me despierta ni usted.',
    'INSP: ¿Cómo está Nino Alcázar?'
  ],
  saludoVuelta: [
    ['Sigue igual. Que en su caso es una buena noticia.', 'INSP: Me la quedo.'],
    ['Shhh. La 310 acaba de dormirse.', 'INSP: Qué envidia.'],
    ['¿Otro café?', 'INSP: ¿El suyo o el de la máquina?', 'La duda ofende.']
  ],
  despedida: [
    ['INSP: Avíseme si despierta.', 'Antes que a los médicos. Pero no lo diga.'],
    ['INSP: Que no entre nadie.', 'Conmigo en la puerta no entra ni el puré.'],
    ['Cierre despacio.', 'INSP: (Cierro despacio.)', 'Más.']
  ],
  preguntas: [
    q('rc_nino', 'Nino', 'Su estado', null, ['nino_estado'], [
      'INSP: ¿Despertará?',
      'Yo creo que sí. Tiene el pulso de un cabezota. La doctora Baena lo tapó bien y lo puso de lado. Eso le ayudó mucho.',
      'INSP: ¿Ha dicho algo?',
      'Al ingresar, medio dormido. Eso se lo cuento aparte, que da un poco de escalofrío.'
    ], 'Estable. Terco. Con buen color.'),
    q('rc_dijo', 'Nino', '¿Qué dijo?', null, ['caso_viejo'], [
      'INSP: ¿Qué decía cuando lo trajeron?',
      'Dos cosas. «Consuelo, el chico no fue.» Y luego: «No está parado». Lo repetía mucho. «No está parado.»',
      'INSP: ¿El qué?',
      'Ni idea. Le dije que el corazón, no. Y se durmió más tranquilo.'
    ], '«El chico no fue.» Y «no está parado».'),
    q('rc_visitas', 'La planta', '¿Quién ha venido?', null, ['rogelio_ronda'], [
      'INSP: ¿Ha tenido visitas?',
      'Jimena, a todas horas. La doctora, dos veces. Preguntó si había hablado. Muy atenta. Y el inspector viejo, el de la 308.',
      'INSP: ¿Un inspector?',
      'Jubilado. Maroto. Tiene a su mujer aquí. El domingo se quedó en la puerta de Nino diez minutos. Mirándolo.',
      'INSP: ¿Entró?',
      'No. Y tenía los puños cerrados.'
    ], 'Jimena, la doctora y ese señor de los puños cerrados.'),
    q('rc_noche', 'La planta', 'La noche del sábado', 'registro_hospital', [], [
      'INSP: ¿El señor Maroto no salió en toda la noche del sábado?',
      'Le llevé una manta a las once menos cuarto y le quité las gafas a la una. Ronca en dos tiempos.',
      'INSP: ¿Pudo irse entremedias?',
      '¿Por mi pasillo? (Señala sus zuecos.) Oigo caerse un algodón.'
    ], 'De ahí no se movió. A las once menos cuarto le puse yo la manta.')
  ],
  alMostrar: {
    cartera_nino: m(['INSP: ¿Llegó así? ¿Abierta?', 'Abierta y vacía. La traía cruzada. No la soltó ni para el gotero.']),
    nota_bolsillo: m(['INSP: ¿Estaba en su chaqueta?', 'En el bolsillo de dentro. Lo sequé con el secador. Espero no haber borrado a un asesino.']),
    anonimo: m(['INSP: ¿Le ha llegado algo así aquí?', 'No. Aquí solo le mandan flores. Bueno, y un jersey a medio hacer.'])
  },
  neutras: [
    ['INSP: ¿Le suena?', 'Shhh. No.'],
    ['INSP: ¿Y esto?', 'Eso no es de mi planta.'],
    ['INSP: Mire.', 'Se me cierran los ojos. Pero no, no lo he visto.']
  ]
},

hilario: {
  ficha: 'Bajó la barrera a mano durante treinta años. El tren ya no pasa, pero él sigue apuntando la hora. Por respeto.',
  coartada: null,
  saludo: [
    'Las doce y siete. Llega usted con dos minutos de adelanto.',
    'INSP: ¿Adelanto sobre qué?',
    'Sobre el correo de las doce y nueve. Lo quitaron en 2011. Hilario Cobo, para servirla.',
    'INSP: Inspectora De la Peña. Vengo por un coche.',
    'Mal sitio. Aquí mandan los trenes. Los coches esperan.'
  ],
  saludoVuelta: [
    ['Vía libre, inspectora.', 'INSP: Eso no me lo dicen a menudo.'],
    ['Apártese un poco, que pasa el rápido.', 'INSP: No viene nadie, Hilario.', 'Ya. Pero da gusto apartarse.'],
    ['Ha vuelto usted por la izquierda. Se circula por la derecha.', 'INSP: Tomo nota.', 'Yo también.']
  ],
  despedida: [
    ['INSP: Buen servicio, Hilario.', 'Con Dios. Y con el horario.'],
    ['INSP: Me voy.', 'Espere. (Mira la vía a los dos lados.) Ahora.'],
    ['Si oye un pito, soy yo.', 'INSP: ¿Un tren?', 'No. Nostalgia.']
  ],
  preguntas: [
    q('hi_noche', 'Aquella noche', 'La noche del claxon', null, [], [
      'INSP: ¿Recuerda la noche del 17 de noviembre de 2006?',
      'Viernes. Lluvia. El mercancías de Cabañal, con veinte minutos de retraso. Bajé la barrera a las 21:34.',
      'INSP: ¿Lo recuerda de memoria?',
      'Lo del claxon, sí. En treinta años me han pitado cuatro. Lo tengo todo en el libro de partes. Mírelo, está en la ventana.'
    ], 'La noche del claxon. Está en el libro, con todas sus letras.'),
    q('hi_victor', 'Aquella noche', 'El coche gris', 'parte_barrera', [], [
      'INSP: Usted conocía al señor Ansorena.',
      'De verlo pasar. Me pitó como si el tren fuera a tener miedo. Cuando supe lo de esa noche, me dije: «Hilario, por eso corría».',
      'INSP: ¿No se lo contó a la policía?',
      'Fui al día siguiente, con el libro bajo el brazo. Me dijeron que ya estaba todo claro.',
      '(Un testigo con libro, hora y firma. Y lo mandaron a casa.)'
    ], 'Fui con el libro bajo el brazo. Me lo volví a traer.'),
    q('hi_ella', 'Aquella noche', 'La segunda persona', 'parte_barrera', ['silvia_descartada'], [
      'INSP: Apuntó «van dos». ¿Quién era la otra persona?',
      'Una mujer. Se bajó a respirar, debajo de mi alero. Abrigo verde y, asomando, un uniforme blanco. Lloraba.',
      'INSP: ¿La reconocería?',
      'Me arregló la espalda en 2009. Silvia, la de los masajes. Tiene manos de ferroviario. No le dije nada. Ella a mí tampoco.',
      '(De blanco. Pero aquí, no en el gabinete. Una menos.)'
    ], 'Silvia, la masajista. Estuvo aquí hasta que subí la barrera: a las 21:52.'),
    q('hi_trenes', 'El paso a nivel', 'Treinta años aquí', null, [], [
      'INSP: ¿No se aburre?',
      'Un poco, desde que no hay trenes. Antes pasaban once. Ahora pasa un zorro, a las siete y cuarto.',
      'INSP: Puntual.',
      'Más que el mercancías de Cabañal.'
    ], 'Once trenes. Ahora, un zorro. Pero qué zorro.')
  ],
  alMostrar: {
    parte_barrera: m(['INSP: ¿Está seguro de estas horas?', 'Señora, si yo me equivoco en un minuto, se mata gente. Reloj de la compañía, puesto en hora cada mañana.', '(Le creo. No he creído tanto a nadie en todo el día.)']),
    foto_fiesta: m(['INSP: ¿Ve aquí a la mujer del alero?', 'La de blanco, la de atrás. Silvia. (Mira mejor.) Y mire dónde tiene la mano él. Acabáramos.'], ['silvia_descartada']),
    espejo: m(['INSP: ¿Qué hora diría que es esta?', 'En el espejo, las dos y diez. De verdad, las diez menos diez. Los relojes de estación tienen dos caras, a mí no me la pegan.'])
  },
  neutras: [
    ['INSP: ¿Le suena?', 'No ha pasado por aquí. Lo tendría apuntado.'],
    ['INSP: ¿Y esto?', 'No lleva horario. No le puedo decir.'],
    ['INSP: Fíjese.', 'Me fijo. Vía muerta, inspectora.']
  ]
},

merche: {
  ficha: 'Distingue once blancos a simple vista y no se habla con el amarillo. La mejor pintora de coches de la comarca.',
  coartada: null,
  saludo: [
    '¡Quieta! No se apoye ahí. Está fresco.',
    'INSP: Inspectora De la Peña. ¿Merche Haro?',
    'La misma. Lleva usted una gabardina color arena mojada. Precioso. Imposible de igualar.',
    'INSP: Es que está mojada.'
  ],
  saludoVuelta: [
    ['No me diga que ha vuelto por el azul cobalto.', 'INSP: Por el blanco.', 'Ay. El blanco es un pozo.'],
    ['¿Ha encontrado su coche?', 'INSP: Voy por capas.', 'Como debe ser.'],
    ['Pase por la raya verde. La otra raya todavía no es una raya.', 'INSP: Entiendo.', 'No, pero da igual.']
  ],
  despedida: [
    ['INSP: Gracias, Merche.', 'Si ve un amarillo, no le salude de mi parte.'],
    ['INSP: Me voy sin mancharme.', '(Me mira la manga.) Casi.'],
    ['Traiga la gabardina un día de estos.', 'INSP: No se pinta, Merche.', 'Todo se pinta.']
  ],
  preguntas: [
    q('me_hugo', 'Los coches', 'El coche de Hugo', null, [], [
      'INSP: ¿Cuándo le trajeron este coche?',
      'El domingo a primera hora. Hugo venía blanco. Él, no el coche. Bueno, los dos. Me pidió que no le dijera nada a Jimena.',
      'INSP: ¿Y el golpe?',
      'Alto y blando. Yo diría que un bicho grande. Pero yo entiendo de pintura, no de bichos. Llévese lo que quiera.'
    ], 'El domingo a primera hora. Y con pelos en la rejilla.'),
    q('me_blancos', 'Los coches', 'Once blancos', null, [], [
      'INSP: ¿Todos los blancos son iguales?',
      '¡Por Dios! Hay blanco nieve, hueso, tiza, perla… Y luego está lo de debajo. Un coche es una cebolla.',
      'INSP: ¿Una cebolla?',
      'Pele usted una capa y le dirá quién fue. Los coches viejos tienen muchas vidas. Los nuevos, una y con prisas.'
    ], 'Lo de fuera engaña. Mire siempre lo de debajo.'),
    q('me_escama', 'Los coches', 'Gris, crema, verde, blanco', 'lab:escama', ['coche_balneario'], [
      'INSP: Busco un coche con estas capas: gris, crema, verde y blanco reciente.',
      '(Cierra los ojos, como quien prueba un vino.) Crema del setenta y cuatro. Verde del noventa y ocho. Y ese blanco es mío.',
      'INSP: ¿Suyo?',
      'Lo mezclé yo. Es la Rubia, el coche antiguo del balneario. La pinté en octubre para la reapertura. ¿Qué le ha pasado?',
      '(Que alguien la sacó a pasear sin luces.)'
    ], 'La Rubia, la del balneario. Ese blanco no lo tiene nadie más.'),
    q('me_llave', 'Los coches', '¿Quién tiene la llave?', 'coche_balneario', ['llave_a_mano'], [
      'INSP: ¿A quién le devolvió la llave de la Rubia?',
      'La dejé en recepción, colgada en su gancho. Con un lazo. Allí la coge quien quiera.',
      'INSP: ¿Cómo entregó el coche?',
      'Como una patena. Aspirado hasta los cinturones. Si dentro hay ahora una pelusa, es de octubre para acá.'
    ], 'En recepción, con un lazo. Y aspirada hasta los cinturones.')
  ],
  alMostrar: {
    escama: m(['INSP: Mírela de canto.', '(Se pone una lupa de joyero.) Gris, crema, verde… ¡y mi blanco! Es la Rubia. El coche viejo del balneario.', 'INSP: ¿No hay otro igual?', 'Ese blanco lo mezclé yo una tarde de lluvia. No me saldría otra vez ni queriendo.'], ['coche_balneario'], {
      variantes: [{ si: 'coche_balneario', da: [], respuesta: ['INSP: ¿Seguro que es la Rubia?', 'Es como preguntarle a una madre si ese es su hijo.'] }] }),
    coche_hugo: m(['INSP: Inés dice que es blanco de fábrica.', 'Se lo podía haber dicho yo. Es un blanco sin alma.']),
    hoja_taller: m(['INSP: ¿Pega usted una muestra de cada capa?', 'Es el álbum de fotos del coche. Hay que saber de dónde viene uno antes de cambiarlo de color.']),
    coche_viejo: m(['INSP: Está abollada, Merche.', '(Se quita la mascarilla del cuello.) ¿Usaron a la Rubia para eso? Tres semanas le duró el blanco.'])
  },
  neutras: [
    ['INSP: ¿Le dice algo?', 'Que ese color no pega con nada.'],
    ['INSP: ¿Y esto?', 'No tiene chapa. No opino.'],
    ['INSP: Mírelo.', 'Bonito tono. No sé qué es, pero bonito tono.']
  ]
},

tecnica: {
  ficha: 'Firma los informes y tutea al microscopio. Esta vez ha pedido café doble: tiene dos noches que analizar, con veinte años entre medias.',
  coartada: null,
  saludo: [
    'De la Peña. Me han dicho que tienes un atropello y un fantasma.',
    'INSP: Buenos días, Inés. El fantasma todavía no lo he visto.',
    'Pues yo he limpiado las dos mesas. Una para lo del sábado. La otra, por si acaso.',
    'INSP: Me das miedo cuando limpias por si acaso.'
  ],
  saludoVuelta: [
    { si: 'leonor_derrumbe', lineas: ['Dicen que dobló el chal antes de pedir abogada.', 'INSP: Hay gente que se despide así.'] },
    { si: 'lab:bata', lineas: ['Veinte años en una caja, De la Peña. Con la etiqueta puesta.', 'INSP: Lo peor es que la etiqueta era amable.'] },
    ['Ramón ha mirado hoy cosas de 2006. Está raro. Quiere escuchar discos.', 'INSP: Déjale.'],
    ['¿Traes algo o vienes a calentarte?', 'INSP: ¿Tengo que elegir?'],
    ['He dormido cuatro horas.', 'INSP: Presumida.']
  ],
  despedida: [
    ['INSP: Me voy.', 'Mira siempre dónde, no solo qué. Una mancha sin sitio no es nada.'],
    ['INSP: Si sale algo…', 'Te llamo. Y si no sale, me enfado con Ramón.'],
    ['Come algo.', 'INSP: Todo el mundo me dice lo mismo.', 'Será que tienes cara de informe provisional.']
  ],
  preguntas: [
    q('in_traer', 'La ciencia', '¿Qué te traigo?', null, [], [
      'INSP: ¿Qué te traigo?',
      'Del sábado: pintura, fibras, papeles. De lo antiguo: todo lo que nadie haya mirado porque «estaba claro».',
      'INSP: ¿Aguantan las pruebas veinte años?',
      'Las pruebas, sí. Las explicaciones son las que caducan.'
    ], 'Pintura, papeles y todo lo que «estaba claro».'),
    q('in_viejo', 'La ciencia', 'Casos antiguos', null, [], [
      'INSP: ¿Por dónde se empieza un caso viejo?',
      'Por el principio. Se hace como si nadie lo hubiera resuelto. Se separa lo que se vio de lo que alguien contó.',
      'INSP: ¿Y si todos contaron lo mismo?',
      'Entonces pregunta quién lo contó primero.'
    ], 'Lo que se vio, a un lado. Lo que se contó, al otro. Y a comparar.'),
    q('in_fotos', 'El caso', 'Dos pisadas mojadas', 'fotos_uno_dos', ['dani_inocente'], [
      'INSP: ¿Qué ves en estas fotos?',
      'Agua. Llovía desde las siete. Quien entra del jardín moja el suelo a cada paso. Y aquí hay dos pasos.',
      'INSP: El escritorio está a seis metros.',
      'Entonces no llegó al escritorio. Se quedó en la puerta. Cuando hicieron las fotos oficiales, eso ya se había secado.',
      'INSP: O sea, que Dani no tocó a Aurora.',
      'Ni la rozó. Alguien la había atacado antes. Y esperó al chico.'
    ], 'Dos pasos y nada. Las pisadas se secan. Las fotos, no.'),
    q('in_surcos', 'La ciencia', 'Leer una hoja vacía', 'lab:libreta_dani', [], [
      'INSP: Explícame otra vez cómo lees una hoja en blanco.',
      'El papel se hunde donde aprietas. Le pongo encima una película fina, la cargo de electricidad y echo un polvo negro.',
      'INSP: ¿Y el polvo se va a los surcos?',
      'Y dibuja la letra. Quien arrancó la hoja creyó que se llevaba la nota. Se llevó solo la copia de arriba.'
    ], 'Electricidad y polvo negro. Es lo más parecido a la magia que me deja el presupuesto.'),
    q('in_manchas', 'La ciencia', 'Dos tipos de mancha', 'lab:bata', [], [
      'INSP: ¿Tan distinta es una mancha de otra?',
      'Mucho. Si te apoyas en algo mojado, queda un borrón: eso es contacto. Si te salpican, quedan gotitas con cola: vuelan.',
      'INSP: Y las de la bata vuelan.',
      'Volaron un instante, una sola noche. A las diez y veinticinco ya no volaba nada. Pero ojo: es interpretación. Busca con qué sujetarla.',
      '(Sujetarla. Con papeles, con horas y con un hilo.)'
    ], 'Contacto, borrón. Salpicadura, gotitas. Y siempre, siempre, con otra prueba al lado.'),
    q('in_casi', 'El caso', 'Creo que ya lo tengo', 'victor_nombra', [], [
      'INSP: Creo que ya sé quién fue.',
      'Pues cinco pruebas. Que hablen de esa persona. De aquella noche, del motivo y del sábado, si puedes.',
      'INSP: ¿Y el fiscal?',
      'Querrá tres respuestas: cómo, por qué y quién ha estado tapándolo sin saber lo que tapaba.'
    ], 'Cinco pruebas y tres respuestas. Y después, a cenar.')
  ],
  alMostrar: {
    anonimo: m(['INSP: ¿Con qué comparo esta letra?', 'Con cualquier papel escrito a máquina que te encuentres. Cuanto más oficial, mejor. ¿Quién escribe a máquina hoy en día?']),
    foto_tres: m(['INSP: ¿Quién es?', 'De blanco y alto, no te digo más. Por el espejo no se puede medir bien. Pero esa persona no estaba de visita: estaba escondida.']),
    llamada_112: m(['INSP: ¿Tú qué oyes aquí?', 'A un hombre que repite. «Dice que no.» Yo buscaría a quien lo dijo.']),
    pistola: m(['INSP: ¿Por qué iba nadie a limpiarla?', 'Para que solo hubiera unas huellas. Las que convenían.']),
    espejo: m(['INSP: El reloj andaba. Marcaba las diez menos diez.', 'Sin números en la esfera. Claro. Cualquiera se equivoca. (Lo piensa.) Pero solo una vez, no veinte años.']),
    resguardo_agua: m(['INSP: ¿Se puede morir de eso?', 'Se respira con el vapor. En un joven, una gripe mala. En alguien mayor, una pulmonía. Aquel otoño murió un huésped de 86 años. Nadie ató cabos.']),
    cinturon: m(['INSP: ¿Un hilo basta?', 'Solo, no. Pero en un coche aspirado, con una dueña que dice que no se sube… Ya no está solo.']),
    informe_polvora: m(['INSP: Palmas, sí. Dorsos, no.', 'No me sirve para condenar ni para absolver. Me sirve para preguntar. Busca dónde estaba ese hombre a la hora buena.'])
  },
  neutras: [
    ['INSP: ¿Y con esto?', 'Con eso no me das ni para media página.'],
    ['INSP: ¿Te sirve?', 'A mí no. Enséñaselo a quien se ponga nervioso.'],
    ['INSP: Mira.', 'Ramón y yo lo hemos hablado. No.']
  ]
},

nino: { ficha: 'Fotografió bodas, comuniones y, una sola noche, otra cosa. Hizo tres instantáneas y nadie le creyó la hora.', coartada: null, preguntas: [], alMostrar: {}, neutras: [] },
aurora: { ficha: 'Dirigía el balneario. Había mandado analizar el agua a escondidas. El resultado le llegó el día que murió.', coartada: null, preguntas: [], alMostrar: {}, neutras: [] },
dani: { ficha: 'Conducía la furgoneta del balneario. Llevaba una manta por si alguien tenía frío. Para los papeles es un asesino.', coartada: null, preguntas: [], alMostrar: {}, neutras: [] }
};
PERSONAS.forEach(p => Object.assign(p, DIALOGOS[p.id]));

/* ───────────────────────── AYUDA (Inés, por teléfono) ───────────────────────── */
/* Solo orienta: disciplina o lugar, nunca el paso. `parca`: lo mismo, más seco (tras 3 ayudas seguidas). */
const A = (si, texto, parca) => ({ si, texto, parca });
const AYUDA = [
  A('!hallazgo_nino', 'Empieza por quien lo encontró. Los primeros minutos son los que mejor se recuerdan.', 'Quien lo encontró.'),
  A('!asfalto', 'Una carretera cuenta si alguien quiso parar o no. Mírala bien antes de marcharte.', 'La carretera.'),
  A('!escama', 'En los atropellos siempre se cae algo. Mira donde no pisa nadie.', 'Mira al suelo.'),
  A('!lab:escama', 'Tengo en la mesa algo muy pequeño de la carretera. De canto es precioso.', 'Hay algo tuyo en mi mesa.'),
  A('!muerte_2006', 'A Jimena le falta alguien de la familia. Pregúntale por su casa, no solo por el sábado.', 'La familia de Jimena.'),
  A('!reapertura', 'Hay una fecha que se acerca y pone nerviosa a mucha gente. En el balneario te la dirán.', 'Una fecha.'),
  A('!cartera_nino', 'Lo que Nino llevaba encima está con él. Y lo que falta, también cuenta.', 'El hospital.'),
  A('!nota_bolsillo', 'Los fotógrafos lo apuntan todo. Busca su letra, cerca de él.', 'El hospital, otra vez.'),
  A('!registro_hospital', 'En los hospitales se firma hasta para dormir. Mira quién duerme allí.', 'Firmas de hospital.'),
  A('!nino_estado', 'La enfermera de noche ve más que nosotras. Dale conversación.', 'La enfermera.'),
  A('!caso_viejo', 'Los heridos hablan dormidos. Y las enfermeras escuchan.', 'La enfermera sabe algo.'),
  A('!rogelio_ronda', 'Me interesa quién visita a Nino. Y quién se queda en la puerta.', 'Las visitas.'),
  A('!tira_prueba', '¿Qué estaba revelando Nino? Un fotógrafo guarda su último secreto a oscuras.', 'A oscuras.'),
  A('!sobre_negativos', 'Los negativos se guardan en sobres. Los sobres, a veces, llegan antes que tú.', 'Negativos.'),
  A('!anonimo', 'En el estudio de Nino hay correo. No todo el correo es amable.', 'El correo de Nino.'),
  A('!foto_fiesta', 'Nino preparaba una exposición. Alguna de esas fotos molestaba a alguien.', 'Las fotos del estudio.'),
  A('!lab:anonimo', 'Tengo un papel tuyo sin firma. Pero las máquinas también firman.', 'Documentos, en mi mesa.'),
  A('!nino_nueve', 'Nino llamó antes de salir. En esa casa, todas las llamadas pasan por las mismas manos.', 'La centralita.'),
  A('!centralita_hoy', 'Un número solo no dice nada. Averigua qué hay detrás de cada extensión.', 'Extensiones.'),
  A('!remedios_sale', 'Remedios estaba allí en 2006. Nadie le hizo las preguntas adecuadas.', 'Remedios, 2006.'),
  A('!bronca_dani', 'Pregunta por el conductor a quien lo trató. A quien lo trató, no a quien lo juzgó.', 'El conductor.'),
  A('!video_cena', 'Una cena con ciento diez testigos a oscuras. Menos mal que alguno era de cristal.', 'Alguien grabó la cena.'),
  A('!victor_version', 'Quiero oír la historia de 2006 de boca de su protagonista.', 'El viudo, 2006.'),
  A('!victor_salida', 'Al héroe le falta una hora y media. A mí me gustan los relojes llenos.', 'La hora y media del viudo.'),
  A('!victor_proyeccion', '¿Dónde estaba cada uno el sábado a la hora del golpe? Empieza por la familia.', 'El sábado de Víctor.'),
  A('!silvia_version', 'La gobernanta lleva allí toda la vida. Pregúntale por las dos noches.', 'Silvia, las dos noches.'),
  A('!silvia_proyector', 'Silvia, el sábado. ¿Qué hacía mientras estaban a oscuras?', 'El sábado de Silvia.'),
  A('!silvia_nino', 'Pregunta a todos cuándo vieron a Nino por última vez. A alguno le temblará la toalla.', 'Silvia y Nino.'),
  A('!silvia_affair', 'Hay una foto con un reflejo. Enséñasela a quien se reconozca.', 'Un reflejo.'),
  A('!leonor_version', 'Falta oír a quien llegó con el maletín. Los médicos se fijan en los detalles.', 'La médica, 2006.'),
  A('!leonor_sabado', 'Completa el sábado: quién atendió a Nino y cómo se enteró.', 'El sábado, minuto a minuto.'),
  A('!hugo_casa', 'En comisaría tienen a un señor con el coche abollado. Escúchalo. Luego, compruébalo.', 'El hermano.'),
  A('!hugo_2006', 'Al hermano nadie le preguntó por 2006. Ya va siendo hora.', 'El hermano, 2006.'),
  A('!hugo_coche', 'Un golpe en un coche se puede leer. Averigua dónde lo tiene.', 'Ese coche.'),
  A('!coche_hugo', 'Todo coche abollado merece una visita. Aunque diga que fue un jabalí.', 'El taller.'),
  A('!lab:coche_hugo', 'Tengo dos blancos en la mesa. No es lo mismo blanco que blanco.', 'Pinturas, en mi mesa.'),
  A('!casino_lista', 'La gente guarda sus vergüenzas en la guantera. Es estadística.', 'La guantera.'),
  A('!hugo_casino', 'Tienes un papel que desmiente a alguien. Devuélveselo y espera.', 'Una coartada mejor que la mentira.'),
  A('!coche_balneario', 'Las capas de esa pintura son un carné de identidad. Alguien sabrá leerlo mejor que yo.', 'Una pintora.'),
  A('!llave_a_mano', 'Ya sabes qué coche. Averigua quién podía cogerlo.', 'La llave.'),
  A('!hoja_taller', 'Merche es ordenada. Seguro que apuntó lo que hizo y cuándo.', 'Papeles del taller.'),
  A('!coche_viejo', 'Ve a conocer a la Rubia. Con guantes.', 'La cochera.'),
  A('!lab:coche_viejo', 'Tengo una escama y un desconchón. Solo falta que encajen.', 'Pinturas, otra vez.'),
  A('!expediente', 'Lo de Nino viene de 2006. Hay que bajar a donde guardan lo cerrado.', 'El archivo.'),
  A('!caso_2006', 'Pide que te cuenten la versión oficial. Hay que conocerla para desconfiar de ella.', 'La versión oficial.'),
  A('!fotos_uno_dos', 'En la caja de 2006 hay fotos hechas antes que las nuestras. Valen oro.', 'La caja de 2006.'),
  A('!llamada_112', 'Hay una llamada pasada a papel. Léela en voz alta. Los verbos importan.', 'Lee los verbos.'),
  A('!pistola', 'El arma sigue en su bolsa. En 2006 no se miraba todo.', 'El arma.'),
  A('!lab:pistola', 'Me has traído un arma. Lo que me extraña no es lo que tiene, es lo que le falta.', 'Huellas, en mi mesa.'),
  A('!informe_polvora', 'He pedido una carpeta vieja sobre la pólvora. Está en el laboratorio.', 'Una carpeta en el laboratorio.'),
  A('!lab:informe_polvora', 'Un «positivo» no es una respuesta. Hay que mirar dónde.', 'La pólvora.'),
  A('!falta_una', 'Cuenta lo que hay en la caja y compáralo con lo que dice el índice.', 'Cuenta.'),
  A('!alguien_mas', 'Hay una frase rara en esa llamada. Coméntala con alguien.', 'La llamada.'),
  A('!dani_inocente', 'Tráeme las fotos de Nino al laboratorio. El suelo habla.', 'Agua en el suelo.'),
  A('!maquina_rogelio', 'El anónimo y tú tenéis algo en común: papeles de comisaría. Compara máquinas.', 'La misma letra, en otro papel.'),
  A('!olivetti', 'Ya sabes de quién es la máquina. Lo siento, De la Peña. Ve tú.', 'Tu antiguo jefe.'),
  A('!rogelio_sabado', 'Pregúntale por su sábado, como a los demás. Él lo haría.', 'Su sábado.'),
  A('!rogelio_nino', 'Pregúntale qué trato tenía con Nino. Tú sabrás si miente: te enseñó él.', 'Él y Nino.'),
  A('!rogelio_anonimo', 'Tienes el papel y tienes la máquina. Ponlos juntos delante de quien toca.', 'Enséñaselo.'),
  A('!rogelio_verdad', 'Falta algo de la caja de 2006. Alguien sabe por qué.', 'Lo que falta en la caja.'),
  A('!foto_tres', 'No la tiró. Quien no tira algo es que quiere que se lo pidan.', 'Casa del huerto.'),
  A('!lab:foto_tres', 'Por fin la tercera foto. Dame un rato con la lupa.', 'Fotografía, en mi mesa.'),
  A('!llave_gabinete', 'Necesitamos ver esa habitación. Pídelo con cuidado, a quien más le duele.', 'La habitación cerrada.'),
  A('!hora_real', 'Ponte donde se puso Nino y mira lo que él miraba. Fotografía forense, De la Peña.', 'Ponte en su sitio.'),
  A('!listin_viejo', 'En ese cuarto no ha cambiado nada desde 2006. En el resto de la casa, sí.', 'Lo que ha cambiado desde 2006.'),
  A('!puerta_interior', '¿Por dónde se entraba y se salía de allí sin ser visto?', 'Las puertas.'),
  A('!nueve_aclarada', 'El mismo número, dos épocas. Pregunta a quien estuvo en las dos.', 'Un número con dos vidas.'),
  A('!parte_barrera', 'La hora y media del viudo tuvo un camino. En los caminos hay gente que apunta cosas.', 'El camino de Víctor.'),
  A('!silvia_descartada', 'En aquel coche iban dos. Interesa mucho quién iba de blanco y dónde.', 'La otra persona del coche.'),
  A('!silvia_barrera', 'Alguien lleva veinte años callando un viaje en coche. Tienes el papel que lo prueba.', 'El viaje en coche.'),
  A('!victor_no_fue', 'Ya tienes dos relojes: el del espejo y el de la barrera. Júntalos delante de él.', 'Dos relojes y un hombre.'),
  A('!victor_calla', 'Si no disparó, mintió por alguien. No te lo dirá a la primera, pero pregúntaselo.', '¿Por quién mintió?'),
  A('!libreta_dani', 'Alguien guarda las cosas de Dani. Los papeles de los muertos, De la Peña. Siempre.', 'Las cosas de Dani.'),
  A('!lab:libreta_dani', 'Tengo una hoja en blanco que no está en blanco. Documentoscopia, mi favorita.', 'Documentos, en mi mesa.'),
  A('!llamada_tarde', 'Una madre recuerda la última tarde. Escúchala como no la escucharon.', 'La última tarde.'),
  A('!nino_aviso', 'Nino le contó algo a Consuelo antes del sábado.', 'Consuelo y Nino.'),
  A('!resguardo_agua', 'En los surcos se habla de un resguardo. Una madre no tira nada.', 'El resguardo.'),
  A('!lab:resguardo_agua', 'He llamado a un laboratorio que guarda copia de todo desde 1990. Los adoro.', 'Microbiología, en mi mesa.'),
  A('!certificado_agua', 'Si el agua estaba mal, alguien firmó que estaba bien. A la gente le gusta enmarcar su firma.', 'Una firma.'),
  A('!rem_guarda', 'Todo teléfono deja factura. Busca a la persona que no tira nada.', 'Facturas.'),
  A('!factura_telefono', 'Remedios ha abierto un cajón para ti. Aprovecha.', 'El cajón.'),
  A('!bata', 'Vuelve a la caja de 2006. Hay algo que nadie abrió porque la etiqueta ya lo explicaba.', 'Lee otra vez las etiquetas.'),
  A('!lab:bata', 'Me has traído una tela con manchas. El dibujo de una mancha dice de dónde vino.', 'Manchas, en mi mesa.'),
  A('!victor_nombra', 'Ahora sí tienes con qué preguntarle a Víctor. Enséñale lo que no supo ver.', 'Víctor, ahora.'),
  A('!nadie_aviso', 'Hay dos versiones del mismo aviso, el sábado. Pregúntale a la otra parte.', '¿Quién avisó a quién?'),
  A('!cinturon', 'Quien conduce se abrocha. Vuelve a la cochera y piensa en lo que roza.', 'La cochera, otra vez.'),
  A('!lab:cinturon', 'Fibras. Ahora ya sabemos con qué ropa compararlas.', 'Fibras, en mi mesa.'),
  A('!leonor_cambia', 'Si te llaman por teléfono, queda apuntado. Si no queda apuntado…', 'La llamada que no existe.'),
  A('!leonor_bata', 'Que te explique cada mancha. Las mentiras también salpican.', 'La bata.'),
  A('!leonor_silla', 'El sábado se repitió algo de 2006. Pregúntale por su silla.', 'La silla.'),
  A('!leonor_agua', 'Falta el porqué. Está en el agua y lleva su firma.', 'El agua.'),
  A('!leonor_derrumbe', 'Lo tienes todo, de las dos noches. Pónselo delante, junto.', 'Todo junto.'),
  A(null, 'Ya no te hago falta. Cinco pruebas que hablen de una persona, y tres respuestas: cómo, por qué y quién lo tapó.', 'Cinco pruebas. Tres respuestas.')
];

/* ───────────────────────── SOLUCIÓN ───────────────────────── */
const FINAL = [
  { texto: 'Leonor Baena firmaba cada año que el agua del balneario estaba limpia. No la analizaba nadie. Era un trámite. Hasta que, en el otoño de 2006, los huéspedes empezaron a toser.' },
  { texto: 'Dani se dio cuenta. Aurora le encargó llevar agua a un laboratorio, sin decírselo a nadie. El 17 de noviembre llegó el resultado. Esa noche se lo enseñó a la doctora. «El lunes lo denuncio», le dijo.', vineta: 'final1' },
  { texto: 'Leonor ya se lo temía. Por la tarde había llamado a Dani desde su consulta: «A las nueve y media, con el resguardo». Eran los dos únicos que podían probarlo.' },
  { texto: 'Un golpe acabó con Aurora. Cuando Dani entró del jardín, mojado, dio dos pasos. No llegó a dar el tercero. La idea era sencilla: él sería el asesino, y ella, la mujer que se había defendido.', vineta: 'final2' },
  { texto: 'A las 21:50 entró Nino. Leonor se escondió tras la puerta interior, y el espejo la vio. A las 22:05 llegó Víctor. «Los oí gritar. Le disparé para salvarla. Llegué tarde», le dijo ella. Y le puso la pistola en la mano.' },
  { texto: '«Di que fuiste tú. A un marido no le preguntan.» No le preguntaron. Víctor cargó con un disparo que no había hecho, y le dio las gracias cada Navidad.', vineta: 'final3' },
  { texto: 'Veinte años después, Nino amplió una foto y vio a alguien de blanco. Llamó a la doctora para preguntarle quién llevaba bata aquella noche. Confiaba en ella. Faltaban diez días para la prescripción.' },
  { texto: 'A oscuras, durante la gran nevada, Leonor cogió la Rubia. Luego bajó con el maletín a atenderlo, antes de que nadie la avisara. Igual que en 2006.', vineta: 'final4' },
  { texto: 'No la delató un testigo. La delataron un espejo, una hoja vacía y una bata que nadie miró porque la etiqueta ya lo explicaba todo.' }
];
FINAL.forEach(f => { if (f.vineta) f.arte = VINETAS[f.vineta]; });

const CASO = {
  id: 'caso6', titulo: 'La noche del balneario',
  sinopsis: 'Un fotógrafo jubilado aparece malherido en la carretera de un viejo balneario. En la cartera llevaba unas fotos de hace veinte años. Ya no están. Quedan ocho días para que nadie pueda preguntar por ellas.',
  lugar: 'Fuentearcos, un balneario de montaña', duracion: '150 min', dificultad: 3,
  intro: [
    'Fuentearcos, noviembre de 2006. Dos muertos en el gabinete de un balneario, un culpable y un héroe. El caso se cierra en diecinueve días.',
    'Sábado 7 de noviembre de 2026. El balneario celebra una cena: va a reabrir. A quinientos metros, un coche sin luces atropella a Nino Alcázar, fotógrafo jubilado.',
    'Nino subía a pie, con una cartera llena de fotos. Cuando lo encuentran, la cartera está vacía.',
    'Lunes. El crimen de 2006 prescribe dentro de ocho días. A la Inspectora De la Peña no le gustan las casualidades con fecha.'
  ],
  inicio: 'carretera',
  lugares: LUGARES, pistas: PISTAS, personas: PERSONAS, hechos: HECHOS, ayuda: AYUDA,
  ayudaModo: { parcaTras: 3, sinGuia: true },
  laboratorio: { persona: 'tecnica', lugar: 'laboratorio' },
  acusacion: { preguntas: [
    { id: 'metodo', texto: '¿Qué ocurrió en el gabinete?', correcta: 'trampa', opciones: [
      { id: 'oficial', texto: 'Dani atacó a Aurora, y alguien le disparó al descubrirlo.' },
      { id: 'sicario', texto: 'Pagaron a Dani para que matara a Aurora y luego le dispararon para que callara.' },
      { id: 'forcejeo', texto: 'Aurora y Dani forcejearon, y la pistola se disparó sola.' },
      { id: 'trampa', texto: 'Citaron a Dani para cargarle la muerte de Aurora y le dispararon al entrar.' },
      { id: 'visita', texto: 'Aurora murió por sorpresa. Dani pasaba por allí y vio demasiado.' }
    ], fallo: 'El cómo no encaja. Fíjese en hasta dónde llegan las pisadas de Dani, y en por qué estaba allí a esa hora.' },
    { id: 'movil', texto: '¿Por qué lo hizo?', correcta: 'agua', opciones: [
      { id: 'amor', texto: 'Por amor a Víctor: quería ocupar el sitio de Aurora.' },
      { id: 'dinero', texto: 'Para quedarse con una parte del balneario.' },
      { id: 'agua', texto: 'Para ocultar que firmaba certificados del agua sin analizarla.' },
      { id: 'chantaje', texto: 'Porque Dani y Aurora le pedían dinero a cambio de su silencio.' },
      { id: 'amiga', texto: 'Para vengar a Silvia, a la que Aurora iba a despedir.' }
    ], fallo: 'El porqué no se sostiene. Recuerde qué papel debía llevar Dani aquella noche. Y quién firmaba lo contrario.' },
    { id: 'encubridor', texto: '¿Quién lo tapó, y por qué?', correcta: 'victor', opciones: [
      { id: 'rogelio', texto: 'Rogelio: sabía quién era y lo ocultó a cambio de favores.' },
      { id: 'silvia', texto: 'Silvia: lo vio todo y calló para proteger a Víctor.' },
      { id: 'victor', texto: 'Víctor: creyó que esa persona había intentado salvar a Aurora.' },
      { id: 'victor_complice', texto: 'Víctor: lo planearon los dos juntos.' },
      { id: 'hugo', texto: 'Hugo: le convenía heredar y no hizo preguntas.' }
    ], fallo: 'Eso no cuadra. Hay quien calló por vergüenza y quien se equivocó. Pero solo una persona dijo haber hecho algo que no hizo.' }
  ] },
  solucion: {
    culpable: 'leonor', clavesMinimas: 5,
    fallo: {
      culpable: 'Algo no encaja, inspectora. Esa persona ocultaba algo, pero mire dónde estaba las dos noches. Las dos.',
      pruebas: 'Va por buen camino, pero alguna de esas pruebas cuenta lo que pasó, no quién lo hizo. Busque las que hablen de su ropa, su teléfono, su firma y su silla.',
      situa: 'Sabemos que mintió y por qué, pero nada de esto la coloca en el gabinete en el momento del disparo. Falta algo que {persona} llevara puesto en 2006.',
      porPersona: {
        victor: 'Víctor confesó un disparo que no hizo. A las 21:50 esperaba en un paso a nivel, a nueve kilómetros. Y el sábado se le oye en el vídeo sin una pausa.',
        silvia: 'Silvia mintió y vestía de blanco. Pero en 2006 iba en el coche de Víctor, y el sábado, a la hora del atropello, estaba junto al proyector. Se la ve en el vídeo.',
        hugo: 'Hugo mintió por vergüenza. Las dos noches estaba en un casino, con el carné apuntado en la puerta. Y su coche atropelló a un jabalí.',
        rogelio: 'Rogelio escribió el anónimo y apartó una foto. Pero el sábado dormía en el hospital, y en 2006 fue él quien cogió el aviso, en comisaría.'
      },
      porPrueba: {
        llamada_112: '{prueba} demuestra que Víctor no estaba solo. Pero no dice con quién estaba.',
        coche_viejo: '{prueba} es el coche del atropello. Falta saber quién lo conducía.',
        parte_barrera: '{prueba} salva a Víctor y a Silvia. No acusa a nadie.',
        pistola: '{prueba} solo tiene las huellas de Víctor. Eso era lo que alguien quería.',
        informe_polvora: '{prueba} habla de las manos de Víctor, no de las de {persona}.',
        nota_bolsillo: '{prueba} dice «la 9». Sin saber qué era la nueve, no vale nada.',
        fotos_uno_dos: '{prueba} demuestra que Dani era inocente. No quién era culpable.'
      }
    },
    final: FINAL,
    epilogo: [
      'La doctora Baena declaró durante seis horas, sin levantar la voz. El juzgado abrió la causa el viernes 13 de noviembre. Faltaban cuatro días.',
      'Consuelo Vega recibió una carta del juzgado, la primera sin aquel sello. La ha enmarcado al lado de la foto de Dani. El sillón de las visitas ya no está nuevo.',
      'Víctor fue a verla a pie, sin paraguas. Estuvieron una hora sin hablar. Luego ella puso otra taza. Tendrá que responder por su mentira, y dice que ya era hora.',
      'Rogelio Maroto reescribió el expediente 212 a máquina, con la «e» saltada. Diecinueve páginas. En la última pide perdón. Cipriano le puso número.',
      'Hugo no ha vuelto al casino. Se lo contó a Jimena, y ella le hizo otra tarta: «Un día».',
      'Jimena retrasó la apertura hasta tener el agua analizada, por tres laboratorios distintos. La puerta de roble está abierta. Olía a su colonia. Un poco.',
      'Silvia dejó el uniforme azul y abrió su propia consulta. El primer hombro que arregló fue el de la inspectora.',
      'Nino Alcázar se despertó un jueves, con un jersey nuevo puesto. Preguntó la hora. Remedios se la dio por teléfono: «Las diez menos diez, guapo».'
    ]
  },
  real: {
    etiqueta: 'Basado en un caso real', titulo: 'El caso real: las tres fotos olvidadas',
    texto: [
      'En 1995, en una ciudad de Illinois (Estados Unidos), un hombre contó que había sorprendido a un conductor atacando a su mujer y que le había disparado para defenderla. Los dos murieron. La policía le creyó y cerró el caso.',
      'El conductor cargó con la culpa durante años. Pero en 1999 la investigación se reabrió. Había tres fotos instantáneas, hechas por un agente antes de que movieran a las víctimas. La postura del conductor no era la que el marido había descrito.',
      'También había una nota del conductor con una hora, las cuatro y media. Los investigadores concluyeron que el marido lo había citado en la casa.',
      'Un especialista en manchas, Tom Bevel, estudió la ropa del marido y las señales de la habitación.',
      'En 2002, el marido fue declarado culpable de las dos muertes y condenado a cadena perpetua. Un tribunal de apelación lo confirmó en 2004. El conductor era inocente: había sido la segunda víctima de una trampa.',
      'En este juego hemos cambiado el país, la época, los personajes y hasta quién lo hizo. El balneario, el agua, el espejo, la libreta y el atropello son inventados. Las tres fotos instantáneas, la cita con una hora y las manchas de la ropa, no.'
    ],
    fuentes: [
      'CBS News, programa «48 Hours», reportaje «Invitation to a Murder»',
      'Serie documental «Forensic Files», episodio «A Welcome Intrusion» (2004)',
      'Diario «Southeast Missourian», crónicas del juicio (2002)',
      'Tribunal de Apelación de Illinois, Cuarto Distrito, asunto 4-02-0631 (2004)',
      'Foster + Freeman, «ESDA»: cómo se leen los surcos en el papel'
    ]
  }
};
window.CASOS = window.CASOS || {};
window.CASOS.caso6 = CASO;                                                       // la clave que buscan motor.js y catalogo.js
Object.defineProperty(window.CASOS, '6', { value: CASO, configurable: true });   // window.CASOS[6], sin duplicarlo en Object.keys
})();
