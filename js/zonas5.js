// ARTE-5: imágenes y zonas táctiles del caso 5 (% sobre la imagen). Generado por test/arte5/gen.py
// comisaria y laboratorio reutilizan las imágenes y zonas del caso 1; co_baltasar y co_roman comparten zona (nunca coinciden).
window.ZONAS_CASOS = window.ZONAS_CASOS || {};
window.ZONAS_CASOS.caso5 = {
  lugares: {
    embarcadero: { fondo: 'img/c5_l_embarcadero.jpg', ancho: 829, alto: 1100,
      zonas: {
        em_hostal: {"x": 0, "y": 5, "w": 24, "h": 34},
        em_aserradero: {"x": 84, "y": 20.5, "w": 16, "h": 19},
        em_nave: {"x": 68.5, "y": 27.5, "w": 15, "h": 12.5},
        em_patrulla: {"x": 73.5, "y": 40.3, "w": 19.5, "h": 19.5},
        em_tejar: {"x": 24.5, "y": 16, "w": 15, "h": 11.4},
        em_forestal: {"x": 24.5, "y": 27.5, "w": 15, "h": 11.5},
        em_tablilla: {"x": 0, "y": 39.5, "w": 20, "h": 32},
        em_lola: {"x": 54, "y": 42, "w": 19, "h": 32}
      },
      luces: [{"x": 13, "y": 31, "r": 10, "tipo": "lampara"}] },
    hostal: { fondo: 'img/c5_l_hostal.jpg', ancho: 829, alto: 1100,
      zonas: {
        ho_salida: {"x": 85, "y": 8, "w": 15, "h": 62},
        ho_libro: {"x": 57, "y": 33.8, "w": 27.8, "h": 11},
        ho_pantalla: {"x": 41, "y": 31, "w": 15, "h": 12},
        ho_visi: {"x": 63, "y": 22.6, "w": 21.8, "h": 11.1},
        ho_fermin: {"x": 4, "y": 31, "w": 20, "h": 37},
        ho_fotos: {"x": 62, "y": 4.5, "w": 22.8, "h": 18},
        ho_chimenea: {"x": 0, "y": 19.2, "w": 19, "h": 11}
      },
      luces: [{"x": 3, "y": 41, "r": 14, "tipo": "lampara"}, {"x": 15, "y": 15.5, "r": 10, "tipo": "lampara"}, {"x": 61.5, "y": 19, "r": 7, "tipo": "lampara"}] },
    aserradero: { fondo: 'img/c5_l_aserradero.jpg', ancho: 829, alto: 1100,
      zonas: {
        as_salida: {"x": 84.5, "y": 26, "w": 15.5, "h": 26},
        as_escalera: {"x": 17.6, "y": 8, "w": 18.4, "h": 48},
        as_loma: {"x": 54, "y": 16, "w": 22, "h": 15.5},
        as_calendario: {"x": 0, "y": 5, "w": 15.5, "h": 35.5},
        as_clavo: {"x": 0, "y": 41, "w": 17.5, "h": 26},
        as_coche: {"x": 60.5, "y": 33.5, "w": 15, "h": 12.5},
        as_botines: {"x": 68, "y": 75, "w": 26, "h": 16},
        as_irene: {"x": 56, "y": 47, "w": 18, "h": 27.5}
      },
      luces: [{"x": 62, "y": 5, "r": 13, "tipo": "lampara"}, {"x": 93, "y": 67, "r": 11, "tipo": "lampara"}, {"x": 28, "y": 13.5, "r": 8, "tipo": "lampara"}] },
    oficina: { fondo: 'img/c5_l_oficina.jpg', ancho: 829, alto: 1100,
      zonas: {
        of_bajar: {"x": 11, "y": 28, "w": 20, "h": 19.5},
        of_extracto: {"x": 41, "y": 38, "w": 23, "h": 11},
        of_archivador: {"x": 0, "y": 48, "w": 16, "h": 24},
        of_caja: {"x": 80, "y": 65, "w": 20, "h": 24},
        of_botas: {"x": 79.6, "y": 41, "w": 18, "h": 16.5},
        of_roman: {"x": 64.5, "y": 33.8, "w": 15, "h": 30},
        of_maqueta: {"x": 42, "y": 22.5, "w": 31, "h": 11},
        of_perchero: {"x": 81, "y": 8, "w": 15, "h": 30}
      },
      luces: [{"x": 37, "y": 35, "r": 13, "tipo": "lampara"}] },
    nave: { fondo: 'img/c5_l_nave.jpg', ancho: 829, alto: 1100,
      zonas: {
        na_salida: {"x": 20.5, "y": 19.3, "w": 15, "h": 14},
        na_todoterreno: {"x": 83.5, "y": 17, "w": 16.5, "h": 27},
        na_remos: {"x": 51, "y": 30.5, "w": 17.5, "h": 14},
        na_barro: {"x": 33, "y": 37.5, "w": 18, "h": 11},
        na_chaleco: {"x": 3, "y": 19.3, "w": 17, "h": 14},
        na_bandeja: {"x": 79, "y": 56, "w": 21, "h": 15},
        na_elias: {"x": 58, "y": 46, "w": 20, "h": 34},
        na_mapa: {"x": 18, "y": 4.5, "w": 32, "h": 14.5}
      },
      luces: [{"x": 34, "y": 4, "r": 13, "tipo": "lampara"}, {"x": 95.5, "y": 6.5, "r": 10, "tipo": "lampara"}, {"x": 14, "y": 15, "r": 7, "tipo": "lampara"}, {"x": 87, "y": 16, "r": 7, "tipo": "lampara"}] },
    comisaria: { fondo: 'img/l_comisaria.jpg', ancho: 829, alto: 1100,
      zonas: {
        co_salida: {"x": 0, "y": 37, "w": 16, "h": 31},
        co_espejo: {"x": 9, "y": 16, "w": 27, "h": 20},
        co_baltasar: {"x": 38, "y": 31, "w": 24, "h": 20},
        co_roman: {"x": 38, "y": 31, "w": 24, "h": 20},
        co_grabadora: {"x": 35, "y": 51.5, "w": 30, "h": 13},
        co_puerta_lab: {"x": 76, "y": 14, "w": 23, "h": 26},
        co_cafe: {"x": 85, "y": 41, "w": 15, "h": 14}
      },
      luces: [{"x": 49.5, "y": 9, "r": 15, "tipo": "lampara"}, {"x": 86, "y": 33, "r": 14, "tipo": "neon", "color": "170,205,255"}] },
    laboratorio: { fondo: 'img/l_laboratorio.jpg', ancho: 829, alto: 1100,
      zonas: {
        la_salida: {"x": 0, "y": 5, "w": 15, "h": 40},
        la_tablero: {"x": 15.5, "y": 3, "w": 38.5, "h": 23},
        la_microscopio: {"x": 0, "y": 46, "w": 34, "h": 35},
        la_ines: {"x": 56, "y": 30, "w": 24, "h": 39},
        la_informe: {"x": 52, "y": 71, "w": 48, "h": 20},
        la_planta: {"x": 80.5, "y": 8, "w": 19.5, "h": 25}
      },
      luces: [{"x": 45, "y": 1.5, "r": 15, "tipo": "neon"}, {"x": 96, "y": 49, "r": 14, "tipo": "lampara"}, {"x": 20, "y": 70, "r": 5, "tipo": "lampara"}] },
    embalse: { fondo: 'img/c5_l_embalse.jpg', ancho: 829, alto: 1100,
      zonas: {
        eb_salida: {"x": 85, "y": 18, "w": 15, "h": 17},
        eb_fichas: {"x": 45, "y": 23, "w": 23.5, "h": 13},
        eb_arena: {"x": 55, "y": 70, "w": 33, "h": 30},
        eb_crispin: {"x": 57.5, "y": 37, "w": 17, "h": 31},
        eb_tronco: {"x": 75, "y": 35.5, "w": 25, "h": 14},
        eb_puesto: {"x": 26, "y": 34, "w": 15, "h": 11},
        eb_trucha: {"x": 0, "y": 76, "w": 31, "h": 24}
      },
      luces: [{"x": 57.5, "y": 26.5, "r": 10, "tipo": "lampara"}] },
    tejar: { fondo: 'img/c5_l_tejar.jpg', ancho: 829, alto: 1100,
      zonas: {
        te_salida: {"x": 0, "y": 22, "w": 20, "h": 12},
        te_botas: {"x": 0, "y": 63.5, "w": 31, "h": 26},
        te_libreta: {"x": 58, "y": 31, "w": 15, "h": 11.5},
        te_baltasar: {"x": 68, "y": 47.5, "w": 22, "h": 27},
        te_nati: {"x": 48, "y": 43, "w": 18, "h": 30},
        te_arcilla: {"x": 0, "y": 34.5, "w": 34, "h": 24},
        te_todoterreno: {"x": 75, "y": 31.5, "w": 17, "h": 11.5}
      },
      luces: [{"x": 47, "y": 42, "r": 14, "tipo": "vela"}] },
    gabinete: { fondo: 'img/c5_l_gabinete.jpg', ancho: 829, alto: 1100,
      zonas: {
        ga_salida: {"x": 0, "y": 53, "w": 15, "h": 45},
        ga_mapa: {"x": 83, "y": 4, "w": 17, "h": 38},
        ga_olvido: {"x": 33, "y": 26, "w": 17, "h": 14.5},
        ga_vitrina: {"x": 8, "y": 30, "w": 15.5, "h": 22.5},
        ga_libros: {"x": 82.5, "y": 58, "w": 17.5, "h": 41}
      },
      luces: [{"x": 15.5, "y": 11.5, "r": 9, "tipo": "lampara"}, {"x": 30, "y": 18.5, "r": 7, "tipo": "lampara"}, {"x": 54.5, "y": 10, "r": 10, "tipo": "lampara"}, {"x": 77.5, "y": 13, "r": 8, "tipo": "lampara"}] },
    casa_forestal: { fondo: 'img/c5_l_casa_forestal.jpg', ancho: 829, alto: 1100,
      zonas: {
        cf_salida: {"x": 12, "y": 12.5, "w": 17, "h": 29},
        cf_soto: {"x": 82.6, "y": 12.2, "w": 15, "h": 51},
        cf_plano: {"x": 29.2, "y": 34.5, "w": 34, "h": 11},
        cf_ursula: {"x": 35, "y": 15, "w": 19, "h": 19.4},
        cf_buho: {"x": 69.8, "y": 0.5, "w": 15, "h": 11.5},
        cf_ramas: {"x": 67, "y": 12.5, "w": 15.5, "h": 22}
      },
      luces: [{"x": 34, "y": 5, "r": 13, "tipo": "lampara"}, {"x": 5.5, "y": 15, "r": 10, "tipo": "lampara"}, {"x": 45, "y": 32.5, "r": 7, "tipo": "lampara"}, {"x": 71.5, "y": 14, "r": 6, "tipo": "lampara"}] },
    cementerio: { fondo: 'img/c5_l_cementerio.jpg', ancho: 829, alto: 1100,
      zonas: {
        ce_salida: {"x": 67, "y": 41, "w": 18, "h": 16.5},
        ce_tierra: {"x": 34, "y": 50, "w": 25, "h": 11.5},
        ce_eladio: {"x": 62, "y": 61.5, "w": 20, "h": 33},
        ce_lapida: {"x": 5, "y": 45, "w": 18, "h": 18},
        ce_carretilla: {"x": 82.5, "y": 69, "w": 17.5, "h": 30}
      },
      luces: [{"x": 91.5, "y": 45, "r": 9, "tipo": "lampara"}] },
    soto: { fondo: 'img/c5_l_soto.jpg', ancho: 829, alto: 1100,
      zonas: {
        so_salida: {"x": 81, "y": 43.5, "w": 19, "h": 16},
        so_molino: {"x": 75, "y": 3, "w": 25, "h": 22},
        so_ramas: {"x": 38, "y": 30, "w": 31, "h": 14.5},
        so_talud: {"x": 70, "y": 26, "w": 30, "h": 17},
        so_rodada: {"x": 72, "y": 66, "w": 28, "h": 33},
        so_martin: {"x": 2, "y": 55, "w": 18, "h": 15}
      },
      luces: [] },
    molino: { fondo: 'img/c5_l_molino.jpg', ancho: 829, alto: 1100,
      zonas: {
        mo_salida: {"x": 57, "y": 35, "w": 18, "h": 20},
        mo_techo: {"x": 12, "y": 0, "w": 70, "h": 27.5},
        mo_hueco: {"x": 85, "y": 36, "w": 15, "h": 16},
        mo_cartel: {"x": 0, "y": 28, "w": 29, "h": 38},
        mo_muela: {"x": 38, "y": 50, "w": 18.9, "h": 13}
      },
      luces: [] }
  },
  pistas: {
    "tablilla_rio": "img/c5_p_tablilla_rio.jpg",
    "libro_hostal": "img/c5_p_libro_hostal.jpg",
    "foto_puente": "img/c5_p_foto_puente.jpg",
    "calendario": "img/c5_p_calendario.jpg",
    "carta_nerin": "img/c5_p_carta_nerin.jpg",
    "tique_gasolina": "img/c5_p_tique_gasolina.jpg",
    "botines": "img/c5_p_botines.jpg",
    "tierra_cementerio": "img/c5_p_tierra_cementerio.jpg",
    "extracto": "img/c5_p_extracto.jpg",
    "factura_tejado": "img/c5_p_factura_tejado.jpg",
    "tique_botas": "img/c5_p_tique_botas.jpg",
    "botas_roman": "img/c5_p_botas_roman.jpg",
    "remos": "img/c5_p_remos.jpg",
    "barro_barca": "img/c5_p_barro_barca.jpg",
    "chaleco": "img/c5_p_chaleco.jpg",
    "chaqueta": "img/c5_p_chaqueta.jpg",
    "ficha_concurso": "img/c5_p_ficha_concurso.jpg",
    "arena_embalse": "img/c5_p_arena_embalse.jpg",
    "botas_baltasar": "img/c5_p_botas_baltasar.jpg",
    "registro_horno": "img/c5_p_registro_horno.jpg",
    "mapa_geologico": "img/c5_p_mapa_geologico.jpg",
    "plano_forestal": "img/c5_p_plano_forestal.jpg",
    "ramas": "img/c5_p_ramas.jpg",
    "tejado": "img/c5_p_tejado.jpg",
    "carpeta_azul": "img/c5_p_carpeta_azul.jpg",
    "informe_forense": "img/c5_p_informe_forense.jpg"
},
  retratos: {
    "protagonista": "img/r_protagonista.jpg",
    "tecnica": "img/r_tecnica.jpg",
    "roman": "img/c5_r_roman.jpg",
    "baltasar": "img/c5_r_baltasar.jpg",
    "irene": "img/c5_r_irene.jpg",
    "fermin": "img/c5_r_fermin.jpg",
    "leandro": "img/c5_r_leandro.jpg",
    "lola": "img/c5_r_lola.jpg",
    "visi": "img/c5_r_visi.jpg",
    "elias": "img/c5_r_elias.jpg",
    "crispin": "img/c5_r_crispin.jpg",
    "nati": "img/c5_r_nati.jpg",
    "olvido": "img/c5_r_olvido.jpg",
    "ursula": "img/c5_r_ursula.jpg",
    "eladio": "img/c5_r_eladio.jpg"
},
  vinetas: {"final1": "img/c5_v_final1.jpg", "final2": "img/c5_v_final2.jpg", "final3": "img/c5_v_final3.jpg", "final4": "img/c5_v_final4.jpg"},
  portada: 'img/c5_portada.jpg'
};
