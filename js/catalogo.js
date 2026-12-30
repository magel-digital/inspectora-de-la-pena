/* CATÁLOGO DE CASOS (dueño: MENÚ).
   Los casos 2 y 3 se leen de window.CASOS con «getters»: vale cargar casoN.js / zonasN.js antes o después de este archivo.
   Mientras no existan, salen como «Próximamente». Un caso puede traer además lugar, duracion y dificultad propios. */
(function () {
  'use strict';
  function externo(id, numero, fijo) {
    function c() { return (window.CASOS && window.CASOS[id]) || null; }
    function de(campo, si_no) { var x = c(); return (x && x[campo]) || si_no; }
    function texto(campo, si_no) { var v = de(campo, si_no); return typeof v === 'string' ? v : si_no; }
    return {
      id: id, numero: numero, real: !!fijo.real,
      get titulo() { return texto('titulo', 'Expediente reservado'); },
      get sinopsis() { return texto('sinopsis', ''); },
      get lugar() { return texto('lugar', ''); },
      get duracion() { return texto('duracion', fijo.duracion); },
      get dificultad() { return +de('dificultad', 0) || fijo.dificultad; },
      get portada() { var z = window.ZONAS_CASOS && window.ZONAS_CASOS[id]; return (z && z.portada) || fijo.portada; },
      get disponible() { return !!c(); }
    };
  }

  window.CATALOGO = [
    {
      id: 'caso1', numero: 1, titulo: 'La escalera del anticuario',
      sinopsis: 'Un anticuario aparece muerto al pie de una escalera. Todos hablan de un accidente. Tú no lo tienes tan claro.',
      lugar: 'Casco viejo', duracion: '45 min', dificultad: 1,
      portada: 'img/m_caso1.jpg', disponible: true
    },
    externo('caso2', 2, { duracion: '50 min', dificultad: 2, portada: 'img/m_caso2.jpg' }),
    externo('caso3', 3, { duracion: '50 min', dificultad: 2, portada: 'img/m_caso3.jpg', real: true }),
    { id: 'caso4', numero: 4, titulo: 'La última luz del faro', sinopsis: '', lugar: 'Costa norte', duracion: '', dificultad: 3, portada: 'img/m_faro.jpg', disponible: false }
  ];
})();
