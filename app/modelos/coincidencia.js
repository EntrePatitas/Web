/* MODELO: coincidencia real de la prueba de la app (Mimi y un hallazgo).
   El total se calcula, no se escribe a mano. */
EP.modelos.coincidencia = {
  umbral: 70,
  mascota: 'Mimi',
  distancia: 'a unos 400 m',
  fotos: [
    { src: 'recursos/img/foto-mimi.webp', pie: 'Tu reporte', alt: 'Mimi, yorkshire terrier pequeña, sentada sobre una cama.' },
    { src: 'recursos/img/foto-hallazgo.webp', pie: 'Hallazgo', alt: 'Yorkshire terrier encontrada, recostada sobre una colcha.' },
  ],
  criterios: [
    { nombre: 'Color', puntos: 30, maximo: 30 },
    { nombre: 'Tamaño', puntos: 20, maximo: 20 },
    { nombre: 'Rasgos de la foto', puntos: 15, maximo: 15 },
    { nombre: 'Sexo', puntos: 15, maximo: 15 },
    { nombre: 'Raza', puntos: 10, maximo: 10 },
    { nombre: 'Cercanía', puntos: 9.2, maximo: 10 },
  ],
  total() { return this.criterios.reduce((suma, c) => suma + c.puntos, 0); },
  superaUmbral() { return this.total() >= this.umbral; },
};
