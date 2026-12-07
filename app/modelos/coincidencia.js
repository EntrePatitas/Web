/* MODELO: tres coincidencias de ejemplo con las mascotas del equipo (Mimi, Micho y Sofía).
   Los puntos de cada rasgo los entrega la misma función de la base de datos que usa la app
   (componentes_puntaje). El total se calcula, no se escribe a mano. */
EP.modelos.coincidencia = {
  umbral: 70,
  casos: [
    {
      mascota: 'Mimi',
      resumen: 'Encontrada a unos 400 m de donde se perdió.',
      fotos: [
        { src: 'recursos/img/foto-mimi.webp', pie: 'Tu reporte', alt: 'Mimi, yorkshire terrier pequeña, sentada sobre una cama.' },
        { src: 'recursos/img/foto-mimi-hallazgo.webp', pie: 'Hallazgo', alt: 'Yorkshire terrier encontrada, recostada sobre una colcha.' },
      ],
      criterios: [
        { nombre: 'Color', puntos: 30, maximo: 30 },
        { nombre: 'Tamaño', puntos: 20, maximo: 20 },
        { nombre: 'Rasgos de la foto', puntos: 15, maximo: 15 },
        { nombre: 'Sexo', puntos: 15, maximo: 15 },
        { nombre: 'Raza', puntos: 10, maximo: 10 },
        { nombre: 'Cercanía', puntos: 9.2, maximo: 10 },
      ],
    },
    {
      mascota: 'Micho',
      resumen: 'Encontrado a unos 1,5 km de donde se perdió. Quien lo encontró no indicó la raza.',
      fotos: [
        { src: 'recursos/img/foto-micho.webp', pie: 'Tu reporte', alt: 'Micho, gato blanco y negro, mirando a la cámara sobre la tierra.' },
        { src: 'recursos/img/foto-micho-hallazgo.webp', pie: 'Hallazgo', alt: 'Gato blanco y negro encontrado, sentado junto a una ventana.' },
      ],
      criterios: [
        { nombre: 'Color', puntos: 30, maximo: 30 },
        { nombre: 'Tamaño', puntos: 20, maximo: 20 },
        { nombre: 'Rasgos de la foto', puntos: 15, maximo: 15 },
        { nombre: 'Sexo', puntos: 15, maximo: 15 },
        { nombre: 'Raza', puntos: 5, maximo: 10 },
        { nombre: 'Cercanía', puntos: 7.1, maximo: 10 },
      ],
    },
    {
      mascota: 'Sofía',
      resumen: 'Vista en la calle a unos 1,6 km de donde se perdió. Quien la vio no supo el sexo ni la raza.',
      fotos: [
        { src: 'recursos/img/foto-sofia.webp', pie: 'Tu reporte', alt: 'Sofía, gata calicó de pelo largo, sentada.' },
        { src: 'recursos/img/foto-sofia-avistamiento.webp', pie: 'Avistamiento', alt: 'Gata calicó vista en la calle, recostada de espaldas.' },
      ],
      criterios: [
        { nombre: 'Color', puntos: 30, maximo: 30 },
        { nombre: 'Tamaño', puntos: 20, maximo: 20 },
        { nombre: 'Rasgos de la foto', puntos: 7.5, maximo: 15 },
        { nombre: 'Sexo', puntos: 7.5, maximo: 15 },
        { nombre: 'Raza', puntos: 5, maximo: 10 },
        { nombre: 'Cercanía', puntos: 6.8, maximo: 10 },
      ],
    },
  ],
  total(caso) { return caso.criterios.reduce((suma, c) => suma + c.puntos, 0); },
  superaUmbral(caso) { return this.total(caso) >= this.umbral; },
};
