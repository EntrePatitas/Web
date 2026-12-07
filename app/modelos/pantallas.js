/* MODELO: pantallas de la app (capturas reales de la versión 1.0.0) y cuál está seleccionada.
   Avisa a quien se suscriba cada vez que cambia la selección. */
EP.modelos.pantallas = {
  ancho: 540,
  alto: 1212,
  lista: [
    { id: 'mapa', titulo: 'Mapa', texto: 'Pérdidas, hallazgos y avistamientos cerca de ti, con filtros y radio.', alt: 'Mapa de San Fernando con zonas de reportes perdidos, encontrados y vistos, y el botón Publicar.' },
    { id: 'detalle', titulo: 'Detalle', texto: 'Fotos, rasgos y la zona aproximada, nunca el punto exacto.', alt: 'Detalle de Micho, gato blanco y negro perdido, con su zona aproximada y sus rasgos.' },
    { id: 'publicar', titulo: 'Publicar', texto: 'Un paso a la vez: qué pasó, fotos y rasgos, y el lugar.', alt: 'Primer paso para publicar: perdí a mi mascota, encontré un animal o vi un animal en la calle.' },
    { id: 'coincidencia', titulo: 'Coincidencia', texto: 'Los dos animales lado a lado y el porqué del puntaje.', alt: 'Coincidencia de 99 % entre Mimi y un hallazgo, con el puntaje de cada rasgo.' },
    { id: 'chat', titulo: 'Chat', texto: 'Coordina el encuentro sin compartir tu número.', alt: 'Conversación privada entre la dueña de Mimi y quien la encontró.' },
    { id: 'mis-reportes', titulo: 'Mis reportes', texto: 'Tu perfil, tus reportes y los días que les quedan.', alt: 'Perfil con el reporte de Mimi y los días que le quedan.' },
  ],
  indice: 0,
  oyentes: [],
  actual() { return this.lista[this.indice]; },
  suscribir(fn) { this.oyentes.push(fn); },
  seleccionar(i) {
    const n = this.lista.length;
    this.indice = ((i % n) + n) % n;
    this.oyentes.forEach((fn) => fn(this.indice));
  },
};
