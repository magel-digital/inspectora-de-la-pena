/* CATÁLOGO DE CASOS (dueño: MENÚ). */

/* >>> CASOS QUE SE PUEDEN JUGAR: añade aquí el número y ya está. El resto sale como «Próximamente» y no se pide nada suyo. <<< */
window.CASOS_LISTOS = [1, 3, 4, 5, 6];

/* Ficha de cada caso para la mesa de expedientes. El guion (js/casoN.js) NO está cargado cuando se pinta el menú, así que
   título, sinopsis, lugar, duración, dificultad y número de pistas se copian aquí (lo comprueba test/jugar_caso.js).
     portada   foto del caso cuando ya se puede jugar; si no se dice, img/m_casoN.jpg. Si falta la imagen sale una carpeta genérica.
     adelanto  foto mientras está cerrado; solo una que exista. Si no se dice, la genérica.
     nivel     lo que enseña el menú si no es `dificultad`: 4 = «Muy difícil».
     archivos  qué se carga además de casoN.js: por defecto zonas, sprites, extras y mapa. */
(function () {
  'use strict';
  var F = [
    { numero: 1, titulo: 'La escalera del anticuario', lugar: 'Casco viejo', duracion: '45 min', dificultad: 1, pistas: 16,
      sinopsis: 'Un anticuario aparece muerto al pie de una escalera. Todos hablan de un accidente. Tú no lo tienes tan claro.' },
    { numero: 2, titulo: 'El aire de la bodega', lugar: 'Bodega familiar, Ribera del Duero', duracion: '50 min', dificultad: 2, pistas: 16, archivos: ['zonas'],
      sinopsis: 'En plena vendimia, la matriarca de una bodega familiar aparece muerta en el calado de barricas, vencida por el gas de la fermentación. Un accidente de los que ocurren cada año… en el que nada encaja.' },
    { numero: 3, titulo: 'La memoria del cabello', lugar: 'Cuenca', duracion: '70 min', dificultad: 3, pistas: 26, real: true, adelanto: 'img/m_caso3.jpg',
      sinopsis: 'Un hombre de 41 años muere tras ocho meses de una enfermedad que nadie supo nombrar. Lo enterraron deprisa. Once días después llega al hospital un análisis que lo cambia todo.' },
    { numero: 4, titulo: 'La última luz del faro', lugar: 'Puerto Ortiga, costa norte', duracion: '90 min', dificultad: 3, pistas: 25, real: true, adelanto: 'img/m_faro.jpg',
      sinopsis: 'Noche de San Juan. Entre todas las hogueras de la costa, una no la encendió la verbena: un coche, y un hombre dentro. Todos saben quién es. ¿Seguro?' },
    { numero: 5, titulo: 'La barca vacía', lugar: 'Riosera, un valle del Pirineo', duracion: '90 min', dificultad: 3, pistas: 26, real: true,
      sinopsis: 'Una barca baja el río sin nadie dentro. Todo un valle busca en el agua a Leandro Escuín. Pero hay un poco de barro que no debería estar ahí.' },
    { numero: 6, titulo: 'La noche del balneario', lugar: 'Fuentearcos, un balneario de montaña', duracion: '150 min', dificultad: 3, nivel: 4, pistas: 32, real: true,
      sinopsis: 'Un fotógrafo jubilado aparece malherido en la carretera de un viejo balneario. En la cartera llevaba unas fotos de hace veinte años. Ya no están. Quedan ocho días para que nadie pueda preguntar por ellas.' }
  ], GENERICA = 'img/m_caso2.jpg';   // un expediente atado sobre una mesa

  window.CATALOGO = F.map(function (f) {
    var listo = window.CASOS_LISTOS.indexOf(f.numero) >= 0;
    f.id = 'caso' + f.numero; f.disponible = listo; f.generica = GENERICA;
    f.portada = listo ? f.portada || 'img/m_caso' + f.numero + '.jpg' : f.adelanto || GENERICA;
    return f;
  });
})();
