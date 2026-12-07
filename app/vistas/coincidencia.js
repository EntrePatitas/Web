/* VISTA: carrusel con las coincidencias de ejemplo. Cada diapositiva es una
   coincidencia completa; se pasa con los botones, los puntos o deslizando. */
EP.vistas.coincidencia = (m, ic) => {
  const n = (x) => x.toLocaleString('es-CL', { maximumFractionDigits: 1 });
  const total = m.casos.length;
  const diapositiva = (c, i) => `
    <li class="caso" id="caso-${i}" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${total}: ${c.mascota}">
      <div>
        <h3>Podría ser ${c.mascota}</h3>
        <ul class="par-fotos">${c.fotos.map((f) => `<li><img src="${f.src}" alt="${f.alt}" width="280" height="280" loading="lazy"><span>${f.pie}</span></li>`).join('')}</ul>
        <p class="total"><strong>${n(Math.round(m.total(c)))} %</strong> de parecido</p>
        <p>${c.resumen}${m.superaUmbral(c) ? ` Supera el ${m.umbral} %, así que la app avisa al dueño.` : ''}</p>
      </div>
      <dl class="barras">
        ${c.criterios.map((k) => `
          <div>
            <dt>${k.nombre}</dt>
            <dd><span class="barra" aria-hidden="true"><i style="width:${(k.puntos / k.maximo) * 100}%"></i></span><b>${n(k.puntos)} de ${n(k.maximo)}</b></dd>
          </div>`).join('')}
      </dl>
    </li>`;
  return `
  <section id="coincidencias" class="seccion oscura" aria-labelledby="t-coincidencia">
    <div class="ancho">
      <h2 id="t-coincidencia">¿Será tu mascota?</h2>
      <p class="bajada">Cada coincidencia muestra de dónde sale su puntaje. La app sugiere; el dueño confirma o descarta.</p>
      <div class="carrusel" role="region" aria-roledescription="carrusel" aria-label="Ejemplos de coincidencias">
        <ul class="pista" tabindex="0" aria-label="Coincidencias. Desliza o usa los botones para ver otra.">${m.casos.map(diapositiva).join('')}</ul>
        <div class="controles">
          <button type="button" class="flecha" data-paso="-1" aria-label="Coincidencia anterior">${ic.anterior}</button>
          <div class="puntos">${m.casos.map((c, i) => `<button type="button" data-ir="${i}" aria-label="Ver ${c.mascota}"${i === 0 ? ' aria-current="true"' : ''}><span></span></button>`).join('')}</div>
          <button type="button" class="flecha" data-paso="1" aria-label="Coincidencia siguiente">${ic.siguiente}</button>
        </div>
      </div>
    </div>
  </section>`;
};
