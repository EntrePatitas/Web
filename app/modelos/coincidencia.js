/* MODELO: coincidencia real de la prueba de la app (Canela y un hallazgo).
   El total se calcula, no se escribe a mano. */
EP.modelos.coincidencia = {
  umbral: 70,
  mascota: 'Canela',
  distancia: 'a unos 400 m',
  fotos: [
    { src: 'recursos/img/foto-canela.webp', pie: 'Tu reporte', alt: 'Canela, perra café de tamaño mediano, sentada en el pasto.' },
    { src: 'recursos/img/foto-hallazgo.webp', pie: 'Hallazgo', alt: 'Perra café encontrada, recostada sobre una lona.' },
  ],
  criterios: [
    { nombre: 'Color', puntos: 30, maximo: 30 },
    { nombre: 'Tamaño', puntos: 20, maximo: 20 },
    { nombre: 'Rasgos de la foto', puntos: 15, maximo: 15 },
    { nombre: 'Sexo', puntos: 15, maximo: 15 },
    { nombre: 'Raza', puntos: 5, maximo: 10 },
    { nombre: 'Cercanía', puntos: 9.2, maximo: 10 },
  ],
  total() { return this.criterios.reduce((suma, c) => suma + c.puntos, 0); },
  superaUmbral() { return this.total() >= this.umbral; },
};
