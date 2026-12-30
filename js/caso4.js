/* CASO 4 — «La última luz del faro»  (dueño: GUION-4)
   Formato: CONTRATO.md y cabecera de js/caso1.js. Se registra como window.CASOS.caso4 (y window.CASOS[4], no enumerable).
   Campos nuevos, todos opcionales para el motor:
   · personas[].sospechosoSi  → condición para salir en la lista de acusables (antes de cumplirse NO debe verse: destripa el giro).
   · pistas[].situa / solucion.fallo.porPersona / porPrueba / situa → ya los entiende el motor.
   · acusacion.preguntas[]    → método y móvil: {id, texto, opciones:[{id,texto}], correcta, fallo}.
   · lugares[].figurantes[]   → {id, nombre, arte, textos}: para copiar en SPRITES.caso4.
   Comprobación: node test/guion4_check.js */
(function () {
'use strict';

/* ───────────────────────── LUGARES ───────────────────────── */
const LUGARES = [
{
  id: 'curva', nombre: 'Curva del Faro', edificio: 'Carretera del faro',
  descripcion: 'La mañana de San Juan. Huele a hoguera mojada en toda la costa. Pero esta hoguera no la encendió la verbena.',
  arte: 'Curva ancha de carretera de costa sobre un acantilado del Cantábrico, mañana gris con llovizna y luz cálida baja entre nubes. SUELO CENTRO: gran mancha negra con la silueta de un coche que ya se han llevado, y saliendo de ella hacia la cuneta IZQUIERDA una lengua negra estrecha y larga. ABAJO DERECHA, en la gravilla: un tacón rojo de zapato, suelto. ABAJO IZQUIERDA, cuneta con hierba alta: una petaca metálica medio escondida. DERECHA: mojón kilométrico de piedra blanca y roja, sin texto. FONDO IZQUIERDA: camino que sube a un faro blanco. FONDO DERECHA: carretera que baja a un pueblo con puerto. BORDE DERECHO: carretera nacional con una gasolinera lejana. Cinta policial. Dejar libre el CENTRO-DERECHA (ahí va la investigadora de bomberos).',
  ambiente: ['lluvia', 'niebla'], visibleSi: null,
  elementos: [
    { id: 'cu_pueblo', tipo: 'salida', nombre: 'Bajar al pueblo', destino: 'pueblo', si: null },
    { id: 'cu_faro', tipo: 'salida', nombre: 'Subir al faro', destino: 'faro', si: null },
    { id: 'cu_gasolinera', tipo: 'salida', nombre: 'Carretera: gasolinera', destino: 'gasolinera', si: null },
    { id: 'cu_reguero', tipo: 'pista', nombre: 'Lengua negra en el suelo', pista: 'reguero', si: null },
    { id: 'cu_tacon', tipo: 'pista', nombre: 'Algo rojo en la gravilla', pista: 'tacon', si: null },
    { id: 'cu_petaca', tipo: 'pista', nombre: 'Brillo en la cuneta', pista: 'petaca', si: null },
    { id: 'cu_olaya', tipo: 'persona', nombre: 'Cabo Olaya Prendes', persona: 'olaya', si: '!olaya_parque' },
    { id: 'cu_mojon', tipo: 'decorado', nombre: 'Mojón', texto: 'Kilómetro nueve. Ni una casa, ni una farola, ni un testigo. Quien paró aquí no se había perdido.' }
  ]
},
{
  id: 'faro', nombre: 'Faro de Punta Ortiga', edificio: 'Faro',
  descripcion: 'El faro funciona solo desde hace doce años. El farero, también. Ninguno de los dos se ha marchado.',
  arte: 'Cuarto de guardia al pie de la torre de un faro, paredes encaladas, luz de tormenta por una ventana grande y lámpara de latón encendida. CENTRO, primer plano: mesa de madera con un gran cuaderno de guardia abierto y unos prismáticos. FONDO CENTRO: ventana amplia desde la que se ve la carretera y la curva con la mancha negra. IZQUIERDA: escalera de caracol de hierro y, colgado en la pared, un barómetro grande de latón. ARRIBA DERECHA: óptica de faro antigua de cristal sobre un pedestal. BORDE DERECHO: puerta al exterior (salida a la carretera). ABAJO IZQUIERDA: portillo bajo con un sendero que desciende a una playa (salida). Dejar libre el CENTRO-DERECHA, junto a la mesa (ahí va el farero).',
  ambiente: ['lampara', 'lluvia'], visibleSi: null,
  elementos: [
    { id: 'fa_salida', tipo: 'salida', nombre: 'Volver a la curva', destino: 'curva', si: null },
    { id: 'fa_playa', tipo: 'salida', nombre: 'Sendero a la playa', destino: 'playa', si: null },
    { id: 'fa_cuaderno', tipo: 'pista', nombre: 'Cuaderno de guardia', pista: 'cuaderno_faro', si: null },
    { id: 'fa_evaristo', tipo: 'persona', nombre: 'Don Evaristo, el farero', persona: 'evaristo', si: null },
    { id: 'fa_ventana', tipo: 'decorado', nombre: 'Ventana', texto: 'La curva entera, como en un palco. Lástima que de noche solo se vean las luces, no las caras.' },
    { id: 'fa_barometro', tipo: 'decorado', nombre: 'Barómetro', texto: 'Marca «Variable». Como los testigos.' },
    { id: 'fa_optica', tipo: 'decorado', nombre: 'Óptica antigua', texto: 'Una bombilla pequeña y mucho cristal alrededor. Conozco expedientes que funcionan igual.' }
  ]
},
{
  id: 'pueblo', nombre: 'Plaza del Puerto', edificio: 'Puerto Ortiga',
  descripcion: 'Farolillos empapados y confeti en los charcos. En Puerto Ortiga ya saben quién ha muerto. O eso creen.',
  arte: 'Plaza marinera del norte de España, casas de galería blanca y colores apagados, farolillos de papel de verbena colgando mojados, charcos con confeti, mañana gris con luces cálidas en los escaparates. IZQUIERDA: tienda antigua de efectos navales con escaparate de cabos y faroles (salida). FONDO IZQUIERDA: arco de piedra que da a un albergue de peregrinos con una concha tallada (salida). FONDO CENTRO: portal estrecho con placa dorada lisa, una correduría (salida). DERECHA: portón rojo grande de un parque de bomberos (salida). ABAJO DERECHA, primer plano: coche patrulla blanco y azul (salida). FONDO DERECHA: calle que sube a la carretera (salida). ABAJO CENTRO: fuente de piedra con una bota de agua olvidada. ARRIBA: farolillos. Sin rótulos legibles. Dejar libre el centro para dos figurantes.',
  ambiente: ['lluvia', 'lampara'], visibleSi: null,
  figurantes: [
    { id: 'fig_barrendero', nombre: 'Barrendero', arte: 'Barrendero de sesenta años con chubasquero amarillo y escobón, rodeado de confeti mojado, cara de resignación.', textos: ['¿Policía? Pues a ver si detiene al que inventó el confeti.', 'Barro lo mismo todos los años. Los mismos farolillos, los mismos novios.', 'Yo no he visto nada. Yo miro al suelo, que es donde cae todo.'] },
    { id: 'fig_gaitero', nombre: 'Gaitero con resaca', arte: 'Gaitero de cuarenta años con traje de fiesta arrugado, sentado en un cajón de pescado, gaita en el regazo y gafas de sol bajo la lluvia.', textos: ['Baje la voz, por favor. Y si puede, baje también las gaviotas.', 'Toqué hasta las cinco. O eso me han contado.', '¿Un crimen? ¿Lo dice por cómo sonó la segunda parte?'] }
  ],
  elementos: [
    { id: 'pu_curva', tipo: 'salida', nombre: 'Carretera del faro', destino: 'curva', si: null },
    { id: 'pu_almacen', tipo: 'salida', nombre: 'Efectos Navales Sautu', destino: 'almacen', si: null },
    { id: 'pu_albergue', tipo: 'salida', nombre: 'Albergue de peregrinos', destino: 'albergue', si: 'objetos', bloqueado: 'El albergue de peregrinos. Hoy no llevo mochila ni penitencia. Si algo me trae aquí, ya vendré.' },
    { id: 'pu_seguros', tipo: 'salida', nombre: 'Correduría Bueno', destino: 'seguros', si: 'poliza', bloqueado: 'Una correduría de seguros. Sin una póliza en la mano, ahí solo me venderían una.' },
    { id: 'pu_parque', tipo: 'salida', nombre: 'Parque de bomberos', destino: 'parque', si: 'olaya_parque', bloqueado: 'El parque de bomberos, cerrado: siguen todos en la curva. Tendré que hablar antes con la cabo.' },
    { id: 'pu_patrulla', tipo: 'salida', nombre: 'Coche patrulla: ir a comisaría', destino: 'comisaria', si: null },
    { id: 'pu_fuente', tipo: 'decorado', nombre: 'Fuente', texto: 'Una sola bota de agua. Alguien volvió anoche a casa a la pata coja y muy contento.' },
    { id: 'pu_farolillos', tipo: 'decorado', nombre: 'Farolillos', texto: 'Anoche ardían hogueras en toda la costa. Buena noche para que nadie se fije en una más.' }
  ]
},
{
  id: 'almacen', nombre: 'Efectos Navales Sautu', edificio: 'Casa Sautu',
  descripcion: 'Cabos, faroles y anclas. Todo sirve para que algo no se vaya a la deriva. Con las cuentas no ha funcionado.',
  arte: 'Interior de una tienda de efectos navales con solera, madera oscura, techo alto con cabos, boyas y faroles de latón encendidos, luz gris por el escaparate. CENTRO, primer plano: mostrador largo con un libro de caja grande, abierto. IZQUIERDA: puerta de cristal a la plaza (salida) y, a su lado, panel de alarma blanco con pantallita. FONDO DERECHA: escalera de madera que sube a la vivienda (salida). DERECHA, media altura: ancla de hierro grande colgada. FONDO CENTRO: estantería con cajas de herramientas metálicas y un hueco vacío. Dejar libre el espacio detrás del mostrador (ahí va el dueño).',
  ambiente: ['lampara', 'polvo'], visibleSi: null,
  elementos: [
    { id: 'al_salida', tipo: 'salida', nombre: 'Salir a la plaza', destino: 'pueblo', si: null },
    { id: 'al_casa', tipo: 'salida', nombre: 'Subir a la vivienda', destino: 'casa', si: null },
    { id: 'al_libro', tipo: 'pista', nombre: 'Libro de caja', pista: 'libro_caja', si: null },
    { id: 'al_alarma', tipo: 'pista', nombre: 'Panel de la alarma', pista: 'registro_alarma', si: null },
    { id: 'al_gonzalo', tipo: 'persona', nombre: 'Gonzalo Sautu', persona: 'gonzalo', si: null },
    { id: 'al_ancla', tipo: 'decorado', nombre: 'Ancla', texto: 'Ochenta kilos de hierro. La única socia de este negocio que nunca se ha movido de su sitio.' },
    { id: 'al_estante', tipo: 'decorado', nombre: 'Muestrarios', texto: 'Muestrarios de herramienta para los viajantes. Falta uno. Dentro, cada pieza tiene su hueco con su forma.' }
  ]
},
{
  id: 'casa', nombre: 'Casa de los Costales', edificio: 'Casa Sautu',
  descripcion: 'La mesa está puesta para dos. Uno de los platos lleva puesto desde anoche.',
  arte: 'Salón comedor de una vivienda antigua de puerto, galería acristalada con lluvia y vista a los barcos, lámpara de pie cálida. CENTRO, primer plano: mesa con mantel y dos platos puestos, uno con la servilleta sin tocar. IZQUIERDA: aparador de madera con un cajón entreabierto del que asoma un papel oficial. DERECHA, media altura: repisa con una fotografía de boda en grupo, enmarcada y grande. FONDO DERECHA: mueble archivador bajo con carpetas de colores. ABAJO IZQUIERDA: escalera que baja a la tienda (salida). ABAJO DERECHA: mesita con un vaso de agua y una caja de pastillas sin texto. Dejar libre el CENTRO-IZQUIERDA, junto a la galería (ahí va la dueña de la casa).',
  ambiente: ['lluvia', 'lampara'], visibleSi: null,
  elementos: [
    { id: 'cs_bajar', tipo: 'salida', nombre: 'Bajar a la tienda', destino: 'almacen', si: null },
    { id: 'cs_begona', tipo: 'persona', nombre: 'Begoña Sautu', persona: 'begona', si: null },
    { id: 'cs_aparador', tipo: 'pista', nombre: 'Cajón entreabierto', pista: 'poliza', si: null },
    { id: 'cs_foto', tipo: 'pista', nombre: 'Foto de la repisa', pista: 'foto_boda', si: null },
    { id: 'cs_carpetas', tipo: 'pista', nombre: 'Carpetas de médicos', pista: 'ficha_dental', si: 'informe_forense', bloqueado: 'Recibos, médicos, dentistas. Una casa ordenada. Si Inés necesita algo de aquí, ya me lo pedirá en su informe.' },
    { id: 'cs_mesa', tipo: 'decorado', nombre: 'Mesa puesta', texto: 'Un plato usado y otro limpio. La cena de San Juan, a medias. Como tantas cosas en esta casa.' },
    { id: 'cs_pastillas', tipo: 'decorado', nombre: 'Pastillas', texto: 'Para dormir. A la caja le falta un blíster entero. Eso son muchas noches. O una sola, muy larga.' }
  ]
},
{
  id: 'playa', nombre: 'Playa de la Concha Vieja', edificio: 'Playa',
  descripcion: 'La gran hoguera es ya un círculo de ceniza. Queda un chico, una tabla de surf y muy pocas ganas de recoger.',
  arte: 'Cala del norte al amanecer gris, marea baja, arena oscura con charcos que reflejan luz cálida. CENTRO: círculo grande de ceniza de una hoguera apagada con troncos humeantes. IZQUIERDA: barca de madera varada con motor fueraborda y, dentro, bien visible, un bidón rojo de plástico. ABAJO DERECHA: toalla con mochila y una cámara de fotos digital grande encendida. DERECHA: escalera de piedra al pueblo (salida). FONDO IZQUIERDA: sendero que sube a un faro blanco (salida). ABAJO IZQUIERDA: guirnalda y una corona de flores mojada. Dejar libre el CENTRO-DERECHA (ahí va un chico joven).',
  ambiente: ['niebla', 'lluvia'], visibleSi: null,
  figurantes: [
    { id: 'fig_nina_piedras', nombre: 'Niña con cubo', arte: 'Niña de ocho años con chubasquero rojo, botas y un cubo de plástico lleno de piedras.', textos: ['Estoy recogiendo deseos. La gente los tira al fuego y luego no los recoge.', 'Este dice «que se vaya mi cuñado». ¿Eso vale?', 'No puedo hablar con desconocidos. ¿Tú cómo te llamas?'] }
  ],
  elementos: [
    { id: 'pl_pueblo', tipo: 'salida', nombre: 'Escaleras al pueblo', destino: 'pueblo', si: null },
    { id: 'pl_faro', tipo: 'salida', nombre: 'Sendero al faro', destino: 'faro', si: null },
    { id: 'pl_bidon', tipo: 'pista', nombre: 'Bidón en la barca', pista: 'bidon', si: null },
    { id: 'pl_camara', tipo: 'pista', nombre: 'Cámara de fotos', pista: 'foto_hoguera', si: null },
    { id: 'pl_nel', tipo: 'persona', nombre: 'Nel Cueto', persona: 'nel', si: null },
    { id: 'pl_ceniza', tipo: 'decorado', nombre: 'Restos de la hoguera', texto: 'Dicen que en San Juan se quema lo viejo para empezar de nuevo. Alguien se lo tomó al pie de la letra.' },
    { id: 'pl_corona', tipo: 'decorado', nombre: 'Corona de flores', texto: 'Quien la pesca se casa antes de un año. La han dejado aquí. Gente sensata.' }
  ]
},
{
  id: 'gasolinera', nombre: 'Gasolinera El Cruce', edificio: 'El Cruce',
  descripcion: 'Un surtidor, una cafetera y la parada del autobús. Todo el que quiera irse de Puerto Ortiga pasa por aquí.',
  arte: 'Pequeña tienda de gasolinera de carretera del norte, vista desde dentro, neón cálido y ventanal con surtidores mojados. CENTRO: mostrador con un pincho metálico de tiques, bien visible. ARRIBA IZQUIERDA: monitor de cámara de seguridad encendido. DERECHA: máquina expendedora de billetes de autobús, metálica y alta, con una matriz de papel asomando. FONDO DERECHA: puerta a la marquesina donde espera un autobús de línea (salida). BORDE IZQUIERDO: puerta a la carretera (salida). FONDO IZQUIERDA: ventanal desde el que se ve un taller mecánico enfrente (salida). ABAJO DERECHA: expositor de casetes viejos. Dejar libre el espacio detrás del mostrador (ahí va la encargada).',
  ambiente: ['neon', 'lluvia'], visibleSi: null,
  figurantes: [
    { id: 'fig_camionero', nombre: 'Camionero', arte: 'Camionero corpulento de cincuenta años, camisa de cuadros, tomando café de pie y mirando un mapa de papel enorme.', textos: ['Llevo merluza. La merluza no espera a la policía, señora.', 'Según el mapa, estoy en Portugal. Déjeme un momento.', 'Yo de coches quemados no sé. De cafés quemados, este.'] }
  ],
  elementos: [
    { id: 'ga_curva', tipo: 'salida', nombre: 'Carretera del faro', destino: 'curva', si: null },
    { id: 'ga_taller', tipo: 'salida', nombre: 'Taller de enfrente', destino: 'taller', si: null },
    { id: 'ga_bus', tipo: 'salida', nombre: 'Autobús a Vega de Ribón', destino: 'peluqueria', si: 'matriz_bus suplemento', bloqueado: 'El autobús de línea. Solo subiré si sé a qué pueblo voy y por quién tengo que preguntar.' },
    { id: 'ga_camara', tipo: 'pista', nombre: 'Monitor de la cámara', pista: 'camara', si: null },
    { id: 'ga_tiques', tipo: 'pista', nombre: 'Tiques en el pincho', pista: 'tique_bidon', si: null },
    { id: 'ga_maquina', tipo: 'pista', nombre: 'Máquina de billetes', pista: 'matriz_bus', si: 'cadaver_otro', bloqueado: 'La máquina de billetes del autobús. De momento, el único que se ha ido de aquí se ha ido en ambulancia.' },
    { id: 'ga_yoli', tipo: 'persona', nombre: 'Yoli Prado', persona: 'yoli', si: null },
    { id: 'ga_casetes', tipo: 'decorado', nombre: 'Casetes', texto: 'Chistes, rumbas y «Lo mejor del acordeón». Aquí también se cometen delitos.' }
  ]
},
{
  id: 'taller', nombre: 'Taller Arce', edificio: 'El Cruce',
  descripcion: 'Aceite, goma y boleros. Fermín Arce arregla coches y los trata mejor que a sus dueños.',
  arte: 'Taller mecánico de pueblo, amplio y oscuro, con foso, luz de portátil naranja y claraboya con lluvia. CENTRO: coche antiguo con el capó abierto. DERECHA: panel de pared con llaves fijas colgadas en orden, cada una con su silueta pintada, muy visible. IZQUIERDA, primer plano: mesa de oficina con un talonario de facturas abierto y una lámpara de flexo. FONDO IZQUIERDA: estante con una radio de válvulas y una emisora con micrófono y luz verde. BORDE IZQUIERDO: portón a la gasolinera (salida). BORDE DERECHO: puerta trasera que baja al pueblo (salida). ABAJO DERECHA: perro mastín dormido sobre un neumático. Dejar libre el CENTRO-DERECHA (ahí va el mecánico).',
  ambiente: ['lampara', 'polvo'], visibleSi: null,
  elementos: [
    { id: 'ta_salida', tipo: 'salida', nombre: 'Salir a la gasolinera', destino: 'gasolinera', si: null },
    { id: 'ta_pueblo', tipo: 'salida', nombre: 'Bajar al pueblo', destino: 'pueblo', si: null },
    { id: 'ta_facturas', tipo: 'pista', nombre: 'Talonario de facturas', pista: 'factura', si: null },
    { id: 'ta_llaves', tipo: 'pista', nombre: 'Panel de llaves', pista: 'llave_taller', si: null },
    { id: 'ta_fermin', tipo: 'persona', nombre: 'Fermín Arce', persona: 'fermin', si: null },
    { id: 'ta_emisora', tipo: 'decorado', nombre: 'Emisora de radio', texto: 'Sintonizada en la frecuencia de emergencias. Encendida. Eso explica algunas cosas y complica otras.' },
    { id: 'ta_perro', tipo: 'decorado', nombre: 'Mastín', texto: 'Se llama Bujía. Abre un ojo, me toma declaración y lo vuelve a cerrar.' }
  ]
},
{
  id: 'parque', nombre: 'Cochera de los bomberos', edificio: 'Parque de bomberos',
  descripcion: 'Aquí han traído lo que queda del coche. Un incendio lo borra casi todo. La gracia está en el «casi».',
  arte: 'Cochera de un parque de bomberos, suelo mojado, focos cálidos de trabajo. CENTRO: chasis calcinado de un utilitario francés de los años ochenta sobre caballetes, limpio de restos, sin nada inquietante, con el capó retirado y el motor a la vista. CENTRO-IZQUIERDA, en el motor: tubería de cobre con una tuerca (racor), iluminada por un foco. CENTRO-DERECHA: salpicadero metálico ennegrecido con el cuentakilómetros de tambor. IZQUIERDA: morro de un camión de bomberos rojo. DERECHA: percha con cascos y chaquetones. BORDE IZQUIERDO: portón abierto a la plaza (salida). ABAJO DERECHA: botijo. Dejar libre el primer plano DERECHA (ahí va la investigadora).',
  ambiente: ['lampara', 'niebla'], visibleSi: 'olaya_parque',
  elementos: [
    { id: 'pq_salida', tipo: 'salida', nombre: 'Salir a la plaza', destino: 'pueblo', si: null },
    { id: 'pq_racor', tipo: 'pista', nombre: 'Tubería del motor', pista: 'racor', si: null },
    { id: 'pq_cuentakm', tipo: 'pista', nombre: 'Salpicadero', pista: 'cuentakm', si: null },
    { id: 'pq_olaya', tipo: 'persona', nombre: 'Cabo Olaya Prendes', persona: 'olaya', si: 'olaya_parque' },
    { id: 'pq_camion', tipo: 'decorado', nombre: 'Camión de bomberos', texto: 'De pequeña quería tocar la sirena. De mayor también, pero ahora lo disimulo.' },
    { id: 'pq_cascos', tipo: 'decorado', nombre: 'Cascos', texto: 'Colgados por orden de llegada. El de más abajo lleva una pegatina de un unicornio. No preguntaré.' },
    { id: 'pq_botijo', tipo: 'decorado', nombre: 'Botijo', texto: 'Un parque de bomberos con botijo. Esto sí que es prevención.' }
  ]
},
{
  id: 'seguros', nombre: 'Correduría Bueno', edificio: 'Correduría Bueno',
  descripcion: 'Moqueta, ceniceros sin estrenar y un hombre que ha calculado las probabilidades de que yo tropiece.',
  arte: 'Despacho pequeño de un corredor de seguros a la antigua, madera, moqueta verde, lámpara de mesa cálida, persiana con luz gris. CENTRO, primer plano: escritorio impecable con pluma y sello. DERECHA: archivador metálico alto con un cajón de llave, muy visible. IZQUIERDA: paragüero con siete paraguas iguales. PARED FONDO: calendario grande con ilustración de un naufragio, sin texto. BORDE IZQUIERDO: puerta a la plaza (salida). Dejar libre el espacio detrás del escritorio (ahí va el corredor).',
  ambiente: ['lampara', 'polvo'], visibleSi: 'poliza',
  elementos: [
    { id: 'sg_salida', tipo: 'salida', nombre: 'Salir a la plaza', destino: 'pueblo', si: null },
    { id: 'sg_casimiro', tipo: 'persona', nombre: 'Casimiro Bueno', persona: 'casimiro', si: null },
    { id: 'sg_archivador', tipo: 'pista', nombre: 'Archivador', pista: 'suplemento', si: 'casimiro_abre', bloqueado: 'El archivador tiene llave, y la llave tiene dueño. Don Casimiro tendrá que ver para qué la necesito.' },
    { id: 'sg_paraguas', tipo: 'decorado', nombre: 'Paraguas', texto: 'Siete paraguas idénticos. Uno para cada día de la semana. Esto es un hombre asegurado.' },
    { id: 'sg_calendario', tipo: 'decorado', nombre: 'Calendario', texto: 'Un naufragio distinto cada mes. Junio trae tres muertos y una balsa. Qué manera de vender.' }
  ]
},
{
  id: 'albergue', nombre: 'Albergue de San Telmo', edificio: 'Albergue',
  descripcion: 'Botas en fila, olor a sopa. En la mesa larga hay un plato tapado con otro. Alguien espera a alguien.',
  arte: 'Comedor de un albergue de peregrinos en un antiguo hospital de piedra, chimenea encendida, luz cálida y ventana con lluvia. CENTRO, primer plano: mesa larga de madera con un plato tapado con otro plato y una cuchara. IZQUIERDA: hilera de taquillas metálicas viejas; la séptima, entreabierta. FONDO CENTRO: tablón de corcho con papeles y, en medio, un anuncio escrito a mano, sin texto legible. DERECHA: chimenea y, delante, una fila de botas secándose. ABAJO IZQUIERDA: rueda de afilar portátil de afilador, con pedal. BORDE DERECHO: arco a la plaza (salida). Dejar libre el CENTRO-DERECHA, junto a la mesa (ahí va la hospitalera).',
  ambiente: ['vela', 'lluvia'], visibleSi: 'objetos',
  elementos: [
    { id: 'ab_salida', tipo: 'salida', nombre: 'Salir a la plaza', destino: 'pueblo', si: null },
    { id: 'ab_cova', tipo: 'persona', nombre: 'Cova, la hospitalera', persona: 'cova', si: null },
    { id: 'ab_taquilla', tipo: 'pista', nombre: 'Taquilla número 7', pista: 'taquilla', si: null },
    { id: 'ab_tablon', tipo: 'pista', nombre: 'Tablón de anuncios', pista: 'anuncio', si: null },
    { id: 'ab_plato', tipo: 'decorado', nombre: 'Plato tapado', texto: 'Lentejas. Frías desde ayer. No seré yo quien le diga a esta mujer que ya puede retirarlo.' },
    { id: 'ab_rueda', tipo: 'decorado', nombre: 'Rueda de afilar', texto: 'La rueda de un afilador, limpia y engrasada. Se deja en casa lo que uno piensa volver a usar.' },
    { id: 'ab_botas', tipo: 'decorado', nombre: 'Botas', texto: 'Diez pares de botas y ochocientos kilómetros. Hay pruebas que hablan. Estas, además, huelen.' }
  ]
},
{
  id: 'peluqueria', nombre: 'Peluquería Lorena', edificio: 'Vega de Ribón',
  descripcion: 'A sesenta kilómetros nadie sabe nada del incendio. Una mujer canta mientras barre. Lleva anillo nuevo.',
  arte: 'Peluquería de barrio coqueta y luminosa, azulejo rosa viejo, bombillas cálidas alrededor de un espejo grande. CENTRO: sillón de peluquería frente al espejo. FONDO DERECHA: perchero con un abrigo de hombre mojado y, en el suelo detrás, un maletín metálico grande de muestrario. FONDO IZQUIERDA: escalera con cortina de cuentas que sube a la vivienda. IZQUIERDA: secadores de pie antiguos en fila. PARED: vestido de novia dentro de una funda transparente, colgado. BORDE DERECHO: puerta de cristal a la calle, con un autobús fuera (salida). Dejar libre el CENTRO-IZQUIERDA (ahí va la peluquera).',
  ambiente: ['lampara', 'lluvia'], visibleSi: 'matriz_bus suplemento',
  figurantes: [
    { id: 'fig_rulos', nombre: 'Clienta con rulos', arte: 'Señora de setenta años sentada bajo el secador, con rulos, bata rosa y una revista, encantada con la visita.', textos: ['Habla más alto, hija, que estoy dentro del secador.', 'Aquí se viene a peinarse y a enterarse. Y peinada ya estoy.', '¿Policía? Lorena, súbeme el volumen. Digo… bájame el aire.'] }
  ],
  elementos: [
    { id: 'pe_salida', tipo: 'salida', nombre: 'Autobús de vuelta', destino: 'gasolinera', si: null },
    { id: 'pe_lorena', tipo: 'persona', nombre: 'Lorena Vidal', persona: 'lorena', si: null },
    { id: 'pe_maletin', tipo: 'pista', nombre: 'Maletín metálico', pista: 'muestrario', si: 'ramiro_vivo', bloqueado: 'Un maletín metálico, de hombre, detrás del perchero. Antes de abrirlo, quiero saber de quién es.' },
    { id: 'pe_vestido', tipo: 'decorado', nombre: 'Vestido de novia', texto: 'Con la etiqueta puesta. Ojalá admitan devoluciones.' },
    { id: 'pe_secadores', tipo: 'decorado', nombre: 'Secadores', texto: 'Tres secadores en fila. Aquí se han confesado más cosas que en mi sala de interrogatorios.' },
    { id: 'pe_espejo', tipo: 'decorado', nombre: 'Espejo', texto: 'Con estas bombillas, hasta yo parezco descansada.' }
  ]
},
{
  id: 'comisaria', nombre: 'Sala de interrogatorios', edificio: 'Comisaría',
  descripcion: 'La silla está vacía. En este caso, lo que me falta no son sospechosos: es saber de qué sospecho.',
  arte: 'YA EXISTE: img/l_comisaria.jpg (caso 1). El archivador verde de abajo a la derecha es la zona de la pista «co_archivador». El interrogado va sentado detrás de la mesa, como en el caso 1.',
  ambiente: ['lampara', 'panoramica'], visibleSi: null,
  elementos: [
    { id: 'co_salida', tipo: 'salida', nombre: 'Volver a Puerto Ortiga', destino: 'pueblo', si: null },
    { id: 'co_puerta_lab', tipo: 'salida', nombre: 'Laboratorio', destino: 'laboratorio', si: null },
    { id: 'co_archivador', tipo: 'pista', nombre: 'Archivador', pista: 'registro_llamadas', si: null },
    { id: 'co_ramiro', tipo: 'persona', nombre: 'Ramiro Costales', persona: 'ramiro', si: 'ramiro_vivo' },
    { id: 'co_grabadora', tipo: 'decorado', nombre: 'Grabadora', texto: 'Dos bobinas y mucha paciencia. Ha oído de todo. Y nunca le ha cambiado la cara.' },
    { id: 'co_espejo', tipo: 'decorado', nombre: 'Espejo', texto: 'Hoy, al otro lado, no hay nadie. Lo sé porque no se oyen las pipas.' },
    { id: 'co_cafe', tipo: 'decorado', nombre: 'Máquina de café', texto: 'Han puesto un cartel: «Averiada». El café sabe igual.' }
  ]
},
{
  id: 'laboratorio', nombre: 'Laboratorio', edificio: 'Comisaría',
  descripcion: 'Inés no se ha acostado. Lo sé porque ha etiquetado también el termo.',
  arte: 'YA EXISTE: img/l_laboratorio.jpg (caso 1). Las cajas y bolsas de pruebas de la estantería del fondo son la zona de la pista «la_objetos».',
  ambiente: ['neon', 'lampara'], visibleSi: null,
  elementos: [
    { id: 'la_salida', tipo: 'salida', nombre: 'Sala de interrogatorios', destino: 'comisaria', si: null },
    { id: 'la_informe', tipo: 'pista', nombre: 'Informe forense', pista: 'informe_forense', si: null },
    { id: 'la_objetos', tipo: 'pista', nombre: 'Bolsa de efectos personales', pista: 'objetos', si: 'cadaver_otro', bloqueado: '«En limpieza. NO TOCAR. Tú tampoco». Lo que llevaba encima el muerto. Inés lo suelta cuando sepa de quién es.' },
    { id: 'la_ines', tipo: 'persona', nombre: 'Inés Quiroga', persona: 'tecnica', si: null },
    { id: 'la_microscopio', tipo: 'decorado', nombre: 'Microscopio', texto: 'Ramón, el microscopio, tiene funda nueva. De ganchillo. Prefiero no saber quién la ha hecho.' },
    { id: 'la_tablero', tipo: 'decorado', nombre: 'Tablero', texto: 'El hilo rojo une seis fotos que no son de este caso. «Es que no me quedaban de este», dice Inés.' },
    { id: 'la_planta', tipo: 'decorado', nombre: 'Planta', texto: 'Ha echado tres hojas nuevas. El misterio de quién la riega sigue abierto.' }
  ]
}
];

/* ───────────────────────── PISTAS ───────────────────────── */
const PISTAS = [
{ id: 'reguero', nombre: 'Lengua negra', clave: false,
  descripcion: 'De la mancha del coche sale una raya quemada, estrecha y recta, de cinco metros, hasta la cuneta. Un coche que arde no dibuja rayas.',
  arte: 'Primer plano de asfalto mojado con una franja quemada, estrecha y recta, que sale de una gran mancha negra hacia la hierba; una regla de medir al lado.',
  analisis: { tipo: 'informe', revela: ['gasolina_sola'],
    informe: 'Es un reguero de gasolina, vertido adrede como una mecha: se enciende por una punta y uno mira desde lejos. Gasolina normal, de surtidor, sin aceite ni mezcla ninguna. Cada gasolina tiene su firma; guarda esta, que te hará falta. — Inés Quiroga' },
  datos: null },
{ id: 'tacon', nombre: 'Tacón rojo', clave: false,
  descripcion: 'Un tacón de zapato de fiesta, rojo, a dos pasos de la mancha. Alguna mujer estuvo en este coche. La cuestión es cuándo.',
  arte: 'Tacón suelto de zapato de fiesta de charol rojo sobre gravilla mojada, con restos de pegamento seco y un clavito.',
  analisis: { tipo: 'informe', revela: ['tacon_viejo'],
    informe: 'Hace juego con unos zapatos de Begoña Sautu. Pero el pegamento está reseco y tiene pegada pelusa de alfombrilla: llevaba días suelto dentro del coche. Caería al abrirse una puerta. Dice de quién es, no que ella estuviera anoche. — Inés Quiroga' },
  datos: null },
{ id: 'petaca', nombre: 'Petaca', clave: true, situa: true,
  descripcion: 'Una petaca de acero en la cuneta, justo donde termina la raya quemada. Vacía. Quien la soltó estaba fuera del coche.',
  arte: 'Petaca de acero abollada entre hierba alta y mojada, con el tapón colgando de su cadenita.',
  analisis: { tipo: 'huella', correcto: 'ramiro', titulo: 'La petaca', revela: ['petaca_sedante'],
    previo: 'Hay dos juegos de huellas. Uno, sin ficha: no sabemos de quién es. El otro es bueno y está entero. Compáralo con los que tengo de la familia y del taller.',
    informe: 'Las huellas buenas son de Ramiro Costales, el dueño del coche. En el cuello hay otras, sin ficha. Dentro queda orujo… y somnífero, el mismo que se vende para dormir. Mucho somnífero. Quien bebió de aquí no se despertó con el fuego. — Inés Quiroga' },
  datos: null },
{ id: 'cuaderno_faro', nombre: 'Cuaderno de guardia', clave: false, da: ['coche_blanco', 'coche_para', 'fuego', 'linterna'],
  descripcion: 'Nadie le pide ya que apunte nada, y el farero lo apunta todo. Un coche estuvo parado veintidós minutos antes de arder.',
  arte: 'Gran cuaderno de guardia de tapas azules abierto junto a unos prismáticos y una lámpara de latón; letra apretada ilegible.',
  analisis: null,
  datos: [['23:31', 'Coche pequeño, blanco. Llega al faro, da la vuelta y se va'], ['00:20', 'Coche se para en la curva. Apaga las luces'], ['00:42', 'Fuego. De golpe, y desde el suelo'], ['00:49', 'Una linterna baja hacia la carretera'], ['Viento', 'Flojo, del noroeste']] },
{ id: 'racor', nombre: 'Racor aflojado', clave: false,
  descripcion: 'La tuerca que une la tubería de gasolina con el motor está abierta una vuelta entera. Por ahí goteó gasolina hasta el final.',
  arte: 'Primer plano de una tuerca de latón ennegrecida en una tubería de cobre de un motor antiguo, floja, con marcas brillantes de mordisco en las caras.',
  analisis: { tipo: 'informe', revela: ['racor_adrede'],
    informe: 'No se aflojó sola: tiene marcas recientes de una llave ajustable, de las que llaman inglesas, con la mordaza mellada. Resbaló dos veces. Y la mella deja siempre la misma raya: si me traes la llave, te digo si es esa. — Inés Quiroga' },
  datos: null },
{ id: 'cuentakm', nombre: 'Cuentakilómetros', clave: false,
  descripcion: 'Los números van en tambores de metal y han aguantado el fuego. Un coche siempre recuerda cuánto ha andado.',
  arte: 'Salpicadero metálico ennegrecido de un coche de los ochenta, con el cuentakilómetros de tambor limpiado con un paño y las cifras a la vista.',
  analisis: null,
  datos: [['Marca', '187.433 km'], ['Luces', 'Mando en apagado'], ['Freno de mano', 'Echado'], ['Contacto', 'Quitado. La llave no aparece']] },
{ id: 'informe_forense', nombre: 'Informe forense', clave: false,
  descripcion: 'El hombre del coche respiraba cuando empezó el fuego, pero estaba profundamente dormido. No se enteró de nada. Falta ponerle nombre.',
  arte: 'Carpeta de informe forense color crema, abierta, con un dibujo esquemático de un coche visto desde arriba y una lupa; sin texto legible.',
  analisis: null,
  datos: [['Varón', 'De 40 a 50 años, alto'], ['Causa', 'Humo. Dormido con somnífero'], ['Asiento', 'El del copiloto'], ['Identidad', 'SIN CONFIRMAR. Se supone R. Costales'], ['Pide', 'La ficha del dentista, para comparar'], ['Firma', 'Inés Quiroga']] },
{ id: 'poliza', nombre: 'Póliza de vida', clave: false, da: ['poliza_begona'],
  descripcion: 'Un seguro de vida de Ramiro, escondido bajo los manteles. Firmado hace once semanas. Si muere en accidente, pagan el doble.',
  arte: 'Póliza de seguro doblada en un cajón de aparador entre manteles bordados; sello en relieve, sin texto legible.',
  analisis: null,
  datos: [['Asegurado', 'Ramiro Costales'], ['Fecha', '3 de abril'], ['Por accidente', '300.000 €'], ['Cobra', 'Begoña Sautu, esposa'], ['Corredor', 'C. Bueno, Plaza del Puerto']] },
{ id: 'foto_boda', nombre: 'Foto de la boda', clave: false, da: ['tacon_antes'],
  descripcion: 'La boda de una prima, el sábado pasado. Ramiro sonríe en primera fila. Begoña va descalza, con los zapatos rojos en la mano. A uno le falta el tacón.',
  arte: 'Fotografía enmarcada de un grupo en una boda: en primera fila, un hombre alto, moreno y sonriente con traje gris, y una mujer de pelo corto cobrizo, descalza, con unos zapatos rojos en la mano; a un zapato le falta el tacón.',
  analisis: null,
  datos: [['Fecha', 'Sábado, 17 de junio'], ['Delante', 'Ramiro y Begoña'], ['Detalle', 'Zapato rojo sin tacón, seis días antes del fuego']] },
{ id: 'ficha_dental', nombre: 'Ficha del dentista', clave: false,
  descripcion: 'La radiografía de la boca de Ramiro, de hace un año. Los dientes resisten lo que no resiste casi nada. Son el mejor carné de identidad.',
  arte: 'Radiografía dental panorámica dentro de un sobre de clínica, mirada a contraluz frente a una lámpara; sin texto legible.',
  analisis: { tipo: 'informe', titulo: 'Los dientes no engañan', revela: ['cadaver_otro'],
    informe: 'Siéntate. Ramiro tiene dos empastes, un puente y le faltan las muelas del juicio. El hombre del coche tiene las cuatro, y ni un empaste en su vida. Lo he mirado tres veces. De la Peña: el muerto no es Ramiro Costales. — Inés Quiroga' },
  datos: null },
{ id: 'objetos', nombre: 'Efectos del muerto', clave: false,
  descripcion: 'Lo que llevaba encima el desconocido. Una concha de peregrino, de metal, y una chapa con un número. Poca cosa para toda una vida.',
  arte: 'Dos objetos sobre una bandeja de laboratorio: una concha de peregrino de metal ennegrecida y una chapa redonda de taquilla con un número siete.',
  analisis: null,
  datos: [['Concha', 'De metal. Las dan en el albergue de San Telmo'], ['Chapa', 'Número 7, de taquilla'], ['Cartera', 'No llevaba']] },
{ id: 'libro_caja', nombre: 'Libro de caja', clave: true, da: ['desfalco'],
  descripcion: 'De la tienda han salido cuarenta y ocho mil euros en cuatro meses. Siempre con las mismas iniciales. A Gonzalo se le ha roto la punta del lápiz.',
  arte: 'Libro de caja grande abierto en un mostrador de madera, con cifras rodeadas a lápiz con rabia y un lápiz partido; sin texto legible.',
  analisis: null,
  datos: [['Marzo', '9.000 € — R. C.'], ['Abril', '14.000 € — R. C.'], ['Mayo', '25.000 € — R. C.'], ['Saldo', 'Para pagar dos nóminas más'], ['A lápiz', '«¡Hablar con él HOY!» — 23 de junio']] },
{ id: 'registro_alarma', nombre: 'Alarma de la tienda', clave: false, da: ['gonzalo_oficina'],
  descripcion: 'La alarma de la tienda guarda quién la apaga y cuándo. Anoche, en plena verbena, alguien estuvo aquí dentro casi una hora.',
  arte: 'Panel de alarma blanco junto a una puerta de tienda antigua, entre cabos y faroles; pantallita encendida sin texto legible.',
  analisis: null,
  datos: [['20:10', 'Conectada'], ['00:12', 'Apagada — código de G. Sautu'], ['00:40', 'Movimiento en la oficina'], ['01:05', 'Conectada — código de G. Sautu'], ['A la curva', '9 km por carretera']] },
{ id: 'bidon', nombre: 'Bidón de Gonzalo', clave: false,
  descripcion: 'Un bidón rojo de diez litros en la barca de los Sautu. Queda la mitad. Un hombre furioso, una gasolinera y un bidón: suena fatal.',
  arte: 'Bidón rojo de plástico de gasolina dentro de una barca de madera varada, junto a un motor fueraborda; sin etiquetas legibles.',
  analisis: { tipo: 'informe', revela: ['bidon_mezcla'],
    informe: 'Esto no es gasolina a secas: lleva aceite, la mezcla de los motores de barca. En la curva no había ni gota de aceite. La gasolina del reguero no salió de este bidón. Lo siento por la teoría, era muy bonita. — Inés Quiroga' },
  datos: null },
{ id: 'foto_hoguera', nombre: 'Fotos de la verbena', clave: false, da: ['gonzalo_foto'],
  descripcion: 'La cámara de Nel. Gonzalo sale en todas las fotos, muy serio, hasta las doce menos cuarto. Después, su sitio está vacío.',
  arte: 'Pantalla de una cámara digital con la foto de una gran hoguera en la playa de noche, gente bailando y un hueco vacío en un tronco.',
  analisis: null,
  datos: [['23:45', 'Gonzalo, sentado en un tronco'], ['00:15', 'El tronco, vacío'], ['00:50', 'El tronco, vacío. Al fondo, un resplandor junto al faro'], ['01:20', 'Gonzalo otra vez, mojado']] },
{ id: 'camara', nombre: 'Cámara de la gasolinera', clave: true, situa: true, da: ['repostaje'],
  descripcion: 'El coche de Ramiro, anoche. Llena el depósito hasta arriba y paga él. En el asiento de al lado hay un hombre con gorra.',
  arte: 'Monitor de seguridad en blanco y negro: un utilitario francés de los ochenta en un surtidor de noche, un hombre alto pagando y la silueta de un pasajero con gorra.',
  analisis: null,
  datos: [['Hora', '23 de junio, 22:15'], ['Conductor', 'Ramiro Costales'], ['Pasajero', 'Hombre con gorra. No se le ve la cara'], ['Compra', 'Depósito lleno y un botellín de orujo'], ['A la curva', '4 km']] },
{ id: 'tique_bidon', nombre: 'Tique de un bidón', clave: false, da: ['bidon_compra'],
  descripcion: 'Diez litros de gasolina en bidón, la misma noche del incendio. Pagó con tarjeta el cuñado de Ramiro.',
  arte: 'Tique de gasolinera clavado en un pincho metálico sobre un mostrador, con otros papelitos; sin texto legible.',
  analisis: null,
  datos: [['Hora', '23 de junio, 21:40'], ['Compra', '10 litros, en bidón'], ['Tarjeta', 'G. Sautu'], ['También', 'Un bote de aceite para fueraborda']] },
{ id: 'matriz_bus', nombre: 'Billete de autobús', clave: true, da: ['billete', 'bus_sale'],
  descripcion: 'La copia de un billete, solo de ida. La máquina hace una foto pequeña al comprador: se ve de espaldas, con un maletín metálico.',
  arte: 'Resguardo de billete de autobús saliendo de una máquina metálica, con una foto borrosa de un hombre alto de espaldas que lleva un maletín metálico; sin texto legible.',
  analisis: null,
  datos: [['Comprado', '24 de junio, 05:52'], ['Pago', 'En monedas'], ['Destino', 'Vega de Ribón. Solo ida'], ['Salida', '06:05'], ['Foto', 'Hombre alto, de espaldas, con maletín metálico']] },
{ id: 'factura', nombre: 'Factura del taller', clave: false, da: ['coche_taller'],
  descripcion: 'El coche de Ramiro estuvo en el taller la misma tarde. Y Fermín tocó justo la tubería de la gasolina. Fíjate en los kilómetros.',
  arte: 'Talonario de facturas de taller con una huella de grasa en la esquina, bajo la luz de un flexo; sin texto legible.',
  analisis: null,
  datos: [['Entrega', '23 de junio, 17:10'], ['Trabajo', 'Tubería de gasolina: apretar racor'], ['Kilómetros', '187.402'], ['Debe', '2.300 € de otras veces'], ['Nota', '«Este no sale más de aquí sin pagar»']] },
{ id: 'llave_taller', nombre: 'Llaves del taller', clave: false,
  descripcion: 'Todas fijas, cada una con su medida y su silueta pintada en la pared. No falta ninguna. Una llave fija encaja justa: no resbala ni muerde.',
  arte: 'Panel de taller con llaves fijas colgadas en orden de tamaño, cada una sobre su silueta pintada, bajo luz naranja.',
  analisis: null,
  datos: [['Tipo', 'Fijas, de boca exacta'], ['La del racor', 'Del 14. Sin mellas'], ['Llaves inglesas', 'Ninguna']] },
{ id: 'registro_llamadas', nombre: 'Listado de llamadas', clave: false, da: ['movil_apagado', 'begona_llama', 'fermin_radio'],
  descripcion: 'Lo que ha mandado la compañía de teléfonos. Un teléfono fijo no puede estar en dos sitios. Quien habla por él, tampoco.',
  arte: 'Listado de llamadas en papel continuo con líneas subrayadas en amarillo, asomando de un cajón de archivador gris; sin texto legible.',
  analisis: null,
  datos: [['Móvil de Ramiro', 'Apagado desde las 21:05'], ['Fijo de Begoña', 'De 00:21 a 01:08, con su hermana de Oviedo'], ['Fijo del taller', 'De 00:31 a 00:58, con una emisora de radio'], ['Móvil de Ramiro, en junio', '41 llamadas a Vega de Ribón']] },
{ id: 'suplemento', nombre: 'Cambio de beneficiaria', clave: true, da: ['beneficiaria_lorena'],
  descripcion: 'Tres semanas antes del incendio, Ramiro cambió el seguro sin decírselo a su mujer. Si él muere, ya no cobra Begoña. Cobra otra.',
  arte: 'Hoja de suplemento de póliza con un sello de tinta húmedo y una pluma estilográfica, dentro de un cajón de archivador; sin texto legible.',
  analisis: null,
  datos: [['Fecha', '2 de junio'], ['Cobraba', 'Begoña Sautu'], ['Cobra ahora', 'Lorena Vidal, «prometida»'], ['Domicilio', 'Vega de Ribón'], ['Firma', 'Ramiro Costales'], ['Nota', '«No avisar en casa»']] },
{ id: 'taquilla', nombre: 'Taquilla número 7', clave: false, da: ['anselmo_identidad'],
  descripcion: 'La chapa del muerto abre esta taquilla. Dentro, una muda planchada, un silbato de afilador y un carné. Ya tiene nombre.',
  arte: 'Taquilla metálica abierta con una camisa bien doblada, un silbato de afilador (chiflo) y un carné con la foto de un hombre de cara amable; sin texto legible.',
  analisis: null,
  datos: [['Nombre', 'Anselmo Ruda'], ['Edad', '47 años'], ['Oficio', 'Afilador y temporero'], ['Familia', 'Casilla en blanco'], ['Dentro', 'La muda de los domingos']] },
{ id: 'anuncio', nombre: 'Anuncio del tablón', clave: true,
  descripcion: 'Un trabajo estupendo para alguien que no le importe a nadie. No pide experiencia. Pide edad, altura y que no haya familia.',
  arte: 'Anuncio escrito a mano en mayúsculas, clavado con chincheta en un corcho entre conchas y horarios; tiras recortadas abajo, sin texto legible.',
  analisis: { tipo: 'informe', revela: ['letra_ramiro'],
    informe: 'Mayúsculas de imprenta, para disimular. Pero cada uno hace la R y el 3 a su manera. Las he comparado con los pedidos que rellenaba Ramiro Costales en la tienda: la misma mano. Y la tinta tiene unos diez días. Esto se pensó despacio. — Inés Quiroga' },
  datos: [['Se busca', 'Hombre solo, sin familia'], ['Edad y talla', 'De 40 a 50 años, alto'], ['Ofrece', 'Trabajo fijo en León, casa incluida'], ['Cita', 'Día 23, 21:30, en el cruce'], ['Aviso', '«No comentarlo»']] },
{ id: 'muestrario', nombre: 'Muestrario de viajante', clave: true, situa: true,
  descripcion: 'El maletín de muestras de Ramiro. Veinte herramientas, cada una en su hueco. Diecinueve brillan. La llave inglesa está negra y huele a gasolina.',
  arte: 'Maletín metálico abierto con herramientas relucientes encajadas en huecos de espuma; una llave inglesa tiznada, con una mella en la mordaza.',
  analisis: { tipo: 'informe', revela: ['muestrario_llave'],
    informe: 'La mordaza de esta llave tiene una mella. He hecho una marca de prueba en latón y la he puesto junto a la del racor: raya con raya, como dos mitades de un billete. Con esta llave aflojaron la tubería. Huellas: solo las de Ramiro Costales. — Inés Quiroga' },
  datos: null }
];

/* ───────────────────────── PERSONAS ───────────────────────── */
const PERSONAS = [
{ id: 'begona', nombre: 'Begoña Sautu', rol: 'Esposa de Ramiro', edad: 46, sospechoso: true, retrato: 'begona',
  arte: 'Mujer de 46 años, delgada, pelo corto cobrizo peinado con prisa, ojos claros con ojeras, jersey de punto azul marino y pantalón oscuro, un pendiente sí y otro no; brazos cruzados, gesto irónico que tapa el cansancio.' },
{ id: 'gonzalo', nombre: 'Gonzalo Sautu', rol: 'Cuñado y socio', edad: 52, sospechoso: true, retrato: 'gonzalo',
  arte: 'Hombre de 52 años, grande y ancho, barba rojiza canosa, manos enormes, jersey marinero de cuello vuelto crema con una mancha de hollín, lápiz partido en la oreja; cara de haber dormido mal y de querer gritar.' },
{ id: 'fermin', nombre: 'Fermín Arce', rol: 'Mecánico', edad: 58, sospechoso: true, retrato: 'fermin',
  arte: 'Hombre de 58 años, bajo y fibroso, pelo gris cortísimo, bigotillo fino de galán antiguo, mono azul con manchas de grasa y un trapo en el bolsillo, gafas de cerca colgadas al cuello; ceño desconfiado.' },
{ id: 'lorena', nombre: 'Lorena Vidal', rol: 'Peluquera de Vega de Ribón', edad: 38, sospechoso: true, sospechosoSi: 'lorena_ramon', retrato: 'lorena',
  arte: 'Mujer de 38 años, melena rubia miel muy cuidada, bata rosa palo de peluquería con tijeras en el bolsillo, anillo nuevo que luce sin querer, labios coral; sonrisa abierta, ojos chispeantes.' },
{ id: 'ramiro', nombre: 'Ramiro Costales', rol: 'Viajante de herramientas y dueño del coche', edad: 45, sospechoso: true, sospechosoSi: 'ramiro_vivo', retrato: 'ramiro',
  arte: 'Hombre de 45 años, alto, moreno, bien afeitado, pelo engominado con las puntas de un lado chamuscadas, traje gris arrugado sin corbata, camisa blanca; sonrisa de vendedor que no llega a los ojos. Es el mismo hombre de la foto de la boda.' },
{ id: 'anselmo', nombre: 'Anselmo Ruda', rol: 'Afilador', edad: 47, sospechoso: false, retrato: 'anselmo',
  arte: 'Foto de carné: hombre de 47 años, alto, delgado, moreno, cara curtida y amable, gorra de paño en la mano, camisa abotonada hasta arriba; sonrisa tímida.' },
{ id: 'olaya', nombre: 'Cabo Olaya Prendes', corto: 'Olaya', rol: 'Investigadora de incendios', edad: 39, sospechoso: false, retrato: 'olaya',
  arte: 'Mujer de 39 años, fuerte, trenza castaña oscura, chaquetón de bombera azul con franjas reflectantes sin letras, cara tiznada en una mejilla, linterna frontal en la frente; mirada tranquila y atenta.' },
{ id: 'evaristo', nombre: 'Don Evaristo Quindós', rol: 'Último farero de Punta Ortiga', edad: 74, sospechoso: false, retrato: 'evaristo',
  arte: 'Hombre de 74 años, enjuto, barba blanca corta, gorra marinera azul gastada, chaquetón de paño con botones de ancla, pipa apagada en la mano; ojos claros de mirar lejos.' },
{ id: 'nel', nombre: 'Nel Cueto', rol: 'Surfista y fotógrafo de la verbena', edad: 20, sospechoso: false, retrato: 'nel',
  arte: 'Chico de 20 años, melena rubia revuelta por el salitre, sudadera verde con capucha sobre neopreno a medio quitar, pulseras de hilo, pies descalzos con arena; cara de sueño y buena voluntad.' },
{ id: 'yoli', nombre: 'Yoli Prado', rol: 'Turno de noche de la gasolinera', edad: 34, sospechoso: false, retrato: 'yoli',
  arte: 'Mujer de 34 años, pelo negro con mechón azul recogido con un bolígrafo, chaleco rojo de gasolinera sin letras, uñas pintadas de colores distintos, novela romántica gastada en la mano; mirada de quien ya lo ha visto todo.' },
{ id: 'casimiro', nombre: 'Casimiro Bueno', rol: 'Corredor de seguros', edad: 63, sospechoso: false, retrato: 'casimiro',
  arte: 'Hombre de 63 años, menudo, calvo con dos mechones laterales muy peinados, gafas de media luna, traje marrón con chaleco, tirantes Y cinturón; manos juntas, expresión de leve alarma permanente.' },
{ id: 'cova', nombre: 'Cova Llames', rol: 'Hospitalera del albergue', edad: 67, sospechoso: false, retrato: 'cova',
  arte: 'Mujer de 67 años, recia, moño blanco, delantal de cuadros sobre chaqueta de lana granate, mangas remangadas, paño de cocina al hombro, concha de peregrino colgada al cuello; cara ancha y bondadosa.' },
{ id: 'tecnica', nombre: 'Inés Quiroga', rol: 'Técnica forense', edad: 41, sospechoso: false, retrato: 'tecnica',
  arte: 'YA EXISTE: img/r_tecnica.jpg y sprite tecnica del caso 1.' }
];

/* ───────────────────────── VIÑETAS DEL FINAL ───────────────────────── */
const VINETAS = {
  final1: 'Noche. Comedor de albergue con chimenea. Un hombre alto y engominado de traje gris, de espaldas en primer plano, clava un papel en un tablón de corcho; al fondo, en la mesa, un afilador de gorra come sopa sin mirarlo. Tono inquietante y tranquilo.',
  final2: 'Noche en una gasolinera iluminada. Utilitario francés de los ochenta en el surtidor; el hombre del traje gris paga sonriente en la ventanilla y, dentro del coche, la silueta del hombre con gorra que se deja llevar. Farolillos de San Juan a lo lejos.',
  final3: 'Noche cerrada en una curva sobre el mar. El hombre del traje gris, de espaldas, de pie en la cuneta con una petaca en la mano, mira una raya de fuego fina que corre por el suelo hacia un coche aparcado a oscuras. En lo alto, el haz del faro. No se ve a nadie dentro del coche.',
  final4: 'Amanecer lluvioso. Autobús de línea visto desde fuera; en una ventanilla, el hombre del traje gris con un maletín metálico en las rodillas sonríe a su propio reflejo. Al fondo, el faro se apaga y sube un hilo de humo.'
};

/* ───────────────────────── HECHOS ───────────────────────── */
/* hora = tarde y noche del 23 al 24 de junio; `orden` para la salida del autobús (después de la madrugada) */
const HECHOS = [
  { id: 'coche_taller', hora: '17:10', texto: 'Fermín entrega el coche a Ramiro, con la tubería recién apretada.' },
  { id: 'bronca', hora: '19:30', texto: 'Gonzalo y Ramiro discuten a gritos en la tienda por el dinero.' },
  { id: 'movil_apagado', hora: '21:05', texto: 'Ramiro apaga el móvil. No vuelve a encenderlo.' },
  { id: 'anselmo_sale', hora: '21:30', texto: 'Anselmo sale del albergue hacia el cruce: alguien le ha ofrecido trabajo.' },
  { id: 'bidon_compra', hora: '21:40', texto: 'Gonzalo compra diez litros de gasolina en un bidón.' },
  { id: 'repostaje', hora: '22:15', texto: 'Ramiro llena el depósito en la gasolinera. Lleva a un hombre con gorra.' },
  { id: 'coche_blanco', hora: '23:31', texto: 'Un coche blanco llega al faro, da la vuelta y se va.' },
  { id: 'gonzalo_foto', hora: '23:45', texto: 'Última foto de Gonzalo en la verbena. No vuelve a salir hasta la 01:20.' },
  { id: 'gonzalo_oficina', hora: '00:12', texto: 'Alguien entra en la tienda con el código de Gonzalo. Sale a la 01:05.' },
  { id: 'coche_para', hora: '00:20', texto: 'Un coche se para en la curva y apaga las luces.' },
  { id: 'begona_llama', hora: '00:21', texto: 'Desde el fijo de Begoña llaman a su hermana. Hablan hasta la 01:08.' },
  { id: 'fermin_radio', hora: '00:31', texto: 'Desde el fijo del taller llaman a una emisora de radio. Cuelgan a las 00:58.' },
  { id: 'fuego', hora: '00:42', texto: 'El coche arde de golpe, desde el suelo.' },
  { id: 'linterna', hora: '00:49', texto: 'Una linterna se aleja de la curva, andando, hacia la carretera.' },
  { id: 'nel_hombre', hora: '01:05', texto: 'Nel se cruza con un hombre con maletín: «Vaya hoguera tienen montada ahí arriba».' },
  { id: 'grua_llega', hora: '01:20', texto: 'La grúa de Fermín llega a la curva antes de que nadie la avise.' },
  { id: 'billete', hora: '05:52', texto: 'Un hombre alto con maletín compra un billete de ida a Vega de Ribón.' },
  { id: 'bus_sale', hora: '06:05', orden: 1805, texto: 'Sale el autobús hacia Vega de Ribón.' },

  { id: 'coche_ramiro', hora: null, texto: 'El coche quemado es de Ramiro Costales. Todos dan por hecho que el muerto es él.' },
  { id: 'olaya_parque', hora: null, texto: 'Los restos del coche están en el parque de bomberos.' },
  { id: 'gasolina_sola', hora: null, texto: 'El fuego se encendió desde fuera, con un reguero de gasolina sin aceite.' },
  { id: 'tacon_viejo', hora: null, texto: 'El tacón es de Begoña, pero llevaba días suelto en el coche.' },
  { id: 'tacon_antes', hora: null, texto: 'El tacón ya estaba roto seis días antes, en una boda.' },
  { id: 'petaca_sedante', hora: null, texto: 'En la petaca había orujo con somnífero. Tiene huellas de Ramiro y de un desconocido.' },
  { id: 'racor_adrede', hora: null, texto: 'Aflojaron la tubería de gasolina con una llave inglesa mellada.' },
  { id: 'racor_alli', hora: null, texto: 'El coche anduvo 31 km después del taller. La tubería se aflojó en la curva, ya parado.' },
  { id: 'cadaver_otro', hora: null, texto: 'El muerto NO es Ramiro Costales.' },
  { id: 'poliza_begona', hora: null, texto: 'Ramiro tenía un seguro de 300.000 €. Begoña guardaba la póliza escondida.' },
  { id: 'desfalco', hora: null, texto: 'Ramiro sacó 48.000 € de la tienda en cuatro meses.' },
  { id: 'bidon_mezcla', hora: null, texto: 'El bidón de Gonzalo lleva mezcla con aceite: no es la gasolina del incendio.' },
  { id: 'casimiro_abre', hora: null, texto: 'Casimiro abre su archivador: hay un cambio en la póliza.' },
  { id: 'beneficiaria_lorena', hora: null, texto: 'Ramiro cambió el seguro el 2 de junio: cobraría Lorena Vidal, de Vega de Ribón.' },
  { id: 'begona_dice_casa', hora: null, texto: 'Begoña declara que no salió de casa en toda la noche.' },
  { id: 'begona_verdad', hora: null, texto: 'Begoña admite que subió al faro a buscar a Ramiro. No lo encontró y volvió a casa.' },
  { id: 'begona_otra', hora: null, texto: 'Begoña sospechaba que Ramiro tenía otra mujer.' },
  { id: 'begona_pastillas', hora: null, texto: 'A Begoña le desapareció un blíster de somníferos hace unas dos semanas.' },
  { id: 'gonzalo_dice_playa', hora: null, texto: 'Gonzalo declara que no se movió de la hoguera de la playa.' },
  { id: 'gonzalo_verdad', hora: null, texto: 'Gonzalo admite que fue a la tienda a copiar las cuentas para denunciar a Ramiro.' },
  { id: 'fermin_dice_cama', hora: null, texto: 'Fermín declara que dormía cuando lo avisaron del incendio.' },
  { id: 'fermin_verdad', hora: null, texto: 'Fermín escucha la emisora de emergencias para llegar el primero con la grúa.' },
  { id: 'fermin_racor', hora: null, texto: 'Fermín jura que dejó la tubería bien apretada, con su llave fija del 14.' },
  { id: 'evaristo_silencio', hora: null, texto: 'El farero no oyó ni frenazo ni golpe. Y el coche paró con las luces apagadas.' },
  { id: 'yoli_pasajero', hora: null, texto: 'El pasajero le dijo a Yoli que se iba a León, a un trabajo con casa.' },
  { id: 'nel_reconoce', hora: null, texto: 'Nel reconoce en la foto de la boda al hombre de la hoguera: es Ramiro.' },
  { id: 'anselmo_identidad', hora: null, texto: 'El muerto es Anselmo Ruda, afilador, huésped del albergue.' },
  { id: 'anselmo_trabajo', hora: null, texto: 'Un hombre bien vestido le prometió a Anselmo un trabajo en León.' },
  { id: 'letra_ramiro', hora: null, texto: 'El anuncio del tablón lo escribió Ramiro, diez días antes.' },
  { id: 'lorena_ramon', hora: null, texto: 'El prometido de Lorena, «Ramón», ha llegado esta mañana en autobús.' },
  { id: 'ramiro_vivo', hora: null, texto: 'Ramón es Ramiro. Está vivo. Lo han llevado a comisaría.' },
  { id: 'muestrario_llave', hora: null, texto: 'La llave inglesa del muestrario de Ramiro aflojó la tubería.' },
  { id: 'version_accidente', hora: null, texto: 'Ramiro dice que fue un accidente: el pasajero encendió un cigarro.' },
  { id: 'ramiro_medianoche', hora: null, texto: 'Ramiro dice que recogió al desconocido a medianoche, por hacerle un favor.' },
  { id: 'ramiro_nadie', hora: null, texto: 'Ramiro dice que corrió a pedir ayuda y no encontró a nadie.' },
  { id: 'ramiro_acusa', hora: null, texto: 'Ramiro asegura que alguien le manipuló el coche para matarlo a él.' },
  { id: 'ramiro_mentira', hora: null, texto: 'Ramiro mintió sobre su pasajero y sobre lo que hizo después.' },
  { id: 'ramiro_derrumbe', hora: null, texto: 'Ante la llave del muestrario, Ramiro se queda sin versiones y pide un abogado.' }
];

/* ───────────────────────── DIÁLOGOS ───────────────────────── */
const DIALOGOS = {
begona: {
  ficha: 'Dueña de la mitad de la tienda y casada con Ramiro desde hace diecinueve años. Dice lo que piensa. Lo que calla, lo esconde en el aparador.',
  coartada: 'Dice que pasó la noche en casa, sola.',
  saludo: [
    'INSP: ¿Begoña Sautu? Soy la inspectora De la Peña. Siento molestarla hoy.',
    'Pase. Y no me diga que lo siente, que hoy lo ha sentido ya medio pueblo. Me han traído once empanadas.',
    'INSP: ¿Puedo sentarme?',
    'En esa silla no. Esa es la suya. Era. No sé ni en qué tiempo hablar.'
  ],
  saludoVuelta: [
    { si: 'ramiro_vivo', lineas: ['Vivo. Está vivo. Y yo he encargado una corona.', 'INSP: A lo mejor admiten el cambio.', '(Se ríe. Luego deja de reírse, de golpe.)'] },
    { si: 'cadaver_otro', lineas: ['Dígame la verdad. ¿Es él o no es él?', 'INSP: El hombre del coche, no.', '(Se sienta en la silla prohibida.) Entonces, ¿a quién he llorado yo?'] },
    ['Usted otra vez. ¿Quiere empanada? Tengo de todas.', 'INSP: Quiero respuestas. Pero no descarto la de bonito.'],
    ['Pase, está abierto. En este pueblo, cerrar es de sospechosos.', 'INSP: Eso me ahorraría mucho trabajo.'],
    ['He fregado el mismo vaso cuatro veces.', 'INSP: Pues déjelo ya, que lo va a gastar.']
  ],
  despedida: [
    { si: 'ramiro_vivo', lineas: ['INSP: Intente dormir.', 'Sin pastillas, que me las robó. Qué detalle, ¿verdad?'] },
    ['INSP: Descanse, Begoña.', 'Cuando me dejen las vecinas. Vienen por turnos.'],
    ['INSP: No se vaya del pueblo.', '¿Y adónde? Si el que viajaba era él.']
  ],
  preguntas: [
    { id: 'be_noche', tema: 'La noche', texto: 'Su coartada', si: null, da: ['begona_dice_casa'],
      respuesta: [
        'INSP: ¿Qué hizo usted anoche?',
        'Cenar. Media cena. Ramiro dijo que vendría a las diez, y a las diez no vino nadie.',
        'INSP: ¿Y después?',
        'Después, nada. Aquí. Toda la noche. No salí ni al balcón.',
        '(Ha dicho «ni al balcón» mirando las llaves del coche.)'
      ],
      variantes: [{ si: 'begona_verdad', da: ['begona_dice_casa'], respuesta: [
        'INSP: Para el informe. ¿Qué me dijo usted al principio?',
        'Que no había salido. Me daba vergüenza. Una mujer hecha y derecha, persiguiendo un coche.',
        'INSP: Se sorprendería de lo corriente que es.'
      ] }],
      repetir: [
        { si: 'begona_verdad', lineas: ['Subí al faro, di la vuelta y volví. Media hora de ridículo. Eso es todo.'] },
        ['En casa. Se lo he dicho. En casa y con dos platos.']
      ] },
    { id: 'be_faro', tema: 'La noche', texto: 'Un coche blanco', si: 'coche_blanco', da: ['begona_verdad', 'begona_otra'],
      respuesta: [
        'INSP: A las 23:31, un coche pequeño y blanco dio la vuelta en el faro. ¿De qué color es el suyo?',
        '…',
        'Blanco. Fui a buscarlo. En el pueblo dicen que las parejas suben al faro, y yo quería verle la cara.',
        'INSP: ¿La cara a quién?',
        'A ella. A la que sea. No había nadie. Antes de las doce estaba otra vez en casa.',
        'INSP: ¿Y por qué me mintió?',
        'Porque una mujer celosa a un kilómetro de un incendio… Póngase en mi lugar.'
      ],
      variantes: [{ si: 'begona_verdad', da: ['begona_verdad', 'begona_otra'], respuesta: [
        'INSP: ¿Vio algún coche por el camino?',
        'Ninguno. Todo el mundo estaba en la playa, saltando hogueras. Yo, en segunda y llorando.'
      ] }],
      repetir: 'Fui, no vi a nadie y volví. Y a las doce y pico llamé a mi hermana para desahogarme.' },
    { id: 'be_ramiro', tema: 'Ramiro', texto: '¿Cómo era Ramiro?', si: null, da: [],
      respuesta: [
        'INSP: Hábleme de su marido.',
        'Encantador. Pregunte, pregunte: encantador con todo el mundo. En casa se le acababa el género.',
        'INSP: Viajaba mucho.',
        'De lunes a viernes, con su maletín. Un maletín que no soltaba ni para comer. A mí me soltó antes.'
      ],
      repetir: 'Encantador. Como un escaparate: por delante, todo luz.' },
    { id: 'be_otra', tema: 'Ramiro', texto: '¿Había otra mujer?', si: 'preg:begona.be_ramiro', da: ['begona_otra'],
      respuesta: [
        'INSP: ¿Cree que había alguien más?',
        'Volvía con el pelo recién cortado. Todas las semanas. Aquí hay un solo barbero, y lleva un mes de baja.',
        'INSP: ¿Se lo dijo a él?',
        'Me contestó que en los hoteles lo hacen gratis. Yo tengo cuarenta y seis años, inspectora, no seis.'
      ],
      repetir: 'Llegaba peinado, inspectora. Hay pruebas que una ve en la almohada.' },
    { id: 'be_pastillas', tema: 'La casa', texto: 'Las pastillas', si: null, da: ['begona_pastillas'],
      respuesta: [
        'INSP: ¿Toma usted algo para dormir?',
        'Desde el invierno. Media por la noche. Y ahora que lo dice, me falta un blíster entero.',
        'INSP: ¿Desde cuándo?',
        'Dos semanas. Pensé que lo había perdido. Ramiro me ayudó a buscarlo y todo.'
      ],
      variantes: [{ si: 'petaca_sedante', da: ['begona_pastillas'], respuesta: [
        'INSP: El hombre del coche llevaba dentro mucho somnífero. Como el que toma usted.',
        '¿Como el mío? Espere. (Cuenta las cajas.) Me falta un blíster. Desde hace unas dos semanas.',
        'INSP: ¿Se lo dijo a alguien?',
        'A Ramiro. Me ayudó a buscarlo debajo de la cama. Con linterna.',
        '(O es muy buena actriz, o acaba de tener el mismo escalofrío que yo.)'
      ] }],
      repetir: 'Me falta un blíster. Hace unas dos semanas. No me pregunte más, que me da miedo pensarlo.' },
    { id: 'be_seguro', tema: 'La casa', texto: 'El seguro', si: 'poliza', da: [],
      respuesta: [
        'INSP: Trescientos mil euros. Entre los manteles.',
        'Lo encontré hace un mes, buscando otra cosa. Un perfume. Un pelo. Y encontré eso.',
        'INSP: ¿Y por qué lo escondió?',
        'Lo escondió él. Yo lo dejé en su sitio. Anoche, cuando me llamaron, fue lo primero que pensé. Y me dio asco.',
        'INSP: ¿Pensar en el dinero?',
        'Pensar que usted lo iba a pensar.'
      ],
      variantes: [{ si: 'beneficiaria_lorena', da: [], respuesta: [
        'INSP: El seguro lo cambió, Begoña. Hace tres semanas. Ya no lo cobraba usted.',
        '(Muy despacio.) ¿Y quién lo cobra?',
        'INSP: Una señora de Vega de Ribón.',
        'Pues que lo disfrute. Diecinueve años, y me entero de que me ha despedido.',
        '(Quien mata por un seguro sabe quién lo cobra. Ella acaba de enterarse.)'
      ] }],
      repetir: 'Yo no pedí ese seguro. Yo pedí que viniera a cenar.' },
    { id: 'be_gonzalo', tema: 'La casa', texto: 'Su hermano', si: 'desfalco', da: ['bronca'],
      respuesta: [
        'INSP: Su hermano y Ramiro discutieron ayer por la tarde.',
        'Se oía desde el puerto. Gonzalo le dijo que le iba a quemar el coche con él dentro.',
        'INSP: ¿Eso dijo?',
        'Mi hermano también dijo que iba a echar a la suegra al mar. Y le lleva la compra todos los jueves.',
        'INSP: Ya. Pero el coche se ha quemado.'
      ],
      repetir: 'A las siete y media, en la tienda. Gritó. Gonzalo grita. Lo malo sería que se callase.' }
  ],
  alMostrar: {
    poliza: { respuesta: [
      'INSP: ¿Reconoce esto?',
      'El papel de los manteles. Si llega a tardar dos días más, lo quemo. Vaya, qué palabra más tonta he ido a escoger.'
    ], da: [] },
    tacon: { da: ['tacon_antes'], respuesta: [
      'INSP: Un tacón rojo. Estaba junto al coche.',
      'Mío. Se me rompió en la boda de mi prima, el sábado pasado. Bailé medio pasodoble y adiós.',
      'INSP: ¿Y cómo acabó en la curva?',
      'Lo tiré en el suelo del coche. Allí se quedó. Hay una foto en la repisa: voy descalza como una romera.'
    ] },
    foto_boda: { da: ['tacon_antes'],
      respuesta: [
        'INSP: Bonita foto.',
        'La última que nos hicimos. Él sonríe a la cámara y yo busco dónde sentarme.',
        'INSP: Con los zapatos en la mano.',
        'Con zapato y medio. El tacón se quedó en el coche de Ramiro.'
      ],
      variantes: [{ si: 'ramiro_vivo', da: ['tacon_antes'], respuesta: [
        'INSP: Esta foto me ha servido de mucho, Begoña.',
        'Quédesela. Pero si puede, recorte la mitad izquierda y devuélvame la otra.'
      ] }] },
    cuaderno_faro: { da: ['begona_verdad', 'begona_otra'], desmiente: 'be_noche',
      respuesta: [
        'INSP: El farero apunta los coches. Las 23:31: pequeño y blanco.',
        '(Mira las llaves.) Ese hombre debería ver más la tele.',
        'Era yo. Buscaba a Ramiro con otra. No encontré a nadie y a las doce estaba aquí.',
        'INSP: Me dijo que no había salido ni al balcón.',
        'Al balcón, no salí.'
      ],
      variantes: [{ si: 'begona_verdad', da: [], respuesta: ['INSP: Su paseo de las 23:31.', 'Ya se lo he contado. No me haga subir otra vez esa cuesta.'] }] },
    registro_llamadas: { da: ['begona_llama'], respuesta: [
      'INSP: A las 00:21 llamó usted a Oviedo. Cuarenta y siete minutos.',
      'A mi hermana. Le lloré media hora y luego me contó lo de su caldera.',
      'INSP: El fuego empezó a las 00:42. Estaba usted hablando de calderas.',
      '(Cierra los ojos.) Nunca pensé que le daría las gracias a esa caldera.'
    ] },
    petaca: { respuesta: [
      'INSP: ¿Es de su marido?',
      'Se la regalé yo. Para las ferias. Lleva un golpe de cuando se le cayó en Zamora.',
      'INSP: Dentro había somnífero.',
      'Él no tomaba nada. Decía que dormía como un bendito. Y era verdad, qué rabia daba.'
    ], da: [] },
    ficha_dental: { respuesta: [
      'INSP: El hombre del coche tenía otra dentadura. No es Ramiro.',
      '…',
      '¿Que no es…? Si llevo desde las cuatro de la mañana siendo viuda.',
      '(Se levanta, coge el plato limpio y lo guarda. Sin ruido.)'
    ], da: [] },
    suplemento: { da: [],
      respuesta: [
        'INSP: Mire quién cobraba ahora.',
        '«Prometida». Pone «prometida». Inspectora, ¿se puede ser viuda, cornuda y pobre el mismo día?',
        '(No sé qué contestarle. Acepto un trozo de empanada.)'
      ],
      variantes: [{ si: 'cadaver_otro', da: [], respuesta: [
        'INSP: Mire quién cobraba ahora.',
        '«Prometida». Pone «prometida». Inspectora, ¿se puede ser viuda, cornuda y pobre el mismo día?',
        'INSP: De momento, tache lo de viuda.'
      ] }] },
    libro_caja: { da: ['bronca'], respuesta: [
      'INSP: ¿Sabía usted lo de las cuentas?',
      'Me lo dijo Gonzalo ayer, después de los gritos. Cuarenta y ocho mil euros. La mitad eran míos.',
      'INSP: ¿Y qué le dijo a Ramiro?',
      'Iba a decírselo en la cena.'
    ] },
    anuncio: { respuesta: [
      'INSP: ¿Reconoce esta letra?',
      'Las erres con la patita larga. Así escribe la lista de la compra. (Lee.) «Hombre solo, sin familia…» ¿Qué es esto?',
      'INSP: Todavía no quiera saberlo.'
    ], da: [] },
    muestrario: { respuesta: [
      'INSP: El famoso maletín.',
      'El amor de su vida. Limpiaba las llaves con mi quitaesmalte. ¿Y esa, por qué está negra?',
      'INSP: Porque trabajó de noche.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'Nada. Y hoy tampoco estoy para adivinanzas.'],
    ['INSP: Mire esto, por favor.', 'Eso es cosa de hombres con maletín. Pregunte abajo, a mi hermano.'],
    ['INSP: ¿Y de esto?', '(Lo mira, se encoge de hombros y me ofrece empanada.) No.']
  ]
},

gonzalo: {
  ficha: 'Tercera generación de Efectos Navales Sautu. Puso el nombre y el local; Ramiro puso la sonrisa. Grita para no llorar.',
  coartada: 'Dice que no se movió de la hoguera de la playa.',
  saludo: [
    '¡Está cerrado! Por defunción, por inventario y porque me da la gana.',
    'INSP: Y yo abro por homicidio. Inspectora De la Peña.',
    '(Baja la voz de golpe.) Perdone. Gonzalo Sautu. Era mi cuñado. Y mi socio. Las dos desgracias juntas.'
  ],
  saludoVuelta: [
    { si: 'ramiro_vivo', lineas: ['¿Vivo? ¡Tráigamelo aquí cinco minutos!', 'INSP: Precisamente por eso no se lo traigo.'] },
    { si: 'gonzalo_verdad', lineas: ['Ya no le escondo nada, inspectora. Pregunte y acabamos.', 'INSP: Así da gusto. Hasta se le ha puesto otra voz.'] },
    ['¿Otra vez? ¡Que tengo que contar cabos!', 'INSP: Cuéntelos en voz alta. Yo espero.'],
    ['Diga, diga. ¡Pero rápido!', 'INSP: Si no me grita, tardamos la mitad.', 'Yo no grito. Es la acústica.']
  ],
  despedida: [
    ['INSP: Le veo luego, Gonzalo.', '¿Luego? ¿Hay un luego?', '(Siempre hay un luego.)'],
    ['INSP: Lávese esa mancha del jersey.', '¿El hollín? ¡Es de la verbena! ¡Todo el pueblo lleva hollín!'],
    { si: 'gonzalo_verdad', lineas: ['Si lo hubiera denunciado un día antes…', 'INSP: Eso no se lo pregunte de noche, Gonzalo. No tiene respuesta.'] }
  ],
  preguntas: [
    { id: 'go_noche', tema: 'La noche', texto: 'Su coartada', si: null, da: ['gonzalo_dice_playa'],
      respuesta: [
        'INSP: ¿Dónde pasó la noche de San Juan?',
        'En la hoguera, en la playa. Como todo cristiano. Desde las diez hasta que se acabó el orujo.',
        'INSP: ¿Sin moverse?',
        '¡Sin moverme! Pregunte a cualquiera. Estaba sentado en un tronco.',
        '(Se rasca la barba. El tronco, dice. Como si el tronco fuera a declarar.)'
      ],
      variantes: [{ si: 'gonzalo_verdad', da: ['gonzalo_dice_playa'], respuesta: [
        'INSP: ¿Qué me contó usted la primera vez?',
        'Que no me había movido del tronco. Como mentira, reconozco que era de madera.'
      ] }],
      repetir: [
        { si: 'gonzalo_verdad', lineas: ['En la playa y en la tienda. Y en la curva, no. Eso se lo juro por la barca.'] },
        ['¡En la playa! ¡En el tronco! ¿Se lo canto?']
      ] },
    { id: 'go_ausencia', tema: 'La noche', texto: 'El tronco vacío', si: 'gonzalo_dice_playa gonzalo_foto', da: ['gonzalo_verdad'],
      desmiente: 'go_noche',
      respuesta: [
        'INSP: Hay fotos de la verbena. De las doce a la una y veinte, en su tronco no hay nadie.',
        '¡Estaría…! ¡Habría ido a…! (Se deja caer en el taburete.)',
        'Vine a la tienda. A copiar las cuentas. Hoy pensaba denunciarlo.',
        'INSP: ¿Alguien lo vio?',
        'La alarma. La quité con mi código. Y se me cayó el alma a los pies. Eso no lo apunta.'
      ],
      variantes: [{ si: 'gonzalo_verdad', da: ['gonzalo_verdad'], respuesta: [
        'INSP: Repasemos. ¿A qué hora entró en la tienda?',
        'A las doce y diez. Salí a la una y pico, con las cuentas en el bolsillo. Mire la alarma.'
      ] }],
      repetir: 'Estaba aquí, copiando números. A nueve kilómetros de la curva.' },
    { id: 'go_bronca', tema: 'Ramiro', texto: 'La discusión', si: null, da: ['bronca'],
      respuesta: [
        'INSP: Ayer tuvo usted unas palabras con Ramiro.',
        '¿Unas? ¡Todas las que sabía! Había dejado la caja vacía. A las siete y media se lo dije a la cara.',
        'INSP: Le dijo que iba a quemarle el coche.',
        '…',
        'Con él dentro. Lo dije. Y me he pasado la noche oyéndolo.',
        '(Un hombre que repite su propia amenaza. O es muy tonto, o es muy sincero.)'
      ],
      repetir: 'Lo dije, sí. Hay frases que uno pagaría por recoger del suelo.' },
    { id: 'go_socio', tema: 'Ramiro', texto: 'Ramiro, el socio', si: null, da: [],
      respuesta: [
        'INSP: ¿Cómo trabajaba Ramiro?',
        'Vendía hielo en el polo. Iba por los pueblos con su muestrario: veinte herramientas y un pico de oro.',
        'INSP: ¿Era ordenado?',
        'Con el maletín, un maniático. Si faltaba una pieza, no dormía. Con el dinero, ya ve.'
      ],
      repetir: 'Un pico de oro. Y yo, una cabeza de alcornoque.' },
    { id: 'go_deudas', tema: 'Ramiro', texto: '¿En qué lo gastaba?', si: 'desfalco preg:gonzalo.go_socio', da: [],
      respuesta: [
        'INSP: Cuarenta y ocho mil euros en cuatro meses. ¿En qué se van?',
        'Me dijo que debía dinero. A gente de la que no manda cartas. Que necesitaba «desaparecer una temporada».',
        'INSP: ¿Con esas palabras?',
        'Con esas. Yo creí que hablaba de vacaciones.'
      ],
      repetir: '«Desaparecer una temporada». Mírelo ahora. Más desaparecido, imposible.' },
    { id: 'go_bidon', tema: 'El bidón', texto: 'Diez litros', si: 'bidon_compra', da: [],
      respuesta: [
        'INSP: A las 21:40 compró diez litros de gasolina.',
        '¡Para la barca! ¡Hoy salía a los calamares! ¿Con qué quiere que vaya, con remos?',
        'INSP: ¿Y dónde está ahora ese bidón?',
        'En la barca, en la playa. La mitad se la echamos a la hoguera, que no prendía con la lluvia.'
      ],
      variantes: [{ si: 'bidon_mezcla', da: [], respuesta: [
        'INSP: Su gasolina lleva aceite. La del incendio, no.',
        '¡Claro que lleva aceite! ¡Es mezcla! ¡Se lo echo yo mismo, al dos por ciento!',
        'INSP: Por una vez, me alegro de que me griten.',
        '¿Eso es bueno? ¿Eso es bueno para mí?'
      ] }],
      repetir: 'Para la barca. Los calamares no van a venir solos a la tienda.' }
  ],
  alMostrar: {
    foto_hoguera: { da: ['gonzalo_verdad'], desmiente: 'go_noche',
      respuesta: [
        'INSP: A las 23:45 está usted. A las 00:15, el tronco.',
        '¡Me levantaría a…! (Mira la foto. Mira la alarma.)',
        'Bueno. Vine a la tienda. A copiar las cuentas para denunciarlo. No quería que Begoña se enterase así.',
        'INSP: ¿Y a la curva, no se acercó?',
        '¡Le juro que no! Y cuando vi el resplandor desde la oficina pensé que era otra hoguera.'
      ],
      variantes: [{ si: 'gonzalo_verdad', da: [], respuesta: ['INSP: Su tronco.', 'No me lo enseñe más. Salgo mal hasta cuando no salgo.'] }] },
    registro_alarma: { da: ['gonzalo_verdad', 'gonzalo_oficina'], desmiente: 'go_noche',
      respuesta: [
        'INSP: Alguien apagó la alarma a las 00:12. Con su código.',
        '…',
        'Fui yo. Estuve copiando las cuentas hasta la una y cinco. Hoy iba a denunciar a Ramiro.',
        'INSP: Se movía usted por la oficina a las 00:40. Y el fuego empezó a las 00:42.',
        '¿A nueve kilómetros? Entonces… ¿eso me salva? ¿Me salva la alarma?',
        'INSP: Le ayuda más que el tronco.'
      ],
      variantes: [{ si: 'gonzalo_verdad', da: ['gonzalo_oficina'], respuesta: ['INSP: De 00:12 a 01:05. Cuadra con lo que me dijo.', '¡Lo ve! Sesenta euros al mes me cuesta esa alarma. ¡Baratísima!'] }] },
    libro_caja: { da: ['bronca'], respuesta: [
      'INSP: «Hablar con él hoy». ¿Y habló?',
      'Hablé tan bien que me oyeron en Gijón. Me dijo que lo devolvería todo «cuando entrase lo gordo».',
      'INSP: ¿Lo gordo?',
      'Eso dijo. Sonriendo. Como si yo fuera un cliente.'
    ] },
    bidon: { respuesta: [
      'INSP: ¿Es este su bidón?',
      'Mío. Mezcla para el fueraborda. Con aceite, al dos por ciento. Huélalo.',
      'INSP: Ya lo ha olido quien sabe. Y le ha dado la razón.'
    ], da: [] },
    tique_bidon: { respuesta: [
      'INSP: Su tarjeta, su bidón y la misma noche.',
      '¡Y el aceite! ¡Mire, ahí pone aceite! ¿Quién compra aceite para quemar un coche?',
      '(Es la mejor pregunta que me han hecho hoy.)'
    ], da: [] },
    racor: { respuesta: [
      'INSP: ¿Sabe usted qué es esto?',
      'Un racor. Vendemos doscientos al año. Eso se afloja con una llave inglesa y mala uva.',
      'INSP: ¿Usted tiene llaves inglesas?',
      '¡Es una tienda de herramientas, señora! Pero nuevas, en su caja. Mellada no vendo ni una.'
    ], da: [] },
    matriz_bus: { respuesta: [
      'INSP: ¿Le suena este hombre?',
      'De espaldas… Ese maletín es de los nuestros. De muestrario. Solo hay dos, y el otro está en ese estante.',
      'INSP: Falta uno en ese estante.',
      '(Se gira muy despacio.) Ese lo llevaba siempre Ramiro.'
    ], da: [] },
    muestrario: { respuesta: [
      'INSP: ¿De quién es?',
      'De Ramiro. Todas las piezas en su hueco. Ni para eso fue capaz de tirar la que sobraba.',
      'INSP: ¿Por qué no la tiraría?',
      'Porque se nota el hueco. Lo conozco: antes deja una prueba que un hueco.'
    ], da: [] },
    suplemento: { respuesta: [
      'INSP: ¿Le suena Lorena Vidal?',
      'No. Pero Vega de Ribón, sí: era su mejor ruta. Tres visitas por semana. Y no compraban ni un clavo.'
    ], da: [] },
    ficha_dental: { respuesta: [
      'INSP: El muerto no es Ramiro.',
      '¿Cómo que no? Entonces, ¿quién…? ¿Y dónde está el…? ¿Y mi dinero?',
      '(Por ese orden. Al menos, el muerto ha ido primero.)'
    ], da: [] },
    anuncio: { respuesta: [
      'INSP: ¿Conoce esta letra?',
      'Parece la de los pedidos de Ramiro. ¿Trabajo en León? ¡Si nosotros no tenemos nada en León!'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Qué me dice de esto?', '¡Que no sé! ¡Y cuando no sé, lo digo alto!'],
    ['INSP: ¿Le suena?', 'Si no flota ni amarra, no es de mi tienda.'],
    ['INSP: Fíjese bien.', '(Se pone las gafas. Se las quita.) Nada. Y mire que me gustaría ayudar.']
  ]
},

fermin: {
  ficha: 'Mecánico de los de antes. Dice que los coches enferman por culpa de sus dueños. Ramiro le debía mucho dinero.',
  coartada: 'Dice que dormía cuando lo avisaron.',
  saludo: [
    'Si es por el ruido del tubo de escape, es de fábrica.',
    'INSP: Vengo a pie. Inspectora De la Peña.',
    'Ah. Por lo de anoche. Fermín Arce. Yo a ese coche lo quería más que él. Pobre animal.',
    'INSP: Dentro había un hombre, Fermín.',
    'Ya. También. (Se limpia las manos.) También.'
  ],
  saludoVuelta: [
    { si: 'ramiro_vivo', lineas: ['O sea, que está vivo. Y me sigue debiendo dos mil trescientos.', 'INSP: Le veo el lado práctico.'] },
    ['Pase, pero no pise ahí, que está malito.', 'INSP: ¿El suelo?', 'El carburador.'],
    ['¿Otra vez usted? Bujía, saluda.', '(El mastín levanta una ceja. Me doy por saludada.)'],
    ['Pregunte mientras aprieto. Yo oigo mejor con una llave en la mano.', 'INSP: De llaves quería yo hablar.']
  ],
  despedida: [
    ['INSP: Gracias, Fermín.', 'Y cambie el aceite.', 'INSP: No he traído coche.', 'Pues cuando lo traiga.'],
    ['INSP: Hasta luego. Adiós, Bujía.', '(El perro suspira. Es lo más sincero que me han dicho hoy.)'],
    ['¿Usted cree que me pagará alguien?', 'INSP: Yo que usted no compraría un yate.']
  ],
  preguntas: [
    { id: 'fe_noche', tema: 'La noche', texto: 'Su coartada', si: null, da: ['fermin_dice_cama'],
      respuesta: [
        'INSP: ¿Dónde estaba usted anoche a las doce y media?',
        'Durmiendo. Arriba, encima del taller. Hasta que me avisaron para llevar la grúa.',
        'INSP: ¿Quién lo avisó?',
        'Pues… los de siempre. Los bomberos. Digo yo.',
        '(Lo de «digo yo» no suele salir en los partes de aviso.)'
      ],
      variantes: [{ si: 'fermin_verdad', da: ['fermin_dice_cama'], respuesta: [
        'INSP: Usted me contó que dormía.',
        'Sí. Me salió así. Es que contar la verdad delante del perro me da apuro.'
      ] }],
      repetir: [
        { si: 'fermin_verdad', lineas: ['Despierto, con la emisora y con la radio. Yo de dormir, poco.'] },
        ['Durmiendo. Pregúntele a Bujía.']
      ] },
    { id: 'fe_grua', tema: 'La noche', texto: 'La grúa', si: 'grua_llega fermin_dice_cama', da: ['fermin_verdad'], desmiente: 'fe_noche',
      respuesta: [
        'INSP: La cabo dice que su grúa llegó antes de que nadie la llamase.',
        '(Mira la emisora. Tarde.) Vaya por Dios.',
        'Escucho la frecuencia de emergencias. El que llega primero se lleva el remolque. Es ilegal, ¿no?',
        'INSP: Bastante.',
        'Pues es lo peor que he hecho en mi vida. Y no da ni para la gasolina.'
      ],
      variantes: [{ si: 'fermin_verdad', da: ['fermin_verdad'], respuesta: [
        'INSP: ¿A qué hora oyó el aviso?',
        'A la una en punto, recién colgado el teléfono. Me puse los pantalones encima del pijama y salí.'
      ] }],
      repetir: 'Por la emisora. Ya la he apagado. Bueno, la he bajado.' },
    { id: 'fe_radio', tema: 'La noche', texto: 'Una llamada larga', si: 'fermin_radio', da: ['fermin_verdad'],
      respuesta: [
        'INSP: De 00:31 a 00:58 habló usted con una emisora. ¿Con cuál?',
        '(Se pone como un piloto de freno.) Con «Boleros en vela». Llamo todas las noches.',
        'INSP: ¿Veintisiete minutos?',
        'Me tuvieron en espera. Y luego me dejaron cantar. Dos estrofas.',
        'INSP: ¿Hay grabación?',
        'Por desgracia, sí.'
      ],
      repetir: '«Boleros en vela». Canté «Reloj, no marques las horas». Ya ve qué ojo.' },
    { id: 'fe_coche', tema: 'El coche', texto: 'La avería', si: null, da: ['fermin_racor'],
      respuesta: [
        'INSP: Ayer tuvo usted aquí el coche de Ramiro.',
        'Olía a gasolina. El racor de la tubería, que cogía holgura. Se lo dejé firme como un juramento.',
        'INSP: ¿Con qué lo apretó?',
        'Con mi llave fija del catorce. La mía. Una tuerca de latón se aprieta con cariño, no con cualquier cosa.'
      ],
      variantes: [{ si: 'racor_adrede', da: ['fermin_racor'], respuesta: [
        'INSP: Esa tubería apareció floja, Fermín. Una vuelta entera.',
        '¡De aquí salió apretada! Yo le puse mi llave fija del catorce y no se movía ni el aire.',
        'INSP: La aflojaron con una llave inglesa.',
        '¿Una inglesa en un latón? ¡Bárbaros! Eso no lo hace un mecánico. Eso lo hace un vendedor.'
      ] }],
      repetir: 'Apretado. Con la fija del catorce. Lo pone en la factura, que no me va a pagar nadie.' },
    { id: 'fe_km', tema: 'El coche', texto: '¿Y si salió floja?', si: 'preg:fermin.fe_coche racor', da: [],
      respuesta: [
        'INSP: Imagine que se la dejó floja sin querer. ¿Qué pasa?',
        'Que el motor chupa aire en vez de gasolina, tose y se para. No llega ni al pueblo.',
        'INSP: ¿Seguro?',
        'Con una vuelta entera, ni a la gasolinera de enfrente. Y está ahí, mírela.',
        '(Entonces, cuánto anduvo ese coche después del taller importa mucho.)'
      ],
      repetir: 'Con el racor así, no hace ni un kilómetro. Se lo firmo.' },
    { id: 'fe_deuda', tema: 'Ramiro', texto: 'Lo que le debía', si: null, da: [],
      respuesta: [
        'INSP: ¿Se llevaba bien con Ramiro?',
        'Me debía dos mil trescientos euros y me llamaba «maestro». Eso no es llevarse bien: es llevarse lo mío.',
        'INSP: ¿Y por qué le seguía arreglando el coche?',
        'Por el coche. Un cuatro latas del ochenta y dos, con carburador. Quedan cuatro. Bueno, tres.'
      ],
      repetir: 'Dos mil trescientos. Los tengo apuntados y con intereses de cariño.' }
  ],
  alMostrar: {
    factura: { da: ['fermin_racor', 'coche_taller'], respuesta: [
      'INSP: «Este no sale más de aquí sin pagar».',
      'Lo escribí en caliente. Y salió. Sin pagar. Me dijo: «Maestro, mañana estamos en paz».',
      'INSP: ¿Mañana era hoy?',
      'Era hoy. Mire qué paz.'
    ] },
    racor: { da: ['fermin_racor'], respuesta: [
      'INSP: ¿Reconoce esta tuerca?',
      '(Se pone las gafas.) La mía. Pero esos mordiscos no son míos. ¡Mire cómo la han dejado! Ha resbalado dos veces.',
      'INSP: ¿Qué llave hace eso?',
      'Una inglesa, y con la boca mellada. En mi taller no entra una inglesa ni de visita.'
    ] },
    llave_taller: { respuesta: [
      'INSP: ¿Tiene alguna llave inglesa por ahí guardada?',
      '¿Yo? Antes tengo un gato. Cuente las siluetas: están todas, y todas son fijas.',
      '(Las cuento. Están todas. Y Bujía me vigila mientras cuento.)'
    ], da: [] },
    cuentakm: { respuesta: [
      'INSP: Los números han sobrevivido.',
      'Claro. Tambor de metal. Los de ahora son una pantallita y una se queda sin memoria.',
      'INSP: ¿Puede decirme cuánto anduvo desde que salió de aquí?',
      'Reste. Yo apunto siempre los kilómetros en la factura.'
    ], da: [] },
    registro_llamadas: { da: ['fermin_radio', 'fermin_verdad'], desmiente: 'fe_noche',
      respuesta: [
        'INSP: Dormía usted, pero su teléfono no.',
        'Eso es… un programa. De boleros. Yo llamo.',
        'INSP: ¿A cantar?',
        'A dedicar. Y anoche, a cantar. Luego oí lo del fuego por la emisora y salí con la grúa. No dormía, no.'
      ],
      variantes: [{ si: 'fermin_verdad', da: ['fermin_radio'], respuesta: ['INSP: Veintisiete minutos de boleros. Y el fuego, en medio.', 'A las 00:42 iba yo por el estribillo. Hay grabación, por desgracia para todos.'] }] },
    muestrario: { respuesta: [
      'INSP: ¿Qué le parece esta llave?',
      '(La coge con dos dedos.) Una inglesa. Mellada. Esta es la boca que mordió mi racor. ¿De quién es?',
      'INSP: De alguien que nunca tiraba nada.'
    ], da: [] },
    ficha_dental: { respuesta: [
      'INSP: El del coche no era Ramiro.',
      '¿No? (Se quita la gorra.) Pues entonces ayer cobré una vida menos de la cuenta. ¿Y quién era ese hombre?',
      'INSP: Eso me gustaría saber.'
    ], da: [] },
    reguero: { respuesta: [
      'INSP: Un reguero de gasolina, de cinco metros.',
      'Eso no sale de una avería. Una avería gotea en redondo. En línea recta solo gotea una persona.'
    ], da: [] },
    camara: { respuesta: [
      'INSP: Depósito lleno, a las 22:15.',
      '¿Ve cómo andaba? Con el racor flojo no llega a ese surtidor ni empujando.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Y de esto, qué me dice?', 'Que no lleva motor. Ahí me pierdo.'],
    ['INSP: ¿Le suena?', '(Se lo enseña al perro.) A Bujía tampoco.'],
    ['INSP: Échele un vistazo.', 'Con estas manos lo mancho. Mejor me lo cuenta.']
  ]
},

olaya: {
  ficha: 'La mejor leyendo incendios en toda la costa. Dice que el fuego escribe siempre de abajo arriba.',
  coartada: null,
  saludo: [
    'Inspectora. Cuidado con esa raya, que es lo más bonito que tengo.',
    'INSP: Buenos días. ¿Lleva aquí toda la noche?',
    'Desde la una y media. Cabo Olaya Prendes, investigación de incendios. Yo llego cuando los demás recogen.'
  ],
  saludoVuelta: [
    { si: 'ramiro_vivo', lineas: ['Me han dicho que el muerto ha resucitado.', 'INSP: Ha cogido el autobús. Es más barato.'] },
    ['Inspectora. Le daría la mano, pero mire cómo la tengo.', 'INSP: La mía tampoco está para un anuncio.'],
    ['¿Qué me trae? Diga que no es otra hoguera de San Juan.', 'INSP: Le traigo dudas.', 'Eso arde peor.'],
    ['He tomado tres cafés y una decisión: me voy a dedicar a las inundaciones.', 'INSP: Aguante hasta el jueves.']
  ],
  despedida: [
    ['INSP: Gracias, Olaya.', 'Mire siempre al suelo, inspectora. Todo el mundo mira las llamas.'],
    ['INSP: Duerma un poco.', 'Cuando se enfríe. El caso, digo.'],
    ['INSP: Si ve algo más, me llama.', 'Si el fuego dice algo más, se lo traduzco.']
  ],
  preguntas: [
    { id: 'ol_que', tema: 'El incendio', texto: '¿Qué tenemos?', si: null, da: ['coche_ramiro', 'fuego'],
      respuesta: [
        'INSP: Cuénteme, cabo. ¿Qué tenemos?',
        'Un coche antiguo, quemado entero, con un hombre dentro. El coche es de Ramiro Costales, viajante del pueblo.',
        'INSP: ¿Y el hombre?',
        'Todos dicen que es él. Su coche, su talla, y él no aparece. Yo solo le digo que la ficha está en blanco.',
        'INSP: ¿Un accidente?',
        'Eso mismo me pregunto. No hay golpe, ni frenazo. Ardió aquí, parado, a las 00:42.'
      ],
      variantes: [{ si: 'cadaver_otro', da: ['coche_ramiro', 'fuego'], respuesta: [
        'INSP: Volvamos al principio. ¿Qué sabíamos del coche?',
        'Que era de Ramiro Costales y que ardió aquí, parado, a las 00:42. Lo demás lo supusimos.',
        'INSP: Suponer es gratis. Hasta que se paga.'
      ] }],
      repetir: 'El coche de Ramiro Costales, parado y con un hombre dentro. Ni golpe ni frenazo.' },
    { id: 'ol_leer', tema: 'El incendio', texto: '¿Cómo se lee un fuego?', si: null, da: [],
      respuesta: [
        'INSP: Enséñeme. ¿Usted qué mira?',
        'Dónde ha quemado más hondo. El fuego sube; si lo peor está abajo, es que empezó abajo. O que lo alimentaron.',
        'INSP: ¿Y aquí?',
        'Aquí hay dos sitios: el motor y el suelo. Y el suelo, inspectora, no arde solo.',
        '(Dos focos. Un accidente suele conformarse con uno.)'
      ],
      repetir: 'Dos focos: motor y suelo. Un cigarro mal apagado hace uno, y empieza por el asiento.' },
    { id: 'ol_grua', tema: 'La noche', texto: '¿Quién llegó primero?', si: null, da: ['grua_llega'],
      respuesta: [
        'INSP: ¿Quién estaba aquí cuando llegaron ustedes?',
        'La grúa de Fermín Arce. A la una y veinte. Y nadie la había llamado todavía.',
        'INSP: Qué servicial.',
        'Lo mismo pensé yo. Lo he subrayado dos veces en el parte.'
      ],
      repetir: 'La grúa del taller, a la una y veinte. Sin que la avisara nadie.' },
    { id: 'ol_coche', tema: 'El coche', texto: '¿Dónde está el coche?', si: null, da: ['olaya_parque'],
      respuesta: [
        'INSP: ¿Adónde se han llevado el coche?',
        'A la cochera del parque, en la plaza. Ahora bajo yo a desmontarlo. Venga cuando acabe de mirar esto.',
        'INSP: ¿Queda algo que desmontar?',
        'Más de lo que se cree quien lo quemó. El metal es muy cotilla.'
      ],
      variantes: [{ si: 'olaya_parque', da: ['olaya_parque'], respuesta: [
        'INSP: Conque esto es lo que queda.',
        'Hierro, latón y cobre. Mire el motor y el salpicadero. Con calma, que no se escapan.'
      ] }],
      repetir: 'Aquí, en la cochera. Motor y salpicadero: es donde más habla.' },
    { id: 'ol_accidente', tema: 'El coche', texto: 'Un cigarro', si: 'version_accidente', da: [],
      respuesta: [
        'INSP: Me cuentan que el pasajero encendió un cigarro y todo ardió.',
        'Bonito cuento. El cigarro no hace regueros de cinco metros. Ni afloja tuercas.',
        'INSP: ¿Y si goteaba gasolina por la tubería?',
        'Entonces alguien la hizo gotear. Y cuando el coche ya no se movía. Eso puedo demostrarlo.'
      ],
      repetir: 'Un cigarro enciende un asiento. No dibuja una mecha en el asfalto.' }
  ],
  alMostrar: {
    reguero: { respuesta: [
      'INSP: Hábleme de la raya.',
      'Es una mecha. Se echa la gasolina andando hacia atrás, se aleja uno y le acerca una cerilla.',
      'INSP: O sea, que alguien lo miró arder desde la cuneta.',
      'Desde donde estaba la petaca. Un paso más, y se quema las cejas.'
    ], da: [] },
    racor: { respuesta: [
      'INSP: ¿Esta tuerca pudo aflojarse sola, con el calor?',
      'No. El latón se dilata, pero no se muerde a sí mismo. Mire las marcas: ahí ha habido una llave.',
      'INSP: ¿Y cuándo?',
      'Esa es la pregunta buena. Con esto suelto, el coche no anda. Dígame cuánto anduvo y le digo dónde la aflojaron.'
    ], da: [] },
    cuentakm: { da: [],
      respuesta: [
        'INSP: 187.433. ¿Le sirve?',
        'Me sirve la mitad. Si supiera cuántos tenía al salir del último taller, le haría una resta preciosa.',
        '(Un mecánico ordenado apunta los kilómetros. Tendré que ver si Fermín lo es, y qué dice Inés de esa tuerca.)'
      ],
      variantes: [{ si: 'racor_adrede factura', da: ['racor_alli'], respuesta: [
        'INSP: Salió del taller con 187.402. Y se paró en 187.433.',
        'Treinta y un kilómetros. Con esa tuerca suelta no habría hecho ni uno: el motor traga aire y se cala.',
        'INSP: Entonces, del taller salió bien apretada.',
        'La aflojaron en la curva. Con el coche ya parado y las luces apagadas.',
        '(Fermín respira. Y quien estaba en esa curva deja de respirar.)'
      ] }] },
    factura: { da: [],
      respuesta: [
        'INSP: La última visita al taller.',
        'Tubería de gasolina. Mira qué casualidad. Yo guardaría esto junto al cuentakilómetros: se van a llevar bien.'
      ],
      variantes: [{ si: 'racor_adrede cuentakm', da: ['racor_alli'], respuesta: [
        'INSP: Fíjese en los kilómetros de la factura.',
        '187.402. Y el coche se paró en 187.433. Treinta y uno. Con la tuerca floja no habría hecho ni uno.',
        'INSP: ¿Entonces?',
        'Que la aflojaron en la curva, con el coche ya parado. Su mecánico es feo, pero inocente.'
      ] }] },
    cuaderno_faro: { respuesta: [
      'INSP: El farero vio el fuego empezar en el suelo.',
      'Pues ese hombre vale más que tres peritos. Y mire: veintidós minutos parado. Para un accidente es mucho rato.'
    ], da: [] },
    petaca: { respuesta: [
      'INSP: Estaba donde acaba la mecha.',
      'Entonces la soltó quien la encendió. Uno no abandona su bebida: abandona el sitio.'
    ], da: [] },
    bidon: { respuesta: [
      'INSP: Este bidón lleva aceite.',
      'Entonces no es. El aceite deja un humo negro y una costra pegajosa. Mi suelo estaba limpio como un plato.'
    ], da: [] },
    muestrario: { respuesta: [
      'INSP: La llave.',
      '(Silba.) La ha vuelto a guardar en su hueco. Hay gente que comete un crimen y luego ordena.'
    ], da: [] },
    tacon: { respuesta: [
      'INSP: ¿Y el tacón?',
      'Cayó al abrir la puerta. No está quemado por debajo: ya estaba en el suelo antes del fuego. De ahí no saco más.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'Si no se ha quemado, no es de mi negociado.'],
    ['INSP: ¿Qué opina?', 'Que eso es para Inés. Yo hablo con cenizas.'],
    ['INSP: ¿Lo ve relacionado con el fuego?', 'No. Y al fuego le relaciono hasta con mi suegra.']
  ]
},

evaristo: {
  ficha: 'Cuarenta años encendiendo el faro. Se jubiló, pusieron un ordenador y él se quedó «por si se va la luz».',
  coartada: null,
  saludo: [
    'Suba, suba. La he visto venir desde la curva. Camina usted como quien no ha desayunado.',
    'INSP: Inspectora De la Peña. ¿Usted es el farero?',
    'Evaristo Quindós. El último. Ahora esto lo lleva una máquina. Yo la vigilo a ella.'
  ],
  saludoVuelta: [
    ['Buena mar, inspectora. (Lo apunta.) Segunda visita.', 'INSP: ¿También me apunta a mí?', 'A usted, con mayúscula.'],
    ['Entra niebla. Siéntese, que con niebla se piensa mejor.', 'INSP: Pues hoy debería ser yo Einstein.'],
    ['¿Una galleta? Son del barco de abril.', 'INSP: ¿De qué año?', '(Lo piensa demasiado.)']
  ],
  despedida: [
    ['INSP: Gracias, don Evaristo.', 'Tres destellos y pausa, inspectora. Si se pierde, cuente.'],
    ['INSP: Me vuelvo a tierra firme.', 'Eso es lo que creen ustedes, que es firme.'],
    ['Buen viento. Y mire al suelo, que está mojado.']
  ],
  preguntas: [
    { id: 'ev_noche', tema: 'La noche', texto: '¿Qué vio anoche?', si: null, da: ['evaristo_silencio'],
      respuesta: [
        'INSP: ¿Estaba usted despierto anoche?',
        'Los fareros dormimos de día. A las doce y veinte, un coche se paró en la curva y apagó las luces.',
        'INSP: ¿Oyó un golpe? ¿Un frenazo?',
        'Nada. Silencio, como en misa. Y a los veintidós minutos, el fuego. De golpe, y desde el suelo.',
        'INSP: ¿Lo apuntó?',
        'Todo. Está en el cuaderno. Lo que no se apunta, naufraga.'
      ],
      repetir: 'Paró, apagó y esperó. Veintidós minutos. Luego, el fuego. Está en el cuaderno.' },
    { id: 'ev_luz', tema: 'La noche', texto: 'La linterna', si: 'cuaderno_faro', da: [],
      respuesta: [
        'INSP: Apuntó usted una linterna.',
        'Siete minutos después del fuego. Bajaba hacia la carretera, andando. Despacio.',
        'INSP: ¿Corría?',
        'No. Y eso es lo que no me deja dormir la siesta. Quien pide socorro corre, y mueve la luz. Esa iba derechita.'
      ],
      repetir: 'Derechita y despacio. Como quien vuelve del trabajo.' },
    { id: 'ev_blanco', tema: 'La noche', texto: 'El coche blanco', si: 'cuaderno_faro', da: ['coche_blanco'],
      respuesta: [
        'INSP: Y antes, a las 23:31, un coche blanco.',
        'Una mujer sola. Dio la vuelta aquí mismo, con el haz del faro en la cara. Venía llorando.',
        'INSP: ¿La conocía?',
        'En este pueblo se conoce uno hasta por la tos. Pero el nombre se lo dejo a ella. Es más limpio.'
      ],
      repetir: 'Una mujer sola y llorando. Se fue enseguida. El otro coche no llegó hasta tres cuartos de hora después.' },
    { id: 'ev_oficio', tema: 'El faro', texto: '¿Por qué sigue aquí?', si: null, da: [],
      respuesta: [
        'INSP: Lleva usted doce años jubilado. ¿Por qué sigue aquí?',
        'Una noche se fue la corriente y la máquina no supo qué hacer. Yo sí.',
        'INSP: ¿Y pasó algún barco?',
        'Ninguno. Pero podía haber pasado. La luz no se enciende por los que pasan. Se enciende por si acaso.'
      ],
      repetir: 'Por si acaso, inspectora. Casi todo lo importante se hace por si acaso.' }
  ],
  alMostrar: {
    cuaderno_faro: { respuesta: [
      'INSP: ¿Está seguro de las horas?',
      'El reloj del faro lo ponen en hora con un satélite. A mí me ponen en hora con el reloj del faro.'
    ], da: ['coche_para', 'fuego'] },
    reguero: { respuesta: [
      'INSP: ¿Pudo ser esto lo que vio usted?',
      'Una culebra de fuego por el suelo, sí. Primero la culebra. Después, el coche. Dos segundos.'
    ], da: ['fuego'] },
    foto_hoguera: { respuesta: [
      'INSP: En la foto se ve un resplandor junto al faro.',
      'Nueve hogueras conté en la costa. Esa era la décima. Me levanté al contarla: siempre son nueve.'
    ], da: [] },
    taquilla: { respuesta: [
      'INSP: El muerto se llamaba Anselmo. Era afilador.',
      '¿El del chiflo? Me afiló la navaja el martes y no quiso cobrarme. Me preguntó si desde aquí se veía León.',
      '(Se quita la gorra y abre el cuaderno. Escribe un nombre.)'
    ], da: [] },
    foto_boda: { respuesta: [
      'INSP: ¿Era este hombre el de la linterna?',
      'De noche, todos los hombres son una luz que se mueve. No le voy a jurar lo que no vi.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Le dice algo esto?', 'No lo tengo apuntado. Así que no.'],
    ['INSP: ¿Y esto?', '(Lo mira con los prismáticos, del revés.) Lejos. Muy lejos.'],
    ['INSP: Mírelo bien.', 'Yo miro bien a seis millas. De cerca, regular.']
  ]
},

nel: {
  ficha: 'Estudia fotografía y surfea cuando debería estudiar fotografía. Hizo las fotos de la verbena y volvió a casa por la carretera.',
  coartada: null,
  saludo: [
    'Buenas. ¿Es por lo de las sillas? Las sillas las devuelvo hoy, lo juro.',
    'INSP: No es por las sillas. Inspectora De la Peña. ¿Y tú eres…?',
    'Nel. Ah. Por lo del coche. Uf. Llevo toda la noche sin dormir. Bueno, por eso y por la verbena.'
  ],
  saludoVuelta: [
    { si: 'nel_reconoce', lineas: ['Oiga, ¿me va a venir a buscar? El muerto. O sea, el vivo.', 'INSP: Está bien guardado, Nel. Duerme tranquilo.'] },
    ['Hola otra vez. ¿Quiere un café? Es de termo. Es de ayer.', 'INSP: Estoy servida, gracias.'],
    ['Estoy recogiendo, ¿eh? Aunque no se note.', '(No se nota.)'],
    ['¿Usted surfea?', 'INSP: Solo entre papeles.']
  ],
  despedida: [
    ['INSP: Descansa un poco.', 'En cuanto recoja las botellas. Son… bastantes botellas.'],
    ['INSP: Guárdame esas fotos.', 'Tengo copia. Y copia de la copia. Mi madre dice que solo soy ordenado con lo que no debo.'],
    ['Si le hacen falta más fotos, yo encantado. Pero sin muertos, porfa.']
  ],
  preguntas: [
    { id: 'ne_hombre', tema: 'La noche', texto: 'Al volver a casa', si: null, da: ['nel_hombre'],
      respuesta: [
        'INSP: ¿Por dónde volviste a casa?',
        'Subí un momento a la carretera, con mi primo, a la una y cinco. Y nos cruzamos con un señor.',
        'INSP: ¿Qué señor?',
        'Alto, con traje, andando por la cuneta con un maletín. Se veía el fuego detrás de él.',
        'Y nos dijo, tan normal: «Vaya hoguera tienen montada ahí arriba». Y siguió.',
        '(Un hombre cruza al lado de un incendio y habla de él como del tiempo.)'
      ],
      repetir: '«Vaya hoguera tienen montada ahí arriba». Con una sonrisa. Se me quedó grabada.' },
    { id: 'ne_como', tema: 'La noche', texto: '¿Cómo era?', si: 'preg:nel.ne_hombre', da: [],
      respuesta: [
        'INSP: Haz memoria de fotógrafo. ¿Qué más viste?',
        'Olía a gasolina y a colonia. Y llevaba el pelo raro de un lado. Como… frito.',
        'INSP: ¿Lo reconocerías?',
        'La cara la vi con mi linterna, un segundo. Si me enseña una foto buena, igual sí.'
      ],
      repetir: 'Alto, traje, colonia, gasolina y el pelo frito de un lado. Con una foto se lo diría mejor.' },
    { id: 'ne_gonzalo', tema: 'La verbena', texto: 'Gonzalo Sautu', si: null, da: [],
      respuesta: [
        'INSP: ¿Viste a Gonzalo, el de los efectos navales?',
        'Buah, como para no verlo. Sentado en un tronco, mirando el fuego como si le debiera dinero.',
        'INSP: ¿Toda la noche?',
        'Eso no lo sé. Pero mire las fotos: hice trescientas doce. Alguna buena habrá.'
      ],
      repetir: 'En un tronco. Lo demás está en las fotos, con su hora y todo.' },
    { id: 'ne_barca', tema: 'La verbena', texto: 'La barca', si: null, da: [],
      respuesta: [
        'INSP: ¿De quién es la barca?',
        'De Gonzalo. Trajo un bidón y echamos la mitad a la hoguera, porque con la lluvia no tiraba.',
        'INSP: ¿Y la otra mitad?',
        'Ahí sigue. No le diga a mi madre lo de la gasolina.'
      ],
      repetir: 'La barca y el bidón son de Gonzalo. Lo de mi madre, por favor.' }
  ],
  alMostrar: {
    foto_boda: { da: [],
      respuesta: [
        'INSP: ¿Ves en esta foto a alguien que conozcas?',
        'El del traje gris… Se parece un montón al de la carretera. Pero ese es el que ha muerto, ¿no?',
        'INSP: Eso dicen.',
        'Pues entonces no puede ser. Me está dando un mal rollo que no vea.'
      ],
      variantes: [{ si: 'cadaver_otro', da: ['nel_hombre', 'nel_reconoce'], respuesta: [
        'INSP: Olvídate de lo que te han contado. ¿Quién de estos es el de la carretera?',
        'El del traje gris. El que sonríe. Es él. Con el pelo sin freír.',
        'INSP: ¿Seguro?',
        'Hago retratos. Esa sonrisa es la misma: con la boca, sí; con los ojos, no.',
        '(Ramiro Costales, andando por la carretera a la una y cinco. Con su propia muerte ardiendo a la espalda.)'
      ] }] },
    foto_hoguera: { da: ['gonzalo_foto'], respuesta: [
      'INSP: Buenas fotos.',
      '¿Sí? Esa de las 00:50 la hice por el resplandor del fondo. Pensé: «Anda, otra hoguera».',
      'INSP: ¿Y Gonzalo?',
      'Se fue antes de las doce y volvió a la una y veinte. Mojado y con cara de haber estado haciendo cuentas.'
    ] },
    bidon: { respuesta: [
      'INSP: ¿Este es el bidón de la hoguera?',
      'Ese. Olía a barca. Mi primo dijo que le entraban ganas de pescar.'
    ], da: [] },
    matriz_bus: { respuesta: [
      'INSP: Es de espaldas. ¿Te dice algo?',
      'El maletín, sí. Metálico, con esquinas. Lo llevaba como si dentro hubiera un bebé.'
    ], da: [] },
    muestrario: { respuesta: [
      'INSP: ¿Era este el maletín?',
      'Ese. Tenía reflejo de linterna justo en esa esquina. Los fotógrafos nos fijamos en unas tonterías…'
    ], da: [] },
    taquilla: { respuesta: [
      'INSP: ¿Conocías a este hombre?',
      'Anselmo, el afilador. Le hice un retrato la semana pasada. Se quitó la gorra para salir formal.',
      '(Se queda mirando la ceniza.) Le dije que se lo imprimía. No se lo he impreso.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Te suena?', 'Ni idea. Pero la luz es buena, ¿eh?'],
    ['INSP: ¿Y esto?', 'Eso es de gente mayor. Con perdón.'],
    ['INSP: Mira esto.', '(Lo encuadra con los dedos.) No. No me dice nada.']
  ]
},

yoli: {
  ficha: 'Doce años en el turno de noche. Lee novelas románticas y adivina qué va a comprar cada cliente antes de que entre.',
  coartada: null,
  saludo: [
    'Usted, café con leche y ninguna pregunta. No. Café con leche y muchas preguntas.',
    'INSP: Inspectora De la Peña. Me ha calado.',
    'Doce años de noches. Yoli. Hoy doblo turno, porque el de la mañana sigue saltando hogueras.'
  ],
  saludoVuelta: [
    { si: 'ramiro_vivo', lineas: ['O sea, que le vendí el autobús a un muerto. Esto no sale ni en mis novelas.', 'INSP: En sus novelas, al menos, se casan.'] },
    ['¿Otro café? Este lo ha hecho la máquina con más cariño.', 'INSP: Se le nota el esfuerzo.'],
    ['Voy por el capítulo veinte. El duque es un sinvergüenza.', 'INSP: Todos los duques lo son.'],
    ['Pregunte, que hasta que llegue otro coche tengo media vida.']
  ],
  despedida: [
    ['INSP: Que le sea leve el turno.', 'Me queda el duque. Ya caerá.'],
    ['INSP: Gracias, Yoli.', 'A mandar. Llévese un ambientador, que huele usted a caso difícil.'],
    ['Si ve al de la mañana, dígale que lo he puesto en mi lista.', 'INSP: No me cree más trabajo.']
  ],
  preguntas: [
    { id: 'yo_noche', tema: 'La noche', texto: '¿Quién pasó anoche?', si: null, da: ['bidon_compra'],
      respuesta: [
        'INSP: ¿Mucha gente anoche?',
        'Poca. Gonzalo, el de la tienda, a por un bidón. Con una cara… Y luego Ramiro, a por el lleno.',
        'INSP: ¿Notó algo raro en Ramiro?',
        'Que me dio propina. En doce años, ni un caramelo. Y anoche, dos euros y «cuídate mucho, Yoli».',
        '(Hay despedidas que cuestan dos euros.)'
      ],
      repetir: 'Gonzalo, con cara de perro. Ramiro, con propina. Lo segundo me asustó más.' },
    { id: 'yo_pasajero', tema: 'La noche', texto: 'El pasajero', si: 'camara', da: ['yoli_pasajero'],
      respuesta: [
        'INSP: Ramiro no iba solo.',
        'Un hombre con gorra. Entró a lavarse las manos. Educadísimo. Me dijo que se iba a León, a un trabajo con casa.',
        'INSP: ¿Con esas palabras?',
        '«Con casa, señorita. Con ventana y todo». Estaba tan contento que se peinó dos veces.',
        '(Guardo la libreta un momento. Luego la vuelvo a sacar.)'
      ],
      repetir: 'A León. Un trabajo con casa. Con ventana y todo. No se me olvida.' },
    { id: 'yo_manana', tema: 'El autobús', texto: 'El primer autobús', si: null, da: [],
      respuesta: [
        'INSP: ¿A qué hora pasa el primer autobús?',
        'A las seis y cinco. Para en todos los pueblos hasta Vega de Ribón. Sesenta kilómetros y ni una curva a derechas.',
        'INSP: ¿Usted vende los billetes?',
        'La máquina. Yo de cinco a seis hago caja en la trastienda. Oigo el dinero, pero no veo las caras.'
      ],
      repetir: 'A las seis y cinco. Los billetes, en la máquina. Yo a esa hora estoy detrás, haciendo caja.' },
    { id: 'yo_gonzalo', tema: 'La noche', texto: 'El bidón de Gonzalo', si: 'preg:yoli.yo_noche', da: [],
      respuesta: [
        'INSP: ¿Gonzalo le dijo para qué quería la gasolina?',
        'Me dijo «para la barca» y me pidió aceite. Los que van a hacer una tontería no piden aceite.',
        'INSP: ¿Ha visto muchas tonterías?',
        'Doce años, inspectora. Le podría hacer un catálogo.'
      ],
      repetir: 'Para la barca. Y con aceite. Está en el tique, en el pincho.' }
  ],
  alMostrar: {
    camara: { da: ['repostaje', 'yoli_pasajero'], respuesta: [
      'INSP: ¿Quién es el del asiento de al lado?',
      'No sé cómo se llama. Me contó que se iba a León, a un trabajo con casa. Con ventana y todo.',
      'INSP: ¿Se conocían de antes?',
      'Ramiro le hablaba como a los clientes. Le enseñó la petaca y le dijo: «Luego brindamos».'
    ] },
    tique_bidon: { respuesta: [
      'INSP: Este es de Gonzalo.',
      'Bidón y aceite. A las diez menos veinte. Pagó con tarjeta y sin decir adiós. Él es así.'
    ], da: ['bidon_compra'] },
    matriz_bus: { da: ['billete'], respuesta: [
      'INSP: Ocho minutos antes de las seis. ¿Lo oyó?',
      'Oí monedas. Muchas. Y silbar. Alguien silbaba.',
      'INSP: ¿Qué silbaba?',
      'Un pasodoble. Tan contento. Pensé: «Mira, uno que lo pasó bien anoche».'
    ] },
    taquilla: { respuesta: [
      'INSP: ¿Es este el pasajero?',
      'Ese. Con esa sonrisa. (Cierra la novela.) Entonces lo de León…',
      'INSP: No había nada en León.',
      'Se peinó dos veces. Dos.'
    ], da: ['yoli_pasajero'] },
    foto_boda: { respuesta: [
      'INSP: Aquí está Ramiro.',
      'Con el mismo traje de anoche. ¿Quién se pone el traje bueno para venir a poner gasolina?'
    ], da: [] },
    petaca: { respuesta: [
      'INSP: ¿La había visto antes?',
      'La sacó Ramiro. Echó dentro el botellín de orujo, ahí, en el mostrador. Con un cuidado… Como un boticario.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Le suena esto?', 'No. Y yo me quedo con todo, menos con el sueldo.'],
    ['INSP: ¿Y esto?', 'Eso no pasó por mi caja.'],
    ['INSP: Mírelo un momento.', '(Pasa página.) No. Pero el duque tiene uno igual.']
  ]
},

casimiro: {
  ficha: 'Vende seguros desde hace cuarenta años. Lleva tirantes y cinturón, por si uno de los dos falla.',
  coartada: null,
  saludo: [
    'Límpiese los pies, si es tan amable. El sesenta por ciento de las caídas son en despachos.',
    'INSP: Inspectora De la Peña. ¿Y el otro cuarenta?',
    'En la bañera. Casimiro Bueno, corredor de seguros. ¿Está usted cubierta?',
    'INSP: Hoy, solo de lluvia.'
  ],
  saludoVuelta: [
    { si: 'ramiro_vivo', lineas: ['¿Con vida? A efectos de la póliza, es una noticia excelente.', 'INSP: A efectos de lo demás, regular.'] },
    ['Inspectora. He calculado que volvería usted. Ochenta por ciento.', 'INSP: ¿Y el resto?', 'Que se la hubiera llevado el mar.'],
    ['Adelante. Despacio. La alfombra tiene antecedentes.', 'INSP: La trataré con respeto.'],
    ['¿Ha pensado en lo de la cobertura?', 'INSP: He pensado en otras cosas, don Casimiro.']
  ],
  despedida: [
    ['INSP: Muchas gracias.', 'Cuidado con el escalón. No hay escalón. Pero cuidado.'],
    ['INSP: No comente esto con nadie.', 'Inspectora, yo no comento ni el tiempo. Compromete.'],
    ['Si cambia de idea, tengo una póliza contra rayos.', 'INSP: Me arriesgaré.']
  ],
  preguntas: [
    { id: 'ca_poliza', tema: 'La póliza', texto: 'El seguro de Ramiro', si: null, da: ['casimiro_abre'],
      respuesta: [
        'INSP: Ramiro Costales tenía un seguro con usted.',
        'Tenía. Tiene. A efectos de verbos, estoy pendiente de ustedes. Trescientos mil, si es accidente.',
        'INSP: Tengo la póliza. La encontré en su casa.',
        '¿La primera? Ah. (Tose.) Entonces no ha visto usted el suplemento.',
        'Me pidió discreción. Pero la discreción no cubre homicidios. Tenga la llave del archivador.'
      ],
      repetir: 'El cambio está en el archivador. La llave ya la tiene. Gire a la izquierda, que engancha.' },
    { id: 'ca_prisa', tema: 'La póliza', texto: '¿Cómo se la vendió?', si: null, da: [],
      respuesta: [
        'INSP: ¿Fue usted a buscar a Ramiro o vino él?',
        'Vino él. En cuarenta años, nadie ha venido solo a hacerse un seguro de vida. Tomé nota.',
        'INSP: ¿Preguntó algo especial?',
        'Cuánto se tarda en cobrar. Y si hacía falta… en fin. Si hacía falta que el cuerpo estuviera presentable.',
        '(Me lo ha dicho en voz tan baja que lo ha oído solo el chaleco.)'
      ],
      repetir: 'Preguntó cuánto se tarda en cobrar. Tres meses. Le pareció bien.' },
    { id: 'ca_cobro', tema: 'La póliza', texto: '¿Quién cobraría hoy?', si: 'suplemento', da: ['beneficiaria_lorena'],
      respuesta: [
        'INSP: Por la muerte de Ramiro Costales, ¿quién cobraría hoy?',
        'La señorita Vidal, de Vega de Ribón. La esposa, ni un céntimo.',
        'INSP: ¿Y la esposa lo sabía?',
        'No. Él insistió mucho: «No avisar en casa». Lo escribí yo mismo. Con reparos, pero con buena letra.'
      ],
      repetir: 'La señorita Vidal. Todo. A efectos prácticos, la señora Sautu no existe en ese papel.' },
    { id: 'ca_lorena', tema: 'Vega de Ribón', texto: '¿Conoce a esa mujer?', si: 'preg:casimiro.ca_cobro', da: [],
      respuesta: [
        'INSP: ¿Lorena Vidal sabe que es la beneficiaria?',
        'No lo firmó. No es obligatorio. Le mandé una carta de cortesía y él me pidió que la recuperase del buzón.',
        'INSP: ¿Y la recuperó?',
        'Él. Personalmente. Con una percha.'
      ],
      repetir: 'Que yo sepa, esa señorita no sabe nada. Él se encargó de que no lo supiera.' }
  ],
  alMostrar: {
    poliza: { da: ['casimiro_abre', 'poliza_begona'], respuesta: [
      'INSP: ¿La redactó usted?',
      'Coma por coma. Pero esta es la primera. Tiene un suplemento de hace tres semanas.',
      'INSP: ¿Un cambio?',
      'Un cambio… de persona. Tenga la llave del archivador. Yo voy a mirar por la ventana, que es más discreto.'
    ] },
    suplemento: { da: ['beneficiaria_lorena'], respuesta: [
      'INSP: «Prometida». ¿No le chocó, en un hombre casado?',
      'Me chocó. Pero no hay casilla para eso.'
    ] },
    ficha_dental: { respuesta: [
      'INSP: El muerto no es su cliente, don Casimiro.',
      '(Se sienta. Comprueba antes que está la silla.) Entonces no hay siniestro. Hay… hay una cosa muy fea.'
    ], da: [] },
    racor: { respuesta: [
      'INSP: ¿Paga usted si el accidente está preparado?',
      'Ni un céntimo. Cláusula catorce. Es mi favorita.'
    ], da: [] },
    libro_caja: { respuesta: [
      'INSP: ¿Sabía que Ramiro estaba arruinado?',
      'Pagó la prima en billetes pequeños. A efectos de sospecha, sospeché. A efectos de cobro, cobré.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Esto le dice algo?', 'No está cubierto. Es lo único que puedo decirle.'],
    ['INSP: ¿Y esto?', 'A efectos de este despacho, no he visto nada.'],
    ['INSP: Mire.', '(Mira con las gafas, sin las gafas y otra vez con las gafas.) No me consta.']
  ]
},

cova: {
  ficha: 'Lleva veinte años dando de cenar a desconocidos. No pregunta el apellido, pero cuenta los platos.',
  coartada: null,
  saludo: [
    'Pasa, hija, pasa. ¿Vienes de Irún o de más lejos?',
    'INSP: De comisaría. Inspectora De la Peña.',
    'Ay. (Mira el plato tapado.) Yo es que estoy esperando a uno que no me vino a cenar.'
  ],
  saludoVuelta: [
    { si: 'letra_ramiro', lineas: ['No voy a quitar el plato, inspectora. Hoy no.', 'INSP: No lo quite.'] },
    ['Siéntate al fuego. ¿Has comido?', 'INSP: En este pueblo solo me ofrecen empanada y malas noticias.'],
    ['Aquí estoy. Contando camas. Siempre me sale una de más.', '(No le digo nada. Ella ya lo sabe.)'],
    ['¿Se sabe algo, hija?', 'INSP: Se va sabiendo, Cova. Despacio y bien.']
  ],
  despedida: [
    ['INSP: Gracias, Cova.', 'Llévate pan. Con pan se piensa mejor.'],
    ['INSP: Voy a encontrar a quien lo hizo.', 'Ya lo sé, hija. Tú encuéntralo. Yo le guardo el sitio a Anselmo.'],
    ['Buen camino. Aquí se lo decimos a todo el mundo.', 'INSP: Hoy me hace falta.']
  ],
  preguntas: [
    { id: 'co_anselmo', tema: 'Anselmo', texto: 'El huésped de la 7', si: null, da: ['anselmo_trabajo', 'anselmo_sale'],
      respuesta: [
        'INSP: ¿Quién dormía aquí con la chapa número siete?',
        'Anselmo. El afilador. Vino para una noche y lleva tres semanas arreglándome las goteras.',
        'Ayer, a las nueve y media, se fue al cruce. Un señor bien vestido le daba trabajo en León. Con casa.',
        'INSP: ¿Lo vio usted, a ese señor?',
        'No. Anselmo me dijo: «Cova, por fin me va a escribir alguien a una dirección».'
      ],
      repetir: 'Se fue a las nueve y media, peinado y con la camisa buena. A León, me dijo. A León.' },
    { id: 'co_familia', tema: 'Anselmo', texto: '¿Tenía familia?', si: 'preg:cova.co_anselmo', da: [],
      respuesta: [
        'INSP: En su ficha, la casilla de familia está en blanco.',
        'Me preguntó qué ponía. Le dije: «Pon lo que tengas». Y lo dejó en blanco. Pero me tenía a mí.',
        'INSP: ¿Se lo dijo a ese señor? ¿Que no tenía a nadie?',
        'Seguramente. Anselmo no sabía mentir. Ni falta que le hacía.'
      ],
      repetir: 'Me tenía a mí. Y yo a él para las goteras. A nuestra edad, eso es familia.' },
    { id: 'co_anuncio', tema: 'El anuncio', texto: '¿Quién puso el papel?', si: 'anuncio', da: [],
      respuesta: [
        'INSP: ¿Quién clavó ese anuncio en el tablón?',
        'Apareció un martes, hace diez días. Me extrañó: los de fuera piden permiso.',
        'INSP: ¿Contestó alguien más?',
        'Un muchacho gallego. Volvió diciendo que no lo querían: que era bajo y tenía madre.',
        '(Bajo y con madre. Esas dos cosas le salvaron la vida.)'
      ],
      repetir: 'Hace diez días. Y al gallego no lo quisieron por bajo y por tener madre.' },
    { id: 'co_plato', tema: 'Anselmo', texto: 'El plato', si: null, da: [],
      respuesta: [
        'INSP: ¿Para quién es ese plato?',
        'Para Anselmo. Si hay viaje, vuelve uno con hambre. Son lentejas, que aguantan.',
        'INSP: ¿Siempre guarda la cena?',
        'Siempre. Hay gente que cree que a algunos no los echa de menos nadie. Pues mira: un plato.'
      ],
      repetir: 'Es el de Anselmo. No lo toques, hija.' }
  ],
  alMostrar: {
    objetos: { da: ['anselmo_trabajo', 'anselmo_sale'], respuesta: [
      'INSP: Una concha y una chapa. El número siete.',
      '(No las coge.) Las conchas las doy yo. Esa se la di yo.',
      'INSP: Lo siento mucho, Cova.',
      'Se iba a León. Un señor le había prometido un trabajo. Se fue a las nueve y media, tan peinado…'
    ] },
    taquilla: { da: ['anselmo_identidad'], respuesta: [
      'INSP: Se dejó aquí la muda buena.',
      'Porque pensaba volver a despedirse. Uno no se va para siempre dejando una camisa planchada.'
    ] },
    anuncio: { da: [],
      respuesta: [
        'INSP: Léame esto, Cova. ¿Qué ve?',
        '«Hombre solo, sin familia…» Lo leí cien veces y no lo vi. Pide un hombre como quien pide una talla.'
      ],
      variantes: [{ si: 'cadaver_otro foto_boda', da: [], respuesta: [
        'INSP: Edad, altura y que no lo busque nadie.',
        '(Tarda en contestar.) No buscaba un trabajador. Buscaba un hombre que se le pareciera.',
        '(Lo ha dicho ella. Yo solo lo había pensado.)'
      ] }] },
    foto_boda: { respuesta: [
      'INSP: ¿Ha visto por aquí al hombre del traje gris?',
      'Ramiro, el viajante. Vino el mes pasado a regalarnos unas perchas. Miraba mucho a la gente.',
      'INSP: ¿A alguien en especial?',
      'A los altos, hija. Ahora que lo dices, a los altos.'
    ], da: [] },
    petaca: { respuesta: [
      'INSP: ¿Era de Anselmo?',
      'Anselmo no bebía más que en Nochebuena. Si bebió, fue por educación. Era muy educado.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Le dice algo?', 'No, hija. Yo entiendo de sopas y de pies.'],
    ['INSP: ¿Y esto?', 'Eso no ha pasado por mi casa.'],
    ['INSP: Mírelo, por favor.', '(Se seca las manos y lo mira de verdad.) No. Lo siento.']
  ]
},

lorena: {
  ficha: 'Tiene la peluquería más bonita de Vega de Ribón y una boda para septiembre. El novio viaja mucho.',
  coartada: 'Fue la reina del baile en la verbena de su pueblo, a 60 km, hasta las tres.',
  saludo: [
    '¡Pase, pase! ¿Lavar y marcar? Tiene usted un pelo con muchísimas posibilidades.',
    'INSP: Y muy poco tiempo. Inspectora De la Peña.',
    '¿Inspectora? ¿Es por la licencia de los secadores? Lorena Vidal, para servirla.'
  ],
  saludoVuelta: [
    { si: 'ramiro_vivo', lineas: ['He tirado el anillo al cubo de los tintes. Ahora es azul.', 'INSP: Le queda mejor ahí que en el dedo.'] },
    ['¡Otra vez usted! ¿Se ha decidido por el flequillo?', 'INSP: Sigo sopesando las pruebas.'],
    ['Siéntese, que hablo mejor con unas tijeras en la mano.', 'INSP: Pues yo la escucho mejor desde aquí.'],
    ['Pregunte, mujer. Aquí no hay secretos. Bueno, hay todos, pero no son míos.']
  ],
  despedida: [
    { si: 'ramiro_vivo', lineas: ['INSP: ¿Tiene a alguien que la acompañe?', 'A medio pueblo. Y a doña Trini, que sigue debajo del secador.'] },
    ['INSP: Gracias, Lorena.', 'Vuelva sin prisa. Ese remolino tiene arreglo.'],
    ['INSP: No salga del pueblo, por favor.', '¿Yo? Si tengo tres permanentes.']
  ],
  preguntas: [
    { id: 'lo_novio', tema: 'Ramón', texto: 'Su prometido', si: null, da: ['lorena_ramon'],
      respuesta: [
        'INSP: Me han dicho que se casa usted.',
        '¡En septiembre! Con Ramón. Viaja en herramientas. Ha llegado esta mañana, en el autobús de las seis.',
        'INSP: ¿Está aquí?',
        'Arriba, durmiendo, pobrecito. Venía molido. Y con el pelo chamuscado de saltar hogueras, el muy crío.',
        '(Ramón. Ramiro. Hay quien ni para cambiar de nombre se esfuerza.)'
      ],
      variantes: [{ si: 'ramiro_vivo', da: ['lorena_ramon'], respuesta: [
        'INSP: Cuénteme cómo conoció a Ramón.',
        'Entró a venderme unas tijeras. Hace un año. Me dijo que era viudo. Viudo, inspectora.',
        'INSP: Se adelantó un poco.'
      ] }],
      repetir: [
        { si: 'ramiro_vivo', lineas: ['No me diga más «su prometido». Dígame «el pájaro».'] },
        ['Ramón. Está arriba durmiendo. Si le enseño una foto suya, se la enseño con babero, que se me cae la baba.', 'INSP: Fotos tengo yo también.']
      ] },
    { id: 'lo_noche', tema: 'La noche', texto: '¿Y usted, anoche?', si: null, da: [],
      respuesta: [
        'INSP: ¿Dónde pasó usted la noche de San Juan?',
        'En la plaza, bailando. Gané el concurso de pasodoble con el alcalde. Hasta las tres. Hay vídeo.',
        'INSP: ¿Sin Ramón?',
        'Me dijo que tenía que cerrar un negocio. «El último, reina. Y luego, tú y yo, a vivir».'
      ],
      repetir: 'Bailando con el alcalde. Hay vídeo, hay copa y hay un juanete.' },
    { id: 'lo_dinero', tema: 'Ramón', texto: 'Planes de futuro', si: 'preg:lorena.lo_novio', da: [],
      respuesta: [
        'INSP: Una boda es cara. ¿Cómo la pagan?',
        'Ramón espera una herencia. De una tía de Oviedo que está muy malita. Dice que en tres meses, cobramos.',
        'INSP: ¿En tres meses? ¿Tan exacto?',
        'Eso le dije yo. Que las tías no avisan. Y me contestó que esta era muy puntual.'
      ],
      repetir: 'La herencia de la tía. Tres meses. Ahora me gustaría saber si hay tía.' },
    { id: 'lo_seguro', tema: 'El seguro', texto: 'Trescientos mil euros', si: 'beneficiaria_lorena', da: [],
      respuesta: [
        'INSP: ¿Sabe usted que hay un seguro de vida a su nombre?',
        '¿A mi nombre? Yo tengo uno de los secadores. ¿Vida de quién?',
        'INSP: De Ramiro Costales.',
        'No conozco a ningún Ramiro. ¿Quién es?',
        '(No ha parpadeado. O es la mejor actriz de la provincia, o de verdad no lo sabe.)'
      ],
      variantes: [{ si: 'ramiro_vivo', da: [], respuesta: [
        'INSP: ¿Le habló él alguna vez del seguro?',
        'Nunca. Iba a decirme que era la herencia de la tía, ¿verdad?',
        'INSP: Seguramente.',
        'Y yo le habría comprado flores a la tía. Para el entierro.'
      ] }],
      repetir: 'No sabía nada. Y no quiero ni un euro de eso. Quiero mi año.' }
  ],
  alMostrar: {
    foto_boda: { da: ['lorena_ramon', 'ramiro_vivo'],
      respuesta: [
        'INSP: ¿Conoce al hombre del traje gris?',
        '¡Ramón! Qué guapo. ¿Y esa boda? ¿Y esa señora que lo coge del…?',
        'INSP: Se llama Ramiro Costales. Es su mujer. Y esta mañana, todo un pueblo lo daba por muerto.',
        '(Deja las tijeras. Se quita la bata. Se la vuelve a poner.) Está arriba. Suba. No quiero oírlo hablar.',
        '(Cruje la escalera. Baja un muerto, engominado y en calcetines. Nos vemos en comisaría, señor Costales.)'
      ],
      variantes: [{ si: 'ramiro_vivo', da: ['ramiro_vivo'], respuesta: ['INSP: ¿Quiere volver a ver la foto?', 'No. Pero dígale a esa mujer que lleva unos zapatos preciosos. Aunque estén rotos.'] }] },
    matriz_bus: { da: ['lorena_ramon'], respuesta: [
      'INSP: ¿Reconoce a este viajero?',
      'De espaldas y en miniatura… ¡Es mi Ramón! Ese maletín no lo suelta ni para bailar.',
      'INSP: ¿Dónde está ahora?',
      'Arriba, durmiendo. ¿Pasa algo?'
    ] },
    suplemento: { respuesta: [
      'INSP: Lea esto. Donde pone «prometida».',
      'Lorena Vidal. Soy yo. ¿Y quién es Ramiro Costales? ¿Por qué me iba a dejar a mí nada ese señor?'
    ], da: [] },
    muestrario: { respuesta: [
      'INSP: ¿Lo abrió usted?',
      'Quise limpiárselo esta mañana, que olía a gasolina. Me gritó. Nunca me había gritado.'
    ], da: [] },
    petaca: { respuesta: [
      'INSP: ¿Ha visto esta petaca?',
      'La llevaba siempre. Esta mañana le dije: «¿Y la petaca?». Y me dijo que se la había regalado a un amigo.'
    ], da: [] },
    anuncio: { respuesta: [
      'INSP: ¿Conoce la letra?',
      'Es la de mis cartas. Las erres así, con patita. (Lee.) Esto… esto no es una carta de amor.'
    ], da: [] },
    taquilla: { respuesta: [
      'INSP: Este es el hombre que murió en su lugar.',
      '(Mira la foto mucho rato.) Tiene cara de dejarse cortar el pelo sin rechistar.',
      'Los buenos se dejan.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Le suena esto?', 'De nada. ¿Seguro que no quiere unas mechas?'],
    ['INSP: ¿Y de esto, qué me dice?', 'Que no pega con nada de lo mío.'],
    ['INSP: Fíjese, Lorena.', '(Se fija, con el peine en la boca.) No. Lo siento, cariño.']
  ]
},

ramiro: {
  ficha: 'Viajante de herramientas. Vende a la gente lo que la gente quiere oír. Hoy intenta venderme que está vivo de milagro.',
  coartada: 'Dice que fue un accidente y que huyó por miedo.',
  saludo: [
    'INSP: Señor Costales. Para estar muerto, tiene usted buen color.',
    '(Sonríe.) Inspectora, qué ganas tenía de aclarar este malentendido. Llámeme Ramiro.',
    'INSP: ¿Ramiro o Ramón?',
    'Eso es otro malentendido.'
  ],
  saludoVuelta: [
    { si: 'ramiro_derrumbe', lineas: ['INSP: Su abogado llega en el autobús.', '(No sonríe. Es la primera vez que le veo la cara de verdad.)'] },
    { si: 'ramiro_mentira', lineas: ['Inspectora, le voy a ser completamente sincero.', 'INSP: Es la tercera vez que me lo dice. ¿Las otras dos era una muestra gratis?'] },
    ['¡Mi inspectora favorita! ¿Un café? Bueno, el café lo pone usted.', 'INSP: Aquí el café es parte de la condena.'],
    ['Me alegra verla. Se lo digo de corazón.', '(De corazón, pero mirando la puerta.)'],
    ['Usted y yo nos vamos a entender. Yo entiendo a todo el mundo.', 'INSP: Pues a mí me está costando.']
  ],
  despedida: [
    { si: 'ramiro_derrumbe', lineas: ['INSP: Se llamaba Anselmo. Por si alguna vez se lo pregunta.', '…'] },
    ['INSP: No se vaya, Ramiro.', 'Ja. Muy bueno. ¿Puedo hacer una llamada?', 'INSP: ¿A cuál de las dos?'],
    ['Lo que necesite. El cliente siempre tiene razón.', 'INSP: Yo no soy su clienta. Soy su factura.']
  ],
  silencio: { si: 'ramiro_derrumbe', lineas: [
    ['Con mi abogado, inspectora. Todo, con mi abogado.'],
    ['INSP: ¿No quiere verlo?', '…', '(El vendedor se ha quedado sin género.)']
  ] },
  preguntas: [
    { id: 'ra_version', tema: 'La noche', texto: '¿Qué pasó?', si: '!ramiro_derrumbe', da: ['version_accidente'],
      respuesta: [
        'INSP: Cuénteme la noche del veintitrés.',
        'Una desgracia. Llevaba a un hombre que hacía autostop. Paré en la curva porque tenía… una necesidad.',
        'INSP: ¿Y él?',
        'Se quedó dentro. Me había pedido un cigarro. Yo estaba de espaldas y, de pronto, ¡fuego! Todo el coche.',
        'Intenté abrir la puerta. Mire, tengo el pelo quemado. No pude. Es horrible, inspectora.',
        '(Lo cuenta muy bien. Con pausas y todo.)'
      ],
      repetir: 'El cigarro, el fuego, el susto. Una desgracia, inspectora. No hay más.' },
    { id: 'ra_pasajero', tema: 'La noche', texto: '¿Dónde lo recogió?', si: 'preg:ramiro.ra_version !ramiro_derrumbe', da: ['ramiro_medianoche'],
      respuesta: [
        'INSP: ¿Dónde recogió a ese hombre?',
        'En la carretera, sería medianoche. Llovía. Me dio pena. Uno tiene corazón.',
        'INSP: ¿Lo conocía?',
        'De nada. No lo había visto en mi vida. Ni le pregunté el nombre.'
      ],
      variantes: [{ si: 'ramiro_mentira', da: ['ramiro_medianoche'], respuesta: [
        'INSP: Usted declaró que lo recogió a medianoche, por pena.',
        'Las horas se me confunden. El corazón no lleva reloj.',
        'INSP: Las gasolineras, sí.'
      ] }],
      repetir: 'A medianoche, más o menos. Un desconocido. Por hacer un favor, mire.' },
    { id: 'ra_ayuda', tema: 'La noche', texto: '¿Y no pidió ayuda?', si: 'preg:ramiro.ra_version !ramiro_derrumbe', da: ['ramiro_nadie'],
      respuesta: [
        'INSP: Un hombre se quema en su coche. ¿A quién avisó?',
        'Salí corriendo a buscar ayuda. Gritando. No encontré a nadie. Ni un alma en toda la carretera.',
        'INSP: ¿Y el móvil?',
        'Sin batería. Y luego me entró el pánico y me subí al primer autobús. El miedo es muy malo.'
      ],
      repetir: 'Corrí, grité y no había nadie. ¿Qué podía hacer yo solo?' },
    { id: 'ra_hoguera', tema: 'La noche', texto: '«Vaya hoguera»', si: 'nel_hombre ramiro_nadie !ramiro_derrumbe', da: ['ramiro_mentira'], desmiente: 'ra_ayuda',
      respuesta: [
        'INSP: Se cruzó con dos chicos a la una y cinco. Les dijo: «Vaya hoguera tienen montada ahí arriba».',
        '…',
        'Estaba en estado de shock. Uno dice cosas. A mí me sale ser amable.',
        'INSP: Buscaba ayuda y encontró a dos personas con linterna. Y les dio conversación.',
        '(Por un momento, la sonrisa se le queda puesta y vacía, como un escaparate de noche.)'
      ],
      repetir: 'Fue el shock, inspectora. El shock es muy educado.' },
    { id: 'ra_quien', tema: 'El coche', texto: 'La avería', si: '!ramiro_derrumbe', da: ['ramiro_acusa'],
      respuesta: [
        'INSP: ¿El coche le había dado problemas?',
        'Olía a gasolina. Lo llevé a Fermín esa misma tarde. Y mire, no quiero acusar a nadie…',
        'INSP: Pero.',
        'Pero le debo dinero y me tenía ganas. Y mi cuñado juró quemarme el coche conmigo dentro.',
        'Ese fuego era para mí, inspectora. Yo soy la víctima. El pobre hombre se puso en medio.',
        '(Y lo malo es que podría ser verdad. Alguien tocó esa tubería. Hay que saber dónde y con qué.)'
      ],
      repetir: 'Me querían matar a mí. Busque en el taller. Busque en la tienda. A mí déjeme descansar.' },
    { id: 'ra_racor', tema: 'El coche', texto: '¿Dónde la aflojaron?', si: 'racor_alli ramiro_acusa !ramiro_derrumbe', da: [],
      respuesta: [
        'INSP: Su coche anduvo treinta y un kilómetros tras salir del taller. Con la tubería floja, imposible.',
        'Pues… se iría aflojando. Con los baches.',
        'INSP: Tiene mordiscos de llave. La aflojaron en la curva. ¿Quién más había en la curva?',
        'El pasajero. ¡El pasajero! A saber qué andaba tocando mientras yo… estaba de espaldas.',
        '(Un hombre dormido no usa una llave inglesa.)'
      ],
      repetir: 'Yo no entiendo de tuberías. Yo solo vendo las llaves.' },
    { id: 'ra_vidas', tema: 'Sus dos vidas', texto: 'Ramiro y Ramón', si: '!ramiro_derrumbe', da: [],
      respuesta: [
        'INSP: Una esposa en Puerto Ortiga y una novia en Vega de Ribón.',
        'Ser generoso con el cariño no es delito.',
        'INSP: No. Lo que me llama la atención es que uno de los dos sobraba. Y anoche se murió.',
        'Muy fina, inspectora. Pero querer empezar de nuevo no es querer matar.'
      ],
      repetir: 'Me equivoqué con ellas. Eso se lo reconozco. Es lo único que le reconozco.' },
    { id: 'ra_seguro', tema: 'Sus dos vidas', texto: 'Tres meses para cobrar', si: 'suplemento !ramiro_derrumbe', da: [],
      respuesta: [
        'INSP: El dos de junio puso el seguro a nombre de Lorena.',
        'Un detalle romántico.',
        'INSP: Un detalle que solo se cobra si usted está muerto. A ella le habló de la herencia de una tía.',
        'Tengo una tía, inspectora.',
        'INSP: ¿Está asegurada?'
      ],
      repetir: 'La gente se hace seguros. Pregúntele a Casimiro: hasta contra los rayos.' },
    { id: 'ra_nombre', tema: 'El hombre del coche', texto: '¿Cómo se llamaba?', si: 'anselmo_identidad', da: [],
      respuesta: [
        'INSP: El hombre de su coche. ¿Cómo se llamaba?',
        'Ya le digo que no se lo pregunté.',
        'INSP: Le pasó la petaca, lo llevó en coche dos horas y no le preguntó el nombre.',
        'No surgió.',
        'INSP: Anselmo Ruda. Se peinó dos veces para ir con usted.'
      ],
      variantes: [{ si: 'ramiro_derrumbe', da: [], respuesta: [
        'INSP: ¿Por qué él, Ramiro?',
        '(Tarda.) Me dijo que no tenía a nadie. Que nadie lo iba a echar en falta.',
        'INSP: En el albergue le tienen guardado un plato de lentejas. Desde ayer.',
        '(No contesta. Es lo primero que no ha sabido vender.)'
      ] }],
      repetir: 'No lo sé. No me acuerdo. ¿Podemos hablar de otra cosa?' },
    { id: 'ra_llave', tema: 'El coche', texto: 'La llave inglesa', si: 'ramiro_mentira ramiro_medianoche ramiro_nadie ramiro_acusa muestrario_llave racor_adrede', da: ['ramiro_derrumbe'],
      respuesta: [
        'INSP: Veinte herramientas, y solo una está sucia. Tiene una mella. La misma mella que hay en la tubería.',
        'Esa llave la ha tocado mucha gente. En las ferias…',
        'INSP: Solo tiene sus huellas. ¿Por qué no la tiró al mar? Lo tenía a diez metros.',
        '…',
        'Porque se habría notado el hueco.',
        '(Lo ha dicho solo. Y él también lo ha oído.)',
        'Quiero un abogado.'
      ],
      variantes: [{ si: 'ramiro_derrumbe', da: ['ramiro_derrumbe'], respuesta: ['INSP: La llave es suya, Ramiro. Y la mella también.', 'Con mi abogado.', '(Ya no me llama inspectora favorita.)'] }],
      repetir: 'No tengo nada que añadir. Nada.' }
  ],
  alMostrar: {
    camara: { da: ['ramiro_mentira', 'ramiro_medianoche'], desmiente: 'ra_pasajero',
      respuesta: [
        'INSP: Son las 22:15. Usted paga. ¿Y ese de la gorra?',
        '(Se inclina a mirar. Tarda más de la cuenta.) Ah. Sí. Lo recogería antes, entonces.',
        'INSP: ¿Antes de la medianoche en que lo recogió?',
        'Bueno, dimos una vuelta. Hacía mala noche. Charlamos. Buena persona.',
        'INSP: De la que no sabe usted ni el nombre.'
      ],
      variantes: [{ si: 'ramiro_mentira', da: ['ramiro_medianoche'], respuesta: ['INSP: Dos horas y media con él. De las diez a la una menos veinte.', 'Se me pasó el tiempo volando. Ya le digo que era muy buena persona.'] }] },
    anuncio: { da: ['ramiro_mentira'], desmiente: 'ra_pasajero',
      respuesta: [
        'INSP: «Hombre solo, sin familia, alto». Es su letra.',
        'Quería ayudar a alguien. Un puesto en León, un contacto mío…',
        'INSP: ¿Qué contacto?',
        '…',
        'Está bien. Lo cité yo. Pero lo del fuego fue un accidente. Eso se lo juro.',
        '(Pidió un hombre de su edad y de su talla. Como quien encarga un traje.)'
      ],
      variantes: [{ si: 'ramiro_mentira', da: [], respuesta: ['INSP: ¿Por qué tenía que ser alto?', 'Para… para el trabajo. Había estanterías.', '(Estanterías. En León.)'] }] },
    petaca: { respuesta: [
      'INSP: Su petaca. Con somnífero.',
      'Se la dejé a él. Si se echó algo dentro, yo qué sé. La gente toma cosas.',
      'INSP: Estaba en la cuneta, al final de la raya de gasolina. Él no salió del coche.',
      'Se me… caería a mí. Al correr.'
    ], da: [] },
    matriz_bus: { respuesta: [
      'INSP: Cinco horas sentado en una marquesina. Y silbando.',
      'Silbo cuando estoy nervioso.',
      'INSP: ¿Pasodobles?',
      'Soy muy nervioso.'
    ], da: [] },
    suplemento: { respuesta: [
      'INSP: «No avisar en casa».',
      'Para no disgustar a Begoña. Yo siempre pienso en los demás.'
    ], da: [] },
    poliza: { respuesta: [
      'INSP: El doble, si es accidente.',
      'Casimiro es muy buen vendedor. Me lo colocó.',
      'INSP: Casimiro dice que fue usted a buscarlo.'
    ], da: [] },
    racor: { da: ['ramiro_acusa'], respuesta: [
      'INSP: ¿Sabe lo que es esto?',
      'Un racor. Del doce, del catorce… ¿Está flojo? ¡Se lo dije! ¡Fermín! Ese hombre me la tenía jurada.',
      '(Para no entender de mecánica, ha acertado la medida.)'
    ] },
    factura: { da: ['ramiro_acusa'], respuesta: [
      'INSP: La factura del taller.',
      '¡Ahí lo tiene! Tocó la tubería esa misma tarde. ¿Qué más quiere?',
      'INSP: La resta de los kilómetros.'
    ] },
    cuentakm: { respuesta: [
      'INSP: El cuentakilómetros ha aguantado.',
      '¿Ah, sí? (Se toca el pelo quemado.) Qué bien hacían antes las cosas.'
    ], da: [] },
    muestrario: { da: [],
      respuesta: [
        'INSP: Su maletín.',
        'Con cuidado, que son muestras. Esa llave se me ensució… cambiando una rueda.',
        'INSP: ¿Con gasolina?',
        'Era una rueda muy sucia.',
        '(Antes de apretarle con la llave, quiero oírle el cuento entero. Y pillarlo en él.)'
      ],
      variantes: [{ si: 'ramiro_mentira ramiro_medianoche ramiro_nadie ramiro_acusa racor_adrede', da: ['ramiro_derrumbe'], respuesta: [
        'INSP: Diecinueve limpias y una negra. Esa mella es la que mordió la tubería, Ramiro.',
        'La habrá usado alguien. En las ferias la toca todo el mundo.',
        'INSP: Solo están sus huellas. Pudo tirarla al mar. ¿Por qué no lo hizo?',
        'Porque se habría notado el hueco.',
        '…',
        'Quiero un abogado.'
      ] }] },
    libro_caja: { respuesta: [
      'INSP: Cuarenta y ocho mil euros.',
      'Un préstamo entre familia. Se lo iba a devolver a Gonzalo. En tres meses.',
      'INSP: Lo que tarda en pagar un seguro.'
    ], da: [] },
    foto_boda: { respuesta: [
      'INSP: ¿Se reconoce?',
      'Salgo favorecido. ¿Cómo está Begoña?',
      'INSP: Aliviada, por no ser viuda. Y furiosa, por el mismo motivo.'
    ], da: [] },
    taquilla: { respuesta: [
      'INSP: Mírelo a la cara. Anselmo Ruda.',
      '(Mira la foto, la mesa, la foto.) No se enteró de nada, ¿verdad?',
      'INSP: ¿Por qué lo da usted por hecho?',
      '(Cierra la boca. Tarde.)'
    ], da: [] },
    reguero: { respuesta: [
      'INSP: Cinco metros de gasolina en línea recta.',
      'Gotearía al parar. La cuesta, ya sabe.',
      'INSP: La raya va cuesta arriba.'
    ], da: [] },
    cuaderno_faro: { respuesta: [
      'INSP: Veintidós minutos parado y a oscuras. Larga necesidad, la suya.',
      'Hablábamos. De la vida. Se ve muy bien el mar.',
      'INSP: Lloviendo. Con las luces apagadas.'
    ], da: [] },
    informe_forense: { respuesta: [
      'INSP: El hombre dormía profundamente cuando empezó el fuego.',
      '¿Dormía? Pues se dormiría con el cigarro. Pasa mucho.',
      'INSP: Me dijo que acababa de pedírselo.',
      'Era muy… de dormirse.'
    ], da: [] },
    registro_llamadas: { respuesta: [
      'INSP: Su móvil no se quedó sin batería. Lo apagó usted a las 21:05.',
      'Para ahorrar.',
      'INSP: ¿Batería o testigos?'
    ], da: [] },
    bidon: { respuesta: [
      'INSP: El bidón de su cuñado.',
      '¡Se lo dije! ¡Gonzalo! ¡Ahí tiene su gasolina!',
      'INSP: Lleva aceite. La del incendio, no. ¿Quiere probar con otro pariente?'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Y esto?', 'Ni idea. Pero si le interesa, le consigo uno a buen precio.'],
    ['INSP: ¿Le dice algo?', 'Nada, inspectora. Y créame que me encantaría ayudarla.'],
    ['INSP: Mírelo bien.', '(Lo mira como miran los vendedores lo de la competencia.) No me suena.']
  ]
},

anselmo: {
  ficha: 'Afilador ambulante, 47 años. Iba de pueblo en pueblo con su rueda y su silbato. Creía que por fin iba a tener una dirección.',
  coartada: null, preguntas: [], alMostrar: {}, neutras: []
},

tecnica: {
  ficha: 'Firma los informes y tutea al microscopio. No se ha acostado desde que llegó el coche quemado.',
  coartada: null,
  saludo: [
    'De la Peña. Hueles a hoguera.',
    'INSP: Y tú a café de tres turnos. ¿Has dormido?',
    'He parpadeado despacio. ¿Cuenta?'
  ],
  saludoVuelta: [
    { si: 'ramiro_derrumbe', lineas: ['¿Se vino abajo con la mella?', 'INSP: Con el hueco. Le pudo el hueco.', 'Ay, los ordenados. Nos dan la vida.'] },
    { si: 'ramiro_vivo', lineas: ['Es la primera vez que un muerto mío coge el autobús.', 'INSP: No era tuyo, Inés. Nunca lo fue.'] },
    ['¿Me traes algo o vienes a calentarte con el microscopio?', 'INSP: Ramón siempre me recibe mejor que tú.'],
    ['Pasa. Si ves la planta más alta, disimula. Se lo está creyendo.', 'INSP: Yo la veo normal.', 'Eso, tú disimula.'],
    ['No me digas que hay otro coche.', 'INSP: Con uno me sobra.']
  ],
  despedida: [
    ['INSP: Échate un rato.', 'Cuando los dientes dejen de hablarme.'],
    ['INSP: Me voy, que aquí hace más frío que en la curva.', 'Llévate la bufanda. La otra, la tuya.'],
    ['Si algo se ha quemado, tráemelo igual. Lo quemado también habla.', 'INSP: Ya. Pero bajito.']
  ],
  preguntas: [
    { id: 'in_muerto', tema: 'El hombre del coche', texto: '¿Es Ramiro?', si: null, da: [],
      respuesta: [
        'INSP: ¿Es Ramiro Costales, sí o no?',
        'Su coche, su altura y su edad. Eso no es una identificación, es una coincidencia con ruedas.',
        'INSP: ¿Qué te hace falta?',
        'Dientes. Consígueme la ficha de su dentista. Los dientes aguantan mil grados y no mienten nunca.'
      ],
      variantes: [{ si: 'cadaver_otro', da: [], respuesta: [
        'INSP: ¿Seguro que no es Ramiro?',
        'A Ramiro le faltan las cuatro muelas del juicio. Este hombre las tiene todas. Las muelas no vuelven, De la Peña.',
        'INSP: ¿Y quién es?',
        'Mira lo que llevaba encima. Está limpio, en la estantería.'
      ] }],
      repetir: [
        { si: 'cadaver_otro', lineas: ['No es Ramiro. Lo que llevaba encima está en la estantería. Empieza por ahí.'] },
        ['Tráeme la ficha del dentista y te lo digo en una hora.']
      ] },
    { id: 'in_humo', tema: 'El hombre del coche', texto: '¿Sufrió?', si: null, da: [],
      respuesta: [
        'INSP: Dime la verdad. ¿Se enteró?',
        'No. Dormía como un tronco. Somnífero para tres. El humo hizo lo demás, y él ni abrió los ojos.',
        'INSP: Menos mal.',
        'Ya. Pero alguien que se duerme así no enciende cigarros, ¿sabes? Apúntate eso.'
      ],
      repetir: 'No se enteró. Y dormido no se fuma. Guárdate esa frase para cuando te cuenten un cuento.' },
    { id: 'in_analisis', tema: 'El laboratorio', texto: '¿Qué puedes comparar?', si: null, da: [],
      respuesta: [
        'INSP: ¿Qué te traigo?',
        'Gasolinas, porque no hay dos iguales. Llaves, porque cada una muerde a su manera. Y letras.',
        'INSP: ¿Las llaves muerden?',
        'Una mella en la mordaza deja siempre la misma raya. Es la huella dactilar de una herramienta.'
      ],
      repetir: 'Gasolinas, mordiscos de llave y letras. Hoy estoy muy completa.' },
    { id: 'in_metodo', tema: 'El laboratorio', texto: 'Creo que ya lo tengo', si: 'ramiro_mentira muestrario_llave', da: [],
      respuesta: [
        'INSP: Creo que ya sé quién fue.',
        'Saberlo es gratis. El fiscal te pedirá cuatro pruebas, el cómo y el porqué.',
        'INSP: ¿Cuáles eliges tú?',
        'Las que hablen de esa persona, no solo del fuego. Que hubo fuego ya lo sabe hasta el farero.'
      ],
      repetir: 'Cuatro pruebas que señalen a alguien. Y el cómo y el porqué, que esta vez van aparte.' }
  ],
  alMostrar: {
    informe_forense: { respuesta: [
      'INSP: ¿Por qué has puesto «sin confirmar»?',
      'Porque todo el mundo lo había confirmado antes que yo. Y eso me pone de muy mal humor.'
    ], da: [] },
    petaca: { respuesta: [
      'INSP: Dos juegos de huellas. ¿Qué te dice eso?',
      'Que uno la preparó y otro bebió. Las de Ramiro están en el cuerpo. Las otras, en el cuello, donde se bebe.'
    ], da: [] },
    racor: { respuesta: [
      'INSP: ¿Reconocerías la llave que hizo esto?',
      'Entre mil. La mella deja una raya torcida, como una cicatriz. Tráemela y verás qué foto más bonita.'
    ], da: [] },
    llave_taller: { respuesta: [
      'INSP: ¿Y las llaves de Fermín?',
      'Son fijas. Abrazan la tuerca, no la muerden. La mella que busco es de una llave inglesa. No es ninguna de estas.'
    ], da: [] },
    bidon: { respuesta: [
      'INSP: ¿Segura con lo del aceite?',
      'El aparato separa cada líquido en picos. El del bidón tiene uno enorme de aceite. El de la curva, ni un granito.'
    ], da: [] },
    ficha_dental: { respuesta: [
      'INSP: ¿No hay error posible?',
      'A uno le pueden sacar una muela. Lo que no pueden es devolvérsela. Es matemática con encías.'
    ], da: [] },
    anuncio: { respuesta: [
      'INSP: Disimuló la letra.',
      'La letra, sí. La mano, no. Todos creemos que hacemos las mayúsculas iguales, y qué va.'
    ], da: [] },
    muestrario: { respuesta: [
      'INSP: ¿Pondrías la mano en el fuego?',
      'Qué expresión más fea para hoy. Pero sí: esta llave y esa tuerca se conocen.'
    ], da: [] }
  },
  neutras: [
    ['INSP: ¿Y con esto?', 'Bonito. Pero no me habla.'],
    ['INSP: ¿Te sirve?', 'Para tu cuaderno, sí. Para mis tubos, no.'],
    ['INSP: ¿Qué hago con esto?', 'Júntalo con otra cosa. Hay pruebas que solas no dicen ni mu.']
  ]
}
};
PERSONAS.forEach(p => Object.assign(p, DIALOGOS[p.id]));

/* ───────────────────────── AYUDA (Inés, por teléfono) ─────────────────────────
   Se da la primera cuya condición se cumple. Orienta; no dice quién fue. */
const AYUDA = [
  { si: '!coche_ramiro', texto: 'Empieza por la cabo Olaya, en la curva. Pregúntale qué tenemos. Sabe más de fuego que tú y yo juntas.' },
  { si: '!reguero', texto: 'En la curva, mira el suelo: de la mancha negra sale una lengua muy recta. Eso no me gusta.' },
  { si: '!lab:reguero', texto: 'Tengo la muestra del suelo quemado. Pregúntame por ella.' },
  { si: '!tacon', texto: 'En la gravilla de la curva hay algo rojo. Recógelo, aunque luego no sea lo que parece.' },
  { si: '!petaca', texto: 'Mira en la cuneta de la curva, entre la hierba. Algo brilla justo donde acaba la raya quemada.' },
  { si: '!lab:petaca', texto: 'La petaca tiene huellas. Compáralas en el laboratorio, y luego te cuento lo que había dentro.' },
  { si: '!olaya_parque', texto: 'Pregúntale a Olaya, en la curva, adónde se han llevado el coche. Hay que verle las tripas.' },
  { si: '!racor', texto: 'Ve al parque de bomberos, en la plaza, y mira la tubería del motor. La tuerca, sobre todo.' },
  { si: '!lab:racor', texto: 'Esa tuerca floja tiene marcas. Pregúntame por ella: las herramientas muerden cada una a su modo.' },
  { si: '!cuentakm', texto: 'Mira el salpicadero del coche, en el parque de bomberos. Los números de metal aguantan mucho.' },
  { si: '!cuaderno_faro', texto: 'Sube al faro. El farero lo apunta todo, y desde allí se ve la curva entera.' },
  { si: '!evaristo_silencio', texto: 'Habla con don Evaristo, en el faro: qué vio anoche y, sobre todo, qué no oyó.' },
  { si: '!informe_forense', texto: 'Ven a verme. Del pueblo a comisaría en el coche patrulla, y al laboratorio. El informe está en mi mesa.' },
  { si: '!begona_dice_casa', texto: 'Begoña, la mujer de Ramiro, está en su casa, encima de la tienda. Pregúntale por la noche. Con tacto.' },
  { si: '!poliza', texto: 'En casa de Begoña hay un cajón entreabierto en el aparador. Asoma un papel muy serio.' },
  { si: '!foto_boda', texto: 'Mira la foto de la repisa, en casa de Begoña. Fíjate en los pies.' },
  { si: '!lab:tacon', texto: 'Tengo mirado el tacón rojo. Pregúntame por él, que tiene pelusa.' },
  { si: '!ficha_dental', texto: 'Necesito la ficha del dentista de Ramiro. Estará en las carpetas de médicos, en su casa.' },
  { si: '!lab:ficha_dental', texto: 'Ya he comparado la dentadura. Llámame. Y siéntate antes.' },
  { si: '!objetos', texto: 'Ahora ya puedes ver lo que llevaba encima ese hombre. Está en la estantería de mi laboratorio.' },
  { si: '!libro_caja', texto: 'En la tienda de abajo, Efectos Navales Sautu, el libro de caja está abierto. Échale un ojo a las iniciales.' },
  { si: '!gonzalo_dice_playa', texto: 'Pregúntale a Gonzalo, en la tienda, dónde pasó la noche. Tápate un poco los oídos.' },
  { si: '!registro_alarma', texto: 'En la tienda de Gonzalo hay una alarma junto a la puerta. Las alarmas no tienen cuñados: dicen la verdad.' },
  { si: '!foto_hoguera', texto: 'En la playa hubo verbena, y alguien hizo fotos. Mira esa cámara: las horas importan.' },
  { si: '!gonzalo_verdad', texto: 'Lo que cuenta Gonzalo no casa con las fotos ni con la alarma. Enséñale una de las dos.' },
  { si: '!bidon', texto: 'En la playa hay una barca, y en la barca, un bidón. Tráeme una muestra.' },
  { si: '!lab:bidon', texto: 'Tengo analizada la gasolina del bidón. Pregúntame. Dos gasolinas nunca son iguales.' },
  { si: '!nel_hombre', texto: 'Habla con Nel, el chico de la playa. Pregúntale por dónde volvió a casa.' },
  { si: '!nel_reconoce', texto: 'Nel vio una cara. Enséñale una buena foto y que olvide lo que le han contado. Está en la playa.' },
  { si: '!tique_bidon', texto: 'En la gasolinera guardan los tiques en un pincho, sobre el mostrador. Míralos.' },
  { si: '!camara', texto: 'La gasolinera tiene cámara. Mira el monitor: quién pasó anoche, y con quién.' },
  { si: '!yoli_pasajero', texto: 'Pregúntale a Yoli, en la gasolinera, por el pasajero. Las de noche se fijan mucho.' },
  { si: '!matriz_bus', texto: 'Quien se queda sin coche y no quiere que lo vean, coge un autobús. Mira la máquina de billetes de la gasolinera.' },
  { si: '!factura', texto: 'Enfrente de la gasolinera hay un taller. Mira el talonario de facturas. Los kilómetros también.' },
  { si: '!llave_taller', texto: 'En el taller, mira el panel de las llaves. Compáralas en la cabeza con lo que te dije de la tuerca.' },
  { si: '!racor_alli', texto: 'Haz una resta: kilómetros del coche menos kilómetros de la factura. Y llévasela a Olaya, al parque.' },
  { si: '!fermin_dice_cama', texto: 'Pregúntale a Fermín, en el taller, qué hacía anoche a esa hora.' },
  { si: '!grua_llega', texto: 'Pregúntale a Olaya quién llegó primero a la curva. Me ha dicho que lo subrayó dos veces.' },
  { si: '!fermin_verdad', texto: 'Fermín dice que dormía, pero su grúa llegó antes que el aviso. Pregúntale por eso, en el taller.' },
  { si: '!registro_llamadas', texto: 'Ha llegado el listado de llamadas. Está en el archivador de comisaría, debajo de la cafetera.' },
  { si: '!begona_verdad', texto: 'El farero vio un coche blanco. Vuelve con Begoña y pregúntale por él.' },
  { si: '!taquilla', texto: 'La chapa y la concha son del albergue de peregrinos, en la plaza. Busca la taquilla número siete.' },
  { si: '!anselmo_trabajo', texto: 'Habla con Cova, la del albergue, del huésped de la siete. Despacio, que le tenía cariño.' },
  { si: '!anuncio', texto: 'En el albergue hay un tablón de anuncios. Lee con mucha atención lo que piden.' },
  { si: '!lab:anuncio', texto: 'He comparado la letra del anuncio. Pregúntame de quién es.' },
  { si: '!casimiro_abre', texto: 'Lleva la póliza a la correduría, en la plaza. Don Casimiro sabe algo y está deseando no contarlo.' },
  { si: '!suplemento', texto: 'Ya tienes la llave del archivador de Casimiro. Mira qué cambió en ese seguro.' },
  { si: '!lugar:peluqueria', texto: 'Ya tienes un pueblo y un nombre: Vega de Ribón y Lorena Vidal. Coge el autobús en la gasolinera.' },
  { si: '!lorena_ramon', texto: 'Estás en Vega de Ribón. Pregúntale a Lorena por su prometido.' },
  { si: '!ramiro_vivo', texto: 'Enséñale a Lorena la foto de la boda. Y ten una silla a mano. Para ella.' },
  { si: '!muestrario', texto: 'En la peluquería hay un maletín metálico, detrás del perchero. Ahora ya sabes de quién es. Ábrelo.' },
  { si: '!lab:muestrario', texto: 'He comparado una llave del maletín con la tuerca del coche. Pregúntame.' },
  { si: '!version_accidente', texto: 'Tienes a Ramiro sentado en comisaría. Escucha primero su versión entera. No lo interrumpas.' },
  { si: '!ramiro_medianoche', texto: 'Sigue con Ramiro, en comisaría: pregúntale dónde y a qué hora recogió a su pasajero.' },
  { si: '!ramiro_nadie', texto: 'Pregúntale a Ramiro si pidió ayuda. Está en comisaría.' },
  { si: '!ramiro_acusa', texto: 'Pregúntale a Ramiro por la avería del coche. A ver a quién le echa la culpa.' },
  { si: '!ramiro_mentira', texto: 'Ramiro dice que recogió a ese hombre a medianoche. Enséñale la cámara de la gasolinera.' },
  { si: '!ramiro_derrumbe', texto: 'Queda la tubería: quién la aflojó y con qué. Pregúntale a Ramiro por la llave inglesa.' },
  { si: null, texto: 'Lo tienes todo. Elige cuatro pruebas que hablen de una persona, no solo del fuego. Y piensa en el cómo y el porqué.' }
];

/* ───────────────────────── SOLUCIÓN ───────────────────────── */
const FINAL = [
  { texto: 'Ramiro Costales tenía dos vidas y dinero para ninguna. Había vaciado la tienda de su cuñado y debía mucho a gente con poca paciencia. Decidió que lo más barato era morirse.' },
  { texto: 'Puso su seguro a nombre de Lorena, que no sabía nada. Y diez días antes de San Juan clavó un anuncio en el albergue. Buscaba un hombre de su edad, de su talla y sin familia.', vineta: 'final1' },
  { texto: 'Anselmo Ruda, afilador, creyó que era un trabajo con casa. Se peinó y se puso la camisa buena. A las 22:15 iban juntos por la gasolinera. A Ramiro se le escapó hasta una propina.', vineta: 'final2' },
  { texto: 'A las 00:20 paró en la curva y apagó las luces. La petaca llevaba el somnífero de Begoña. Anselmo se durmió pensando en León. No llegó a saber nada más.' },
  { texto: 'Con la llave de su muestrario aflojó la tubería, para que pareciera una avería y culpar a Fermín. Echó un reguero de cinco metros y encendió la punta. A las 00:42 había una décima hoguera en la costa.', vineta: 'final3' },
  { texto: 'Se fue andando, sin correr. A dos chicos que volvían de la verbena les dijo: «Vaya hoguera tienen montada ahí arriba». Pudo haber dicho cualquier otra cosa. Pudo no haber dicho nada.' },
  { texto: 'A las 06:05 cogió el autobús, silbando, con el maletín en las rodillas. Dentro llevaba la llave negra. No la tiró al mar, que estaba a diez metros, porque se habría notado el hueco.', vineta: 'final4' },
  { texto: 'Había buscado a un hombre al que nadie echaría en falta. Ese fue su error. En el albergue, sobre la mesa, había un plato de lentejas esperando.' }
];
FINAL.forEach(f => { if (f.vineta) f.arte = VINETAS[f.vineta]; });

const CASO = {
  id: 'caso4', numero: 4, titulo: 'La última luz del faro',
  sinopsis: 'Noche de San Juan. Entre todas las hogueras de la costa, una no la encendió la verbena: un coche, y un hombre dentro. Todos saben quién es. ¿Seguro?',
  lugar: 'Puerto Ortiga, costa norte', duracion: '90 min', dificultad: 3, portada: 'img/c4_portada.jpg',
  arte: 'PORTADA: noche de San Juan en la costa cantábrica, lluvia fina. En lo alto, un faro blanco con su haz de luz; abajo, en la curva de la carretera del acantilado, un resplandor naranja reflejado en el asfalto mojado, sin que se vea el coche con detalle. En primer plano, de espaldas, la Inspectora De la Peña con gabardina mirando hacia la luz. Hogueras pequeñas a lo lejos en la playa. Sin texto.',
  intro: [
    'Veintitrés de junio, noche de San Juan. En la costa se encienden nueve hogueras. A las 00:42, el farero de Punta Ortiga cuenta diez.',
    'La décima es un coche, parado en una curva, con un hombre dentro. Es el coche de Ramiro Costales, viajante. Una avería, dicen. Pobre Ramiro.',
    'Pero nadie ha visto la cara de ese hombre. Y cuando todo un pueblo está tan seguro de algo, alguien tiene que ir a mirar. La Inspectora De la Peña lleva botas.'
  ],
  inicio: 'curva',
  lugares: LUGARES, pistas: PISTAS, personas: PERSONAS, hechos: HECHOS, ayuda: AYUDA,
  laboratorio: { persona: 'tecnica', lugar: 'laboratorio' },
  acusacion: {
    preguntas: [
      { id: 'metodo', texto: '¿Cómo se hizo?', correcta: 'mecha',
        opciones: [
          { id: 'taller', texto: 'Aflojaron la tubería en el taller para que el coche ardiera en marcha.' },
          { id: 'bidon', texto: 'Rociaron el coche con la gasolina de un bidón de la playa.' },
          { id: 'cigarro', texto: 'El pasajero encendió un cigarro y la gasolina que goteaba prendió sola.' },
          { id: 'mecha', texto: 'Durmieron al pasajero, aflojaron la tubería allí mismo y encendieron un reguero desde lejos.' }
        ],
        fallo: 'El cómo no cuadra, inspectora. Repase tres cosas: cuánto anduvo el coche tras salir del taller, qué clase de gasolina había en el suelo y si un hombre dormido puede encender un cigarro.' },
      { id: 'movil', texto: '¿Por qué?', correcta: 'muerto',
        opciones: [
          { id: 'viuda', texto: 'Para que la esposa cobrara el seguro.' },
          { id: 'muerto', texto: 'Para hacerse pasar por muerto, cobrar el seguro a través de otra y empezar de nuevo.' },
          { id: 'venganza', texto: 'Para vengarse del dinero robado en la tienda.' },
          { id: 'callar', texto: 'Para callar a un hombre que sabía demasiado.' }
        ],
        fallo: 'El porqué no me convence. Mire quién cobraba de verdad el seguro la noche del incendio. Y pregúntese qué tenía de especial la víctima. O qué no tenía.' }
    ]
  },
  solucion: {
    culpable: 'ramiro', clavesMinimas: 4,
    metodo: 'mecha', movil: 'muerto',
    fallo: {
      culpable: 'Algo no encaja, inspectora. Esa persona tiene secretos, pero también una hora que la salva. Mire dónde estaba cada cual a las 00:42 y quién puede probarlo.',
      porPersona: {
        begona: 'Begoña Sautu mintió, sí. Pero a las 00:42 hablaba por el fijo de su casa, y el seguro ya no era para ella. ¿Quién mata por un dinero que no va a cobrar?',
        gonzalo: 'Gonzalo Sautu amenazó y compró gasolina. Pero la suya llevaba aceite, y a las 00:42 la alarma lo tenía en la tienda, a nueve kilómetros de la curva.',
        fermin: 'Fermín Arce tocó la tubería, y se la dejó apretada: el coche anduvo treinta y un kilómetros después. Y a la hora del fuego estaba cantando boleros por teléfono.',
        lorena: 'Lorena Vidal iba a cobrar, pero no hay nada que la sitúe en la curva: bailaba a sesenta kilómetros. Pregúntese quién puso su nombre en ese papel sin decírselo.'
      },
      pruebas: 'Va por buen camino, pero el fiscal quiere pruebas que hablen de {persona}, no del incendio en general. Elija las que lo unan a la víctima, a la herramienta, a la huida o al dinero.',
      porPrueba: {
        racor: '{prueba} demuestra que el fuego se preparó. No dice quién lo hizo. Busque la herramienta que dejó esa marca.',
        reguero: '{prueba} demuestra que alguien encendió el fuego desde fuera. Falta la mano.',
        cuentakm: '{prueba} salva al mecánico, y no es poco. Pero no acusa a nadie.',
        poliza: '{prueba} se quedó vieja el dos de junio. La que cuenta es la versión nueva.',
        informe_forense: '{prueba} dice cómo murió ese hombre. No quién lo llevó hasta allí.',
        ficha_dental: '{prueba} dice quién NO es el muerto. Es la llave del caso, pero no una acusación.',
        taquilla: '{prueba} nos da el nombre de la víctima. Ahora hay que unirlo al de {persona}.'
      },
      situa: 'Tiene el porqué, inspectora, pero nada que coloque a {persona} esa noche junto a la víctima o junto al coche. Añada una prueba que lo haga.'
    },
    final: FINAL,
    epilogo: [
      'Ramiro Costales fue condenado. En el juicio intentó caerle bien al jurado. Tardaron cuarenta minutos, contando el café.',
      'Begoña quitó una silla de la mesa y puso un sillón con vistas al puerto. Dice que duerme de maravilla. Sin media pastilla ni nada.',
      'Gonzalo salvó la tienda y ya no grita. O grita menos. El hueco del estante sigue vacío: lo enseña a los clientes.',
      'Fermín ganó el concurso anual de «Boleros en vela». Bujía asistió a la entrega y se durmió en primera fila.',
      'Lorena tiñó el vestido de novia de azul y ganó con él otro concurso de pasodoble. El alcalde pidió clemencia para sus pies.',
      'Nel imprimió por fin el retrato de Anselmo. Está en el albergue, junto a la chimenea. Sale sin gorra, muy formal.',
      'Cova encontró un sobre en el correo. Era una carta para Anselmo Ruda, Albergue de San Telmo. La había escrito ella. «Para que conste que tuvo una dirección».',
      'Evaristo anotó en su cuaderno: «Nueve hogueras y un nombre». Y esa noche, por si acaso, encendió él la luz.'
    ]
  },
  real: {
    etiqueta: 'Basado en un caso real',
    titulo: 'El caso del coche en llamas',
    texto: [
      'Inglaterra, madrugada del 6 de noviembre de 1930. Es la noche de las hogueras de Guy Fawkes. Cerca del pueblo de Hardingstone, dos jóvenes ven arder un coche y se cruzan con un hombre que comenta, con toda calma, que alguien debe de tener una hoguera allí arriba. Dentro del coche hay un cadáver. El dueño, el viajante Alfred Arthur Rouse, no está.',
      'La acusación sostuvo que Rouse, agobiado por sus deudas y por sus varias vidas sentimentales, quiso hacerse pasar por muerto con el cuerpo de un desconocido al que había subido a su coche. Él dijo hasta el final del juicio que había sido un accidente: su pasajero habría encendido un cigarro.',
      'Lo desmintieron los técnicos. El perito en incendios, el coronel Buckle, declaró que la unión de la tubería de gasolina estaba aflojada una vuelta entera y que el fuego fue obra humana. El forense Bernard Spilsbury encontró gasolina en la ropa de la víctima. Rouse fue condenado en enero de 1931, perdió la apelación y fue ejecutado en marzo.',
      'Hemos cambiado el país, la época, los nombres y casi todo lo demás. La noche de Guy Fawkes es aquí la de San Juan. Son inventados el anuncio, la llave del muestrario, los sospechosos y sus coartadas. La trama del seguro recuerda a otro caso casi gemelo y de los mismos años, el del alemán Erich Tetzner, condenado por matar a un desconocido y quemarlo en su coche para simular su muerte y cobrar una póliza.',
      'La víctima de Hardingstone sigue sin nombre. En 2014, dos universidades británicas compararon su ADN con el de familias que buscaban a un pariente desaparecido. Ninguna coincidió. En este juego hemos querido, al menos, que alguien le guardara la cena.'
    ],
    fuentes: [
      'Wikipedia en inglés, «Alfred Rouse»',
      'Papers Past (Biblioteca Nacional de Nueva Zelanda): prensa de 1930 y 1931 sobre los casos Rouse y Tetzner',
      'Universidad de Northumbria, nota de prensa sobre el ADN de la víctima (2014)',
      'ScienceDaily, «Murder mystery remains: DNA rules out Briggs as Blazing Car victim» (2014)',
      'Dr Angela Buckley, «The Blazing Car Mystery»'
    ]
  }
};
window.CASOS = window.CASOS || {};
window.CASOS.caso4 = CASO;
/* alias numérico que no se enumera: el motor recorre las claves de CASOS y no debe ver el caso dos veces */
Object.defineProperty(window.CASOS, 4, { value: CASO, enumerable: false, configurable: true });
})();
