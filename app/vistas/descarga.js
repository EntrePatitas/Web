/* VISTA: descarga y eliminación de cuenta. */
EP.vistas.descarga = (sitio, ic) => `
  <section id="descarga" class="descarga" aria-labelledby="t-descarga">
    <div class="ancho descarga-fila">
      <div>
        <h2 id="t-descarga">${sitio.descarga.titulo}</h2>
        <p class="bajada">${sitio.descarga.texto}</p>
        <a class="boton" href="${sitio.enlaces.apk}" download>${sitio.descarga.boton}</a>
        <p class="descarga-detalle">${sitio.descarga.detalle}</p>
        <ol class="descarga-pasos">${sitio.descarga.instalar.map((t) => `<li>${t}</li>`).join('')}</ol>
      </div>
      ${ic.gato('descarga-marca')}
    </div>
  </section>
  <section id="cuenta" class="cuenta" aria-labelledby="t-cuenta">
    <div class="ancho cuenta-fila">
      <div><h2 id="t-cuenta">${sitio.cuenta.titulo}</h2><p>${sitio.cuenta.texto}</p></div>
      <a class="boton contorno" href="${sitio.enlaces.eliminarCuenta}">${sitio.cuenta.boton}</a>
    </div>
  </section>`;
