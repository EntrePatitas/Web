/* CONTROLADOR: carrusel de coincidencias. La pista se desplaza con scroll-snap
   (funciona deslizando con el dedo); los botones y los puntos la mueven, y el
   punto activo sigue a la diapositiva visible. No avanza solo. */
EP.controladores.carrusel = {
  iniciar(raiz) {
    if (!raiz) return;
    const pista = raiz.querySelector('.pista');
    const casos = [...pista.children];
    const puntos = [...raiz.querySelectorAll('[data-ir]')];
    const flechas = raiz.querySelectorAll('[data-paso]');
    let actual = 0;

    const ir = (i) => {
      const destino = Math.max(0, Math.min(casos.length - 1, i));
      pista.scrollTo({ left: casos[destino].offsetLeft - pista.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    const marcar = (i) => {
      actual = i;
      puntos.forEach((p, k) => (k === i ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current')));
      flechas[0].disabled = i === 0;
      flechas[1].disabled = i === casos.length - 1;
      casos.forEach((c, k) => (c.inert = k !== i));
    };

    flechas.forEach((b) => b.addEventListener('click', () => ir(actual + Number(b.dataset.paso))));
    puntos.forEach((b) => b.addEventListener('click', () => ir(Number(b.dataset.ir))));
    pista.addEventListener('keydown', (e) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (paso) { e.preventDefault(); ir(actual + paso); }
    });
    // Si cambia el ancho (girar el celular, achicar la ventana) se vuelve a la diapositiva
    // actual; mientras tanto se ignora el desplazamiento que provoca el cambio de tamaño.
    let ancho = pista.clientWidth;
    pista.addEventListener('scroll', () => {
      if (pista.clientWidth !== ancho) return;
      const i = Math.round(pista.scrollLeft / pista.clientWidth);
      if (i !== actual) marcar(i);
    }, { passive: true });
    new ResizeObserver(() => {
      if (pista.clientWidth === ancho) return;
      ancho = pista.clientWidth;
      pista.scrollLeft = casos[actual].offsetLeft - pista.offsetLeft;
    }).observe(pista);
    marcar(0);
  },
};
